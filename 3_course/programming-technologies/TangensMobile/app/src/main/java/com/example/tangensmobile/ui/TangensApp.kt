package com.example.tangensmobile.ui

import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.slideInHorizontally
import androidx.compose.animation.slideOutHorizontally
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.imePadding
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.NavigationBar
import androidx.compose.material3.NavigationBarItem
import androidx.compose.material3.NavigationBarItemDefaults
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.font.FontWeight
import androidx.navigation.NavGraph.Companion.findStartDestination
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.currentBackStackEntryAsState
import androidx.navigation.compose.rememberNavController
import com.example.tangensmobile.common.Constants
import com.example.tangensmobile.ui.model.AppDestination
import com.example.tangensmobile.ui.screens.CalculatorScreen
import com.example.tangensmobile.ui.screens.GraphScreen
import com.example.tangensmobile.ui.screens.TheoryScreen

@Composable
fun TangensApp() {
    val navController = rememberNavController()
    val backStackEntry by navController.currentBackStackEntryAsState()
    val currentRoute = backStackEntry?.destination?.route ?: AppDestination.Calculator.route

    fun navigateTo(destination: AppDestination) {
        if (destination.route == currentRoute) return
        navController.navigate(destination.route) {
            popUpTo(navController.graph.findStartDestination().id) { saveState = true }
            launchSingleTop = true
            restoreState = true
        }
    }

    val screenOrder: Map<String, Int> = mapOf(
        AppDestination.Calculator.route to 1,
        AppDestination.Theory.route to 2,
        AppDestination.Graph.route to 3
    )

    Scaffold(
        containerColor = MaterialTheme.colorScheme.background,
        bottomBar = {
            NavigationBar(
                containerColor = MaterialTheme.colorScheme.surfaceContainer,
                modifier = Modifier.navigationBarsPadding()
            ) {
                AppDestination.entries.forEach { destination ->
                    val selected = destination.route == currentRoute
                    NavigationBarItem(
                        selected = selected,
                        onClick = { navigateTo(destination) },
                        icon = {
                            Icon(
                                imageVector = destination.icon,
                                contentDescription = stringResource(destination.labelRes)
                            )
                        },
                        label = {
                            Text(
                                text = stringResource(destination.labelRes),
                                fontWeight = if (selected) FontWeight.SemiBold else FontWeight.Normal
                            )
                        },
                        colors = NavigationBarItemDefaults.colors(
                            selectedIconColor = MaterialTheme.colorScheme.onPrimaryContainer,
                            selectedTextColor = MaterialTheme.colorScheme.primary,
                            indicatorColor = MaterialTheme.colorScheme.primaryContainer,
                            unselectedIconColor = MaterialTheme.colorScheme.onSurfaceVariant,
                            unselectedTextColor = MaterialTheme.colorScheme.onSurfaceVariant
                        )
                    )
                }
            }
        }
    ) { innerPadding ->
        NavHost(
            navController = navController,
            startDestination = AppDestination.Calculator.route,
            modifier = Modifier
                .fillMaxSize()
                .padding(innerPadding),
            enterTransition = {
                val from = screenOrder[initialState.destination.route] ?: 0
                val to = screenOrder[targetState.destination.route] ?: 0
                if(to > from) {
                    slideInHorizontally(
                        initialOffsetX = { it },
                        animationSpec = tween(Constants.NAV_ENTER_FADE_MS)
                    ) + fadeIn(animationSpec = tween(Constants.NAV_ENTER_FADE_MS) )
                } else {
                    slideInHorizontally(
                        initialOffsetX = { -it },
                        animationSpec = tween(Constants.NAV_ENTER_FADE_MS)
                    )+ fadeIn(animationSpec = tween(Constants.NAV_ENTER_FADE_MS) )
                }
            },
            exitTransition = {
                val from = screenOrder[initialState.destination.route] ?: 0
                val to = screenOrder[targetState.destination.route] ?: 0
                if(to > from) {
                    slideOutHorizontally(
                        targetOffsetX = { -it },
                        animationSpec = tween(Constants.NAV_ENTER_FADE_MS)
                    )+ fadeOut(animationSpec = tween(Constants.NAV_ENTER_FADE_MS) )
                } else {
                    slideOutHorizontally(
                        targetOffsetX = { it },
                        animationSpec = tween(Constants.NAV_ENTER_FADE_MS)
                    ) + fadeOut(animationSpec = tween(Constants.NAV_ENTER_FADE_MS) )
                }
            }
        ) {
            composable(AppDestination.Calculator.route) {
                CalculatorScreen(
                    onSwipeLeft = { navigateTo(AppDestination.Theory) },
                    onSwipeRight = {}
                )
            }
            composable(AppDestination.Theory.route) {
                TheoryScreen(
                    onSwipeLeft = { navigateTo(AppDestination.Graph) },
                    onSwipeRight = { navigateTo(AppDestination.Calculator) }
                )
            }
            composable(AppDestination.Graph.route) {
                GraphScreen(
                    onSwipeLeft = {},
                    onSwipeRight = { navigateTo(AppDestination.Theory) }
                )
            }
        }
    }
}
