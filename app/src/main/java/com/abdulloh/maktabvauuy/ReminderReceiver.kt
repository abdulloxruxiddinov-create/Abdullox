package com.abdulloh.maktabvauuy

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent

class ReminderReceiver : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent) {
        val id = intent.getStringExtra("id")
        if (id == null) { Reminders.scheduleAll(context); return }
        Reminders.show(context, id.hashCode(), intent.getStringExtra("title") ?: "Mening Kunim", intent.getStringExtra("text") ?: "")
        Reminders.scheduleOne(context, id)
    }
}
