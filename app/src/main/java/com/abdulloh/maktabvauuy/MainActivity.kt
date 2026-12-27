package com.abdulloh.maktabvauuy

import android.annotation.SuppressLint
import android.app.Activity
import android.os.Bundle
import android.webkit.WebView
import android.webkit.WebViewClient
import android.view.View
import android.view.WindowManager
import android.Manifest
import android.content.pm.PackageManager
import android.os.Build
import android.provider.Settings
import android.webkit.JavascriptInterface
import android.webkit.WebResourceRequest

class MainActivity : Activity() {
    private lateinit var web: WebView

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        window.setSoftInputMode(WindowManager.LayoutParams.SOFT_INPUT_ADJUST_RESIZE)
        web = WebView(this)
        web.setBackgroundColor(android.graphics.Color.rgb(8, 7, 20))
        web.settings.javaScriptEnabled = true
        web.settings.domStorageEnabled = true
        web.settings.allowFileAccess = true
        web.settings.mediaPlaybackRequiresUserGesture = true
        web.webViewClient = object : WebViewClient() {
            // Only the app's own pages may load, because they can call the Android bridge
            override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest) =
                !request.url.toString().startsWith("file:///android_asset/")
        }
        web.addJavascriptInterface(Bridge(), "Android")
        web.overScrollMode = View.OVER_SCROLL_NEVER
        setContentView(web)
        if (savedInstanceState != null) web.restoreState(savedInstanceState)
        else web.loadUrl("file:///android_asset/htmlapp/index.html")
    }

    inner class Bridge {
        private var songs: List<Song> = emptyList()

        /** Returns "null" until the user allows access to audio files */
        @JavascriptInterface
        fun songs(): String {
            if (checkSelfPermission(audioPermission()) != PackageManager.PERMISSION_GRANTED) return "null"
            songs = Player.library(applicationContext)
            return Player.json(songs)
        }

        @JavascriptInterface
        fun askMusic() = runOnUiThread { requestPermissions(arrayOf(audioPermission()), 2) }

        @JavascriptInterface
        fun play(id: String) = runOnUiThread {
            val i = songs.indexOfFirst { it.id.toString() == id }
            if (i >= 0) { Player.queue = songs; Player.play(applicationContext, i) }
        }

        @JavascriptInterface
        fun toggle() = runOnUiThread { Player.toggle() }

        @JavascriptInterface
        fun step(d: Int) = runOnUiThread { Player.step(d) }

        @JavascriptInterface
        fun seek(fraction: Double) = runOnUiThread { Player.seek(fraction) }

        @JavascriptInterface
        fun modes(shuffle: Boolean, repeat: Boolean) = runOnUiThread { Player.shuffle = shuffle; Player.repeat = repeat }

        @JavascriptInterface
        fun musicState(): String = Player.state()

        @JavascriptInterface
        fun sync(json: String) = Reminders.save(applicationContext, json)

        @JavascriptInterface
        fun deviceId(): String = Settings.Secure.getString(contentResolver, Settings.Secure.ANDROID_ID) ?: "unknown"

        @JavascriptInterface
        fun askPermission() = runOnUiThread {
            if (Build.VERSION.SDK_INT >= 33 && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED)
                requestPermissions(arrayOf(Manifest.permission.POST_NOTIFICATIONS), 1)
        }

        @JavascriptInterface
        fun test() = Reminders.show(applicationContext, 1, "Mening Kunim", "Bildirishnoma ishlayapti ✅")
    }

    private fun audioPermission() =
        if (Build.VERSION.SDK_INT >= 33) Manifest.permission.READ_MEDIA_AUDIO else Manifest.permission.READ_EXTERNAL_STORAGE

    override fun onRequestPermissionsResult(requestCode: Int, permissions: Array<out String>, grantResults: IntArray) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults)
        if (requestCode == 2) web.evaluateJavascript("window.onMusicPermission && onMusicPermission()", null)
    }

    override fun onSaveInstanceState(outState: Bundle) {
        web.saveState(outState)
        super.onSaveInstanceState(outState)
    }

    @Deprecated("Deprecated in Java")
    override fun onBackPressed() {
        web.evaluateJavascript("window.appBack ? appBack() : false") { handled -> if (handled != "true") finish() }
    }
}
