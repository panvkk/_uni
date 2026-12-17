package com.example.tangensmobile.ui.model

import com.example.tangensmobile.common.Constants
import com.example.tangensmobile.domain.AngleUnit

data class CalculatorUiState(
    val input: String = Constants.EMPTY,
    val negative: Boolean = false,
    val unit: AngleUnit = AngleUnit.DEGREES,
    val detailed: Boolean = true,
    val result: CalculationResult? = null
)
