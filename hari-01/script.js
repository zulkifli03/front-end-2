const priceInput = document.getElementById("price");
const discountInput = document.getElementById("discount");
const result = document.getElementById("result");
const rupiah = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

function calculatePrice(price, discountPercent) {
  return price - (price * discountPercent / 100);
}

function renderPrice() {
  const rawPrice = priceInput.value.trim();
  const rawDiscount = discountInput.value.trim();
  const price = Number(rawPrice);
  const discount = Number(rawDiscount);

  if (rawPrice === "" || rawDiscount === "" || !Number.isFinite(price)
    || !Number.isFinite(discount) || price < 0 || discount < 0 || discount > 100) {
    result.textContent = "Masukkan harga positif dan diskon antara 0–100%.";
    result.className = "demo-output demo-error";
    return;
  }

  const finalPrice = calculatePrice(price, discount);
  result.textContent = `Hemat ${rupiah.format(price - finalPrice)} · Harga akhir ${rupiah.format(finalPrice)}`;
  result.className = "demo-output demo-success";
}

document.getElementById("calculate").addEventListener("click", renderPrice);
renderPrice();
