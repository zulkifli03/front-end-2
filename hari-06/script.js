const slides = [
  { title: "Jurnal tanaman", description: "Amati bentuk dan urat daun di sekitar sekolah." },
  { title: "Peta pohon", description: "Catat lokasi pohon dan ciri yang mudah dikenali." },
  { title: "Cuaca hari ini", description: "Perhatikan perubahan awan dari tempat yang aman." },
];
let activeIndex = 0;
const slide = document.getElementById("slide");
const previous = document.getElementById("previous");
const next = document.getElementById("next");

function renderSlide() {
  const activeSlide = slides[activeIndex];
  const heading = document.createElement("h3");
  const description = document.createElement("p");
  heading.textContent = activeSlide.title;
  description.textContent = activeSlide.description;
  slide.replaceChildren(heading, description);
  document.getElementById("slide-count").textContent = `Slide ${activeIndex + 1} dari ${slides.length}`;
  previous.disabled = activeIndex === 0;
  next.disabled = activeIndex === slides.length - 1;
}

previous.addEventListener("click", () => {
  if (activeIndex > 0) activeIndex -= 1;
  renderSlide();
});

next.addEventListener("click", () => {
  if (activeIndex < slides.length - 1) activeIndex += 1;
  renderSlide();
});

renderSlide();
