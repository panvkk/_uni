package com.example.tangensmobile.ui.components

import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.gestures.detectTapGestures
import androidx.compose.foundation.gestures.rememberTransformableState
import androidx.compose.foundation.gestures.transformable
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.Refresh
import androidx.compose.material3.FilledTonalIconButton
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.layout.onSizeChanged
import androidx.compose.ui.res.dimensionResource
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.IntSize
import com.example.tangensmobile.R
import com.example.tangensmobile.common.Constants
import com.example.tangensmobile.ui.theme.HintBackground

@Composable
fun ZoomableAntImage(
    modifier: Modifier = Modifier
) {
    var scale by remember { mutableStateOf(Constants.MIN_ZOOM_SCALE) }
    var offset by remember { mutableStateOf(Offset.Zero) }
    var containerSize by remember { mutableStateOf(IntSize.Zero) }
    val hintBackground = HintBackground.copy(alpha = Constants.ALPHA_HINT_BACKGROUND)

    fun clampOffset(newScale: Float, proposed: Offset): Offset {
        if (newScale <= Constants.MIN_ZOOM_SCALE || containerSize == IntSize.Zero) return Offset.Zero
        val maxX = containerSize.width * (newScale - Constants.MIN_ZOOM_SCALE) / Constants.ZOOM_OFFSET_DIVISOR
        val maxY = containerSize.height * (newScale - Constants.MIN_ZOOM_SCALE) / Constants.ZOOM_OFFSET_DIVISOR
        return Offset(
            x = proposed.x.coerceIn(-maxX, maxX),
            y = proposed.y.coerceIn(-maxY, maxY)
        )
    }

    val transformableState = rememberTransformableState { zoomChange, panChange, _ ->
        val newScale = (scale * zoomChange).coerceIn(Constants.MIN_ZOOM_SCALE, Constants.MAX_ZOOM_SCALE)
        offset = clampOffset(newScale, offset + panChange)
        scale = newScale
    }

    Box(
        modifier = modifier
            .clip(RoundedCornerShape(dimensionResource(R.dimen.card_corner_radius)))
            .background(Color.White)
            .onSizeChanged { containerSize = it }
    ) {
        Image(
            painter = painterResource(id = R.drawable.ant_wanderer),
            contentDescription = stringResource(R.string.ant_content_description),
            contentScale = ContentScale.Fit,
            modifier = Modifier
                .fillMaxSize()
                .graphicsLayer {
                    scaleX = scale
                    scaleY = scale
                    translationX = offset.x
                    translationY = offset.y
                }
                .transformable(state = transformableState)
                .pointerInput(Unit) {
                    detectTapGestures(
                        onDoubleTap = {
                            if (scale > Constants.MIN_ZOOM_SCALE + Constants.ZOOM_EPSILON) {
                                scale = Constants.MIN_ZOOM_SCALE
                                offset = Offset.Zero
                            } else {
                                scale = Constants.DOUBLE_TAP_ZOOM_SCALE
                                offset = Offset.Zero
                            }
                        }
                    )
                }
        )

        Surface(
            color = hintBackground,
            contentColor = Color.White,
            shape = RoundedCornerShape(Constants.PILL_CORNER_PERCENT),
            modifier = Modifier
                .align(Alignment.BottomCenter)
                .padding(dimensionResource(R.dimen.zoom_hint_padding))
        ) {
            Text(
                text = stringResource(R.string.ant_zoom_hint),
                style = MaterialTheme.typography.labelSmall,
                modifier = Modifier.padding(
                    horizontal = dimensionResource(R.dimen.zoom_hint_horizontal_padding),
                    vertical = dimensionResource(R.dimen.zoom_hint_vertical_padding)
                )
            )
        }

        if (scale > Constants.MIN_ZOOM_SCALE + Constants.ZOOM_EPSILON) {
            Surface(
                color = hintBackground,
                contentColor = Color.White,
                shape = RoundedCornerShape(Constants.PILL_CORNER_PERCENT),
                modifier = Modifier
                    .align(Alignment.BottomStart)
                    .padding(dimensionResource(R.dimen.zoom_badge_padding))
            ) {
                Text(
                    text = stringResource(R.string.ant_zoom_badge_format, scale),
                    style = MaterialTheme.typography.labelMedium,
                    fontWeight = FontWeight.SemiBold,
                    modifier = Modifier.padding(
                        horizontal = dimensionResource(R.dimen.zoom_badge_horizontal_padding),
                        vertical = dimensionResource(R.dimen.zoom_badge_vertical_padding)
                    )
                )
            }

            FilledTonalIconButton(
                onClick = {
                    scale = Constants.MIN_ZOOM_SCALE
                    offset = Offset.Zero
                },
                modifier = Modifier
                    .align(Alignment.TopEnd)
                    .padding(dimensionResource(R.dimen.zoom_reset_padding))
                    .size(dimensionResource(R.dimen.zoom_reset_button_size))
            ) {
                Icon(
                    imageVector = Icons.Rounded.Refresh,
                    contentDescription = stringResource(R.string.ant_reset_zoom),
                    modifier = Modifier.size(dimensionResource(R.dimen.zoom_reset_icon_size))
                )
            }
        }
    }
}
