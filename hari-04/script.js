const toggle = document.getElementById("menu-toggle");
const menu = document.getElementById("menu-links");
const status = document.getElementById("menu-status");

function setMenuOpen(isOpen) {
  menu.classList.toggle("is-open", isOpen);
  toggle.setAttribute("aria-expanded", String(isOpen));
  toggle.textContent = isOpen ? "Tutup menu" : "Buka menu";
  status.textContent = isOpen ? "Menu terbuka." : "Menu tertutup.";
}

toggle.addEventListener("click", () => {
  setMenuOpen(toggle.getAttribute("aria-expanded") !== "true");
});

menu.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) setMenuOpen(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenuOpen(false);
});
