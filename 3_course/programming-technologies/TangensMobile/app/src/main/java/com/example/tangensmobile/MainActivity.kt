package com.example.tangensmobile

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import com.example.tangensmobile.ui.TangensApp
import com.example.tangensmobile.ui.theme.TangensMobileTheme

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContent {
            TangensMobileTheme {
                TangensApp()
            }
        }
    }
}
