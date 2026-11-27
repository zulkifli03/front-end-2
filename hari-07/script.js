const products = {
  buku: { title: "Buku Lapangan", description: "Buku kecil untuk mencatat hasil pengamatan." },
  teropong: { title: "Teropong Mini", description: "Teropong ringan untuk observasi bersama pendamping." },
};
const dialog = document.getElementById("product-dialog");
let lastTrigger;

for (const button of document.getElementsByClassName("detail-button")) {
  button.addEventListener("click", () => {
    const product = products[button.dataset.product];
    if (!product) return;
    lastTrigger = button;
    document.getElementById("dialog-title").textContent = product.title;
    document.getElementById("dialog-description").textContent = product.description;
    dialog.showModal();
  });
}

dialog.addEventListener("cancel", (event) => {
  event.preventDefault();
  dialog.close();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && dialog.open) dialog.close();
});
dialog.addEventListener("close", () => lastTrigger?.focus());
