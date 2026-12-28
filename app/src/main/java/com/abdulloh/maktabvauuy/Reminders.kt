package com.abdulloh.maktabvauuy

import android.app.*
import android.content.*
import android.media.AudioAttributes
import android.media.RingtoneManager
import android.os.Build
import org.json.JSONArray
import org.json.JSONObject
import java.text.SimpleDateFormat
import java.util.*

object Reminders {
    const val CHANNEL = "reminders_sound"
    private fun prefs(c: Context) = c.getSharedPreferences("reminders", Context.MODE_PRIVATE)
    private fun items(c: Context): List<JSONObject> {
        val a = JSONArray(prefs(c).getString("items", "[]"))
        return List(a.length()) { a.getJSONObject(it) }
    }

    fun save(c: Context, json: String) {
        items(c).forEach { cancel(c, it.getString("id")) }
        prefs(c).edit().putString("items", json).apply()
        scheduleAll(c)
    }

    fun scheduleAll(c: Context) = items(c).forEach { schedule(c, it) }
    fun scheduleOne(c: Context, id: String) { items(c).find { it.getString("id") == id }?.let { schedule(c, it) } }

    private fun pending(c: Context, id: String, o: JSONObject?): PendingIntent {
        val i = Intent(c, ReminderReceiver::class.java).setAction("remind:$id").putExtra("id", id)
        if (o != null) i.putExtra("title", o.getString("title")).putExtra("text", o.getString("text"))
        return PendingIntent.getBroadcast(c, id.hashCode(), i, PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)
    }

    private fun cancel(c: Context, id: String) = c.getSystemService(AlarmManager::class.java).cancel(pending(c, id, null))

    private fun nextTime(o: JSONObject): Long {
        val now = System.currentTimeMillis()
        val day = SimpleDateFormat("yyyy-MM-dd", Locale.US)
        val weekday = o.optInt("weekday", 0)
        val before = o.optInt("before", 0)
        for (offset in 0..14) {
            val t = Calendar.getInstance()
            t.add(Calendar.DATE, offset)
            if (weekday != 0 && t.get(Calendar.DAY_OF_WEEK) != weekday) continue
            if (o.optString("doneDate") == day.format(t.time)) continue
            t.set(Calendar.HOUR_OF_DAY, o.getInt("hour"))
            t.set(Calendar.MINUTE, o.getInt("minute"))
            t.set(Calendar.SECOND, 0)
            t.set(Calendar.MILLISECOND, 0)
            t.add(Calendar.MINUTE, -before)
            if (t.timeInMillis > now + 1000) return t.timeInMillis
        }
        return 0
    }

    private fun schedule(c: Context, o: JSONObject) {
        val at = nextTime(o)
        if (at == 0L) return
        val am = c.getSystemService(AlarmManager::class.java)
        val pi = pending(c, o.getString("id"), o)
        if (Build.VERSION.SDK_INT < 31 || am.canScheduleExactAlarms())
            am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, pi)
        else am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, pi)
    }

    fun createChannel(c: Context) {
        if (Build.VERSION.SDK_INT < 26) return
        val nm = c.getSystemService(NotificationManager::class.java)
        nm.deleteNotificationChannel("reminders")
        val channel = NotificationChannel(CHANNEL, "Eslatmalar (ovozli)", NotificationManager.IMPORTANCE_HIGH)
        channel.setSound(RingtoneManager.getDefaultUri(RingtoneManager.TYPE_NOTIFICATION),
            AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_NOTIFICATION).build())
        channel.enableVibration(true)
        channel.vibrationPattern = longArrayOf(0, 300, 200, 300)
        nm.createNotificationChannel(channel)
    }

    fun show(c: Context, id: Int, title: String, text: String) {
        val nm = c.getSystemService(NotificationManager::class.java)
        createChannel(c)
        val open = PendingIntent.getActivity(c, 0, Intent(c, MainActivity::class.java), PendingIntent.FLAG_IMMUTABLE)
        @Suppress("DEPRECATION")
        val b = if (Build.VERSION.SDK_INT >= 26) Notification.Builder(c, CHANNEL) else Notification.Builder(c).setDefaults(Notification.DEFAULT_ALL)
        nm.notify(id, b.setSmallIcon(R.drawable.ic_bell).setContentTitle(title).setContentText(text).setContentIntent(open).setAutoCancel(true).build())
    }
}
