package com.example.tangensmobile.ui.screens

import androidx.compose.animation.core.FastOutSlowInEasing
import androidx.compose.animation.core.RepeatMode
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.rememberInfiniteTransition
import androidx.compose.animation.core.tween
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.gestures.detectDragGestures
import androidx.compose.foundation.gestures.detectTapGestures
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
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.Info
import androidx.compose.material.icons.rounded.Refresh
import androidx.compose.material.icons.automirrored.rounded.ShowChart
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.PathEffect
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.StrokeJoin
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.drawscope.clipRect
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.res.dimensionResource
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.drawText
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.rememberTextMeasurer
import androidx.lifecycle.viewmodel.compose.viewModel
import com.example.tangensmobile.R
import com.example.tangensmobile.common.Constants
import com.example.tangensmobile.domain.formatNumber
import com.example.tangensmobile.ui.components.rememberHorizontalSwipeModifier
import com.example.tangensmobile.ui.theme.circle
import com.example.tangensmobile.ui.theme.pill
import com.example.tangensmobile.ui.viewmodel.GraphViewModel
import kotlin.math.tan

@Composable
fun GraphScreen(
    onSwipeLeft: () -> Unit,
    onSwipeRight: () -> Unit,
    viewModel: GraphViewModel = viewModel()
) {
    val colors = MaterialTheme.colorScheme
    val uiState = viewModel.uiState

    LaunchedEffect(Unit) { viewModel.revealCurve() }

    val curveProgress by animateFloatAsState(
        targetValue = if (uiState.revealed) Constants.CURVE_PROGRESS_END else Constants.CURVE_PROGRESS_START,
        animationSpec = tween(
            durationMillis = Constants.GRAPH_CURVE_DURATION_MS,
            easing = FastOutSlowInEasing
        ),
        label = "curveProgress"
    )

    val infiniteTransition = rememberInfiniteTransition(label = "markerPulse")
    val pulse by infiniteTransition.animateFloat(
        initialValue = Constants.GRAPH_PULSE_INITIAL,
        targetValue = Constants.GRAPH_PULSE_TARGET,
        animationSpec = infiniteRepeatable(
            animation = tween(
                durationMillis = Constants.GRAPH_PULSE_DURATION_MS,
                easing = FastOutSlowInEasing
            ),
            repeatMode = RepeatMode.Reverse
        ),
        label = "markerPulseValue"
    )

    val textMeasurer = rememberTextMeasurer()
    val density = LocalDensity.current
    val resources = LocalContext.current.resources
    val axisLabelStyle = TextStyle(
        fontSize = with(density) { resources.getDimension(R.dimen.graph_axis_label_size).toSp() },
        color = colors.onSurfaceVariant,
        fontWeight = FontWeight.Medium
    )

    val plotPaddingLeft = dimensionResource(R.dimen.graph_plot_padding_left)
    val plotPaddingRight = dimensionResource(R.dimen.graph_plot_padding_right)
    val plotPaddingTop = dimensionResource(R.dimen.graph_plot_padding_top)
    val plotPaddingBottom = dimensionResource(R.dimen.graph_plot_padding_bottom)
    val padLeftPx = with(density) { plotPaddingLeft.toPx() }
    val padRightPx = with(density) { plotPaddingRight.toPx() }
    val padTopPx = with(density) { plotPaddingTop.toPx() }
    val padBottomPx = with(density) { plotPaddingBottom.toPx() }

    val gridMajorStroke = dimensionResource(R.dimen.graph_grid_major_stroke)
    val gridMinorStroke = dimensionResource(R.dimen.graph_grid_minor_stroke)
    val zeroGridStroke = dimensionResource(R.dimen.graph_zero_grid_stroke)
    val axisStroke = dimensionResource(R.dimen.graph_axis_stroke)
    val asymptoteStroke = dimensionResource(R.dimen.graph_asymptote_stroke)
    val curveStroke = dimensionResource(R.dimen.graph_curve_stroke)
    val guideStroke = dimensionResource(R.dimen.graph_guide_stroke)
    val asymptoteDashOn = dimensionResource(R.dimen.graph_asymptote_dash_on)
    val asymptoteDashOff = dimensionResource(R.dimen.graph_asymptote_dash_off)
    val guideDashOn = dimensionResource(R.dimen.graph_guide_dash_on)
    val guideDashOff = dimensionResource(R.dimen.graph_guide_dash_off)
    val xLabelOffset = dimensionResource(R.dimen.graph_x_label_offset)
    val yLabelOffset = dimensionResource(R.dimen.graph_y_label_offset)
    val markerPulseRadius = dimensionResource(R.dimen.graph_marker_pulse_radius)
    val markerOuterRadius = dimensionResource(R.dimen.graph_marker_outer_radius)
    val markerInnerRadius = dimensionResource(R.dimen.graph_marker_inner_radius)

    fun angleFromX(x: Float, width: Int): Float {
        val plotLeft = padLeftPx
        val plotRight = width - padRightPx
        if (plotRight <= plotLeft) return viewModel.uiState.selectedAngle
        val fraction = ((x - plotLeft) / (plotRight - plotLeft))
            .coerceIn(Constants.ZERO_FLOAT, Constants.FRACTION_MAX)
        return (Constants.GRAPH_X_MIN + fraction * Constants.GRAPH_X_SPAN)
            .coerceIn(Constants.GRAPH_MIN_SELECTION, Constants.GRAPH_MAX_SELECTION)
    }

    Column(
        modifier = Modifier
            .fillMaxSize()
            .verticalScroll(rememberScrollState())
            .padding(
                horizontal = dimensionResource(R.dimen.screen_horizontal_padding),
                vertical = dimensionResource(R.dimen.screen_vertical_padding)
            ),
        verticalArrangement = Arrangement.spacedBy(dimensionResource(R.dimen.screen_spacing))
    ) {
        Row(
            verticalAlignment = Alignment.CenterVertically,
            modifier = Modifier
                .fillMaxWidth()
                .rememberHorizontalSwipeModifier(
                    onSwipeLeft = onSwipeLeft,
                    onSwipeRight = onSwipeRight
                )
        ) {
            Box(
                modifier = Modifier
                    .size(dimensionResource(R.dimen.graph_header_icon_container_size))
                    .clip(MaterialTheme.shapes.circle)
                    .background(colors.primaryContainer),
                contentAlignment = Alignment.Center
            ) {
                Icon(
                    imageVector = Icons.AutoMirrored.Rounded.ShowChart,
                    contentDescription = null,
                    tint = colors.onPrimaryContainer
                )
            }
            Spacer(Modifier.width(dimensionResource(R.dimen.info_icon_spacing)))
            Text(
                text = stringResource(R.string.graph_title),
                style = MaterialTheme.typography.headlineSmall,
                fontWeight = FontWeight.Bold,
                color = colors.onSurface
            )
        }

        Card(
            shape = MaterialTheme.shapes.extraLarge,
            colors = CardDefaults.cardColors(containerColor = colors.surfaceContainerHigh),
            modifier = Modifier.fillMaxWidth()
        ) {
            Column(modifier = Modifier.padding(vertical = dimensionResource(R.dimen.graph_card_vertical_padding))) {
                Canvas(
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(dimensionResource(R.dimen.graph_canvas_height))
                        .pointerInput(padLeftPx, padRightPx) {
                            detectTapGestures { position ->
                                viewModel.onAngleSelected(angleFromX(position.x, size.width))
                            }
                        }
                        .pointerInput(padLeftPx, padRightPx) {
                            detectDragGestures(
                                onDragStart = { position ->
                                    viewModel.onAngleSelected(angleFromX(position.x, size.width))
                                },
                                onDrag = { change, _ ->
                                    change.consume()
                                    viewModel.onAngleSelected(angleFromX(change.position.x, size.width))
                                }
                            )
                        }
                ) {
                    val plotLeft = padLeftPx
                    val plotRight = size.width - padRightPx
                    val plotTop = padTopPx
                    val plotBottom = size.height - padBottomPx
                    val plotWidth = plotRight - plotLeft
                    val plotHeight = plotBottom - plotTop

                    fun xOf(degree: Float): Float =
                        plotLeft + (degree - Constants.GRAPH_X_MIN) / Constants.GRAPH_X_SPAN * plotWidth

                    fun yOf(value: Float): Float =
                        plotBottom - (value + Constants.GRAPH_Y_RANGE) / Constants.GRAPH_Y_SPAN * plotHeight

                    for (deg in Constants.GRAPH_GRID_START_DEG..Constants.GRAPH_GRID_END_DEG step Constants.GRAPH_GRID_STEP_DEG) {
                        val x = xOf(deg.toFloat())
                        val major = deg % Constants.GRAPH_MAJOR_GRID_DIVISOR == Constants.GRID_ZERO
                        drawLine(
                            color = colors.outlineVariant.copy(
                                alpha = if (major) {
                                    Constants.GRAPH_GRID_ALPHA_MAJOR
                                } else {
                                    Constants.GRAPH_GRID_ALPHA_MINOR
                                }
                            ),
                            start = Offset(x, plotTop),
                            end = Offset(x, plotBottom),
                            strokeWidth = if (major) gridMajorStroke.toPx() else gridMinorStroke.toPx()
                        )
                    }

                    for (v in Constants.GRAPH_GRID_START_VALUE..Constants.GRAPH_GRID_END_VALUE) {
                        val y = yOf(v.toFloat())
                        val isZero = v == Constants.GRID_ZERO
                        drawLine(
                            color = colors.outlineVariant.copy(
                                alpha = if (isZero) {
                                    Constants.GRAPH_ZERO_ALPHA
                                } else {
                                    Constants.GRAPH_GRID_ALPHA_HORIZONTAL
                                }
                            ),
                            start = Offset(plotLeft, y),
                            end = Offset(plotRight, y),
                            strokeWidth = if (isZero) zeroGridStroke.toPx() else gridMinorStroke.toPx()
                        )
                    }

                    drawLine(
                        color = colors.onSurfaceVariant,
                        start = Offset(plotLeft, yOf(Constants.ZERO_FLOAT)),
                        end = Offset(plotRight, yOf(Constants.ZERO_FLOAT)),
                        strokeWidth = axisStroke.toPx()
                    )
                    drawLine(
                        color = colors.onSurfaceVariant,
                        start = Offset(xOf(Constants.ZERO_FLOAT), plotTop),
                        end = Offset(xOf(Constants.ZERO_FLOAT), plotBottom),
                        strokeWidth = axisStroke.toPx()
                    )

                    val asymptoteDash = PathEffect.dashPathEffect(
                        intervals = floatArrayOf(asymptoteDashOn.toPx(), asymptoteDashOff.toPx()),
                        phase = Constants.DASH_PHASE_START
                    )
                    for (asymptote in Constants.GRAPH_ASYMPTOTE_DEGREES) {
                        val x = xOf(asymptote)
                        drawLine(
                            color = colors.error.copy(alpha = Constants.GRAPH_ASYMPTOTE_ALPHA),
                            start = Offset(x, plotTop),
                            end = Offset(x, plotBottom),
                            strokeWidth = asymptoteStroke.toPx(),
                            pathEffect = asymptoteDash
                        )
                    }

                    for (deg in Constants.GRAPH_X_TICKS) {
                        val layout = textMeasurer.measure("$deg${Constants.DEGREE_SYMBOL}", axisLabelStyle)
                        val rawX = xOf(deg.toFloat()) - layout.size.width / Constants.CENTER_DIVISOR
                        val x = rawX.coerceIn(Constants.ZERO_FLOAT, size.width - layout.size.width.toFloat())
                        drawText(layout, topLeft = Offset(x, plotBottom + xLabelOffset.toPx()))
                    }

                    for (v in Constants.GRAPH_Y_TICKS) {
                        val label = if (v < Constants.GRID_ZERO) {
                            "${Constants.MINUS_SIGN}${-v}"
                        } else {
                            "$v"
                        }
                        val layout = textMeasurer.measure(label, axisLabelStyle)
                        val y = (yOf(v.toFloat()) - layout.size.height / Constants.CENTER_DIVISOR)
                            .coerceIn(Constants.ZERO_FLOAT, size.height - layout.size.height.toFloat())
                        drawText(layout, topLeft = Offset(yLabelOffset.toPx(), y))
                    }

                    if (curveProgress > Constants.ZERO_FLOAT) {
                        val curveEndDeg = Constants.GRAPH_CURVE_START_DEG +
                            Constants.GRAPH_CURVE_SWEEP_DEG * curveProgress
                        val curvePath = Path()
                        var degree = Constants.GRAPH_CURVE_START_DEG
                        var started = false
                        while (degree <= curveEndDeg) {
                            val value = tan(Math.toRadians(degree.toDouble())).toFloat()
                            val x = xOf(degree)
                            val y = yOf(value)
                            if (!started) {
                                curvePath.moveTo(x, y)
                                started = true
                            } else {
                                curvePath.lineTo(x, y)
                            }
                            degree += Constants.GRAPH_CURVE_STEP_DEG
                        }
                        clipRect(left = plotLeft, top = plotTop, right = plotRight, bottom = plotBottom) {
                            drawPath(
                                path = curvePath,
                                color = colors.primary,
                                style = Stroke(
                                    width = curveStroke.toPx(),
                                    cap = StrokeCap.Round,
                                    join = StrokeJoin.Round
                                )
                            )
                        }
                    }

                    val markerThreshold = (uiState.selectedAngle - Constants.GRAPH_CURVE_START_DEG) /
                        Constants.GRAPH_CURVE_SWEEP_DEG
                    if (curveProgress >= markerThreshold) {
                        val markerX = xOf(uiState.selectedAngle)
                        val markerY = yOf(uiState.tanValue.toFloat())
                        val guideDash = PathEffect.dashPathEffect(
                            intervals = floatArrayOf(guideDashOn.toPx(), guideDashOff.toPx()),
                            phase = Constants.DASH_PHASE_START
                        )
                        clipRect(left = plotLeft, top = plotTop, right = plotRight, bottom = plotBottom) {
                            drawLine(
                                color = colors.primary.copy(alpha = Constants.GRAPH_GUIDE_ALPHA),
                                start = Offset(markerX, markerY),
                                end = Offset(markerX, yOf(Constants.ZERO_FLOAT)),
                                strokeWidth = guideStroke.toPx(),
                                pathEffect = guideDash
                            )
                            drawLine(
                                color = colors.primary.copy(alpha = Constants.GRAPH_GUIDE_ALPHA),
                                start = Offset(markerX, markerY),
                                end = Offset(xOf(Constants.ZERO_FLOAT), markerY),
                                strokeWidth = guideStroke.toPx(),
                                pathEffect = guideDash
                            )
                            drawCircle(
                                color = colors.primary.copy(alpha = Constants.GRAPH_MARKER_PULSE_ALPHA),
                                radius = markerPulseRadius.toPx() * pulse,
                                center = Offset(markerX, markerY)
                            )
                            drawCircle(
                                color = Color.White,
                                radius = markerOuterRadius.toPx(),
                                center = Offset(markerX, markerY)
                            )
                            drawCircle(
                                color = colors.primary,
                                radius = markerInnerRadius.toPx(),
                                center = Offset(markerX, markerY)
                            )
                        }
                    }
                }

                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    modifier = Modifier
                        .fillMaxWidth()
                        .rememberHorizontalSwipeModifier(
                            onSwipeLeft = onSwipeLeft,
                            onSwipeRight = onSwipeRight
                        )
                        .padding(
                            horizontal = dimensionResource(R.dimen.graph_legend_horizontal_padding),
                            vertical = dimensionResource(R.dimen.graph_legend_vertical_padding)
                        )
                ) {
                    Box(
                        modifier = Modifier
                            .size(dimensionResource(R.dimen.graph_legend_dot_size))
                            .clip(MaterialTheme.shapes.circle)
                            .background(colors.primary)
                    )
                    Spacer(Modifier.width(dimensionResource(R.dimen.graph_legend_spacing)))
                    Text(
                        text = stringResource(R.string.graph_legend_tg),
                        style = MaterialTheme.typography.labelSmall,
                        color = colors.onSurfaceVariant
                    )
                    Spacer(Modifier.width(dimensionResource(R.dimen.graph_legend_item_spacing)))
                    Box(
                        modifier = Modifier
                            .size(
                                width = dimensionResource(R.dimen.graph_legend_line_width),
                                height = dimensionResource(R.dimen.graph_legend_line_height)
                            )
                            .background(colors.error.copy(alpha = Constants.GRAPH_LEGEND_ASYMPTOTE_ALPHA))
                    )
                    Spacer(Modifier.width(dimensionResource(R.dimen.graph_legend_spacing)))
                    Text(
                        text = stringResource(R.string.graph_legend_asymptotes),
                        style = MaterialTheme.typography.labelSmall,
                        color = colors.onSurfaceVariant
                    )
                }
            }
        }

        Card(
            shape = MaterialTheme.shapes.extraLarge,
            colors = CardDefaults.cardColors(containerColor = colors.surfaceContainerHigh),
            modifier = Modifier
                .fillMaxWidth()
                .rememberHorizontalSwipeModifier(
                    onSwipeLeft = onSwipeLeft,
                    onSwipeRight = onSwipeRight
                )
        ) {
            Column(
                modifier = Modifier.padding(dimensionResource(R.dimen.card_padding)),
                verticalArrangement = Arrangement.spacedBy(dimensionResource(R.dimen.result_row_spacing))
            ) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Text(
                        text = stringResource(R.string.graph_point_title),
                        style = MaterialTheme.typography.titleMedium,
                        fontWeight = FontWeight.SemiBold,
                        color = colors.onSurface,
                        modifier = Modifier.weight(1f)
                    )
                    OutlinedButton(
                        onClick = { viewModel.resetAngle() },
                        shape = MaterialTheme.shapes.pill,
                        contentPadding = PaddingValues(
                            horizontal = dimensionResource(R.dimen.graph_reset_horizontal_padding),
                            vertical = dimensionResource(R.dimen.graph_reset_vertical_padding)
                        )
                    ) {
                        Icon(
                            imageVector = Icons.Rounded.Refresh,
                            contentDescription = null,
                            modifier = Modifier.size(dimensionResource(R.dimen.small_icon_size))
                        )
                        Spacer(Modifier.width(dimensionResource(R.dimen.graph_reset_icon_spacing)))
                        Text(stringResource(R.string.graph_reset_angle))
                    }
                }
                HorizontalDivider(color = colors.outlineVariant)
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(dimensionResource(R.dimen.result_row_spacing))
                ) {
                    ValueBlock(
                        label = stringResource(R.string.graph_angle_label),
                        value = stringResource(
                            R.string.angle_degrees_format,
                            formatNumber(uiState.selectedAngle.toDouble(), Constants.GRAPH_ANGLE_DECIMALS)
                        ),
                        modifier = Modifier.weight(1f)
                    )
                    ValueBlock(
                        label = stringResource(R.string.graph_tg_label),
                        value = formatNumber(uiState.tanValue, Constants.GRAPH_VALUE_DECIMALS),
                        highlight = true,
                        modifier = Modifier.weight(1f)
                    )
                }
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(dimensionResource(R.dimen.result_row_spacing))
                ) {
                    ValueBlock(
                        label = stringResource(R.string.graph_sin_label),
                        value = formatNumber(uiState.sinValue, Constants.GRAPH_VALUE_DECIMALS),
                        modifier = Modifier.weight(1f)
                    )
                    ValueBlock(
                        label = stringResource(R.string.graph_cos_label),
                        value = formatNumber(uiState.cosValue, Constants.GRAPH_VALUE_DECIMALS),
                        modifier = Modifier.weight(1f)
                    )
                }
            }
        }

        Row(
            modifier = Modifier
                .fillMaxWidth()
                .rememberHorizontalSwipeModifier(
                    onSwipeLeft = onSwipeLeft,
                    onSwipeRight = onSwipeRight
                )
                .clip(MaterialTheme.shapes.large)
                .background(colors.secondaryContainer.copy(alpha = Constants.ALPHA_TONAL_CONTAINER))
                .padding(dimensionResource(R.dimen.info_padding)),
            verticalAlignment = Alignment.Top
        ) {
            Icon(
                imageVector = Icons.Rounded.Info,
                contentDescription = null,
                tint = colors.secondary,
                modifier = Modifier.size(dimensionResource(R.dimen.result_icon_size))
            )
            Spacer(Modifier.width(dimensionResource(R.dimen.info_icon_spacing)))
            Column(verticalArrangement = Arrangement.spacedBy(dimensionResource(R.dimen.info_line_spacing))) {
                Text(
                    text = stringResource(R.string.graph_info_title),
                    style = MaterialTheme.typography.titleSmall,
                    fontWeight = FontWeight.SemiBold,
                    color = colors.onSurface
                )
                Text(
                    text = stringResource(R.string.graph_info_body),
                    style = MaterialTheme.typography.bodySmall,
                    color = colors.onSurfaceVariant
                )
            }
        }
    }
}

@Composable
private fun ValueBlock(
    label: String,
    value: String,
    modifier: Modifier = Modifier,
    highlight: Boolean = false
) {
    val colors = MaterialTheme.colorScheme
    Column(
        modifier = modifier
            .clip(MaterialTheme.shapes.medium)
            .background(
                if (highlight) {
                    colors.primaryContainer.copy(alpha = Constants.ALPHA_SELECTED_CONTAINER)
                } else {
                    colors.surface
                }
            )
            .padding(
                horizontal = dimensionResource(R.dimen.value_block_horizontal_padding),
                vertical = dimensionResource(R.dimen.value_block_vertical_padding)
            )
    ) {
        Text(
            text = label,
            style = MaterialTheme.typography.labelMedium,
            color = colors.onSurfaceVariant
        )
        Spacer(Modifier.height(dimensionResource(R.dimen.value_block_label_spacing)))
        Text(
            text = value,
            style = MaterialTheme.typography.titleLarge,
            fontWeight = FontWeight.Bold,
            color = if (highlight) colors.primary else colors.onSurface
        )
    }
}
