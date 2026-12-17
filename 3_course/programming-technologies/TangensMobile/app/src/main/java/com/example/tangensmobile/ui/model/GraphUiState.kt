package com.example.tangensmobile.ui.model

import com.example.tangensmobile.common.Constants
import com.example.tangensmobile.domain.TangentCalculator
import kotlin.math.cos
import kotlin.math.sin

data class GraphUiState(
    val selectedAngle: Float = Constants.DEFAULT_ANGLE,
    val tanValue: Double = TangentCalculator.tanDegrees(Constants.DEFAULT_ANGLE.toDouble()),
    val sinValue: Double = sin(Math.toRadians(Constants.DEFAULT_ANGLE.toDouble())),
    val cosValue: Double = cos(Math.toRadians(Constants.DEFAULT_ANGLE.toDouble())),
    val revealed: Boolean = false
)
