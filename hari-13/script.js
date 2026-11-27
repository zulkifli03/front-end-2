const products = ["Buku Lapangan", "Botol Jelajah", "Kaca Pembesar", "Peta Lipat", "Pensil Warna", "Teropong Mini", "Tas Kecil"];
const pageSize = 3;
const search = document.getElementById("search");
const result = document.getElementById("products");
const pagination = document.getElementById("pagination");
let query = "";
let page = 1;

function readUrlState() {
  const params = new URLSearchParams(window.location.search);
  query = params.get("q") || "";
  page = Math.max(1, Number(params.get("page")) || 1);
  search.value = query;
}

function updateUrl() {
  const params = new URLSearchParams();
  if (query) params.set("q", query);
  if (page > 1) params.set("page", String(page));
  const queryString = params.toString();
  const nextUrl = `${window.location.pathname}${queryString ? `?${queryString}` : ""}`;
  window.history.replaceState({}, "", nextUrl);
}

function render() {
  const matches = products.filter((name) => name.toLocaleLowerCase("id").includes(query.toLocaleLowerCase("id")));
  const pageCount = Math.max(1, Math.ceil(matches.length / pageSize));
  page = Math.min(page, pageCount);
  const visible = matches.slice((page - 1) * pageSize, page * pageSize);
  result.replaceChildren();
  if (visible.length === 0) result.textContent = "Tidak ada produk yang cocok.";
  else {
    const list = document.createElement("ul");
    for (const name of visible) {
      const item = document.createElement("li");
      item.textContent = name;
      list.append(item);
    }
    result.append(list);
  }

  pagination.replaceChildren();
  const previous = document.createElement("button");
  previous.type = "button";
  previous.textContent = "Sebelumnya";
  previous.disabled = page <= 1;
  previous.addEventListener("click", () => { page -= 1; render(); });
  const label = document.createElement("span");
  label.textContent = `Halaman ${page} dari ${pageCount}`;
  const next = document.createElement("button");
  next.type = "button";
  next.textContent = "Berikutnya";
  next.disabled = page >= pageCount;
  next.addEventListener("click", () => { page += 1; render(); });
  pagination.append(previous, label, next);
  updateUrl();
  document.getElementById("url-state").textContent = `URL saat ini: ${window.location.pathname}${window.location.search || ""}`;
}

readUrlState();
search.addEventListener("input", () => {
  query = search.value.trim();
  page = 1;
  render();
});
window.addEventListener("popstate", () => {
  readUrlState();
  render();
});
render();
