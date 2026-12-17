package com.example.tangensmobile.domain

import com.example.tangensmobile.common.Constants
import com.example.tangensmobile.common.DomainStrings
import com.example.tangensmobile.ui.model.CalculationResult
import java.math.RoundingMode
import java.text.DecimalFormat
import java.text.DecimalFormatSymbols
import java.util.Locale
import kotlin.math.abs
import kotlin.math.cos
import kotlin.math.sin
import kotlin.math.tan

object TangentCalculator {
    fun calculate(rawInput: String, unit: AngleUnit): CalculationResult {
        val normalized = rawInput.trim().replace(Constants.INPUT_COMMA, Constants.INPUT_DOT)
        if (normalized.isEmpty()) {
            return CalculationResult.Error(DomainStrings.EMPTY_INPUT_ERROR)
        }

        val value = normalized.toDoubleOrNull()
        if (value == null || value.isNaN() || value.isInfinite()) {
            return CalculationResult.Error(DomainStrings.INVALID_NUMBER_ERROR)
        }

        if (value <= Constants.MIN_ANGLE_VALUE) {
            return CalculationResult.Error(DomainStrings.NON_POSITIVE_ERROR)
        }

        val radians = when (unit) {
            AngleUnit.DEGREES -> Math.toRadians(value)
            AngleUnit.RADIANS -> value
        }
        val degrees = Math.toDegrees(radians)

        if (abs(radians - Constants.MAX_ANGLE_RADIANS) < Constants.ANGLE_EPSILON) {
            return CalculationResult.Error(DomainStrings.DIVISION_BY_ZERO_ERROR)
        }

        if (radians > Constants.MAX_ANGLE_RADIANS) {
            val message = when (unit) {
                AngleUnit.DEGREES -> DomainStrings.DEGREES_OUT_OF_RANGE_ERROR
                AngleUnit.RADIANS -> DomainStrings.RADIANS_OUT_OF_RANGE_ERROR
            }
            return CalculationResult.Error(message)
        }

        val sinValue = sin(radians)
        val cosValue = cos(radians)

        if (abs(cosValue) < Constants.COS_EPSILON) {
            return CalculationResult.Error(DomainStrings.ZERO_COS_ERROR)
        }

        return CalculationResult.Success(
            unit = unit,
            value = value,
            degrees = degrees,
            radians = radians,
            sin = sinValue,
            cos = cosValue,
            tan = sinValue / cosValue
        )
    }

    fun tanDegrees(degrees: Double): Double = tan(Math.toRadians(degrees))
}

private val numberSymbols = DecimalFormatSymbols(Locale.US).apply {
    decimalSeparator = Constants.DECIMAL_SEPARATOR
}

fun formatNumber(value: Double, maxDecimals: Int = Constants.DEFAULT_DECIMALS): String {
    if (value.isNaN() || value.isInfinite()) return DomainStrings.NOT_AVAILABLE
    val pattern = if (maxDecimals <= Constants.ZERO_DECIMALS) {
        Constants.NUMBER_ZERO_PATTERN
    } else {
        Constants.NUMBER_ZERO_PATTERN + Constants.NUMBER_PATTERN_DOT +
            Constants.NUMBER_DECIMAL_SYMBOL.repeat(maxDecimals)
    }
    val formatter = DecimalFormat(pattern, numberSymbols)
    formatter.roundingMode = RoundingMode.HALF_UP
    return formatter.format(value)
}
