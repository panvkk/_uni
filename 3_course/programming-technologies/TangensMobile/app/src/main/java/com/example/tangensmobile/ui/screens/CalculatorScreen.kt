package com.example.tangensmobile.ui.screens

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.expandVertically
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.shrinkVertically
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.selection.selectable
import androidx.compose.foundation.selection.selectableGroup
import androidx.compose.foundation.selection.toggleable
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.Calculate
import androidx.compose.material.icons.rounded.CheckCircle
import androidx.compose.material.icons.rounded.ErrorOutline
import androidx.compose.material.icons.rounded.Functions
import androidx.compose.material.icons.rounded.Info
import androidx.compose.material.icons.rounded.Refresh
import androidx.compose.material.icons.rounded.TouchApp
import androidx.compose.material3.Button
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.Checkbox
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.RadioButton
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalFocusManager
import androidx.compose.ui.res.dimensionResource
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.style.TextAlign
import androidx.lifecycle.viewmodel.compose.viewModel
import com.example.tangensmobile.R
import com.example.tangensmobile.common.Constants
import com.example.tangensmobile.domain.AngleUnit
import com.example.tangensmobile.domain.formatNumber
import com.example.tangensmobile.ui.components.rememberHorizontalSwipeModifier
import com.example.tangensmobile.ui.model.CalculationResult
import com.example.tangensmobile.ui.viewmodel.CalculatorViewModel

@Composable
fun CalculatorScreen(
    onSwipeLeft: () -> Unit,
    onSwipeRight: () -> Unit,
    viewModel: CalculatorViewModel = viewModel()
) {
    val uiState = viewModel.uiState
    val focusManager = LocalFocusManager.current
    val result = uiState.result
    val errorMessage = (result as? CalculationResult.Error)?.message

    val swipeModifier = rememberHorizontalSwipeModifier(
        onSwipeLeft = onSwipeLeft,
        onSwipeRight = onSwipeRight
    )

    fun calculate() {
        viewModel.calculate()
        focusManager.clearFocus()
    }

    fun reset() {
        viewModel.reset()
        focusManager.clearFocus()
    }

    Column(
        modifier = Modifier
            .fillMaxSize()
            .then(swipeModifier)
            .verticalScroll(rememberScrollState())
            .padding(
                horizontal = dimensionResource(R.dimen.screen_horizontal_padding),
                vertical = dimensionResource(R.dimen.screen_vertical_padding)
            ),
        verticalArrangement = Arrangement.spacedBy(dimensionResource(R.dimen.screen_spacing))
    ) {
        CalculatorHeader()

        Card(
            shape = RoundedCornerShape(dimensionResource(R.dimen.card_corner_radius)),
            colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surfaceContainerHigh),
            modifier = Modifier.fillMaxWidth()
        ) {
            Column(
                modifier = Modifier.padding(dimensionResource(R.dimen.card_padding)),
                verticalArrangement = Arrangement.spacedBy(dimensionResource(R.dimen.calculator_controls_spacing))
            ) {
                OutlinedTextField(
                    value = uiState.input,
                    onValueChange = viewModel::onInputChange,
                    label = { Text(stringResource(R.string.calculator_input_label)) },
                    placeholder = { Text(stringResource(R.string.calculator_input_placeholder)) },
                    leadingIcon = {
                        Icon(imageVector = Icons.Rounded.Functions, contentDescription = null)
                    },
                    trailingIcon = {
                        Text(
                            text = uiState.unit.symbol,
                            style = MaterialTheme.typography.titleMedium,
                            color = MaterialTheme.colorScheme.primary,
                            modifier = Modifier.padding(end = dimensionResource(R.dimen.input_trailing_padding))
                        )
                    },
                    isError = errorMessage != null,
                    supportingText = {
                        Text(
                            text = errorMessage ?: stringResource(R.string.calculator_domain_hint),
                            fontWeight = if (errorMessage != null) FontWeight.Medium else FontWeight.Normal
                        )
                    },
                    singleLine = true,
                    shape = RoundedCornerShape(dimensionResource(R.dimen.control_corner_radius)),
                    keyboardOptions = KeyboardOptions(
                        keyboardType = KeyboardType.Decimal,
                        imeAction = ImeAction.Done
                    ),
                    keyboardActions = KeyboardActions(
                        onDone = { calculate() }
                    ),
                    modifier = Modifier.fillMaxWidth()
                )

                Text(
                    text = stringResource(R.string.calculator_units_label),
                    style = MaterialTheme.typography.labelLarge,
                    color = MaterialTheme.colorScheme.onSurfaceVariant
                )

                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .selectableGroup(),
                    horizontalArrangement = Arrangement.spacedBy(dimensionResource(R.dimen.unit_options_spacing))
                ) {
                    AngleUnit.entries.forEach { option ->
                        UnitOption(
                            option = option,
                            selected = uiState.unit == option,
                            onClick = { viewModel.onUnitSelect(option) },
                            modifier = Modifier.weight(1f)
                        )
                    }
                }

                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    modifier = Modifier
                        .fillMaxWidth()
                        .clip(RoundedCornerShape(dimensionResource(R.dimen.toggle_corner_radius)))
                        .toggleable(
                            value = uiState.detailed,
                            role = Role.Checkbox,
                            onValueChange = viewModel::onDetailedChange
                        )
                        .padding(vertical = dimensionResource(R.dimen.toggle_vertical_padding))
                ) {
                    Checkbox(checked = uiState.detailed, onCheckedChange = null)
                    Spacer(Modifier.width(dimensionResource(R.dimen.toggle_content_spacing)))
                    Column {
                        Text(
                            text = stringResource(R.string.calculator_detailed_label),
                            style = MaterialTheme.typography.bodyLarge,
                            fontWeight = FontWeight.Medium
                        )
                        Text(
                            text = stringResource(R.string.calculator_detailed_hint),
                            style = MaterialTheme.typography.bodySmall,
                            color = MaterialTheme.colorScheme.onSurfaceVariant
                        )
                    }
                }

                Row(
                    horizontalArrangement = Arrangement.spacedBy(dimensionResource(R.dimen.button_row_spacing)),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Button(
                        onClick = { calculate() },
                        shape = RoundedCornerShape(dimensionResource(R.dimen.control_corner_radius)),
                        modifier = Modifier
                            .weight(1f)
                            .height(dimensionResource(R.dimen.button_height))
                    ) {
                        Icon(
                            imageVector = Icons.Rounded.Calculate,
                            contentDescription = null,
                            modifier = Modifier.size(dimensionResource(R.dimen.button_icon_size))
                        )
                        Spacer(Modifier.width(dimensionResource(R.dimen.button_icon_spacing)))
                        Text(
                            text = stringResource(R.string.calculator_calculate),
                            fontWeight = FontWeight.SemiBold
                        )
                    }

                    OutlinedButton(
                        onClick = { reset() },
                        shape = RoundedCornerShape(dimensionResource(R.dimen.control_corner_radius)),
                        modifier = Modifier.height(dimensionResource(R.dimen.button_height))
                    ) {
                        Icon(
                            imageVector = Icons.Rounded.Refresh,
                            contentDescription = null,
                            modifier = Modifier.size(dimensionResource(R.dimen.button_icon_size))
                        )
                        Spacer(Modifier.width(dimensionResource(R.dimen.button_icon_spacing)))
                        Text(text = stringResource(R.string.calculator_reset))
                    }
                }
            }
        }

        AnimatedVisibility(
            visible = result != null,
            enter = fadeIn() + expandVertically(),
            exit = fadeOut() + shrinkVertically()
        ) {
            when (val current = result) {
                is CalculationResult.Error -> ErrorResultCard(current.message)
                is CalculationResult.Success -> SuccessResultCard(current, uiState.detailed)
                null -> Unit
            }
        }

        DomainInfoCard()
    }
}

@Composable
private fun CalculatorHeader() {
    val colors = MaterialTheme.colorScheme
    Box(
        modifier = Modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(dimensionResource(R.dimen.header_corner_radius)))
            .background(colors.primary)
            .padding(dimensionResource(R.dimen.header_padding))
    ) {
        Column(verticalArrangement = Arrangement.spacedBy(dimensionResource(R.dimen.header_line_spacing))) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Box(
                    modifier = Modifier
                        .size(dimensionResource(R.dimen.header_icon_container_size))
                        .clip(CircleShape)
                        .background(Color.White.copy(alpha = Constants.ALPHA_HEADER_ICON_BG)),
                    contentAlignment = Alignment.Center
                ) {
                    Icon(
                        imageVector = Icons.Rounded.Functions,
                        contentDescription = null,
                        tint = colors.onPrimary
                    )
                }
                Spacer(Modifier.width(dimensionResource(R.dimen.header_icon_spacing)))
                Text(
                    text = stringResource(R.string.calculator_title),
                    style = MaterialTheme.typography.titleMedium,
                    color = colors.onPrimary
                )
            }
            Spacer(Modifier.height(dimensionResource(R.dimen.header_text_spacing)))
            Text(
                text = stringResource(R.string.calculator_formula),
                style = MaterialTheme.typography.displayMedium,
                fontWeight = FontWeight.Bold,
                color = colors.onPrimary
            )
            Text(
                text = stringResource(R.string.calculator_subtitle),
                style = MaterialTheme.typography.bodyMedium,
                color = colors.onPrimary.copy(alpha = Constants.ALPHA_SUBTITLE)
            )
            Spacer(Modifier.height(dimensionResource(R.dimen.header_text_spacing)))
            Row(verticalAlignment = Alignment.CenterVertically) {
                Icon(
                    imageVector = Icons.Rounded.TouchApp,
                    contentDescription = null,
                    tint = colors.onPrimary.copy(alpha = Constants.ALPHA_HINT_TEXT),
                    modifier = Modifier.size(dimensionResource(R.dimen.header_hint_icon_size))
                )
                Spacer(Modifier.width(dimensionResource(R.dimen.header_hint_spacing)))
                Text(
                    text = stringResource(R.string.calculator_swipe_hint),
                    style = MaterialTheme.typography.labelMedium,
                    color = colors.onPrimary.copy(alpha = Constants.ALPHA_HINT_TEXT)
                )
            }
        }
    }
}

@Composable
private fun UnitOption(
    option: AngleUnit,
    selected: Boolean,
    onClick: () -> Unit,
    modifier: Modifier = Modifier
) {
    val colors = MaterialTheme.colorScheme
    val borderColor by animateColorAsState(
        targetValue = if (selected) colors.primary else colors.outlineVariant,
        label = "unitBorder"
    )
    val containerColor by animateColorAsState(
        targetValue = if (selected) {
            colors.primaryContainer.copy(alpha = Constants.ALPHA_SELECTED_CONTAINER)
        } else {
            colors.surface
        },
        label = "unitContainer"
    )

    Row(
        verticalAlignment = Alignment.CenterVertically,
        modifier = modifier
            .clip(RoundedCornerShape(dimensionResource(R.dimen.control_corner_radius)))
            .background(containerColor)
            .border(
                dimensionResource(R.dimen.unit_border_width),
                borderColor,
                RoundedCornerShape(dimensionResource(R.dimen.control_corner_radius))
            )
            .selectable(selected = selected, role = Role.RadioButton, onClick = onClick)
            .padding(
                horizontal = dimensionResource(R.dimen.unit_option_horizontal_padding),
                vertical = dimensionResource(R.dimen.unit_option_vertical_padding)
            )
    ) {
        RadioButton(selected = selected, onClick = null)
        Spacer(Modifier.width(dimensionResource(R.dimen.unit_radio_spacing)))
        Column {
            Text(
                text = option.label,
                style = MaterialTheme.typography.bodyMedium,
                fontWeight = if (selected) FontWeight.SemiBold else FontWeight.Normal
            )
            Text(
                text = option.symbol,
                style = MaterialTheme.typography.labelSmall,
                color = colors.onSurfaceVariant
            )
        }
    }
}

@Composable
private fun ErrorResultCard(message: String) {
    val colors = MaterialTheme.colorScheme
    Card(
        shape = RoundedCornerShape(dimensionResource(R.dimen.card_corner_radius)),
        colors = CardDefaults.cardColors(containerColor = colors.errorContainer),
        modifier = Modifier.fillMaxWidth()
    ) {
        Row(
            verticalAlignment = Alignment.CenterVertically,
            modifier = Modifier.padding(dimensionResource(R.dimen.result_card_padding))
        ) {
            Icon(
                imageVector = Icons.Rounded.ErrorOutline,
                contentDescription = null,
                tint = colors.onErrorContainer,
                modifier = Modifier.size(dimensionResource(R.dimen.error_icon_size))
            )
            Spacer(Modifier.width(dimensionResource(R.dimen.error_icon_spacing)))
            Column {
                Text(
                    text = stringResource(R.string.calculator_error_title),
                    style = MaterialTheme.typography.titleSmall,
                    fontWeight = FontWeight.SemiBold,
                    color = colors.onErrorContainer
                )
                Spacer(Modifier.height(dimensionResource(R.dimen.text_line_spacing)))
                Text(
                    text = message,
                    style = MaterialTheme.typography.bodyMedium,
                    color = colors.onErrorContainer
                )
            }
        }
    }
}

@Composable
private fun SuccessResultCard(
    result: CalculationResult.Success,
    detailed: Boolean
) {
    val colors = MaterialTheme.colorScheme
    val angleLabel = when (result.unit) {
        AngleUnit.DEGREES -> stringResource(
            R.string.angle_degrees_format,
            formatNumber(result.value, Constants.ANGLE_DECIMALS)
        )
        AngleUnit.RADIANS -> stringResource(
            R.string.angle_radians_format,
            formatNumber(result.value, Constants.ANGLE_DECIMALS)
        )
    }
    val angleConversion = when (result.unit) {
        AngleUnit.DEGREES -> stringResource(
            R.string.angle_conversion_degrees_format,
            formatNumber(result.value, Constants.ANGLE_DECIMALS),
            formatNumber(result.radians, Constants.PRECISE_DECIMALS)
        )
        AngleUnit.RADIANS -> stringResource(
            R.string.angle_conversion_radians_format,
            formatNumber(result.value, Constants.PRECISE_DECIMALS),
            formatNumber(result.degrees, Constants.ANGLE_DECIMALS)
        )
    }

    Card(
        shape = RoundedCornerShape(dimensionResource(R.dimen.card_corner_radius)),
        colors = CardDefaults.cardColors(containerColor = colors.surfaceContainerHigh),
        modifier = Modifier.fillMaxWidth()
    ) {
        Column(
            modifier = Modifier.padding(dimensionResource(R.dimen.card_padding)),
            verticalArrangement = Arrangement.spacedBy(dimensionResource(R.dimen.result_row_spacing))
        ) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Icon(
                    imageVector = Icons.Rounded.CheckCircle,
                    contentDescription = null,
                    tint = colors.primary,
                    modifier = Modifier.size(dimensionResource(R.dimen.result_icon_size))
                )
                Spacer(Modifier.width(dimensionResource(R.dimen.result_icon_spacing)))
                Text(
                    text = stringResource(R.string.calculator_result_title),
                    style = MaterialTheme.typography.titleMedium,
                    fontWeight = FontWeight.SemiBold,
                    color = colors.onSurface
                )
            }

            Row(verticalAlignment = Alignment.Bottom) {
                Text(
                    text = stringResource(R.string.calculator_tg_expression, angleLabel),
                    style = MaterialTheme.typography.titleLarge,
                    color = colors.onSurfaceVariant,
                    modifier = Modifier.padding(bottom = dimensionResource(R.dimen.result_expression_bottom_padding))
                )
                Spacer(Modifier.width(dimensionResource(R.dimen.result_value_spacing)))
                Text(
                    text = formatNumber(result.tan, Constants.PRECISE_DECIMALS),
                    style = MaterialTheme.typography.displaySmall,
                    fontWeight = FontWeight.Bold,
                    color = colors.primary
                )
            }

            AnimatedVisibility(
                visible = detailed,
                enter = expandVertically() + fadeIn(),
                exit = shrinkVertically() + fadeOut()
            ) {
                Column(verticalArrangement = Arrangement.spacedBy(dimensionResource(R.dimen.result_row_spacing))) {
                    HorizontalDivider(color = colors.outlineVariant)
                    DetailRow(
                        label = stringResource(R.string.calculator_angle_detail),
                        value = angleConversion
                    )
                    DetailRow(
                        label = stringResource(R.string.calculator_sin_detail),
                        value = formatNumber(result.sin, Constants.PRECISE_DECIMALS)
                    )
                    DetailRow(
                        label = stringResource(R.string.calculator_cos_detail),
                        value = formatNumber(result.cos, Constants.PRECISE_DECIMALS)
                    )
                    DetailRow(
                        label = stringResource(R.string.calculator_tan_detail),
                        value = stringResource(
                            R.string.calculator_ratio_format,
                            formatNumber(result.sin, Constants.PRECISE_DECIMALS),
                            formatNumber(result.cos, Constants.PRECISE_DECIMALS)
                        )
                    )
                }
            }

            if (!detailed) {
                Text(
                    text = stringResource(R.string.calculator_detailed_off_hint),
                    style = MaterialTheme.typography.bodySmall,
                    color = colors.onSurfaceVariant
                )
            }
        }
    }
}

@Composable
private fun DetailRow(label: String, value: String) {
    val colors = MaterialTheme.colorScheme
    Row(
        modifier = Modifier.fillMaxWidth(),
        horizontalArrangement = Arrangement.spacedBy(dimensionResource(R.dimen.result_row_spacing)),
        verticalAlignment = Alignment.Top
    ) {
        Text(
            text = label,
            style = MaterialTheme.typography.bodyMedium,
            color = colors.onSurfaceVariant,
            modifier = Modifier.weight(1f)
        )
        Text(
            text = value,
            style = MaterialTheme.typography.bodyMedium,
            fontFamily = FontFamily.Monospace,
            fontWeight = FontWeight.Medium,
            color = colors.onSurface,
            textAlign = TextAlign.End,
            modifier = Modifier.weight(1f)
        )
    }
}

@Composable
private fun DomainInfoCard() {
    val colors = MaterialTheme.colorScheme
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(dimensionResource(R.dimen.info_corner_radius)))
            .background(colors.secondaryContainer.copy(alpha = Constants.ALPHA_TONAL_CONTAINER))
            .padding(dimensionResource(R.dimen.info_padding)),
        verticalAlignment = Alignment.Top
    ) {
        Icon(
            imageVector = Icons.Rounded.Info,
            contentDescription = null,
            tint = colors.secondary,
            modifier = Modifier.size(dimensionResource(R.dimen.result_icon_size))
        )
        Spacer(Modifier.width(dimensionResource(R.dimen.info_icon_spacing)))
        Column(verticalArrangement = Arrangement.spacedBy(dimensionResource(R.dimen.info_line_spacing))) {
            Text(
                text = stringResource(R.string.calculator_info_title),
                style = MaterialTheme.typography.titleSmall,
                fontWeight = FontWeight.SemiBold,
                color = colors.onSurface
            )
            Text(
                text = stringResource(R.string.calculator_info_body),
                style = MaterialTheme.typography.bodySmall,
                color = colors.onSurfaceVariant
            )
        }
    }
}
