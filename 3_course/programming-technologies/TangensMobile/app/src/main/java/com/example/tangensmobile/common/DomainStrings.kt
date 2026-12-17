package com.example.tangensmobile.common

object DomainStrings {
    const val UNIT_DEGREES_LABEL = "Градусы"
    const val UNIT_DEGREES_SYMBOL = "°"
    const val UNIT_RADIANS_LABEL = "Радианы"
    const val UNIT_RADIANS_SYMBOL = "рад"

    const val EMPTY_INPUT_ERROR = "Введите значение угла"
    const val INVALID_NUMBER_ERROR = "Некорректное число. Введите, например, 45 или 0,5"
    const val NON_POSITIVE_ERROR = "Недопустимое значение: угол должен быть строго больше нуля"
    const val DIVISION_BY_ZERO_ERROR = "Операция недопустима: cos(90°) = 0 — деление на ноль"
    const val DEGREES_OUT_OF_RANGE_ERROR = "Угол вне области определения: 0° < x < 90°"
    const val RADIANS_OUT_OF_RANGE_ERROR = "Угол вне области определения: 0 < x < π/2 рад"
    const val ZERO_COS_ERROR = "Операция недопустима: cos(x) = 0 — деление на ноль"
    const val NOT_AVAILABLE = "—"

    const val THEORY_DEFINITION_TITLE = "Определение"
    const val THEORY_DEFINITION_SUMMARY = "Отношение катетов"
    const val THEORY_DEFINITION_BODY =
        "Тангенс острого угла прямоугольного треугольника — это отношение противолежащего катета к прилежащему. Если известны синус и косинус угла, то тангенс получается их делением."
    const val THEORY_DEFINITION_FORMULA = "tg α = a / b = sin α / cos α"

    const val THEORY_DOMAIN_TITLE = "Область определения"
    const val THEORY_DOMAIN_SUMMARY = "Когда tg существует"
    const val THEORY_DOMAIN_BODY =
        "Тангенс определён для всех углов, кроме тех, при которых косинус равен нулю, то есть кроме 90° + 180°·k. В этом приложении удобно работать в первой четверти: 0° < x < 90° (0 < x < π/2 рад) — здесь тангенс положителен и неограниченно растёт при приближении к 90°."
    const val THEORY_DOMAIN_FORMULA = "x ≠ 90° + 180° · k,  k ∈ ℤ"

    const val THEORY_ZERO_TITLE = "Почему деление на ноль?"
    const val THEORY_ZERO_SUMMARY = "Причина запрета 90°"
    const val THEORY_ZERO_BODY =
        "При x = 90° косинус равен нулю, а tg x = sin x / cos x превращается в деление на ноль. Поэтому калькулятор при вводе 90° (или π/2 рад) выводит сообщение о недопустимости операции, а на графике в этой точке проходит вертикальная асимптота."
    const val THEORY_ZERO_FORMULA = "cos 90° = 0  ⇒  tg 90° не существует"

    const val THEORY_TABLE_TITLE = "Таблица значений"
    const val THEORY_TABLE_SUMMARY = "Частые углы"
    const val THEORY_TABLE_BODY =
        "Значения тангенса для самых частых углов полезно помнить наизусть. Справа от 45° функция растёт быстрее, чем слева: tg 60° уже больше 1,7, а при приближении к 90° слева тангенс неограниченно увеличивается."
    const val THEORY_TABLE_FORMULA = "tg 30° = 1/√3 ≈ 0,577\ntg 45° = 1\ntg 60° = √3 ≈ 1,732"

    const val THEORY_PROPERTIES_TITLE = "Свойства функции"
    const val THEORY_PROPERTIES_SUMMARY = "Нечётность и период"
    const val THEORY_PROPERTIES_BODY =
        "Тангенс — нечётная функция: tg(−x) = −tg(x), и периодическая с периодом 180° (π рад): tg(x + 180°) = tg(x). Поэтому всю картину поведения функции можно увидеть на одном интервале (−90°; 90°)."
    const val THEORY_PROPERTIES_FORMULA = "tg(−x) = −tg(x),  tg(x + 180°) = tg(x)"

    const val THEORY_APP_TITLE = "Как считает приложение"
    const val THEORY_APP_SUMMARY = "От ввода до результата"
    const val THEORY_APP_BODY =
        "Введённое значение проверяется на корректность и допустимость. Если выбран режим градусов, угол переводится в радианы, затем вычисляются sin x, cos x и их отношение. В поле ввода можно использовать точку или запятую как разделитель дробной части."
    const val THEORY_APP_FORMULA = "1° = π / 180 рад"
}
