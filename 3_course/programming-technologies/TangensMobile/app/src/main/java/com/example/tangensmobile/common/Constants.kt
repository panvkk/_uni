package com.example.tangensmobile.common

import kotlin.math.PI

object Constants {
    const val EMPTY = ""
    const val ROUTE_CALCULATOR = "calculator"
    const val ROUTE_THEORY = "theory"
    const val ROUTE_GRAPH = "graph"

    const val INPUT_MAX_LENGTH = 12
    const val INPUT_DOT = '.'
    const val INPUT_COMMA = ','
    const val INPUT_MINUS = '-'
    const val INPUT_PLUS = '+'

    const val MIN_ANGLE_VALUE = 0.0
    const val MAX_ANGLE_DEGREES = 90.0
    val MAX_ANGLE_RADIANS: Double = PI / 2.0
    const val ANGLE_EPSILON = 1e-9
    const val COS_EPSILON = 1e-12

    const val ZERO_DECIMALS = 0
    const val DEFAULT_DECIMALS = 4
    const val ANGLE_DECIMALS = 4
    const val PRECISE_DECIMALS = 6
    const val GRAPH_ANGLE_DECIMALS = 1
    const val GRAPH_VALUE_DECIMALS = 4
    const val NUMBER_ZERO_PATTERN = "0"
    const val NUMBER_PATTERN_DOT = "."
    const val NUMBER_DECIMAL_SYMBOL = "#"
    const val DECIMAL_SEPARATOR = ','

    const val THEORY_DEFAULT_EXPANDED_INDEX = 0
    const val NO_SELECTION = -1
    const val THEORY_BODY_LINE_HEIGHT_MULTIPLIER = 1.25f

    const val DEFAULT_ANGLE = 45f
    const val CURVE_PROGRESS_START = 0f
    const val CURVE_PROGRESS_END = 1f
    const val GRAPH_X_MIN = -100f
    const val GRAPH_X_MAX = 100f
    const val GRAPH_X_SPAN = GRAPH_X_MAX - GRAPH_X_MIN
    const val GRAPH_Y_RANGE = 3.5f
    const val GRAPH_Y_SPAN = GRAPH_Y_RANGE * 2f
    const val GRAPH_CURVE_START_DEG = -89.6f
    const val GRAPH_CURVE_SWEEP_DEG = 179.2f
    const val GRAPH_MIN_SELECTION = 1f
    const val GRAPH_MAX_SELECTION = 89f
    const val GRAPH_CURVE_STEP_DEG = 0.35f
    const val GRAPH_GRID_STEP_DEG = 15
    const val GRAPH_GRID_START_DEG = -90
    const val GRAPH_GRID_END_DEG = 90
    const val GRAPH_MAJOR_GRID_DIVISOR = 45
    const val GRAPH_GRID_START_VALUE = -3
    const val GRAPH_GRID_END_VALUE = 3
    const val GRID_ZERO = 0
    const val GRAPH_ZERO_ALPHA = 1f
    val GRAPH_X_TICKS = listOf(-90, -45, 0, 45, 90)
    val GRAPH_Y_TICKS = listOf(-3, 0, 3)
    val GRAPH_ASYMPTOTE_DEGREES = listOf(-90f, 90f)

    const val GRAPH_CURVE_DURATION_MS = 1600
    const val GRAPH_PULSE_DURATION_MS = 900
    const val GRAPH_PULSE_INITIAL = 0.8f
    const val GRAPH_PULSE_TARGET = 1.45f
    const val GRAPH_GRID_ALPHA_MAJOR = 0.9f
    const val GRAPH_GRID_ALPHA_MINOR = 0.45f
    const val GRAPH_GRID_ALPHA_HORIZONTAL = 0.5f
    const val GRAPH_ASYMPTOTE_ALPHA = 0.65f
    const val GRAPH_GUIDE_ALPHA = 0.55f
    const val GRAPH_MARKER_PULSE_ALPHA = 0.22f
    const val GRAPH_LEGEND_ASYMPTOTE_ALPHA = 0.7f
    const val DASH_PHASE_START = 0f

    const val MIN_ZOOM_SCALE = 1f
    const val MAX_ZOOM_SCALE = 4f
    const val DOUBLE_TAP_ZOOM_SCALE = 2.2f
    const val ZOOM_EPSILON = 0.05f
    const val ZOOM_OFFSET_DIVISOR = 2f
    const val ALPHA_HINT_BACKGROUND = 0.62f

    const val PILL_CORNER_PERCENT = 50

    const val NAV_ENTER_FADE_MS = 250
    const val NAV_ENTER_SLIDE_MS = 260
    const val NAV_EXIT_FADE_MS = 160
    const val NAV_EXIT_SLIDE_MS = 200
    const val NAV_SLIDE_ENTER_DIVISOR = 10
    const val NAV_SLIDE_EXIT_DIVISOR = 12

    const val ARROW_ROTATION_MS = 300
    const val ARROW_ROTATION_START_DEGREES = 0f
    const val ARROW_ROTATION_DEGREES = 180f
    const val CARD_ANIMATION_MS = 320
    const val CARD_EXPAND_ANIMATION_MS = 320
    const val CARD_FADE_IN_MS = 260
    const val CARD_COLLAPSE_ANIMATION_MS = 260
    const val CARD_FADE_OUT_MS = 180

    const val ALPHA_HEADER_ICON_BG = 0.18f
    const val ALPHA_SUBTITLE = 0.92f
    const val ALPHA_HINT_TEXT = 0.85f
    const val ALPHA_SELECTED_CONTAINER = 0.55f
    const val ALPHA_TONAL_CONTAINER = 0.5f

    const val ZERO_FLOAT = 0f
    const val FRACTION_MAX = 1f
    const val CENTER_DIVISOR = 2f
    const val DEGREE_SYMBOL = "°"
    const val MINUS_SIGN = "−"
}
