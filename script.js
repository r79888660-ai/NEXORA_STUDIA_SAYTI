
const form = document.getElementById("orderForm");
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
const submitBtn = document.getElementById("submitBtn");
const formMessage = document.getElementById("formMessage");

const fields = [
  "fullname",
  "phone",
  "service",
  "description",
  "budget",
  "agreement"
];

const translations = {
  uz: {
    home: "Bosh sahifa",
    services: "Xizmatlar",
    technology: "Texnologiyalar",
    order: "Buyurtma",
    heading: "Kelajakni birgalikda yaratamiz.",
    heroText: "NEXORA Studio — AI video, professional dizayn, brending va zamonaviy veb-saytlar.",
    view: "Xizmatlarni ko‘rish",
    orderHeading: "Buyurtma berish",
    orderText: "Ma'lumotlarni to‘ldiring va buyurtmangizni yuboring.",
    name: "Ism va familiya",
    phone: "Telefon raqamingiz",
    service: "Xizmatni tanlang",
    description: "Buyurtma haqida batafsil",
    budget: "Budjetingiz",
    agreement: "Ma'lumotlarim to‘g‘riligini tasdiqlayman.",
    submit: "Buyurtmani yuborish",
    fill: "Ma'lumotlarni to‘ldiring",
    sending: "Yuborilmoqda...",
    success: "Buyurtmangiz muvaffaqiyatli yuborildi!",
    error: "Xatolik yuz berdi. Qayta urinib ko‘ring.",
    options: ["Xizmatni tanlang", "AI Video", "Logo va Brending", "Web sayt", "Online katalog", "Grafik dizayn", "Social Media dizayn", "Full Stack", "Python va AI"],
    budgets: ["Budjetni tanlang", "500 ming - 1 million", "1 - 3 million", "3 - 5 million", "5 milliondan yuqori"]
  },

  ru: {
    home: "Главная",
    services: "Услуги",
    technology: "Технологии",
    order: "Заказать",
    heading: "Создаём будущее вместе.",
    heroText: "NEXORA Studio — AI-видео, профессиональный дизайн, брендинг и современные сайты.",
    view: "Посмотреть услуги",
    orderHeading: "Оформить заказ",
    orderText: "Заполните данные и отправьте заказ.",
    name: "Имя и фамилия",
    phone: "Ваш номер телефона",
    service: "Выберите услугу",
    description: "Подробности заказа",
    budget: "Ваш бюджет",
    agreement: "Подтверждаю правильность моих данных.",
    submit: "Отправить заказ",
    fill: "Заполните данные",
    sending: "Отправка...",
    success: "Ваш заказ успешно отправлен!",
    error: "Произошла ошибка. Попробуйте снова.",
    options: ["Выберите услугу", "AI-видео", "Логотип и брендинг", "Веб-сайт", "Онлайн-каталог", "Графический дизайн", "Дизайн соцсетей", "Full Stack", "Python и AI"],
    budgets: ["Выберите бюджет", "500 тыс. - 1 млн", "1 - 3 млн", "3 - 5 млн", "Более 5 млн"]
  },

  en: {
    home: "Home",
    services: "Services",
    technology: "Technologies",
    order: "Order",
    heading: "Let's create the future together.",
    heroText: "NEXORA Studio — AI videos, professional design, branding and modern websites.",
    view: "Explore services",
    orderHeading: "Place an order",
    orderText: "Fill in your details and submit your order.",
    name: "Full name",
    phone: "Your phone number",
    service: "Select a service",
    description: "Order details",
    budget: "Your budget",
    agreement: "I confirm that my information is correct.",
    submit: "Submit order",
    fill: "Complete the form",
    sending: "Sending...",
    success: "Your order has been sent successfully!",
    error: "An error occurred. Please try again.",
    options: ["Select a service", "AI Video", "Logo and Branding", "Website", "Online Catalog", "Graphic Design", "Social Media Design", "Full Stack", "Python and AI"],
    budgets: ["Select your budget", "500K - 1M", "1 - 3M", "3 - 5M", "Over 5M"]
  }
};

let currentLanguage = "uz";

function updateProgress() {
  let completed = 0;

  fields.forEach(id => {
    const field = document.getElementById(id);

    if (field.type === "checkbox") {
      if (field.checked) completed++;
    } else if (field.value.trim() !== "") {
      completed++;
    }
  });

  const percent = Math.round((completed / fields.length) * 100);

  progressBar.style.width = percent + "%";
  progressText.textContent = percent + "%";

  const allValid = form.checkValidity();

  submitBtn.disabled = !allValid;

  submitBtn.textContent = allValid
    ? translations[currentLanguage].submit
    : `${translations[currentLanguage].fill} — ${percent}%`;
}

fields.forEach(id => {
  const field = document.getElementById(id);
  field.addEventListener("input", updateProgress);
  field.addEventListener("change", updateProgress);
});

document.getElementById("language").addEventListener("change", function () {
  currentLanguage = this.value;
  const t = translations[currentLanguage];

  document.querySelectorAll("nav a").forEach(link => {
    link.textContent = t[link.dataset.i18n];
  });

  document.querySelector(".hero h1").textContent = t.heading;
  document.querySelector(".hero-content > p:not(.tag)").textContent = t.heroText;
  document.querySelector(".main-btn").textContent = t.view;

  document.querySelector("#order h2").textContent = t.orderHeading;
  document.querySelector("#order .subtitle").textContent = t.orderText;

  const labelTexts = [
    t.name, t.phone, t.service, t.description, t.budget
  ];

  fields.slice(0, 5).forEach((id, index) => {
    document.querySelector(`label[for="${id}"]`).textContent =
      labelTexts[index];
  });

  document.querySelector(".agree").lastChild.textContent = " " + t.agreement;

  const serviceSelect = document.getElementById("service");
  [...serviceSelect.options].forEach((option, index) => {
    option.textContent = t.options[index];
  });

  const budgetSelect = document.getElementById("budget");
  [...budgetSelect.options].forEach((option, index) => {
    option.textContent = t.budgets[index];
  });

  updateProgress();
});

form.addEventListener("submit", async function (event) {
  event.preventDefault();

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = translations[currentLanguage].sending;
  formMessage.textContent = "";

  const data = new FormData(form);

  try {
    const response = await fetch("telegram.php", {
      method: "POST",
      body: data
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message || "Server error");
    }

    formMessage.textContent = translations[currentLanguage].success;
    formMessage.style.color = "#00d9ff";

    form.reset();
    updateProgress();

  } catch (error) {
    formMessage.textContent = translations[currentLanguage].error;
    formMessage.style.color = "#ff6868";
    submitBtn.disabled = false;
    updateProgress();
  }
});

updateProgress();
