package com.example.tangensmobile.ui.model

import com.example.tangensmobile.common.Constants

data class TheoryUiState(
    val items: List<TheoryItem> = emptyList(),
    val expandedIndex: Int = Constants.NO_SELECTION
)
