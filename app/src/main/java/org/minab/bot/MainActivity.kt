package org.minab.bot

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import org.minab.bot.core.designsystem.MinabTheme
import org.minab.bot.feature.dashboard.MinabApp

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MinabTheme {
                MinabApp()
            }
        }
    }
}
