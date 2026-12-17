package com.example.tangensmobile.domain

import com.example.tangensmobile.common.DomainStrings
import com.example.tangensmobile.ui.model.TheoryIcon
import com.example.tangensmobile.ui.model.TheoryItem

object TheoryContent {
    val items: List<TheoryItem> = listOf(
        TheoryItem(
            title = DomainStrings.THEORY_DEFINITION_TITLE,
            summary = DomainStrings.THEORY_DEFINITION_SUMMARY,
            body = DomainStrings.THEORY_DEFINITION_BODY,
            formula = DomainStrings.THEORY_DEFINITION_FORMULA,
            icon = TheoryIcon.FUNCTIONS
        ),
        TheoryItem(
            title = DomainStrings.THEORY_DOMAIN_TITLE,
            summary = DomainStrings.THEORY_DOMAIN_SUMMARY,
            body = DomainStrings.THEORY_DOMAIN_BODY,
            formula = DomainStrings.THEORY_DOMAIN_FORMULA,
            icon = TheoryIcon.INFO
        ),
        TheoryItem(
            title = DomainStrings.THEORY_ZERO_TITLE,
            summary = DomainStrings.THEORY_ZERO_SUMMARY,
            body = DomainStrings.THEORY_ZERO_BODY,
            formula = DomainStrings.THEORY_ZERO_FORMULA,
            icon = TheoryIcon.WARNING
        ),
        TheoryItem(
            title = DomainStrings.THEORY_TABLE_TITLE,
            summary = DomainStrings.THEORY_TABLE_SUMMARY,
            body = DomainStrings.THEORY_TABLE_BODY,
            formula = DomainStrings.THEORY_TABLE_FORMULA,
            icon = TheoryIcon.LIGHTBULB
        ),
        TheoryItem(
            title = DomainStrings.THEORY_PROPERTIES_TITLE,
            summary = DomainStrings.THEORY_PROPERTIES_SUMMARY,
            body = DomainStrings.THEORY_PROPERTIES_BODY,
            formula = DomainStrings.THEORY_PROPERTIES_FORMULA,
            icon = TheoryIcon.SCIENCE
        ),
        TheoryItem(
            title = DomainStrings.THEORY_APP_TITLE,
            summary = DomainStrings.THEORY_APP_SUMMARY,
            body = DomainStrings.THEORY_APP_BODY,
            formula = DomainStrings.THEORY_APP_FORMULA,
            icon = TheoryIcon.FUNCTIONS
        )
    )
}
