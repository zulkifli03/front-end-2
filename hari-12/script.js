const status = document.getElementById("request-status");
const container = document.getElementById("products");
const currency = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 });

async function loadProducts() {
  status.textContent = "Memuat katalog…";
  status.className = "demo-output";
  container.replaceChildren();

  try {
    const response = await fetch("products.json");
    if (!response.ok) throw new Error(`Request gagal (${response.status}).`);
    const products = await response.json();
    if (!Array.isArray(products)) throw new Error("Format data katalog tidak valid.");
    status.textContent = products.length ? `${products.length} produk berhasil dimuat.` : "Katalog belum memiliki produk.";

    for (const product of products) {
      if (typeof product.name !== "string" || typeof product.price !== "number") {
        throw new Error("Ada data produk yang formatnya tidak valid.");
      }
      const card = document.createElement("article");
      card.className = "product-card";
      const title = document.createElement("h3");
      const price = document.createElement("p");
      title.textContent = product.name;
      price.textContent = currency.format(product.price);
      card.append(title, price);
      container.append(card);
    }
  } catch (error) {
    console.error("Katalog gagal dimuat.", error);
    status.textContent = "Katalog gagal dimuat. Periksa server lokal dan coba lagi.";
    status.className = "demo-output demo-error";
    const retry = document.createElement("button");
    retry.type = "button";
    retry.textContent = "Coba lagi";
    retry.addEventListener("click", loadProducts);
    container.append(retry);
  }
}

document.getElementById("reload").addEventListener("click", loadProducts);
loadProducts();
