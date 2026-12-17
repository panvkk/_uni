package com.example.tangensmobile.ui.model

import androidx.annotation.StringRes
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.MenuBook
import androidx.compose.material.icons.automirrored.rounded.ShowChart
import androidx.compose.material.icons.rounded.Calculate
import androidx.compose.ui.graphics.vector.ImageVector
import com.example.tangensmobile.R
import com.example.tangensmobile.common.Constants

enum class AppDestination(
    val route: String,
    @param:StringRes val labelRes: Int,
    val icon: ImageVector
) {
    Calculator(Constants.ROUTE_CALCULATOR, R.string.nav_calculator, Icons.Rounded.Calculate),
    Theory(Constants.ROUTE_THEORY, R.string.nav_theory, Icons.AutoMirrored.Rounded.MenuBook),
    Graph(Constants.ROUTE_GRAPH, R.string.nav_graph, Icons.AutoMirrored.Rounded.ShowChart)
}
