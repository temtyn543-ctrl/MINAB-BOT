package org.minab.bot.feature.dashboard

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.Button
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.NavigationBar
import androidx.compose.material3.NavigationBarItem
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.unit.dp
import org.minab.bot.core.domain.FeatureStatus

private data class LabFeature(
    val id: String,
    val title: String,
    val descriptionRes: Int,
    val status: FeatureStatus = FeatureStatus.COMING_SOON,
)

private enum class MainTab {
    HOME,
    MODELS,
    SETTINGS,
}

private val featureEntries = listOf(
    LabFeature("ai", "MINAB AI", R.string.lab_ai_description),
    LabFeature("file", "MINAB FILE", R.string.lab_file_description),
    LabFeature("vision", "MINAB VISION", R.string.lab_vision_description),
    LabFeature("military", "MINAB MILITARY", R.string.lab_military_description),
    LabFeature("random", "MINAB RANDOM", R.string.lab_random_description),
    LabFeature("motion", "MINAB MOTION", R.string.lab_motion_description),
    LabFeature("library", "MINAB LIBRARY", R.string.lab_library_description),
    LabFeature("history", "MINAB HISTORY", R.string.lab_history_description),
)

@Composable
fun MinabApp() {
    var selectedTab by remember { mutableStateOf(MainTab.HOME) }
    var selectedFeature by remember { mutableStateOf<LabFeature?>(null) }

    Scaffold(
        bottomBar = {
            NavigationBar {
                NavigationBarItem(
                    selected = selectedTab == MainTab.HOME,
                    onClick = {
                        selectedTab = MainTab.HOME
                        selectedFeature = null
                    },
                    icon = { Text("⌂") },
                    label = { Text(stringResource(R.string.home)) },
                )
                NavigationBarItem(
                    selected = selectedTab == MainTab.MODELS,
                    onClick = {
                        selectedTab = MainTab.MODELS
                        selectedFeature = null
                    },
                    icon = { Text("AI") },
                    label = { Text(stringResource(R.string.models)) },
                )
                NavigationBarItem(
                    selected = selectedTab == MainTab.SETTINGS,
                    onClick = {
                        selectedTab = MainTab.SETTINGS
                        selectedFeature = null
                    },
                    icon = { Text("⋯") },
                    label = { Text(stringResource(R.string.settings)) },
                )
            }
        },
    ) { padding ->
        when {
            selectedFeature != null -> ComingSoonScreen(
                feature = selectedFeature!!,
                contentPadding = padding,
                onBack = { selectedFeature = null },
            )
            selectedTab == MainTab.HOME -> DashboardScreen(
                contentPadding = padding,
                onFeatureSelected = { selectedFeature = it },
            )
            selectedTab == MainTab.MODELS -> ComingSoonScreen(
                feature = LabFeature("models", "MINAB MODEL CENTER", R.string.lab_models_description),
                contentPadding = padding,
                onBack = { selectedTab = MainTab.HOME },
            )
            else -> SettingsScreen(contentPadding = padding)
        }
    }
}

@Composable
private fun DashboardScreen(
    contentPadding: PaddingValues,
    onFeatureSelected: (LabFeature) -> Unit,
) {
    LazyColumn(
        modifier = Modifier.fillMaxSize().padding(contentPadding),
        contentPadding = PaddingValues(20.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp),
    ) {
        item {
            Column {
                Text("MINAB BOT", style = MaterialTheme.typography.headlineMedium, color = MaterialTheme.colorScheme.primary)
                Text(stringResource(R.string.brand_tagline), style = MaterialTheme.typography.bodyMedium, color = MaterialTheme.colorScheme.onSurfaceVariant)
                Spacer(Modifier.height(20.dp))
                Text(stringResource(R.string.dashboard_title), style = MaterialTheme.typography.headlineSmall)
                Spacer(Modifier.height(6.dp))
                Text(stringResource(R.string.dashboard_subtitle), color = MaterialTheme.colorScheme.onSurfaceVariant)
            }
        }
        item {
            Row(horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                StatusCard(
                    title = stringResource(R.string.engine_label),
                    value = stringResource(R.string.engine_not_installed),
                    modifier = Modifier.weight(1f),
                )
                StatusCard(
                    title = stringResource(R.string.model_label),
                    value = stringResource(R.string.model_none),
                    modifier = Modifier.weight(1f),
                )
            }
        }
        item {
            Card(colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.secondaryContainer)) {
                Column(Modifier.padding(16.dp)) {
                    Text(stringResource(R.string.notice_title), style = MaterialTheme.typography.titleMedium)
                    Spacer(Modifier.height(4.dp))
                    Text(stringResource(R.string.notice_body), style = MaterialTheme.typography.bodyMedium)
                }
            }
        }
        item {
            Text(stringResource(R.string.labs_title), style = MaterialTheme.typography.titleLarge)
        }
        items(featureEntries, key = { it.id }) { feature ->
            FeatureCard(feature = feature, onClick = { onFeatureSelected(feature) })
        }
        item {
            Text(
                stringResource(R.string.developer_credit),
                style = MaterialTheme.typography.bodySmall,
                color = MaterialTheme.colorScheme.onSurfaceVariant,
                modifier = Modifier.padding(vertical = 8.dp),
            )
        }
    }
}

@Composable
private fun StatusCard(title: String, value: String, modifier: Modifier = Modifier) {
    Card(modifier = modifier, colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface)) {
        Column(Modifier.padding(14.dp)) {
            Text(title, style = MaterialTheme.typography.labelMedium, color = MaterialTheme.colorScheme.onSurfaceVariant)
            Spacer(Modifier.height(6.dp))
            Text(value, style = MaterialTheme.typography.titleMedium)
        }
    }
}

@Composable
private fun FeatureCard(feature: LabFeature, onClick: () -> Unit) {
    Card(
        onClick = onClick,
        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
    ) {
        Row(
            modifier = Modifier.fillMaxWidth().padding(16.dp),
            horizontalArrangement = Arrangement.SpaceBetween,
        ) {
            Column(modifier = Modifier.weight(1f)) {
                Text(feature.title, style = MaterialTheme.typography.titleMedium)
                Spacer(Modifier.height(4.dp))
                Text(stringResource(feature.descriptionRes), style = MaterialTheme.typography.bodyMedium, color = MaterialTheme.colorScheme.onSurfaceVariant)
            }
            Text(
                stringResource(
                    if (feature.status == FeatureStatus.COMING_SOON) {
                        R.string.coming_soon
                    } else {
                        R.string.available
                    },
                ),
                style = MaterialTheme.typography.labelMedium,
                color = MaterialTheme.colorScheme.primary,
                modifier = Modifier.padding(start = 10.dp),
            )
        }
    }
}

@Composable
private fun ComingSoonScreen(
    feature: LabFeature,
    contentPadding: PaddingValues,
    onBack: () -> Unit,
) {
    Column(
        modifier = Modifier.fillMaxSize().padding(contentPadding).padding(24.dp),
        verticalArrangement = Arrangement.Center,
    ) {
        Text(feature.title, style = MaterialTheme.typography.headlineSmall)
        Spacer(Modifier.height(10.dp))
        Text(stringResource(R.string.coming_title, feature.title), style = MaterialTheme.typography.titleMedium, color = MaterialTheme.colorScheme.primary)
        Spacer(Modifier.height(8.dp))
        Text(stringResource(R.string.coming_description), color = MaterialTheme.colorScheme.onSurfaceVariant)
        Spacer(Modifier.height(20.dp))
        Button(onClick = onBack) {
            Text(stringResource(R.string.back_to_home))
        }
    }
}

@Composable
private fun SettingsScreen(contentPadding: PaddingValues) {
    Column(
        modifier = Modifier.fillMaxSize().padding(contentPadding).padding(24.dp),
        verticalArrangement = Arrangement.Center,
    ) {
        Text(stringResource(R.string.settings_title), style = MaterialTheme.typography.headlineSmall)
        Spacer(Modifier.height(8.dp))
        Text(stringResource(R.string.coming_soon), color = MaterialTheme.colorScheme.primary)
        Spacer(Modifier.height(10.dp))
        Text(stringResource(R.string.settings_description), color = MaterialTheme.colorScheme.onSurfaceVariant)
    }
}
