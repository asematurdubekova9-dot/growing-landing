// 1. Данные о себе
const studentName = "Асема";
const description = "Учусь делать сайт";
const age = 18;
const city = "Бишкек";
let profession = "Студент 1 курса";
let isStudent = true;
let labNumber = 7;

// Данные для ЛР №7
let projectsCount = 5;
let experience = 8;

// Вывод информации о себе
document.querySelector("#studentname").textContent = studentName;
document.querySelector("#student-role").textContent = profession;
document.querySelector("#student-desc").textContent = description;
document.querySelector("#student-age").textContent = "Возраст: " + age;
document.querySelector("#student-city").textContent = "Город: " + city;
document.querySelector("#projectsCount").textContent = "Лабораторная №" + labNumber;

// Задание 1. Уровень разработчика
let level;

if (projectsCount < 0) {
    level = "Ошибка данных";
}
else if (projectsCount === 0) {
    level = "Нет проектов";
}
else if (projectsCount <= 2) {
    level = "Новичок";
}
else if (projectsCount <= 5) {
    level = "Начинающий разработчик";
}
else if (projectsCount <= 10) {
    level = "Продвинутый разработчик";
}
else {
    level = "Опытный разработчик";
}

let adultStatus;

if (age >= 18) {
    adultStatus = "Совершеннолетний";
}
else {
    adultStatus = "Несовершеннолетний";
}

let juniorStatus;

if (age >= 18 && experience >= 6 && projectsCount >= 3) {
    juniorStatus = "Может претендовать на Junior";
}
else {
    juniorStatus = "Пока не может претендовать на Junior";
}

document.querySelector("#res-projects-val").textContent = projectsCount;
document.querySelector("#res-exp-val").textContent = experience + " мес.";
document.querySelector("#res-age-val").textContent = age;
document.querySelector("#res-level").textContent = level;
document.querySelector("#res-junior").textContent = juniorStatus;

// Задание 2. Доступ и стоимость
let userRole = "student";
let isRegistered = true;
let basePrice = 10000;

let accessStatus;

if (!isRegistered) {
    accessStatus = "Не зарегистрирован";
}
else if (age < 18) {
    accessStatus = "Доступ запрещён по возрасту";
}
else if (userRole === "student" || userRole === "teacher") {
    accessStatus = "Доступ разрешён";
}
else {
    accessStatus = "Недостаточно прав";
}

let discountPercent = 0;

if (userRole === "student") {
    discountPercent = 30;
}
else if (userRole === "teacher") {
    discountPercent = 20;
}

let discountAmount = basePrice * discountPercent / 100;
let finalPrice = basePrice - discountAmount;

document.querySelector("#res-status-val").textContent = userRole;
document.querySelector("#res-reg-val").textContent = isRegistered ? "Да" : "Нет";
document.querySelector("#res-age-val2").textContent = age;
document.querySelector("#res-base-val").textContent = basePrice + " сом";
document.querySelector("#res-access").textContent = accessStatus;
document.querySelector("#res-discount").textContent = "Скидка: " + discountPercent + "%";
document.querySelector("#res-final-price").textContent = "Итог: " + finalPrice + " сом";

// Задание 3. Категория проекта
let projectType = document.querySelector("#projectType").value;

let categoryName;
let categoryDescription;
let categoryExample;

function updateCategory() {

    projectType = document.querySelector("#projectType").value;

    switch (projectType) {
        case "web":
            categoryName = "Веб-сайт";
            categoryDescription = "Разработка сайтов и веб-приложений";
            categoryExample = "Интернет-магазин";
            break;

        case "mobile":
            categoryName = "Мобильное приложение";
            categoryDescription = "Приложение для смартфонов";
            categoryExample = "Приложение доставки";
            break;

        case "game":
            categoryName = "Игра";
            categoryDescription = "Создание компьютерных игр";
            categoryExample = "2D-платформер";
            break;

        case "design":
            categoryName = "UX/UI дизайн";
            categoryDescription = "Создание макетов интерфейсов";
            categoryExample = "Макет в Figma";
            break;

        case "other":
            categoryName = "Другое";
            categoryDescription = "Собственный проект";
            categoryExample = "Авторская разработка";
            break;

        default:
            categoryName = "Категория не найдена";
            categoryDescription = "Неизвестная категория";
            categoryExample = "-";
    }

    document.querySelector("#res-cat-name").textContent = categoryName;
    document.querySelector("#res-cat-desc").textContent = categoryDescription;
    document.querySelector("#res-cat-example").textContent =
        "Пример: " + categoryExample;

    document.querySelector("#card-category").textContent = categoryName;
    document.querySelector("#card-desc").textContent = categoryDescription;
    document.querySelector("#card-example").textContent = categoryExample;
}

document.querySelector("#projectType").addEventListener("change", updateCategory);

updateCategory();

// Задание 4. Итоговая карточка

let projectStatus = projectsCount >= 3
    ? "Завершён"
    : "В разработке";

document.querySelector("#card-age").textContent = age;
document.querySelector("#card-projects").textContent = projectsCount;
document.querySelector("#card-experience").textContent =
    experience + " месяцев";

document.querySelector("#card-level-val").textContent = level;
document.querySelector("#card-junior").textContent = juniorStatus;

document.querySelector("#card-category").textContent =
    categoryName;

document.querySelector("#card-desc").textContent =
    categoryDescription;

document.querySelector("#card-example").textContent =
    categoryExample;

document.querySelector("#card-access").textContent =
    accessStatus;

document.querySelector("#card-base-price").textContent =
    basePrice + " сом";

document.querySelector("#card-discount").textContent =
    discountPercent + "%";

document.querySelector("#card-final-price").textContent =
    finalPrice + " сом";

document.querySelector("#card-project-status").textContent =
    projectStatus;

// Переключение темы

const themeBtn = document.querySelector("#theme-toggle");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");

    themeBtn.textContent = isDark ? "☀" : "☾";

    themeBtn.setAttribute(
        "aria-label",
        isDark ? "Включить светлую тему" : "Включить тёмную тему"
    );

    themeBtn.setAttribute("aria-pressed", String(isDark));
});

// Лабораторная №6

// Задание 1. Статистика

let finished = 3;
let newProjects = 2;
let totalProjects = finished + newProjects;

document.querySelector("#stat-finished").textContent =
    "Завершённые проекты: " + finished;

document.querySelector("#stat-new").textContent =
    "Новые проекты: " + newProjects;

document.querySelector("#stat-total").textContent =
    "Всего проектов: " + totalProjects;

document.querySelector("#stat-months").textContent =
    "Месяцев обучения: " + experience;


// Задание 2. Вычисления

let x = 10;
let y = 5;

document.querySelector("#stat-math").textContent =
    "Сложение: " + (x + y);

x += 5;

document.querySelector("#stat-assign").textContent =
    "После x += 5: " + x;

document.querySelector("#stat-convert").textContent =
    "Преобразование строки в число: " + Number("25");


// Задание 3. Работа со строками

let originalText = "Я изучаю";
let subject = "JavaScript";

document.querySelector("#original-text").textContent =
    "Исходный текст: " + originalText;

document.querySelector("#concat-sentence").textContent =
    originalText + " " + subject;

document.querySelector("#template-sentence").textContent =
    `Меня зовут ${studentName}. Я изучаю ${subject}.`;