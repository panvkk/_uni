package com.example.tangensmobile.ui.components

import androidx.compose.foundation.gestures.detectHorizontalDragGestures
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.rememberUpdatedState
import androidx.compose.ui.Modifier
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.res.dimensionResource
import androidx.compose.ui.unit.Dp
import com.example.tangensmobile.R
import com.example.tangensmobile.common.Constants

@Composable
fun Modifier.rememberHorizontalSwipeModifier(
    onSwipeLeft: () -> Unit,
    onSwipeRight: () -> Unit,
    threshold: Dp? = null
): Modifier {
    val currentOnSwipeLeft by rememberUpdatedState(onSwipeLeft)
    val currentOnSwipeRight by rememberUpdatedState(onSwipeRight)
    val resolvedThreshold = threshold ?: dimensionResource(R.dimen.swipe_threshold)
    val thresholdPx = with(LocalDensity.current) { resolvedThreshold.toPx() }

    return this.pointerInput(thresholdPx) {
        var totalDrag = Constants.ZERO_FLOAT
        detectHorizontalDragGestures(
            onDragStart = { totalDrag = Constants.ZERO_FLOAT },
            onDragEnd = {
                if (totalDrag <= -thresholdPx) {
                    currentOnSwipeLeft()
                } else if (totalDrag >= thresholdPx) {
                    currentOnSwipeRight()
                }
                totalDrag = Constants.ZERO_FLOAT
            },
            onDragCancel = { totalDrag = Constants.ZERO_FLOAT }
        ) { change, dragAmount ->
            change.consume()
            totalDrag += dragAmount
        }
    }
}
