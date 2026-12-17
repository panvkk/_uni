package com.example.tangensmobile.ui.viewmodel

import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import androidx.lifecycle.ViewModel
import com.example.tangensmobile.common.Constants
import com.example.tangensmobile.domain.TheoryContent
import com.example.tangensmobile.ui.model.TheoryUiState

class TheoryViewModel : ViewModel() {
    var uiState by mutableStateOf(
        TheoryUiState(
            items = TheoryContent.items,
            expandedIndex = Constants.THEORY_DEFAULT_EXPANDED_INDEX
        )
    )
        private set

    fun onItemToggle(index: Int) {
        val current = uiState.expandedIndex
        uiState = uiState.copy(
            expandedIndex = if (current == index) Constants.NO_SELECTION else index
        )
    }
}
