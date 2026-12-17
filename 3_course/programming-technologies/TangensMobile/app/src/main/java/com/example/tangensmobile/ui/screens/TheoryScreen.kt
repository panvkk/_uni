package com.example.tangensmobile.ui.screens

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.animateContentSize
import androidx.compose.animation.core.animateDpAsState
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.tween
import androidx.compose.animation.expandVertically
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.shrinkVertically
import androidx.compose.foundation.ScrollState
import androidx.compose.foundation.background
import androidx.compose.foundation.gestures.Orientation
import androidx.compose.foundation.gestures.scrollable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.ExpandMore
import androidx.compose.material.icons.rounded.Functions
import androidx.compose.material.icons.rounded.Info
import androidx.compose.material.icons.rounded.Lightbulb
import androidx.compose.material.icons.rounded.Science
import androidx.compose.material.icons.rounded.TouchApp
import androidx.compose.material.icons.rounded.Warning
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.rotate
import androidx.compose.ui.res.dimensionResource
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.lifecycle.viewmodel.compose.viewModel
import com.example.tangensmobile.R
import com.example.tangensmobile.common.Constants
import com.example.tangensmobile.ui.components.ZoomableAntImage
import com.example.tangensmobile.ui.components.rememberHorizontalSwipeModifier
import com.example.tangensmobile.ui.model.TheoryIcon
import com.example.tangensmobile.ui.model.TheoryItem
import com.example.tangensmobile.ui.viewmodel.TheoryViewModel

@Composable
fun TheoryScreen(
    onSwipeLeft: () -> Unit,
    onSwipeRight: () -> Unit,
    viewModel: TheoryViewModel = viewModel()
) {
    val uiState = viewModel.uiState
    val swipeModifier = rememberHorizontalSwipeModifier(
        onSwipeLeft = onSwipeLeft,
        onSwipeRight = onSwipeRight
    )
    val scrollState = rememberScrollState()

    Column(modifier = Modifier.fillMaxSize()) {
        ZoomableAntImage(
            modifier = Modifier
                .fillMaxWidth()
                .scrollable(scrollState, orientation = Orientation.Vertical)
                .height(dimensionResource(R.dimen.theory_image_height))
                .padding(
                    horizontal = dimensionResource(R.dimen.theory_image_horizontal_padding),
                    vertical = dimensionResource(R.dimen.theory_image_vertical_padding)
                )
        )

        LazyColumn(
            modifier = Modifier
                .fillMaxWidth()
                .weight(1f)
                .then(swipeModifier),
            contentPadding = PaddingValues(
                start = dimensionResource(R.dimen.theory_list_horizontal_padding),
                end = dimensionResource(R.dimen.theory_list_horizontal_padding),
                top = dimensionResource(R.dimen.theory_list_top_padding),
                bottom = dimensionResource(R.dimen.theory_list_bottom_padding)
            ),
            verticalArrangement = Arrangement.spacedBy(dimensionResource(R.dimen.section_spacing))
        ) {
            item {
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(
                            horizontal = dimensionResource(R.dimen.theory_header_horizontal_padding),
                            vertical = dimensionResource(R.dimen.theory_header_vertical_padding)
                        )
                ) {
                    Text(
                        text = stringResource(R.string.theory_title),
                        style = MaterialTheme.typography.titleLarge,
                        fontWeight = FontWeight.Bold,
                        modifier = Modifier.weight(1f)
                    )
                    Icon(
                        imageVector = Icons.Rounded.TouchApp,
                        contentDescription = null,
                        tint = MaterialTheme.colorScheme.onSurfaceVariant,
                        modifier = Modifier.size(dimensionResource(R.dimen.header_hint_icon_size))
                    )
                    Spacer(Modifier.width(dimensionResource(R.dimen.header_icon_spacing)))
                    Text(
                        text = stringResource(R.string.theory_swipe_hint),
                        style = MaterialTheme.typography.labelSmall,
                        color = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                }
            }

            itemsIndexed(uiState.items) { index, item ->
                ExpandableInfoCard(
                    item = item,
                    expanded = index == uiState.expandedIndex,
                    onToggle = { viewModel.onItemToggle(index) }
                )
            }
        }
    }
}

@Composable
private fun ExpandableInfoCard(
    item: TheoryItem,
    expanded: Boolean,
    onToggle: () -> Unit
) {
    val colors = MaterialTheme.colorScheme
    val icon = when (item.icon) {
        TheoryIcon.FUNCTIONS -> Icons.Rounded.Functions
        TheoryIcon.INFO -> Icons.Rounded.Info
        TheoryIcon.WARNING -> Icons.Rounded.Warning
        TheoryIcon.LIGHTBULB -> Icons.Rounded.Lightbulb
        TheoryIcon.SCIENCE -> Icons.Rounded.Science
    }
    val arrowRotation by animateFloatAsState(
        targetValue = if (expanded) Constants.ARROW_ROTATION_DEGREES else Constants.ARROW_ROTATION_START_DEGREES,
        animationSpec = tween(durationMillis = Constants.ARROW_ROTATION_MS),
        label = "arrowRotation"
    )
    val expandedElevation = dimensionResource(R.dimen.theory_card_elevation_expanded)
    val collapsedElevation = dimensionResource(R.dimen.theory_card_elevation_collapsed)
    val elevation by animateDpAsState(
        targetValue = if (expanded) expandedElevation else collapsedElevation,
        label = "cardElevation"
    )
    val containerColor by animateColorAsState(
        targetValue = if (expanded) colors.surfaceContainerHigh else colors.surfaceContainerLow,
        label = "cardContainer"
    )

    Card(
        onClick = onToggle,
        shape = RoundedCornerShape(dimensionResource(R.dimen.theory_card_corner_radius)),
        colors = CardDefaults.cardColors(containerColor = containerColor),
        elevation = CardDefaults.cardElevation(defaultElevation = elevation),
        modifier = Modifier
            .fillMaxWidth()
            .animateContentSize(animationSpec = tween(durationMillis = Constants.CARD_ANIMATION_MS))
    ) {
        Column(modifier = Modifier.padding(dimensionResource(R.dimen.info_padding))) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Box(
                    modifier = Modifier
                        .size(dimensionResource(R.dimen.theory_icon_container_size))
                        .clip(CircleShape)
                        .background(colors.primaryContainer),
                    contentAlignment = Alignment.Center
                ) {
                    Icon(
                        imageVector = icon,
                        contentDescription = null,
                        tint = colors.onPrimaryContainer,
                        modifier = Modifier.size(dimensionResource(R.dimen.theory_icon_size))
                    )
                }
                Spacer(Modifier.width(dimensionResource(R.dimen.info_icon_spacing)))
                Column(modifier = Modifier.weight(1f)) {
                    Text(
                        text = item.title,
                        style = MaterialTheme.typography.titleMedium,
                        fontWeight = FontWeight.SemiBold,
                        color = colors.onSurface
                    )
                    Text(
                        text = item.summary,
                        style = MaterialTheme.typography.bodySmall,
                        color = colors.onSurfaceVariant
                    )
                }
                Icon(
                    imageVector = Icons.Rounded.ExpandMore,
                    contentDescription = stringResource(
                        if (expanded) R.string.theory_collapse else R.string.theory_expand
                    ),
                    tint = colors.onSurfaceVariant,
                    modifier = Modifier.rotate(arrowRotation)
                )
            }

            AnimatedVisibility(
                visible = expanded,
                enter = expandVertically(animationSpec = tween(Constants.CARD_EXPAND_ANIMATION_MS)) +
                    fadeIn(tween(Constants.CARD_FADE_IN_MS)),
                exit = shrinkVertically(animationSpec = tween(Constants.CARD_COLLAPSE_ANIMATION_MS)) +
                    fadeOut(tween(Constants.CARD_FADE_OUT_MS))
            ) {
                Column(modifier = Modifier.padding(top = dimensionResource(R.dimen.theory_content_top_padding))) {
                    HorizontalDivider(color = colors.outlineVariant)
                    Spacer(Modifier.height(dimensionResource(R.dimen.theory_content_spacing)))
                    Text(
                        text = item.body,
                        style = MaterialTheme.typography.bodyMedium,
                        color = colors.onSurface,
                        lineHeight = MaterialTheme.typography.bodyMedium.lineHeight *
                            Constants.THEORY_BODY_LINE_HEIGHT_MULTIPLIER
                    )
                    Spacer(Modifier.height(dimensionResource(R.dimen.theory_formula_top_spacing)))
                    Box(
                        modifier = Modifier
                            .fillMaxWidth()
                            .clip(RoundedCornerShape(dimensionResource(R.dimen.formula_corner_radius)))
                            .background(colors.primaryContainer.copy(alpha = Constants.ALPHA_TONAL_CONTAINER))
                            .padding(
                                horizontal = dimensionResource(R.dimen.formula_horizontal_padding),
                                vertical = dimensionResource(R.dimen.formula_vertical_padding)
                            )
                    ) {
                        Text(
                            text = item.formula,
                            style = MaterialTheme.typography.bodyMedium,
                            fontFamily = FontFamily.Monospace,
                            fontWeight = FontWeight.Medium,
                            color = colors.onPrimaryContainer
                        )
                    }
                }
            }
        }
    }
}
