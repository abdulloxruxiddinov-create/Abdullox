package com.abdulloh.maktabvauuy

import android.app.*
import android.content.*
import android.media.AudioManager
import android.os.Build
import android.os.IBinder

/** Keeps the music playing when the app is in the background. */
class MusicService : Service() {
    private val unplugged = object : BroadcastReceiver() {
        override fun onReceive(context: Context, intent: Intent) = Player.pause()
    }

    override fun onBind(intent: Intent?): IBinder? = null

    override fun onCreate() {
        super.onCreate()
        running = this
        registerReceiver(unplugged, IntentFilter(AudioManager.ACTION_AUDIO_BECOMING_NOISY))
    }

    override fun onDestroy() {
        unregisterReceiver(unplugged)
        running = null
        super.onDestroy()
    }

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        startForeground(ID, notification())
        when (intent?.action) {
            "prev" -> Player.step(-1)
            "toggle" -> Player.toggle()
            "next" -> Player.step(1)
            "stop" -> { Player.pause(); stopForeground(true); stopSelf() }
        }
        return START_NOT_STICKY
    }

    private fun action(icon: Int, label: String, name: String): Notification.Action {
        val pi = PendingIntent.getService(this, name.hashCode(), Intent(this, MusicService::class.java).setAction(name), PendingIntent.FLAG_IMMUTABLE)
        @Suppress("DEPRECATION")
        return Notification.Action.Builder(icon, label, pi).build()
    }

    private fun notification(): Notification {
        if (Build.VERSION.SDK_INT >= 26)
            getSystemService(NotificationManager::class.java).createNotificationChannel(NotificationChannel("music", "Musiqa", NotificationManager.IMPORTANCE_LOW))
        @Suppress("DEPRECATION")
        val b = if (Build.VERSION.SDK_INT >= 26) Notification.Builder(this, "music") else Notification.Builder(this)
        val open = PendingIntent.getActivity(this, 0, Intent(this, MainActivity::class.java), PendingIntent.FLAG_IMMUTABLE)
        return b.setSmallIcon(R.drawable.ic_bell)
            .setContentTitle(Player.song?.title ?: "Mening Kunim")
            .setContentText(Player.song?.artist ?: "")
            .setContentIntent(open)
            .setOnlyAlertOnce(true)
            .addAction(action(android.R.drawable.ic_media_previous, "Oldingi", "prev"))
            .addAction(action(if (Player.playing) android.R.drawable.ic_media_pause else android.R.drawable.ic_media_play, "Ijro", "toggle"))
            .addAction(action(android.R.drawable.ic_media_next, "Keyingi", "next"))
            .addAction(action(android.R.drawable.ic_menu_close_clear_cancel, "Yopish", "stop"))
            .setStyle(Notification.MediaStyle().setShowActionsInCompactView(0, 1, 2))
            .build()
    }

    companion object {
        private const val ID = 77
        private var running: MusicService? = null

        fun update(c: Context) {
            val s = running
            if (s != null) {
                s.getSystemService(NotificationManager::class.java).notify(ID, s.notification())
            } else if (Player.playing) {
                val i = Intent(c, MusicService::class.java)
                if (Build.VERSION.SDK_INT >= 26) c.startForegroundService(i) else c.startService(i)
            }
        }
    }
}
