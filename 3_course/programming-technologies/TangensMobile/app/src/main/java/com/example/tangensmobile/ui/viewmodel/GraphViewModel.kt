package com.example.tangensmobile.ui.viewmodel

import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import androidx.lifecycle.ViewModel
import com.example.tangensmobile.common.Constants
import com.example.tangensmobile.domain.TangentCalculator
import com.example.tangensmobile.ui.model.GraphUiState
import kotlin.math.cos
import kotlin.math.sin

class GraphViewModel : ViewModel() {
    var uiState by mutableStateOf(GraphUiState())
        private set

    fun onAngleSelected(angle: Float) {
        val clamped = angle.coerceIn(Constants.GRAPH_MIN_SELECTION, Constants.GRAPH_MAX_SELECTION)
        val radians = Math.toRadians(clamped.toDouble())
        uiState = uiState.copy(
            selectedAngle = clamped,
            tanValue = TangentCalculator.tanDegrees(clamped.toDouble()),
            sinValue = sin(radians),
            cosValue = cos(radians)
        )
    }

    fun resetAngle() {
        onAngleSelected(Constants.DEFAULT_ANGLE)
    }

    fun revealCurve() {
        if (uiState.revealed) return
        uiState = uiState.copy(revealed = true)
    }
}
