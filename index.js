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
