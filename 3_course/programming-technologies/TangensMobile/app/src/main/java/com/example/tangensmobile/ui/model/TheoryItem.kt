package com.example.tangensmobile.ui.model

data class TheoryItem(
    val title: String,
    val summary: String,
    val body: String,
    val formula: String,
    val icon: TheoryIcon
)

enum class TheoryIcon {
    FUNCTIONS,
    INFO,
    WARNING,
    LIGHTBULB,
    SCIENCE
}
