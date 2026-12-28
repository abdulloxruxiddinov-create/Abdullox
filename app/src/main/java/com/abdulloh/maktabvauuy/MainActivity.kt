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
        web.webChromeClient = object : android.webkit.WebChromeClient() {
            override fun onShowFileChooser(view: WebView?, callback: android.webkit.ValueCallback<Array<android.net.Uri>>?, params: FileChooserParams?): Boolean {
                fileCallback?.onReceiveValue(null)
                fileCallback = callback
                val pick = android.content.Intent(android.content.Intent.ACTION_GET_CONTENT).addCategory(android.content.Intent.CATEGORY_OPENABLE).setType("*/*")
                return try { startActivityForResult(pick, 3); true }
                catch (e: Exception) { fileCallback = null; false }
            }
        }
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

        /** Writes the backup to Downloads, which survives uninstalling the app (Android 10+) */
        @JavascriptInterface
        fun hasFiles(): Boolean =
            if (Build.VERSION.SDK_INT >= 30) android.os.Environment.isExternalStorageManager()
            else checkSelfPermission(Manifest.permission.WRITE_EXTERNAL_STORAGE) == PackageManager.PERMISSION_GRANTED

        @JavascriptInterface
        fun askFiles() = runOnUiThread {
            if (Build.VERSION.SDK_INT >= 30) {
                waitingForFiles = true
                startActivity(android.content.Intent(Settings.ACTION_MANAGE_APP_ALL_FILES_ACCESS_PERMISSION,
                    android.net.Uri.parse("package:$packageName")))
            } else requestPermissions(arrayOf(Manifest.permission.WRITE_EXTERNAL_STORAGE), 4)
        }

        @JavascriptInterface
        fun readBackup(): String = try {
            if (hasFiles() && backupFile().exists()) backupFile().readText() else ""
        } catch (e: Exception) { "" }

        /** Keeps a copy of the old backup when the user chooses to start over */
        @JavascriptInterface
        fun keepOldBackup() {
            try {
                if (hasFiles() && backupFile().exists())
                    backupFile().copyTo(java.io.File(backupFile().parentFile, "MeningKunim-zaxira-eski.json"), true)
            } catch (e: Exception) { }
        }

        private fun backupFile() = java.io.File(
            android.os.Environment.getExternalStoragePublicDirectory(android.os.Environment.DIRECTORY_DOWNLOADS),
            "MeningKunim-zaxira.json")

        @JavascriptInterface
        fun autoBackup(json: String): Boolean {
            if (hasFiles()) return try { backupFile().writeText(json); true } catch (e: Exception) { false }
            if (Build.VERSION.SDK_INT < 29) return false
            return try {
                val files = android.provider.MediaStore.Downloads.EXTERNAL_CONTENT_URI
                val name = "MeningKunim-zaxira.json"
                val old = contentResolver.query(files, arrayOf("_id"), "_display_name = ?", arrayOf(name), null)?.use {
                    if (it.moveToFirst()) android.content.ContentUris.withAppendedId(files, it.getLong(0)) else null
                }
                val target = old ?: contentResolver.insert(files, android.content.ContentValues().apply {
                    put("_display_name", name)
                    put("mime_type", "application/json")
                })!!
                contentResolver.openOutputStream(target, "wt")!!.use { it.write(json.toByteArray()) }
                true
            } catch (e: Exception) { false }
        }

        @JavascriptInterface
        fun soundSettings() = runOnUiThread {
            Reminders.createChannel(applicationContext)
            if (Build.VERSION.SDK_INT >= 26)
                startActivity(android.content.Intent(Settings.ACTION_CHANNEL_NOTIFICATION_SETTINGS)
                    .putExtra(Settings.EXTRA_APP_PACKAGE, packageName)
                    .putExtra(Settings.EXTRA_CHANNEL_ID, Reminders.CHANNEL))
        }

        @JavascriptInterface
        fun test() = Reminders.show(applicationContext, 1, "Mening Kunim", "Bildirishnoma ishlayapti ✅")
    }

    private var fileCallback: android.webkit.ValueCallback<Array<android.net.Uri>>? = null

    @Deprecated("Deprecated in Java")
    override fun onActivityResult(requestCode: Int, resultCode: Int, data: android.content.Intent?) {
        super.onActivityResult(requestCode, resultCode, data)
        if (requestCode != 3) return
        fileCallback?.onReceiveValue(data?.data?.takeIf { resultCode == RESULT_OK }?.let { arrayOf(it) })
        fileCallback = null
    }

    private var waitingForFiles = false

    override fun onResume() {
        super.onResume()
        if (waitingForFiles) {
            waitingForFiles = false
            web.evaluateJavascript("window.onFilesPermission && onFilesPermission()", null)
        }
    }

    private fun audioPermission() =
        if (Build.VERSION.SDK_INT >= 33) Manifest.permission.READ_MEDIA_AUDIO else Manifest.permission.READ_EXTERNAL_STORAGE

    override fun onRequestPermissionsResult(requestCode: Int, permissions: Array<out String>, grantResults: IntArray) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults)
        if (requestCode == 4) web.evaluateJavascript("window.onFilesPermission && onFilesPermission()", null)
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
