const slides = [...document.getElementsByClassName("lesson-slide")];
const dayButtons = [...document.getElementsByClassName("day-button")];
const previousButton = document.getElementById("previous-slide");
const nextButton = document.getElementById("next-slide");
const currentSlide = document.getElementById("current-slide");
const progress = document.getElementById("slide-progress");
let activeSlide = 0;

function showSlide(index) {
  activeSlide = Math.max(0, Math.min(index, slides.length - 1));
  slides.forEach((slide, slideIndex) => {
    slide.hidden = slideIndex !== activeSlide;
  });
  dayButtons.forEach((button, buttonIndex) => {
    const isActive = buttonIndex === activeSlide;
    button.setAttribute("aria-pressed", String(isActive));
  });
  previousButton.disabled = activeSlide === 0;
  nextButton.disabled = activeSlide === slides.length - 1;
  currentSlide.textContent = `${activeSlide + 1} / ${slides.length}`;
  progress.textContent = `Hari ${activeSlide + 1} dari ${slides.length}`;
}

dayButtons.forEach((button) => {
  button.addEventListener("click", () => showSlide(Number(button.dataset.day)));
});

previousButton.addEventListener("click", () => showSlide(activeSlide - 1));
nextButton.addEventListener("click", () => showSlide(activeSlide + 1));

document.addEventListener("keydown", (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key === "ArrowRight") showSlide(activeSlide + 1);
  if (event.key === "ArrowLeft") showSlide(activeSlide - 1);
});

document.getElementById("fullscreen").addEventListener("click", async () => {
  if (!document.fullscreenElement) {
    await document.documentElement.requestFullscreen();
    document.body.classList.add("is-presenting");
    return;
  }
  await document.exitFullscreen();
  document.body.classList.remove("is-presenting");
});

document.addEventListener("fullscreenchange", () => {
  const isFullscreen = Boolean(document.fullscreenElement);
  document.body.classList.toggle("is-presenting", isFullscreen);
  document.getElementById("fullscreen").textContent = isFullscreen ? "Keluar layar penuh" : "Layar penuh";
});

showSlide(0);
