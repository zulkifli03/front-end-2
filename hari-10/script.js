const products = [
  { id: "journal", name: "Buku Lapangan", price: 45000 },
  { id: "bottle", name: "Botol Jelajah", price: 60000 },
  { id: "lens", name: "Kaca Pembesar", price: 35000 },
];
let cart = [];
let wishlist = [];
const currency = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 });

function render() {
  const catalog = document.getElementById("catalog");
  catalog.replaceChildren();
  for (const product of products) {
    const card = document.createElement("article");
    card.className = "product-card";
    const title = document.createElement("h3");
    title.textContent = product.name;
    const price = document.createElement("p");
    price.textContent = currency.format(product.price);
    const add = document.createElement("button");
    add.type = "button";
    add.dataset.add = product.id;
    add.textContent = "Tambah ke keranjang";
    const favorite = document.createElement("button");
    favorite.type = "button";
    favorite.dataset.favorite = product.id;
    favorite.setAttribute("aria-pressed", String(wishlist.includes(product.id)));
    favorite.textContent = wishlist.includes(product.id) ? "Hapus dari wishlist" : "Simpan ke wishlist";
    card.append(title, price, add, favorite);
    catalog.append(card);
  }

  const cartContainer = document.getElementById("cart");
  cartContainer.replaceChildren();
  const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => {
    const product = products.find((candidate) => candidate.id === item.id);
    return sum + product.price * item.quantity;
  }, 0);
  document.getElementById("cart-count").textContent = `(${totalQuantity} item)`;
  document.getElementById("subtotal").textContent = `Subtotal: ${currency.format(totalPrice)}`;
  if (cart.length === 0) cartContainer.textContent = "Keranjang masih kosong.";

  for (const item of cart) {
    const product = products.find((candidate) => candidate.id === item.id);
    const row = document.createElement("p");
    row.textContent = `${product.name} × ${item.quantity} `;
    const remove = document.createElement("button");
    remove.type = "button";
    remove.dataset.remove = item.id;
    remove.textContent = "Hapus";
    row.append(remove);
    cartContainer.append(row);
  }

  const wishListElement = document.getElementById("wishlist");
  wishListElement.replaceChildren();
  for (const id of wishlist) {
    const product = products.find((candidate) => candidate.id === id);
    const item = document.createElement("li");
    item.textContent = product.name;
    wishListElement.append(item);
  }
  if (wishlist.length === 0) wishListElement.textContent = "Belum ada produk tersimpan.";
}

document.getElementById("catalog").addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;
  const addButton = event.target.closest("button[data-add]");
  const favoriteButton = event.target.closest("button[data-favorite]");
  if (addButton) {
    const item = cart.find((entry) => entry.id === addButton.dataset.add);
    if (item) item.quantity += 1;
    else cart.push({ id: addButton.dataset.add, quantity: 1 });
  }
  if (favoriteButton) {
    const id = favoriteButton.dataset.favorite;
    wishlist = wishlist.includes(id) ? wishlist.filter((item) => item !== id) : [...wishlist, id];
  }
  render();
});

document.getElementById("cart").addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;
  const button = event.target.closest("button[data-remove]");
  if (!button) return;
  cart = cart.filter((item) => item.id !== button.dataset.remove);
  render();
});

render();
