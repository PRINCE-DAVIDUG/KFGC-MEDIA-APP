
/* =================================
   PAGE NAVIGATION
================================= */

function showPage(pageId, button) {

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    const selectedPage = document.getElementById(pageId);

    if (!selectedPage) return;

    selectedPage.classList.add("active");

    document.querySelectorAll(".nav-item").forEach(item => {
        item.classList.remove("active");
    });

    if (button) {
        button.classList.add("active");
    } else {
        const navButton = document.querySelector(
            `.nav-item[onclick*="'${pageId}'"]`
        );

        if (navButton) navButton.classList.add("active");
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


/* =================================
   DARK / LIGHT THEME
================================= */

function toggleTheme() {

    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");

    localStorage.setItem(
        "kfgc_theme",
        isDark ? "dark" : "light"
    );

    updateAllPagesTheme();

    const icon = document.querySelector("#themeToggleBtn i");

    if (icon) {
        icon.className = isDark
            ? "fas fa-sun"
            : "fas fa-moon";
    }
}
    /* =========================
   SYNC THEME WITH ALL PAGES
========================= */

function updateAllPagesTheme() {

    const isDark = document.body.classList.contains("dark");

    const frames = document.querySelectorAll("iframe");

    frames.forEach(frame => {

        try {

            const frameBody = frame.contentDocument.body;

            if (!frameBody) return;

            frameBody.classList.toggle("dark", isDark);

            frame.contentDocument.documentElement
                .classList.toggle("dark", isDark);

        } catch (error) {

            console.log("Theme sync unavailable:", error);

        }

    });

}


/* APPLY THEME WHEN AN IFRAME LOADS */

document.querySelectorAll("iframe").forEach(frame => {

    frame.addEventListener("load", function() {

        updateAllPagesTheme();

    });

});


/* APPLY THEME WHEN APP OPENS */

window.addEventListener("load", function() {

    updateAllPagesTheme();

});
    
/* LOAD SAVED THEME */

(function() {

    const savedTheme = localStorage.getItem("kfgc_theme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark");
        document.getElementById("themeIcon").className = "fas fa-sun";
    }

})();


/* =================================
   AUTOMATIC GREETING
================================= */

function updateGreeting() {

    const hour = new Date().getHours();

    let greeting = "Good Evening";

    if (hour < 12) {
        greeting = "Good Morning";
    } else if (hour < 17) {
        greeting = "Good Afternoon";
    }

    document.getElementById("greeting").textContent =
        greeting + ", Welcome to KFGC!";
}

updateGreeting();

  
  function filterDiscover() {
    const input = document.getElementById("discoverSearch");
    const query = input.value.toLowerCase();

    document.querySelectorAll(".discover-card").forEach(card => {
        const name = card.dataset.name.toLowerCase();
        card.style.display = name.includes(query) ? "" : "none";
    });
        }
/* =========================
   KFGC SLIDER FUNCTIONALITY
========================= */

const kfgcSlider = document.getElementById("kfgcSlider");

let kfgcCurrentSlide = 0;
let kfgcSliderTimer;

const kfgcSlides = kfgcSlider
    ? kfgcSlider.querySelectorAll(".kfgc-slide")
    : [];

const kfgcDots = document.getElementById("kfgcSliderDots");


function updateKFGCDots() {

    if (!kfgcDots) return;

    kfgcDots.innerHTML = "";

    kfgcSlides.forEach((slide, index) => {

        const dot = document.createElement("span");

        if (index === kfgcCurrentSlide) {
            dot.classList.add("active");
        }

        kfgcDots.appendChild(dot);

    });

}


function goToKFGCSlide(index) {

    if (!kfgcSlider || !kfgcSlides.length) return;

    kfgcCurrentSlide =
        (index + kfgcSlides.length) % kfgcSlides.length;

    const slide = kfgcSlides[kfgcCurrentSlide];

    kfgcSlider.scrollTo({
        left: slide.offsetLeft - kfgcSlider.offsetLeft,
        behavior: "smooth"
    });

    updateKFGCDots();

}


function moveKFGCSlide(direction) {

    goToKFGCSlide(kfgcCurrentSlide + direction);

    restartKFGCAutoSlide();

}


function restartKFGCAutoSlide() {

    clearInterval(kfgcSliderTimer);

    kfgcSliderTimer = setInterval(() => {

        goToKFGCSlide(kfgcCurrentSlide + 1);

    }, 5000);

}


if (kfgcSlider && kfgcSlides.length) {

    updateKFGCDots();

    restartKFGCAutoSlide();

    kfgcSlider.addEventListener("touchstart", () => {
        clearInterval(kfgcSliderTimer);
    });

    kfgcSlider.addEventListener("touchend", () => {
        restartKFGCAutoSlide();
    });

}
