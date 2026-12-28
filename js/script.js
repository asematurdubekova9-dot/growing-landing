
//8лаб
const developer = {
    name: "Асема",
    position: "Frontend Developer",
    age: 18,
    projectCount: 3,
    monthsLearning: 6,
    isAvailable: true
}; 

console.log(developer.name);
console.log(developer.position);

console.log(typeof developer.name);         
console.log(typeof developer.age);          
console.log(typeof developer.projectCount); 
console.log(typeof developer.isAvailable);  

developer.contacts = {
    email: "asem@gmail.com",
    phone: "+996 708089908",
    city: "Бишкек"
};

console.log(developer.contacts.email);
console.log(developer.contacts.phone);
console.log(developer.contacts.city);

console.log(developer["name"]);
console.log(developer["contacts"]["city"]);

console.log(developer.position);

developer["position"] = "JavaScript Developer";
developer["projectCount"] = developer["projectCount"] + 1;
developer["monthsLearning"] = developer["monthsLearning"] + 2;

console.log(developer.position);
console.log(developer.projectCount);
console.log(developer.monthsLearning);

developer.status = "Учусь и работаю";
developer.contacts["telegram"] = "@student_demo";

console.log(developer.status);
console.log(developer.contacts.telegram);

console.log("name" in developer);     
console.log("portfolioUrl" in developer); 
console.log("contacts" in developer);     
console.log("email" in developer.contacts); 

developer.middleName = undefined;
developer.contacts.telegram = null;

console.log("middleName" in developer);     
console.log("telegram" in developer.contacts); 
console.log(developer.middleName === developer.contacts.telegram); 

developer.tempNote = "Временные данные";
delete developer.tempNote;

console.log("tempNote" in developer); 
console.log(developer.tempNote);      

const devNameElem = document.querySelector("#developer-name");
if (devNameElem) {
    devNameElem.textContent = "Привет! Я " + developer.name;
}

const devPositionElem = document.querySelector("#developer-position");
if (devPositionElem) {
    devPositionElem.textContent = developer.position;
}

const devCityElem = document.querySelector("#developer-city");
if (devCityElem) {
    devCityElem.textContent = "Город: " + developer.contacts.city;
}

const devEmailElem = document.querySelector("#developer-email");
if (devEmailElem) {
    devEmailElem.textContent = "Email: " + developer.contacts.email;
}

const statProjects = document.querySelector("#stat-projects");
if (statProjects) {
    statProjects.textContent = developer.projectCount;
}

const statExperience = document.querySelector("#stat-experience");
if (statExperience) {
    statExperience.textContent = developer.monthsLearning;
}

const availabilityElem = document.querySelector("#developer-availability");
if (availabilityElem) {
    if (developer.isAvailable === true) {
        availabilityElem.textContent = "Открыт к новым проектам";
    } else {
        availabilityElem.textContent = "Сейчас не принимаю проекты";
    }
}
 


// ЛАБОРАТОРНАЯ №9

// Массив навыков
developer.skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "Git",
    "Figma"
];
console.log(developer.skills);

// Индексы
console.log(developer.skills[0]);
console.log(developer.skills[2]);
console.log(developer.skills[developer.skills.length - 1]);

// Замена элемента
const oldSkill = developer.skills[2];

developer.skills[2] = "TypeScript";

console.log(oldSkill);
console.log(developer.skills[2]);

developer.skills[2] = "JavaScript";

// length
console.log(developer.skills.length);

const skillsCount = document.querySelector("#stat-skills");

if (skillsCount) {
    skillsCount.textContent = developer.skills.length;
}

// push()
const newLength = developer.skills.push("React");

console.log(newLength);
console.log(developer.skills[developer.skills.length - 1]);

// pop()
const removedSkill = developer.skills.pop();

console.log(removedSkill);

if (skillsCount) {
    skillsCount.textContent = developer.skills.length;
}

// for
for (let i = 0; i < developer.skills.length; i++) {
    console.log(i, developer.skills[i]);
}

// while
let i = 0;

while (i < developer.skills.length) {
    console.log(developer.skills[i]);
    i++;
}

// for...of
for (const skill of developer.skills) {
    console.log(skill);
}

// Вывод навыков
const skillsList = document.querySelector("#skills-list");

for (let i = 0; i < developer.skills.length; i++) {

    const skill = document.createElement("span");

    skill.textContent = developer.skills[i];

    skillsList.appendChild(skill);
}

// УСЛУГИ

developer.services = [
    {
        icon: "◈",
        title: "Лендинги",
        description: "Современные одностраничные сайты с понятной структурой.",
        value: "landing"
    },
    {
        icon: "▦",
        title: "Адаптивная вёрстка",
        description: "Аккуратные интерфейсы для телефона, планшета и компьютера.",
        value: "design"
    },
    {
        icon: "⌘",
        title: "Интерактивность",
        description: "Кнопки, формы и динамические элементы — скоро на JavaScript.",
        value: "app"
    }
];

// Проверка
console.log(developer.services[0].title);
console.log(developer.services.length);
 
// Четвертая карточка
developer.services.push({
    icon: "⚙",
    title: "Веб-приложения",
    description: "Разработка интерактивных веб-приложений.",
    value: "app"
});

// Контейнер услуг
const servicesList = document.querySelector("#services-list");

if (servicesList) {

    for (let i = 0; i < developer.services.length; i++) {

        const service = developer.services[i];

        const card = document.createElement("article");
        card.classList.add("service-card");

        const icon = document.createElement("span");
        icon.classList.add("service-icon");
        icon.textContent = service.icon;

        const number = document.createElement("span");
        number.classList.add("card-number");
        number.textContent = String(i + 1).padStart(2, "0");

        const title = document.createElement("h3");
        title.textContent = service.title;

        const description = document.createElement("p");
        description.textContent = service.description;

        const arrow = document.createElement("span");
        arrow.classList.add("card-arrow");
        arrow.textContent = "↗";

        card.appendChild(icon);
        card.appendChild(number);
        card.appendChild(title);
        card.appendChild(description);
        card.appendChild(arrow);

        servicesList.appendChild(card);
    }
}


// 10 лаба

function sayHello() {
    console.log("Привет, Growing Landing!");
}

sayHello();
sayHello();

function greet(name) {
    console.log("Привет, " + name + "!");
}

greet("Айбек");
greet("Алина");

function calculateTotal(price, quantity) {
    return price * quantity;
}

const total = calculateTotal(500, 3);
console.log(total);

function calculateDiscount(price, percent) {
    return price - (price * percent) / 100;
}

const finalPrice = calculateDiscount(1000, 15);
console.log(finalPrice);

function printNumber() {
    console.log(10);
}

function returnNumber() {
    return 10;
}

const a = printNumber();
const b = returnNumber();

console.log(a);
console.log(b);

function getDeveloperInfo() {
    const info = "Разработчик: " + developer.name;
    return info;
}

console.log(getDeveloperInfo());

const getProjectCount = function () {
    return developer.projectCount;
};

console.log(getProjectCount());

const getExperience = () => developer.monthsLearning;

console.log(getExperience());

const uuu = "JavaScript";

function first() {
    return uuu;
}

const second = function () {
    return uuu;
};

const third = () => uuu;

console.log(first(), second(), third());

function showSkills(skills) {
    for (let i = 0; i < skills.length; i++) {
        console.log(skills[i]);
    }
}

showSkills(developer.skills);

function createSkillTag(skill) {
    const span = document.createElement("span");

    span.classList.add("skill");
    span.textContent = skill;

    return span;
}

function renderSkills(skills) {
    const skillsList = document.querySelector("#skills-list");

    skillsList.replaceChildren();

    for (let i = 0; i < skills.length; i++) {
        skillsList.appendChild(createSkillTag(skills[i]));
    }
}

function createServiceCard(service, index) {
    const card = document.createElement("article");
    card.classList.add("service-card");

    const iconEl = document.createElement("span");
    iconEl.classList.add("service-icon");
    iconEl.textContent = service.icon;

    const numberEl = document.createElement("span");
    numberEl.classList.add("card-number");
    numberEl.textContent = String(index + 1).padStart(2, "0");

    const titleEl = document.createElement("h3");
    titleEl.textContent = service.title;

    const descEl = document.createElement("p");
    descEl.textContent = service.description;

    const arrowEl = document.createElement("span");
    arrowEl.classList.add("card-arrow");
    arrowEl.textContent = "↗";

    card.appendChild(iconEl);
    card.appendChild(numberEl);
    card.appendChild(titleEl);
    card.appendChild(descEl);
    card.appendChild(arrowEl);
    
    const orderBtn = document.createElement("button");

orderBtn.type = "button";

orderBtn.classList.add("order-btn");

orderBtn.textContent = "Заказать";

orderBtn.dataset.service = service.value;

card.appendChild(orderBtn);
    return card;
}

function renderServices(services) {
    const servicesList = document.querySelector("#services-list");

    servicesList.replaceChildren();

    for (let i = 0; i < services.length; i++) {
        servicesList.appendChild(createServiceCard(services[i], i));
    }
}

renderSkills(developer.skills);
renderServices(developer.services);

developer.services[3].title = "Веб-приложения под ключ";

renderServices(developer.services);


//11лаб

const themeBtn = document.querySelector("#theme-toggle");

themeBtn.disabled = false;

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");

    themeBtn.textContent = isDark ? "☀" : "☾";

    themeBtn.setAttribute(
        "aria-label",
        isDark ? "Включить светлую тему" : "Включить тёмную тему"
    );

    themeBtn.setAttribute(
        "aria-pressed",
        isDark
    );
});

// FAQ

const faqButtons = document.querySelectorAll(".faq-question");

for (const button of faqButtons) {

    button.disabled = false;

    button.addEventListener("click", () => {

        const currentItem = button.closest(".faq-item");
        const isActive = currentItem.classList.contains("active");

        for (const item of document.querySelectorAll(".faq-item")) {
            item.classList.remove("active");

            const btn = item.querySelector(".faq-question");
            btn.setAttribute("aria-expanded", "false");

            const icon = btn.querySelector("span");
            if (icon) {
                icon.textContent = "＋";
            }
        }

        if (!isActive) {
            currentItem.classList.add("active");

            button.setAttribute("aria-expanded", "true");

            const icon = button.querySelector("span");
            if (icon) {
                icon.textContent = "－";
            }
        }
    });
}

const reviews = [
    {
        text: "Аккуратный адаптивный сайт и приятный интерфейс. Отличная учебная работа!",
        author: "Алина М.",
        rating: 5
    },

    {
        text: "Хорошая структура проекта и качественная вёрстка.",
        author: "Игорь П.",
        rating: 4
    },

    {
        text: "С каждым этапом сайт становится всё интереснее и функциональнее.",
        author: "Мария К.",
        rating: 5
    }
];

let currentIndex = 0;

const reviewText = document.querySelector("#review-text");
const reviewAuthor = document.querySelector("#review-author");
const reviewCounter = document.querySelector("#review-counter");
const reviewStars = document.querySelector(".review-stars");

function renderSlide() {

    const review = reviews[currentIndex];

    reviewText.textContent = review.text;
    reviewAuthor.textContent = review.author;

    reviewStars.textContent =
        "★".repeat(review.rating) +
        "☆".repeat(5 - review.rating);

    reviewCounter.textContent =
        String(currentIndex + 1).padStart(2, "0") +
        " / " +
        String(reviews.length).padStart(2, "0");
}

function nextSlide() {
    currentIndex = (currentIndex + 1) % reviews.length;
    renderSlide();
}

function prevSlide() {
    currentIndex =
        (currentIndex - 1 + reviews.length) %
        reviews.length;

    renderSlide();
}

const nextBtn = document.querySelector("#next-review");
const prevBtn = document.querySelector("#prev-review");

nextBtn.disabled = false;
prevBtn.disabled = false;

nextBtn.addEventListener("click", nextSlide);
prevBtn.addEventListener("click", prevSlide);

renderSlide();

//12лаб

const projects = [
    {
        id: 1,
        title: "Creative Landing",
        description: "Современный лендинг для бизнеса.",
        category: "landing",
        technologies: ["HTML", "CSS"],
        rating: 5,
        year: 2026,
        image: "images/project1.png"
    },

    {
        id: 2,
        title: "Travel Landing",
        description: "Сайт туристической компании.",
        category: "landing",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 4,
        year: 2025,
        image: "images/project2.png"
    },

    {
        id: 3,
        title: "Portfolio Site",
        description: "Персональное портфолио.",
        category: "landing",
        technologies: ["HTML", "CSS"],
        rating: 5,
        year: 2026,
        image: "images/project3.png"
    },

    {
        id: 4,
        title: "Agency Landing",
        description: "Лендинг веб-студии.",
        category: "landing",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 4,
        year: 2024,
        image: "images/project4.png"
    },

    {
        id: 5,
        title: "Tech Store",
        description: "Интернет-магазин техники.",
        category: "shop",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 5,
        year: 2026,
        image: "images/project5.png"
    },

    {
        id: 6,
        title: "Fashion Shop",
        description: "Магазин одежды.",
        category: "shop",
        technologies: ["HTML", "CSS"],
        rating: 4,
        year: 2025,
        image: "images/project6.png"
    },

    {
        id: 7,
        title: "Book Store",
        description: "Продажа книг онлайн.",
        category: "shop",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 5,
        year: 2024,
        image: "images/project7.png"
    },

    {
        id: 8,
        title: "Food Shop",
        description: "Интернет-магазин продуктов.",
        category: "shop",
        technologies: ["HTML", "CSS"],
        rating: 4,
        year: 2023,
        image: "images/project8.png"
    },

    {
        id: 9,
        title: "Weather App",
        description: "Приложение погоды.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 5,
        year: 2026,
        image: "images/project9.png"
    },

    {
        id: 10,
        title: "Task Manager",
        description: "Планировщик задач.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript", "React"],
        rating: 5,
        year: 2025,
        image: "images/project10.png"
    },

    {
        id: 11,
        title: "Finance App",
        description: "Учет личных финансов.",
        category: "app",
        technologies: ["HTML", "CSS", "React"],
        rating: 4,
        year: 2026,
        image: "images/project11.png"
    },

    {
        id: 12,
        title: "Notes App",
        description: "Онлайн заметки.",
        category: "app",
        technologies: ["HTML", "CSS", "JavaScript"],
        rating: 5,
        year: 2024,
        image: "images/project12.png"
    }
];

// Лабораторная №13. Поиск проектов

let query = "";

function searchProjects(projects, query = "") {

    query = query.trim().toLowerCase();

    return projects.filter(project =>

        project.title.toLowerCase().includes(query) ||

        project.description.toLowerCase().includes(query) ||

        project.technologies.some(tech =>
            tech.toLowerCase().includes(query)
        )
    );
}

function createProjectCard(project) {

    const card = document.createElement("article");
    card.classList.add("project-card");

    const image = document.createElement("img");
    image.classList.add("project-image");
    image.src = project.image;
    image.alt = project.title;

    const info = document.createElement("div");
    info.classList.add("project-info");

    const title = document.createElement("h3");
    title.textContent = project.title;

    const description = document.createElement("p");
    description.textContent = project.description;

    const tags = document.createElement("div");
    tags.classList.add("project-tags");

    project.technologies.forEach(tech => {

        const tag = document.createElement("span");

        tag.classList.add("project-tag");

        tag.textContent = tech;

        tags.appendChild(tag);
    });

    const rating = document.createElement("div");
    rating.classList.add("project-rating");
    rating.textContent =
        "⭐ " + project.rating + "/5";

    const year = document.createElement("p");
    year.textContent =
        "Год: " + project.year;

    info.appendChild(title);
    info.appendChild(description);
    info.appendChild(tags);
    info.appendChild(rating);
    info.appendChild(year);

    card.appendChild(image);
    card.appendChild(info);

    return card;
}

let limit = 4;

function renderProjects(projects, limit = 4) {

    const container =
        document.querySelector("#projects-list");

    container.textContent = "";

    projects
        .slice(0, limit)
        .forEach(project => {

            const card =
                createProjectCard(project);

            container.appendChild(card);
        });
}

function updateCounter(count) {

    const counter =
        document.querySelector("#count");

    counter.textContent =
        "Найдено: " +
        count +
        " | Показано: " +
        Math.min(count, limit);
}

renderProjects(projects, limit);

updateCounter(projects.length);

function sortProjects(projects, sortBy = "default") {

    const sorted = [...projects];

    switch (sortBy) {

        case "title-asc":
            sorted.sort((a, b) =>
                a.title.localeCompare(b.title)
            );
            break;

        case "title-desc":
            sorted.sort((a, b) =>
                b.title.localeCompare(a.title)
            );
            break;

        case "rating":
            sorted.sort((a, b) =>
                b.rating - a.rating
            );
            break;

        case "year":
            sorted.sort((a, b) =>
                b.year - a.year
            );
            break;
    }

    return sorted;
}

const sortSelect = document.querySelector("#sort");
const showMoreBtn =
    document.querySelector("#show-more");

let currentCategory = "all";
let currentTechnology = "all";

function filterProjects(projects, category = "all") {

    if (category === "all") {
        return projects;
    }

    return projects.filter(project =>
        project.category === category
    );
}

function filterByTechnology(projects, technology = "all") {

    if (technology === "all") {
        return projects;
    }

    return projects.filter(project =>
        project.technologies.includes(technology)
    );
}

function updateProjects() {

    let result = searchProjects(projects, query);

    result = filterProjects(result, currentCategory);

    result = filterByTechnology(result, currentTechnology);

    result = sortProjects(result, sortSelect.value);

    renderProjects(result, limit);

    updateCounter(result.length);

    updateShowMoreButton(result);

    updateEmptyState(result);
}

function updateShowMoreButton(projects) {

    if (limit >= projects.length) {
        showMoreBtn.style.display = "none";
    } else {
        showMoreBtn.style.display = "block";
    }
}

function updateEmptyState(projects) {

    const emptyState = document.querySelector("#empty-state");

    if (projects.length === 0) {
        emptyState.classList.remove("hidden");
    } else {
        emptyState.classList.add("hidden");
    }
}

const categoryButtons =
    document.querySelectorAll(".category");

for (const button of categoryButtons) {

    button.addEventListener("click", () => {

        currentCategory =
            button.dataset.category;

        limit = 4;

        for (const btn of categoryButtons) {
            btn.classList.remove("active");
        }

        button.classList.add("active");

        updateProjects();
    });
}

const techSelect =
    document.querySelector("#tech");

techSelect.addEventListener("change", () => {

    currentTechnology =
        techSelect.value;

    limit = 4;

    updateProjects();
});

sortSelect.addEventListener("change", () => {
    
    limit = 4;

    updateProjects();
});

updateProjects();



showMoreBtn.addEventListener("click", () => {

    limit += 4;

    updateProjects();
});

const searchInput = document.querySelector("#project-search");

const clearSearch = document.querySelector("#clear-search");

searchInput.addEventListener("input", () => {

    query = searchInput.value;

    limit = 4;

    updateProjects();
});

clearSearch.addEventListener("click", () => {

    searchInput.value = "";

    query = "";

    limit = 4;

    updateProjects();
});

// ЛР №13. Получение данных формы

const contactForm = document.querySelector("#contact-form");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

const a = validateName();
const b = validateEmail();
const c = validatePhone();
const d = validateService();
const e = validateMessage();
const f = validateAgreement();

console.log("Результаты проверок:", a, b, c, d, e, f);

if (!(a && b && c && d && e && f)) {
    return;
}

    const isNameValid = validateName();

    const isEmailValid = validateEmail();

    const isPhoneValid = validatePhone();

    if (!(isNameValid && isEmailValid && isPhoneValid)) {
        return;
    }

    const formData = new FormData(contactForm);

    const data = Object.fromEntries(formData);

    console.log("Данные формы:", data);
});

// Проверка имени

const nameRe = /^[\p{L}]+(?:[ -][\p{L}]+)*$/u;

const nameInput = document.querySelector("#contact-name");

const nameError = document.querySelector("#name-error");

// Задание 9. Проверка Email

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const emailInput = document.querySelector("#contact-email");

const emailError = document.querySelector("#email-error");

// Задание 10. Проверка телефона

const phoneRe = /^\+996\d{9}$/;

const phoneInput = document.querySelector("#contact-phone");

const phoneError = document.querySelector("#phone-error");

function showResult(input, error, message) {

    error.textContent = message;

    input.classList.toggle("invalid", message !== "");

    input.classList.toggle("valid", message === "");

    input.setAttribute("aria-invalid", String(message !== ""));

    return message === "";
}

function validateName() {

    const name = nameInput.value.trim();

    if (name.length < 2 || name.length > 50) {

        return showResult(
            nameInput,
            nameError,
            "Имя должно содержать от 2 до 50 символов"
        );
    }

    if (!nameRe.test(name)) {

        return showResult(
            nameInput,
            nameError,
            "Разрешены только буквы, пробел и дефис"
        );
    }

    return showResult(nameInput, nameError, "");
}

function validateEmail() {

    const email = emailInput.value.trim();

    const valid = emailRe.test(email);

    return showResult(
        emailInput,
        emailError,
        valid ? "" : "Введите корректный email"
    );
}

function validatePhone() {

    const phone = phoneInput.value.trim().replace(/[\s()-]/g, "");

    const valid = phoneRe.test(phone);

    return showResult(
        phoneInput,
        phoneError,
        valid ? "" : "Введите номер в формате +996 и 9 цифр"
    );
}

// Задание 11. Маска телефона

// Задание 11. Маска телефона

phoneInput.addEventListener("input", () => {

    let digits = phoneInput.value.replace(/\D/g, "");

    if (digits.startsWith("996")) {
        digits = digits.slice(3);
    }

    digits = digits.slice(0, 9);

    let result = digits.length > 0 ? "+996" : "";

    if (digits.length > 0) {
        result += " " + digits.slice(0, 3);
    }

    if (digits.length > 3) {
        result += " " + digits.slice(3, 6);
    }

    if (digits.length > 6) {
        result += " " + digits.slice(6, 9);
    }

    phoneInput.value = result;
});

// Задание 12. Проверка остальных полей

const serviceSelect = document.querySelector("#service");
const serviceError = document.querySelector("#service-error");

const messageInput = document.querySelector("#contact-message");
const messageError = document.querySelector("#message-error");

const agreementInput = document.querySelector("#agreement");
const agreementError = document.querySelector("#agreement-error");

const messageCount = document.querySelector("#message-count");

function validateService() {

    const service = serviceSelect.value;

    return showResult(
        serviceSelect,
        serviceError,
        service === "" ? "Выберите услугу" : ""
    );
}

function validateMessage() {

    const message = messageInput.value.trim();

    if (message.length < 10 || message.length > 500) {

        return showResult(
            messageInput,
            messageError,
            "Сообщение должно содержать от 10 до 500 символов"
        );
    }

    return showResult(messageInput, messageError, "");
}

function validateAgreement() {

    const valid = agreementInput.checked;

    return showResult(
        agreementInput,
        agreementError,
        valid ? "" : "Необходимо согласие с правилами"
    );
}

messageInput.addEventListener("input", () => {

    messageCount.textContent = messageInput.value.length;

});

// Задание 14. Связь услуг с формой

const orderButtons = document.querySelectorAll(".order-btn");

for (const button of orderButtons) {

    button.addEventListener("click", () => {

        const service = button.dataset.service;

        serviceSelect.value = service;
        validateService();

        contactForm.scrollIntoView({
            behavior: "smooth"
        });

        nameInput.focus({
            preventScroll: true
        });
    });
}