package com.example.tangensmobile.domain

import com.example.tangensmobile.common.DomainStrings

enum class AngleUnit(val label: String, val symbol: String) {
    DEGREES(DomainStrings.UNIT_DEGREES_LABEL, DomainStrings.UNIT_DEGREES_SYMBOL),
    RADIANS(DomainStrings.UNIT_RADIANS_LABEL, DomainStrings.UNIT_RADIANS_SYMBOL)
}
