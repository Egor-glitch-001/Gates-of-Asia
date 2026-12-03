const seasons = {
  spring: {
    img: "image/Besna.webp",
    title: "Весна 봄",
    dates: "Март — Май",
    desc: "Цветение персика в Гуйлине, сакура у храмов Пекина. Мягкий климат, меньше туристов — лучшее время для Великой стены.",
    color: "#f4a9c0",
  },
  summer: {
    img: "image/Leto.jpg",
    title: "Лето 여름",
    dates: "Июнь — Август",
    desc: "Сезон дождей на юге, жара на севере. Зато карстовые горы Чжанцзяцзе окутаны облаками — как в сказке.",
    color: "#3ecf8e",
  },
  autumn: {
    img: "image/Osen.jpg",
    title: "Осень 가을",
    dates: "Сентябрь — Ноябрь",
    desc: "Золотые гинкго у храмов, красные клёны на горе Хуашань. Пекин и Сиань — в лучшем свете.",
    color: "#e8991c",
  },
  winter: {
    img: "image/Zima.webp",
    title: "Зима 겨울",
    dates: "Декабрь — Февраль",
    desc: "Снежный Запретный город, Харбинский фестиваль льда, новогодние фонари по всей стране.",
    color: "#5ba3e0",
  },
};

const tabs = document.querySelectorAll(".season-tab");
const img = document.getElementById("seasonImg");
const title = document.getElementById("seasonTitle");
const dates = document.getElementById("seasonDates");
const desc = document.getElementById("seasonDesc");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const data = seasons[tab.dataset.season];

    img.src = data.img;
    title.textContent = data.title;
    dates.textContent = data.dates;
    desc.textContent = data.desc;
    title.style.color = data.color;
    dates.style.color = data.color;

    tabs.forEach((t) => {
      t.classList.remove("active");
      t.style.backgroundColor = "";
    });
    tab.classList.add("active");
    tab.style.backgroundColor = data.color;
  });
});

document.querySelector(".season-tab.active").style.backgroundColor =
  seasons.spring.color;
title.style.color = seasons.spring.color;
dates.style.color = seasons.spring.color;

// Мобильное бургер-меню
const burger = document.getElementById("burger");
const navMenu = document.getElementById("navMenu");

if (burger && navMenu) {
  burger.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    burger.setAttribute("aria-expanded", isOpen);
  });

  // закрывать меню после клика по ссылке (на мобильных)
  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
    });
  });
}