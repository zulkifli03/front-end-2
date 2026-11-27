const storageKeys = { theme: "front-end-demo-theme", saved: "front-end-demo-saved" };
const products = [
  { id: "journal", name: "Buku Lapangan" },
  { id: "bottle", name: "Botol Jelajah" },
];
const status = document.getElementById("storage-status");
let savedIds = [];

function readStorage(key, fallback) {
  try {
    const stored = localStorage.getItem(key);
    return stored === null ? fallback : JSON.parse(stored);
  } catch (error) {
    console.error(`Tidak dapat membaca ${key}.`, error);
    status.textContent = "Penyimpanan browser tidak dapat dibaca; perubahan hanya sementara.";
    status.className = "demo-output demo-error";
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    status.textContent = "Preferensi tersimpan di browser ini.";
    status.className = "demo-output demo-success";
  } catch (error) {
    console.error(`Tidak dapat menyimpan ${key}.`, error);
    status.textContent = "Penyimpanan tidak tersedia; perubahan hanya berlaku sampai halaman ditutup.";
    status.className = "demo-output demo-error";
  }
}

function render() {
  const catalog = document.getElementById("catalog");
  catalog.replaceChildren();
  for (const product of products) {
    const card = document.createElement("article");
    card.className = "product-card";
    const title = document.createElement("h3");
    title.textContent = product.name;
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.id = product.id;
    button.textContent = savedIds.includes(product.id) ? "Hapus simpanan" : "Simpan";
    card.append(title, button);
    catalog.append(card);
  }

  const savedList = document.getElementById("saved-items");
  savedList.replaceChildren();
  const chosen = products.filter((product) => savedIds.includes(product.id));
  if (chosen.length === 0) savedList.textContent = "Belum ada produk tersimpan.";
  for (const product of chosen) {
    const item = document.createElement("li");
    item.textContent = product.name;
    savedList.append(item);
  }
}

let darkMode = readStorage(storageKeys.theme, false) === true;
const storedIds = readStorage(storageKeys.saved, []);
if (Array.isArray(storedIds) && storedIds.every((id) => typeof id === "string")) {
  savedIds = storedIds.filter((id) => products.some((product) => product.id === id));
}
if (!status.textContent) status.textContent = "Preferensi dimuat dari browser ini.";

function applyTheme() {
  document.body.classList.toggle("shop-dark", darkMode);
  const button = document.getElementById("theme-toggle");
  button.setAttribute("aria-pressed", String(darkMode));
  button.textContent = darkMode ? "Aktifkan tema terang" : "Aktifkan tema gelap";
}

document.getElementById("theme-toggle").addEventListener("click", () => {
  darkMode = !darkMode;
  applyTheme();
  writeStorage(storageKeys.theme, darkMode);
});

document.getElementById("catalog").addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;
  const button = event.target.closest("button[data-id]");
  if (!button) return;
  const id = button.dataset.id;
  savedIds = savedIds.includes(id) ? savedIds.filter((item) => item !== id) : [...savedIds, id];
  writeStorage(storageKeys.saved, savedIds);
  render();
});

document.getElementById("clear").addEventListener("click", () => {
  darkMode = false;
  savedIds = [];
  applyTheme();
  try {
    localStorage.removeItem(storageKeys.theme);
    localStorage.removeItem(storageKeys.saved);
    status.textContent = "Preferensi latihan dihapus.";
    status.className = "demo-output demo-success";
  } catch (error) {
    console.error("Tidak dapat menghapus preferensi lokal.", error);
    status.textContent = "Browser tidak dapat menghapus data lokal.";
    status.className = "demo-output demo-error";
  }
  render();
});

applyTheme();
render();
