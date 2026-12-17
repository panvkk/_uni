package com.example.tangensmobile.ui.theme

import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Shapes
import androidx.compose.ui.graphics.Shape
import androidx.compose.ui.unit.dp

private val HeaderShape = RoundedCornerShape(28.dp)
private val TheoryCardShape = RoundedCornerShape(22.dp)
private val PillShape = RoundedCornerShape(percent = 50)

val AppShapes = Shapes(
    extraSmall = RoundedCornerShape(12.dp),
    small = RoundedCornerShape(14.dp),
    medium = RoundedCornerShape(16.dp),
    large = RoundedCornerShape(20.dp),
    extraLarge = RoundedCornerShape(24.dp)
)

val Shapes.header: Shape get() = HeaderShape
val Shapes.theoryCard: Shape get() = TheoryCardShape
val Shapes.pill: Shape get() = PillShape
val Shapes.circle: Shape get() = CircleShape
