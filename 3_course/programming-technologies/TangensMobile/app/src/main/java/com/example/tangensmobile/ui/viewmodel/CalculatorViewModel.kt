package com.example.tangensmobile.ui.viewmodel

import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import androidx.lifecycle.ViewModel
import com.example.tangensmobile.common.Constants
import com.example.tangensmobile.domain.AngleUnit
import com.example.tangensmobile.domain.TangentCalculator
import com.example.tangensmobile.ui.model.CalculatorUiState

class CalculatorViewModel : ViewModel() {
    var uiState by mutableStateOf(CalculatorUiState())
        private set

    fun onInputChange(rawInput: String) {
        val filtered = rawInput
            .filter { symbol ->
                symbol.isDigit() ||
                    symbol == Constants.INPUT_COMMA ||
                    symbol == Constants.INPUT_DOT
            }
            .take(Constants.INPUT_MAX_LENGTH)
        uiState = uiState.copy(input = filtered, result = null)
    }

    fun onSignChange(negative: Boolean) {
        uiState = uiState.copy(negative = negative, result = null)
    }

    fun onUnitSelect(unit: AngleUnit) {
        if (uiState.unit == unit) return
        uiState = uiState.copy(unit = unit, result = null)
    }

    fun onDetailedChange(detailed: Boolean) {
        uiState = uiState.copy(detailed = detailed)
    }

    fun calculate() {
        val rawInput = if (uiState.negative && uiState.input.isNotEmpty()) {
            Constants.INPUT_MINUS + uiState.input
        } else {
            uiState.input
        }
        uiState = uiState.copy(
            result = TangentCalculator.calculate(rawInput, uiState.unit)
        )
    }

    fun reset() {
        uiState = uiState.copy(
            input = Constants.EMPTY,
            negative = false,
            result = null
        )
    }
}
