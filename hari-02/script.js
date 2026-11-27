const subtotalInput = document.getElementById("subtotal");
const promoInput = document.getElementById("promo");
const message = document.getElementById("promo-message");
const totalOutput = document.getElementById("checkout-total");
const rupiah = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 });

function getDiscount(subtotal, code) {
  if (code === "JELAJAH10" && subtotal >= 100000) return subtotal * 0.1;
  if (code === "HEMAT20" && subtotal >= 200000) return 20000;
  return 0;
}

function getShipping(subtotal) {
  return subtotal >= 150000 ? 0 : 12000;
}

document.getElementById("checkout").addEventListener("click", () => {
  const rawSubtotal = subtotalInput.value.trim();
  const subtotal = Number(rawSubtotal);
  if (!rawSubtotal || !Number.isFinite(subtotal) || subtotal < 0) {
    message.textContent = "Masukkan subtotal yang valid.";
    message.className = "demo-output demo-error";
    totalOutput.textContent = "";
    return;
  }

  const code = promoInput.value.trim().toUpperCase();
  const discount = getDiscount(subtotal, code);
  const shipping = getShipping(subtotal);
  message.textContent = discount > 0
    ? `Promo ${code} aktif: potongan ${rupiah.format(discount)}.`
    : code ? `Kode ${code} tidak berlaku untuk subtotal ini.` : "Tidak ada kode promo.";
  message.className = `demo-output ${discount > 0 ? "demo-success" : ""}`;
  totalOutput.textContent = `Subtotal ${rupiah.format(subtotal)} − diskon ${rupiah.format(discount)} + ongkir ${rupiah.format(shipping)} = ${rupiah.format(subtotal - discount + shipping)}`;
});

document.getElementById("checkout").click();
