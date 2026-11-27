const products = [
  { name: "Buku lapangan", category: "Catatan", price: 45000, inStock: true },
  { name: "Botol pakai ulang", category: "Perlengkapan", price: 60000, inStock: true },
  { name: "Teropong mini", category: "Pengamatan", price: 125000, inStock: false },
];
const catalog = document.getElementById("catalog");
const currency = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 });

for (const product of products) {
  const card = document.createElement("article");
  card.className = "product-card";
  const title = document.createElement("h3");
  const category = document.createElement("p");
  const price = document.createElement("p");
  const stock = document.createElement("p");
  title.textContent = product.name;
  category.textContent = product.category;
  price.textContent = currency.format(product.price);
  stock.textContent = product.inStock ? "Tersedia" : "Stok habis";
  stock.className = product.inStock ? "demo-success" : "demo-error";
  card.append(title, category, price, stock);
  catalog.append(card);
}

document.getElementById("catalog-count").textContent = `${products.length} produk dirender dari data JavaScript.`;
