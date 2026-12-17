package org.minab.bot.core.designsystem

import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color

private val Midnight = Color(0xFF080D18)
private val Panel = Color(0xFF111B2D)
private val Blue = Color(0xFF39A9FF)
private val Violet = Color(0xFF8B5CF6)
private val Muted = Color(0xFF9BAAC0)

private val DarkColors = darkColorScheme(
    primary = Blue,
    secondary = Violet,
    background = Midnight,
    surface = Panel,
    onBackground = Color.White,
    onSurface = Color.White,
    onSurfaceVariant = Muted,
)

private val LightColors = lightColorScheme(
    primary = Color(0xFF087FC4),
    secondary = Color(0xFF7040D0),
    background = Color(0xFFF4F7FC),
    surface = Color.White,
    onBackground = Color(0xFF101828),
    onSurface = Color(0xFF101828),
    onSurfaceVariant = Color(0xFF526176),
)

@Composable
fun MinabTheme(
    darkTheme: Boolean = isSystemInDarkTheme(),
    content: @Composable () -> Unit,
) {
    MaterialTheme(
        colorScheme = if (darkTheme) DarkColors else LightColors,
        content = content,
    )
}
