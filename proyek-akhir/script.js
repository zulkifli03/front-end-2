const storageKey = "klub-jelajah.entries.v1";
const form = document.getElementById("entry-form");
const titleInput = document.getElementById("entry-title");
const categoryInput = document.getElementById("entry-category");
const locationInput = document.getElementById("entry-location");
const noteInput = document.getElementById("entry-note");
const searchInput = document.getElementById("search");
const categoryFilter = document.getElementById("category-filter");
const entryList = document.getElementById("entry-list");
const entryCount = document.getElementById("entry-count");
const statusMessage = document.getElementById("storage-status");
const activities = [
  { title: "Jurnal tanaman sekolah", description: "Amati satu tanaman dan gambar bentuk daunnya." },
  { title: "Peta pohon", description: "Catat lokasi pohon serta ciri yang membantu mengenalinya." },
  { title: "Galeri awan", description: "Amati bentuk awan dan ceritakan perubahan yang terlihat." },
];
let activeActivity = 0;
let activityTrigger;

if (!form || !titleInput || !categoryInput || !locationInput || !noteInput
  || !searchInput || !categoryFilter || !entryList || !entryCount || !statusMessage) {
  throw new Error("Elemen aplikasi Jurnal Jelajah tidak ditemukan. Periksa id pada index.html.");
}

let storageReady = true;
let entries = loadEntries();

function renderActivity() {
  const activity = activities[activeActivity];
  const heading = document.createElement("h3");
  const description = document.createElement("p");
  heading.textContent = activity.title;
  description.textContent = activity.description;
  document.getElementById("activity-slide").replaceChildren(heading, description);
  document.getElementById("activity-position").textContent = `${activeActivity + 1} dari ${activities.length}`;
  document.getElementById("activity-previous").disabled = activeActivity === 0;
  document.getElementById("activity-next").disabled = activeActivity === activities.length - 1;
}

document.getElementById("site-menu-toggle").addEventListener("click", (event) => {
  const button = event.currentTarget;
  const isOpen = button.getAttribute("aria-expanded") !== "true";
  button.setAttribute("aria-expanded", String(isOpen));
  button.textContent = isOpen ? "Tutup menu" : "Buka menu";
  document.getElementById("site-menu").classList.toggle("is-open", isOpen);
});

document.getElementById("site-menu").addEventListener("click", (event) => {
  if (!(event.target instanceof HTMLAnchorElement)) return;
  const button = document.getElementById("site-menu-toggle");
  button.setAttribute("aria-expanded", "false");
  button.textContent = "Buka menu";
  document.getElementById("site-menu").classList.remove("is-open");
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && document.getElementById("activity-dialog").open) {
    document.getElementById("activity-dialog").close();
  }
  if (event.key !== "Escape") return;
  const button = document.getElementById("site-menu-toggle");
  button.setAttribute("aria-expanded", "false");
  button.textContent = "Buka menu";
  document.getElementById("site-menu").classList.remove("is-open");
});

document.getElementById("activity-previous").addEventListener("click", () => {
  if (activeActivity > 0) activeActivity -= 1;
  renderActivity();
});
document.getElementById("activity-next").addEventListener("click", () => {
  if (activeActivity < activities.length - 1) activeActivity += 1;
  renderActivity();
});

document.getElementById("activity-detail").addEventListener("click", (event) => {
  activityTrigger = event.currentTarget;
  const activity = activities[activeActivity];
  document.getElementById("activity-dialog-title").textContent = activity.title;
  document.getElementById("activity-dialog-copy").textContent = `${activity.description} Kegiatan ini adalah contoh untuk belajar interaksi JavaScript.`;
  document.getElementById("activity-dialog").showModal();
});
document.getElementById("activity-dialog").addEventListener("close", () => {
  if (activityTrigger) activityTrigger.focus();
});
document.getElementById("activity-dialog").addEventListener("cancel", (event) => {
  event.preventDefault();
  document.getElementById("activity-dialog").close();
});

function showStatus(message, isError = false) {
  statusMessage.textContent = message;
  statusMessage.classList.toggle("status--error", isError);
}

function loadEntries() {
  try {
    const savedValue = localStorage.getItem(storageKey);
    if (savedValue === null) return [];

    const parsedValue = JSON.parse(savedValue);
    if (!Array.isArray(parsedValue)) {
      throw new Error("Data jurnal tersimpan bukan berbentuk daftar.");
    }

    const validEntries = parsedValue.filter((entry) => (
      entry
      && typeof entry.id === "string"
      && typeof entry.title === "string"
      && typeof entry.category === "string"
      && typeof entry.location === "string"
      && typeof entry.note === "string"
      && typeof entry.createdAt === "string"
    ));

    if (validEntries.length !== parsedValue.length) {
      throw new Error("Sebagian data jurnal tersimpan memiliki format yang tidak dikenal.");
    }
    return validEntries;
  } catch (error) {
    console.error("Jurnal Jelajah gagal membaca data lokal:", error);
    storageReady = false;
    showStatus("Data lokal tidak dapat dibaca. Catatan baru hanya tersedia sampai halaman ditutup.", true);
    return [];
  }
}

function saveEntries() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(entries));
    storageReady = true;
    showStatus("Perubahan tersimpan di browser ini.");
  } catch (error) {
    console.error("Jurnal Jelajah gagal menyimpan data lokal:", error);
    storageReady = false;
    showStatus("Penyimpanan browser tidak tersedia. Perubahan hanya ada sampai halaman ditutup.", true);
  }
}

function createEntryCard(entry) {
  const article = document.createElement("article");
  article.className = "entry-card";

  const top = document.createElement("div");
  top.className = "entry-card__top";

  const content = document.createElement("div");
  const title = document.createElement("h3");
  title.textContent = entry.title;
  const meta = document.createElement("p");
  const date = new Date(entry.createdAt);
  const readableDate = Number.isNaN(date.getTime())
    ? "Tanggal tidak diketahui"
    : date.toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
  meta.className = "entry-meta";
  meta.textContent = `${entry.category} · ${entry.location} · ${readableDate}`;
  content.append(title, meta);

  const deleteButton = document.createElement("button");
  deleteButton.className = "delete-button";
  deleteButton.type = "button";
  deleteButton.dataset.entryId = entry.id;
  deleteButton.textContent = "Hapus";
  deleteButton.setAttribute("aria-label", `Hapus catatan ${entry.title}`);
  top.append(content, deleteButton);
  article.append(top);

  if (entry.note) {
    const note = document.createElement("p");
    note.className = "entry-note";
    note.textContent = entry.note;
    article.append(note);
  }

  return article;
}

function renderEntries() {
  const query = searchInput.value.trim().toLocaleLowerCase("id");
  const selectedCategory = categoryFilter.value;
  const visibleEntries = entries
    .filter((entry) => selectedCategory === "semua" || entry.category === selectedCategory)
    .filter((entry) => (
      `${entry.title} ${entry.location} ${entry.note}`.toLocaleLowerCase("id").includes(query)
    ))
    .sort((first, second) => second.createdAt.localeCompare(first.createdAt));

  entryList.replaceChildren();
  entryCount.textContent = `${entries.length} catatan`;

  if (visibleEntries.length === 0) {
    const emptyState = document.createElement("div");
    emptyState.className = "empty-state";
    const message = document.createElement("p");
    message.textContent = entries.length === 0
      ? "Belum ada catatan. Tambahkan temuan pertamamu melalui form."
      : "Tidak ada catatan yang cocok. Coba kata kunci atau kategori lain.";
    emptyState.append(message);
    entryList.append(emptyState);
    return;
  }

  for (const entry of visibleEntries) {
    entryList.append(createEntryCard(entry));
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = titleInput.value.trim();
  const category = categoryInput.value;
  const location = locationInput.value.trim();
  const note = noteInput.value.trim();

  if (!title || !category || !location) {
    showStatus("Isi nama temuan, kategori, dan lokasi umum sebelum menyimpan.", true);
    if (!title) titleInput.focus();
    else if (!category) categoryInput.focus();
    else locationInput.focus();
    return;
  }

  entries.unshift({
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    title,
    category,
    location,
    note,
    createdAt: new Date().toISOString(),
  });

  saveEntries();
  form.reset();
  titleInput.focus();
  renderEntries();
});

searchInput.addEventListener("input", renderEntries);
categoryFilter.addEventListener("change", renderEntries);

entryList.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;
  const deleteButton = event.target.closest("button[data-entry-id]");
  if (!deleteButton) return;

  const entryId = deleteButton.dataset.entryId;
  entries = entries.filter((entry) => entry.id !== entryId);
  saveEntries();
  renderEntries();
});

renderEntries();
renderActivity();
if (storageReady) {
  showStatus("Catatan disimpan di browser ini saja; tidak ada data yang dikirim ke server.");
}
