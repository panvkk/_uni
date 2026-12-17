package com.example.tangensmobile.ui.model

import com.example.tangensmobile.domain.AngleUnit

sealed interface CalculationResult {
    data class Success(
        val unit: AngleUnit,
        val value: Double,
        val degrees: Double,
        val radians: Double,
        val sin: Double,
        val cos: Double,
        val tan: Double
    ) : CalculationResult

    data class Error(val message: String) : CalculationResult
}
