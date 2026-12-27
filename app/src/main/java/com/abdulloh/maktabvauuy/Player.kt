package com.abdulloh.maktabvauuy

import android.content.ContentUris
import android.content.Context
import android.media.AudioAttributes
import android.media.AudioManager
import android.media.MediaPlayer
import android.os.PowerManager
import android.provider.MediaStore
import org.json.JSONArray
import org.json.JSONObject

data class Song(val id: Long, val title: String, val artist: String, val duration: Long)

/** Plays the songs on the device. Call its functions on the main thread. */
object Player {
    var queue: List<Song> = emptyList()
    var index = -1
    var shuffle = false
    var repeat = false
    @Volatile var playing = false
    @Volatile private var ready = false
    private var mp: MediaPlayer? = null
    private var app: Context? = null
    private var failures = 0

    val song: Song? get() = queue.getOrNull(index)

    fun library(c: Context): List<Song> {
        val list = ArrayList<Song>()
        val columns = arrayOf(MediaStore.Audio.Media._ID, MediaStore.Audio.Media.TITLE, MediaStore.Audio.Media.ARTIST, MediaStore.Audio.Media.DURATION)
        val where = "duration >= 30000 AND is_ringtone = 0 AND is_alarm = 0 AND is_notification = 0"
        c.contentResolver.query(MediaStore.Audio.Media.EXTERNAL_CONTENT_URI, columns, where, null, "title COLLATE NOCASE")?.use {
            while (it.moveToNext()) {
                val artist = it.getString(2) ?: ""
                list.add(Song(it.getLong(0), it.getString(1) ?: "Nomsiz", if (artist == "<unknown>") "" else artist, it.getLong(3)))
            }
        }
        return list
    }

    private val focus = AudioManager.OnAudioFocusChangeListener { if (it < 0) pause() }

    private fun takeFocus(c: Context) {
        @Suppress("DEPRECATION")
        c.getSystemService(AudioManager::class.java).requestAudioFocus(focus, AudioManager.STREAM_MUSIC, AudioManager.AUDIOFOCUS_GAIN)
    }

    fun play(c: Context, i: Int) {
        val context = c.applicationContext
        app = context
        if (i !in queue.indices) return
        index = i
        release()
        takeFocus(context)
        playing = true
        val player = MediaPlayer()
        mp = player
        try {
            player.setAudioAttributes(AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_MEDIA).setContentType(AudioAttributes.CONTENT_TYPE_MUSIC).build())
            player.setWakeMode(context, PowerManager.PARTIAL_WAKE_LOCK)
            player.setDataSource(context, ContentUris.withAppendedId(MediaStore.Audio.Media.EXTERNAL_CONTENT_URI, queue[i].id))
            player.setOnPreparedListener { ready = true; failures = 0; if (playing) it.start() }
            player.setOnCompletionListener { if (repeat) it.start() else step(1) }
            player.setOnErrorListener { _, _, _ -> skipBroken(); true }
            player.prepareAsync()
        } catch (e: Exception) {
            skipBroken()
            return
        }
        MusicService.update(context)
    }

    private fun skipBroken() {
        failures++
        if (failures < queue.size && failures < 5) step(1) else pause()
    }

    fun step(d: Int) {
        val c = app ?: return
        if (queue.isEmpty()) return
        var i = (index + d + queue.size) % queue.size
        if (shuffle && queue.size > 1) do { i = queue.indices.random() } while (i == index)
        play(c, i)
    }

    fun toggle() {
        val c = app ?: return
        if (playing) { pause(); return }
        takeFocus(c)
        playing = true
        if (ready) mp?.start()
        MusicService.update(c)
    }

    fun pause() {
        playing = false
        if (ready) mp?.pause()
        app?.let { MusicService.update(it) }
    }

    fun seek(fraction: Double) {
        val s = song ?: return
        if (ready) mp?.seekTo((s.duration * fraction).toInt())
    }

    private fun release() {
        ready = false
        mp?.release()
        mp = null
    }

    fun state(): String {
        val s = song
        val position = try { if (ready) mp?.currentPosition ?: 0 else 0 } catch (e: Exception) { 0 }
        return JSONObject().put("id", s?.id?.toString() ?: "").put("title", s?.title ?: "").put("artist", s?.artist ?: "")
            .put("duration", s?.duration ?: 0L).put("position", position).put("playing", playing)
            .put("shuffle", shuffle).put("repeat", repeat).toString()
    }

    fun json(list: List<Song>): String {
        val a = JSONArray()
        list.forEach { a.put(JSONObject().put("id", it.id.toString()).put("title", it.title).put("artist", it.artist).put("duration", it.duration)) }
        return a.toString()
    }
}
