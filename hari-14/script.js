const products = [
  { id: "journal", name: "Buku Lapangan", category: "catatan", price: 45000, detail: "Buku kecil untuk mencatat hasil pengamatan." },
  { id: "bottle", name: "Botol Jelajah", category: "perlengkapan", price: 60000, detail: "Botol minum pakai ulang untuk kegiatan luar ruang." },
  { id: "lens", name: "Kaca Pembesar", category: "pengamatan", price: 35000, detail: "Alat bantu melihat detail objek dengan aman." },
];
const featuredItems = [
  { title: "Amati lebih dekat", text: "Perlengkapan sederhana untuk pertanyaan besar." },
  { title: "Catat perubahan", text: "Jurnal membantu temuan kecil tetap diingat." },
  { title: "Jelajah bersama", text: "Belajar mengamati alam di sekitar kita." },
];
const cart = new Map();
let activeSlide = 0;
let lastTrigger;
const currency = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 });

function renderSlide() {
  const item = featuredItems[activeSlide];
  const title = document.createElement("h2");
  const text = document.createElement("p");
  title.textContent = item.title;
  text.textContent = item.text;
  document.getElementById("featured").replaceChildren(title, text);
  document.getElementById("slide-count").textContent = `${activeSlide + 1} / ${featuredItems.length}`;
  document.getElementById("previous").disabled = activeSlide === 0;
  document.getElementById("next").disabled = activeSlide === featuredItems.length - 1;
}

function renderProducts() {
  const query = document.getElementById("search").value.trim().toLocaleLowerCase("id");
  const category = document.getElementById("category").value;
  const matches = products
    .filter((product) => category === "semua" || product.category === category)
    .filter((product) => `${product.name} ${product.category}`.toLocaleLowerCase("id").includes(query));
  const container = document.getElementById("products");
  container.replaceChildren();
  document.getElementById("result-count").textContent = `${matches.length} produk ditemukan.`;

  if (matches.length === 0) {
    container.textContent = "Tidak ada produk yang cocok.";
    return;
  }
  for (const product of matches) {
    const card = document.createElement("article");
    card.className = "product-card";
    const title = document.createElement("h3");
    const price = document.createElement("p");
    title.textContent = product.name;
    price.textContent = currency.format(product.price);
    const detail = document.createElement("button");
    detail.type = "button";
    detail.dataset.detail = product.id;
    detail.textContent = "Detail";
    const add = document.createElement("button");
    add.type = "button";
    add.dataset.add = product.id;
    add.textContent = "Tambah ke keranjang";
    card.append(title, price, detail, add);
    container.append(card);
  }
}

function renderCart() {
  const cartElement = document.getElementById("cart");
  cartElement.replaceChildren();
  let quantity = 0;
  let total = 0;
  for (const [id, count] of cart) {
    const product = products.find((item) => item.id === id);
    quantity += count;
    total += product.price * count;
    const row = document.createElement("p");
    row.textContent = `${product.name} × ${count} `;
    const remove = document.createElement("button");
    remove.type = "button";
    remove.dataset.remove = id;
    remove.textContent = "Hapus";
    row.append(remove);
    cartElement.append(row);
  }
  if (cart.size === 0) cartElement.textContent = "Keranjang masih kosong.";
  document.getElementById("nav-count").textContent = String(quantity);
  document.getElementById("subtotal").textContent = `Subtotal: ${currency.format(total)}`;
}

document.getElementById("menu-toggle").addEventListener("click", (event) => {
  const button = event.currentTarget;
  const open = button.getAttribute("aria-expanded") !== "true";
  button.setAttribute("aria-expanded", String(open));
  button.textContent = open ? "Tutup menu" : "Buka menu";
  document.getElementById("menu-links").classList.toggle("is-open", open);
});

document.getElementById("menu-links").addEventListener("click", (event) => {
  if (!(event.target instanceof HTMLAnchorElement)) return;
  const button = document.getElementById("menu-toggle");
  button.setAttribute("aria-expanded", "false");
  button.textContent = "Buka menu";
  document.getElementById("menu-links").classList.remove("is-open");
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && document.getElementById("detail-dialog").open) {
    document.getElementById("detail-dialog").close();
  }
  if (event.key !== "Escape") return;
  const button = document.getElementById("menu-toggle");
  button.setAttribute("aria-expanded", "false");
  button.textContent = "Buka menu";
  document.getElementById("menu-links").classList.remove("is-open");
});

document.getElementById("previous").addEventListener("click", () => {
  if (activeSlide > 0) activeSlide -= 1;
  renderSlide();
});
document.getElementById("next").addEventListener("click", () => {
  if (activeSlide < featuredItems.length - 1) activeSlide += 1;
  renderSlide();
});
document.getElementById("search").addEventListener("input", renderProducts);
document.getElementById("category").addEventListener("change", renderProducts);

document.getElementById("products").addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;
  const detailButton = event.target.closest("button[data-detail]");
  const addButton = event.target.closest("button[data-add]");
  if (detailButton) {
    const product = products.find((item) => item.id === detailButton.dataset.detail);
    if (!product) return;
    lastTrigger = detailButton;
    document.getElementById("dialog-title").textContent = product.name;
    document.getElementById("dialog-description").textContent = product.detail;
    document.getElementById("detail-dialog").showModal();
  }
  if (addButton) {
    const id = addButton.dataset.add;
    cart.set(id, (cart.get(id) || 0) + 1);
    renderCart();
    document.getElementById("app-status").textContent = "Produk ditambahkan ke keranjang.";
  }
});

document.getElementById("detail-dialog").addEventListener("close", () => {
  if (lastTrigger) lastTrigger.focus();
});
document.getElementById("detail-dialog").addEventListener("cancel", (event) => {
  event.preventDefault();
  document.getElementById("detail-dialog").close();
});

document.getElementById("cart").addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;
  const button = event.target.closest("button[data-remove]");
  if (!button) return;
  cart.delete(button.dataset.remove);
  renderCart();
});

renderSlide();
renderProducts();
renderCart();
