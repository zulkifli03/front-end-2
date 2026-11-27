const form = document.getElementById("interest-form");
const nickname = document.getElementById("nickname");
const email = document.getElementById("email");
const activity = document.getElementById("activity");
const status = document.getElementById("form-status");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const fields = [nickname, email, activity];
  const invalidField = fields.find((field) => !field.value.trim() || !field.validity.valid);
  if (invalidField) {
    status.textContent = invalidField === email && email.value.trim()
      ? "Periksa format email latihan."
      : "Lengkapi semua pilihan yang wajib diisi.";
    status.className = "demo-output demo-error";
    invalidField.focus();
    return;
  }

  status.textContent = `Terima kasih, ${nickname.value.trim()}! Pilihan ${activity.value} tercatat di demo ini saja.`;
  status.className = "demo-output demo-success";
  form.reset();
  nickname.focus();
});
