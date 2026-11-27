const products = [
  { name: "Buku Lapangan", category: "catatan", price: 45000 },
  { name: "Pensil Warna", category: "catatan", price: 28000 },
  { name: "Teropong Mini", category: "pengamatan", price: 125000 },
  { name: "Botol Jelajah", category: "perlengkapan", price: 60000 },
  { name: "Kaca Pembesar", category: "pengamatan", price: 35000 },
];
const container = document.getElementById("products");
const currency = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 });

function renderProducts() {
  const query = document.getElementById("search").value.trim().toLocaleLowerCase("id");
  const category = document.getElementById("category").value;
  const sort = document.getElementById("sort").value;
  const visible = products
    .filter((product) => category === "semua" || product.category === category)
    .filter((product) => `${product.name} ${product.category}`.toLocaleLowerCase("id").includes(query));

  if (sort === "low") visible.sort((a, b) => a.price - b.price);
  if (sort === "high") visible.sort((a, b) => b.price - a.price);
  container.replaceChildren();
  document.getElementById("result-count").textContent = `${visible.length} produk ditemukan.`;

  if (visible.length === 0) {
    container.textContent = "Tidak ada produk yang cocok. Coba ubah pencarian atau kategori.";
    return;
  }
  for (const product of visible) {
    const card = document.createElement("article");
    card.className = "product-card";
    const heading = document.createElement("h3");
    const detail = document.createElement("p");
    heading.textContent = product.name;
    detail.textContent = `${product.category} · ${currency.format(product.price)}`;
    card.append(heading, detail);
    container.append(card);
  }
}

document.getElementById("search").addEventListener("input", renderProducts);
document.getElementById("category").addEventListener("change", renderProducts);
document.getElementById("sort").addEventListener("change", renderProducts);
renderProducts();
