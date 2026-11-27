# Proyek Harian — JavaScript untuk Web Interaktif

Part 2 melanjutkan HTML dan CSS di Part 1 dengan JavaScript untuk membangun interaksi yang sering digunakan di website modern. Materi ini ditujukan untuk siswa yang telah menyelesaikan paket Python: dasar pemrograman bukan dihilangkan, tetapi diringkas dan langsung dipakai dalam komponen web.

## Arah pembelajaran

| Paket Python yang sudah dikenal | Penerapan pada JavaScript dan website |
|---|---|
| Variabel, tipe data, operator, fungsi | Hitung harga, diskon, ongkir, dan total. |
| Kondisi dan boolean | Validasi input, status menu, dan aturan promo. |
| List, dictionary, loop | Array of objects untuk produk, render kartu katalog. |
| Fungsi dan state yang berubah | Event, menu mobile, tabs, accordion, slider, modal. |
| Pengolahan data | Cari, filter, urutkan, pagination, keranjang. |
| File/API dan JSON | `fetch`, `async/await`, loading, error, empty state. |
| Penyimpanan | `localStorage`, preferensi tema, dan keranjang. |

Fokus baru yang perlu ditekankan adalah **DOM, event browser, form HTML, aksesibilitas komponen, async di browser, dan state UI**—bukan mengulang pelajaran Python dari awal.

## Menjalankan proyek

1. Buka `index.html` atau jalankan folder dengan Live Server.
2. Pilih contoh harian dari peta proyek. Untuk latihan, buat versi sendiri dan gunakan contoh setelah mencoba.
3. Hari 12 menggunakan `fetch()` pada file JSON lokal, jadi jalankan lewat server lokal (misalnya Live Server), bukan `file://`.
4. Proyek Hari 15–16 adalah satu website capstone yang sama.

Tidak ada framework, instalasi paket, server aplikasi, atau akun. Seluruh data contoh bersifat lokal. Jangan memasukkan informasi pribadi.

## Peta 16 pertemuan

| Hari | Komponen/proyek web | Konsep JavaScript yang digabung |
|---|---|---|
| 1 | Kalkulator diskon produk | Hubungkan script, `const`/`let`, tipe data, template literal, operator, fungsi, event dasar. |
| 2 | Promo dan ongkir checkout | Kondisi, boolean, fungsi, validasi angka dan aturan bisnis. |
| 3 | Katalog produk dinamis | Array, object, loop, `createElement`, `textContent`. |
| 4 | Navigasi mobile | DOM, click event, state buka/tutup, `classList`, `aria-expanded`. |
| 5 | Tabs produk dan FAQ accordion | Event, kondisi, pembaruan konten, `aria-selected`/`aria-expanded`. |
| 6 | Slider/carousel rekomendasi | Array, indeks aktif, tombol sebelumnya/berikutnya, indikator, batas indeks. |
| 7 | Modal detail produk | `<dialog>`, `showModal()`, close, Escape, fokus dan event. |
| 8 | Form kontak/daftar minat | `submit`, `preventDefault`, validasi, error/success feedback. |
| 9 | Pencarian, filter, dan sorting katalog | Array of objects, `filter`, `sort`, input event, state kosong. |
| 10 | Keranjang dan wishlist | State array, tambah/hapus, `find`, `reduce`, subtotal. |
| 11 | Preferensi tema dan keranjang tersimpan | `localStorage`, JSON, inisialisasi, penanganan kegagalan. |
| 12 | Memuat katalog dari JSON | `fetch`, Promise, `async/await`, loading/error/empty state. |
| 13 | URL filter dan pagination | `URLSearchParams`, state URL, navigasi halaman data. |
| 14 | Integrasi dan debugging storefront | Gabungkan komponen, kasus uji, keyboard, responsive, debugging Console. |
| 15 | Rancang dan bangun website Klub Jelajah | Rencana halaman, komponen, data, dan interaksi pilihan. |
| 16 | Poles, uji, dan presentasikan | Uji alur, aksesibilitas, state/error, presentasi dan refleksi. |

## Contoh proyek interaktif

Buka [peta proyek](index.html). Setiap kartu Hari 1–14 membuka contoh tersendiri; Hari 15–16 melanjutkan capstone yang sama. Contoh bisa dipelajari melalui [daftar halaman proyek](#daftar-proyek-contoh). Panduan kode dan tautan ke source ada di [contoh jawaban](../contoh-jawaban/README.md).

### Daftar proyek contoh

1. [Hari 1 — Kalkulator diskon](hari-01/index.html)
2. [Hari 2 — Promo dan ongkir](hari-02/index.html)
3. [Hari 3 — Katalog dinamis](hari-03/index.html)
4. [Hari 4 — Navigasi mobile](hari-04/index.html)
5. [Hari 5 — Tabs dan FAQ accordion](hari-05/index.html)
6. [Hari 6 — Slider rekomendasi](hari-06/index.html)
7. [Hari 7 — Modal detail produk](hari-07/index.html)
8. [Hari 8 — Form interaktif](hari-08/index.html)
9. [Hari 9 — Cari, filter, dan sorting](hari-09/index.html)
10. [Hari 10 — Keranjang dan wishlist](hari-10/index.html)
11. [Hari 11 — Tema dan preferensi tersimpan](hari-11/index.html)
12. [Hari 12 — Fetch katalog JSON](hari-12/index.html)
13. [Hari 13 — Filter URL dan pagination](hari-13/index.html)
14. [Hari 14 — Storefront terintegrasi](hari-14/index.html)
15. [Hari 15–16 — Capstone Klub Jelajah](proyek-akhir/index.html)

## Prinsip pengajaran

- Anggap siswa telah memahami konsep dasar pemrograman dari Python. Beri pengingat singkat tentang perbedaan sintaks seperlunya; jangan menghabiskan pertemuan untuk mengulang konsep yang sama.
- Tetap ajarkan model mental browser: HTML membentuk DOM, JavaScript memilih dan memperbarui elemen, event memicu perubahan, CSS menyajikan state.
- Untuk memilih elemen, gunakan `getElementById("id")` saat mengambil satu elemen ber-ID unik. Ajarkan `getElementsByClassName("kelas")` dan `getElementsByTagName("tag")` untuk kumpulan elemen karena class dan nama tag dapat digunakan berulang.
- Gunakan `const` sebagai default, `let` untuk nilai yang berubah, dan perbandingan ketat `===`.
- Gunakan HTML semantik dan elemen interaktif native. Tombol untuk aksi, tautan untuk navigasi, `<dialog>` untuk modal.
- Gunakan `textContent`/`createElement()` untuk teks data. Jangan memasukkan teks pengguna dengan `innerHTML`.
- Pastikan komponen bisa dipakai dengan keyboard dan mempunyai nama/status yang dapat dibaca.
- `localStorage` hanya untuk data latihan non-sensitif pada browser lokal, bukan database, sinkronisasi, atau backup.
- Fitur visual seperti slider tidak boleh menjadi pengganti aksesibilitas dan kontrol yang jelas; sediakan tombol sebelumnya/berikutnya.

## Pola waktu standar (90 menit)

| Menit | Kegiatan |
|---|---|
| 0–10 | Demo komponen dan sebutkan hasil yang akan dibuat. |
| 10–22 | Hubungkan konsep JavaScript hari ini dengan hal yang telah dipelajari di Python. |
| 22–45 | Bangun komponen terpandu; jelaskan DOM, event, dan state browser. |
| 45–70 | Siswa membangun/mengubah proyek dan menyelesaikan syarat inti. |
| 70–83 | Uji mouse, keyboard, input tepi, dan tampilan ponsel; perbaiki satu masalah. |
| 83–90 | Demo singkat, exit ticket, dan simpan proyek. |

Konsep yang sudah dikenal dari Python cukup diulas singkat; alihkan waktu demonstrasi ke integrasi dengan DOM, event, dan perilaku browser.

## Rencana pertemuan

### Hari 1 — Kalkulator diskon produk

**Gabungkan:** file JavaScript, `const`/`let`, tipe data, template literal, operator, fungsi sederhana, dan event pertama.  
**Proyek:** ubah harga atau persentase diskon; tombol menghitung harga akhir.

| Menit | Arahan |
|---|---|
| 0–10 | Bandingkan rumus harga yang telah dikenal dari Python dengan tampilan web interaktif. |
| 10–22 | Hubungkan file `.js`, pilih elemen, jelaskan `value` input sebagai teks. |
| 22–42 | Pilih elemen dengan `getElementById`, buat fungsi hitung harga, konversi angka, dan tampilkan hasil dengan `textContent`. |
| 42–68 | Tambahkan event click, input harga/diskon, dan hasil harga akhir. |
| 68–83 | Uji perubahan harga, diskon 0%, serta nilai kosong/tidak valid. |
| 83–90 | Exit ticket: bagian mana sintaks JavaScript, bagian mana API browser? |

**Selesai jika:** perubahan input menghasilkan total yang benar; nilai kosong atau tidak masuk akal tidak menghasilkan harga palsu.  
**Bonus:** tampilkan jumlah penghematan dan format rupiah dengan `Intl.NumberFormat`.

### Hari 2 — Promo dan ongkir checkout

**Gabungkan:** perbandingan, boolean, fungsi, `if/else`, dan validasi aturan bisnis.  
**Proyek:** hitung diskon promo dan ongkir dari subtotal serta kode promo contoh.

| Menit | Arahan |
|---|---|
| 0–10 | Tinjau variabel/fungsi Hari 1; tampilkan aturan promo sebagai tabel keputusan. |
| 10–22 | Terjemahkan kondisi seperti minimum belanja dan kode yang cocok menjadi boolean. |
| 22–45 | Implementasikan fungsi promo dan ongkir terpisah. |
| 45–68 | Tampilkan ringkasan subtotal, potongan, ongkir, dan total. |
| 68–83 | Uji kode salah, batas minimum, subtotal nol, dan kondisi gratis ongkir. |
| 83–90 | Exit ticket: kenapa aturan tiap fungsi perlu diuji dengan batasnya? |

**Selesai jika:** tiap aturan menghasilkan hasil yang benar dan pengguna melihat alasan promo tidak berlaku.

### Hari 3 — Katalog produk dinamis

**Gabungkan:** array, object, indeks, loop, DOM, `createElement()`, dan `textContent`.  
**Proyek:** render katalog 4–6 produk dari data JavaScript.

| Menit | Arahan |
|---|---|
| 0–10 | Bandingkan kartu HTML yang disalin dengan daftar data produk. |
| 10–22 | Tinjau list/dictionary Python; petakan ke array of objects JavaScript. |
| 22–45 | Render kartu produk dalam loop dan format harga. |
| 45–68 | Tambah properti kategori/stok dan tampilkan badge sesuai kondisi. |
| 68–83 | Ubah/tambah item pada array; uji teks produk yang mengandung `<`. |
| 83–90 | Exit ticket: apa manfaat satu object per produk? |

**Selesai jika:** kartu dibuat dari data; menambah produk tidak perlu menyalin markup kartu; input ditampilkan sebagai teks aman.

### Hari 4 — Navigasi mobile

**Gabungkan:** selector DOM, event, state buka/tutup, `classList`, atribut ARIA.  
**Proyek:** menu navigasi yang dapat dibuka dan ditutup di layar kecil.

| Menit | Arahan |
|---|---|
| 0–10 | Tunjukkan menu mobile tertutup/terbuka dan perilaku yang diharapkan. |
| 10–22 | Hubungkan tombol toggle dan panel navigasi; gunakan tombol, bukan tautan palsu. |
| 22–45 | Tulis fungsi toggle yang memperbarui class serta `aria-expanded`. |
| 45–68 | Tutup menu setelah tautan dipilih dan setelah tombol Escape bila relevan. |
| 68–83 | Uji keyboard, ukuran ponsel, klik berulang, dan status ARIA. |
| 83–90 | Exit ticket: kenapa tampilan visual dan `aria-expanded` harus sama-sama berubah? |

**Selesai jika:** menu dapat dipakai keyboard dan state terbuka/tertutup konsisten.

### Hari 5 — Tabs produk dan FAQ accordion

**Gabungkan:** event, kondisi, state aktif, konten DOM, `aria-selected`, `aria-expanded`.  
**Proyek:** tabs detail produk dan accordion FAQ pada halaman yang sama.

| Menit | Arahan |
|---|---|
| 0–10 | Bandingkan tabs (satu panel aktif) dengan accordion (tiap jawaban bisa buka/tutup). |
| 10–22 | Periksa markup tombol, panel, id, dan atribut aksesibilitas. |
| 22–45 | Implementasikan tabs dengan event delegation atau handler per tombol. |
| 45–68 | Tambahkan accordion yang memperbarui hidden/expanded state. |
| 68–83 | Uji semua tombol, fokus keyboard, dan konsistensi panel yang terlihat. |
| 83–90 | Exit ticket: apa beda perilaku tabs dan accordion? |

**Selesai jika:** panel aktif cocok dengan tab terpilih dan status accordion diumumkan dengan benar.

### Hari 6 — Slider rekomendasi

**Gabungkan:** array objek, indeks, fungsi render, event sebelumnya/berikutnya, dan batas indeks.  
**Proyek:** carousel tiga rekomendasi produk/kegiatan dengan indikator slide.

| Menit | Arahan |
|---|---|
| 0–10 | Tunjukkan slider dengan tombol dan indikator; bahas pengguna yang tidak memakai swipe. |
| 10–22 | Modelkan slide sebagai array dan slide aktif sebagai indeks. |
| 22–45 | Buat satu fungsi render dan handler next/previous. |
| 45–68 | Tambah indikator posisi dan tombol yang dinonaktifkan atau loop yang konsisten. |
| 68–83 | Uji slide pertama/terakhir, satu item, dan keyboard. |
| 83–90 | Exit ticket: apa yang harus berubah saat indeks slide berubah? |

**Selesai jika:** konten, indikator, dan state tombol selalu sinkron; kontrol selalu jelas.

### Hari 7 — Modal detail produk

**Gabungkan:** `<dialog>`, DOM, event, detail berbasis data, close dan keyboard.  
**Proyek:** tombol detail kartu membuka dialog yang berisi produk yang benar.

| Menit | Arahan |
|---|---|
| 0–10 | Bandingkan dialog native dengan membuat panel modal dari div biasa. |
| 10–22 | Tinjau `<dialog>`, `showModal()`, `close()`, dan tombol penutup. |
| 22–45 | Buka dialog dari kartu; isi detail dengan data produk dan `textContent`. |
| 45–68 | Uji tombol tutup, Escape, dan fokus kembali ke pemicu. |
| 68–83 | Uji beberapa produk serta label dialog untuk screen reader. |
| 83–90 | Exit ticket: kapan modal harus ditutup dan fokus dikembalikan? |

**Selesai jika:** dialog dapat dibuka/ditutup dengan tombol dan Escape, serta detail sesuai produk.

### Hari 8 — Form interaktif

**Gabungkan:** event submit, `preventDefault()`, nilai input, validasi, state error/success.  
**Proyek:** form pendaftaran minat/kontak dengan validasi dan pesan umpan balik.

| Menit | Arahan |
|---|---|
| 0–10 | Tunjukkan form dengan pesan kosong, error, dan berhasil. |
| 10–22 | Tinjau label, `required`, tipe input, dan event submit. |
| 22–45 | Cegah reload, rapikan nilai dengan `trim()`, validasi dan fokuskan field bermasalah. |
| 45–68 | Tampilkan error/success yang dapat dibaca; reset form hanya setelah berhasil. |
| 68–83 | Uji kosong, format email, dan input normal. |
| 83–90 | Exit ticket: apa yang tidak dilakukan form demo ini tanpa backend? |

**Selesai jika:** input invalid tidak dianggap berhasil dan pesan status dapat diakses.

### Hari 9 — Cari, filter, dan urutkan katalog

**Gabungkan:** array objek, `filter()`, `sort()` pada salinan, pencarian, kategori, harga, empty state.  
**Proyek:** katalog produk interaktif dengan pencarian, pilihan kategori, dan urutan harga.

| Menit | Arahan |
|---|---|
| 0–10 | Tentukan hasil yang diharapkan untuk kombinasi filter. |
| 10–22 | Tinjau fungsi murni sederhana: data sumber masuk, daftar yang cocok keluar. |
| 22–45 | Terapkan pencarian case-insensitive dan filter kategori. |
| 45–68 | Tambahkan sorting; render ulang tanpa mengubah array sumber. |
| 68–83 | Uji filter gabungan, tanpa hasil, dan clear/reset. |
| 83–90 | Exit ticket: kenapa hasil sorting sebaiknya menggunakan salinan array? |

**Selesai jika:** filter dapat digabung dan empty state tidak membingungkan.

### Hari 10 — Keranjang dan wishlist

**Gabungkan:** array objek, event, state aplikasi, pencarian item, `reduce()`, pembaruan ringkasan.  
**Proyek:** katalog kecil dengan tombol tambah ke keranjang/wishlist dan subtotal.

| Menit | Arahan |
|---|---|
| 0–10 | Petakan aksi produk ke state keranjang dan wishlist. |
| 10–22 | Bedakan data katalog dengan state pilihan pengguna. |
| 22–45 | Tambah/hapus item; hindari duplikat yang tidak diinginkan. |
| 45–68 | Hitung jumlah dan subtotal dengan `reduce()`, tampilkan empty state. |
| 68–83 | Uji item yang sama berulang, hapus item, dan total nol. |
| 83–90 | Exit ticket: kenapa subtotal sebaiknya dihitung dari state, bukan disimpan terpisah? |

**Selesai jika:** total selalu sesuai daftar item dan aksi tambah/hapus menghasilkan UI konsisten.

### Hari 11 — Tema dan penyimpanan

**Gabungkan:** `localStorage`, JSON, state awal, theme toggle, keranjang tersimpan, fallback/error status.  
**Proyek:** simpan pilihan tema dan keranjang contoh di browser.

| Menit | Arahan |
|---|---|
| 0–10 | Bedakan state memori dan preferensi yang bertahan setelah reload. |
| 10–22 | Tinjau serialisasi JSON dan key penyimpanan yang memiliki nama jelas. |
| 22–45 | Pulihkan tema saat halaman dibuka dan toggle tema. |
| 45–68 | Persist keranjang setelah setiap perubahan; laporkan bila storage gagal. |
| 68–83 | Reload, hapus data storage, dan uji mode storage gagal bila bisa. |
| 83–90 | Exit ticket: data apa yang tidak seharusnya disimpan dengan cara ini? |

**Selesai jika:** pilihan bertahan setelah reload dan UI tidak mengklaim data tersimpan jika gagal.

### Hari 12 — Muat katalog JSON secara asynchronous

**Gabungkan:** `fetch`, Promise, `async/await`, `try/catch`, loading/error/empty state.  
**Proyek:** katalog membaca `products.json` lokal. Ini mengajarkan pola API tanpa bergantung pada layanan luar.

| Menit | Arahan |
|---|---|
| 0–10 | Bandingkan data hard-coded dengan data yang datang setelah permintaan selesai. |
| 10–22 | Jalankan server lokal; jelaskan request, response, JSON, dan `response.ok`. |
| 22–45 | Buat `async` loader dengan `await fetch()` dan `response.json()`. |
| 45–68 | Tambahkan loading, error/retry, dan empty state; gunakan data hasil fetch untuk render kartu. |
| 68–83 | Uji path JSON salah dan data kosong; perbaiki error dengan Console. |
| 83–90 | Exit ticket: kenapa `fetch()` tidak langsung menghasilkan array produk? |

**Selesai jika:** semua state request terlihat dan error tidak disamarkan sebagai katalog kosong.

### Hari 13 — Filter di URL dan pagination

**Gabungkan:** `URLSearchParams`, parse/serialize state, array slicing, tombol next/previous.  
**Proyek:** filter kategori/kata kunci disimpan di query URL dan katalog dibagi per halaman.

| Menit | Arahan |
|---|---|
| 0–10 | Bandingkan link katalog biasa dengan URL yang dapat membagikan filter. |
| 10–22 | Baca dan ubah parameter URL dengan `URLSearchParams`. |
| 22–45 | Sinkronkan pencarian/kategori saat halaman dimuat dan saat input berubah. |
| 45–68 | Potong hasil sesuai halaman dan perbarui jumlah tombol navigasi. |
| 68–83 | Reload URL filter dan uji halaman terakhir/hasil sedikit. |
| 83–90 | Exit ticket: apa manfaat query URL dibanding hanya menyimpan filter di variabel? |

**Selesai jika:** state filter dapat dipulihkan dari URL dan pagination tidak menunjuk halaman kosong secara keliru.

### Hari 14 — Integrasi dan uji storefront

**Gabungkan:** navigasi mobile, slider, modal, form, katalog/filter, cart/theme, dan debugging.  
**Proyek:** rapikan satu storefront mini dan lakukan pengujian fungsi, keyboard, serta ponsel.

| Menit | Arahan |
|---|---|
| 0–10 | Pilih alur uji: buka menu → cari/filter → detail → tambah keranjang. |
| 10–22 | Buat checklist hasil yang diharapkan dan siapkan Console. |
| 22–50 | Integrasikan komponen yang sudah dipelajari; pastikan satu sumber state per fitur. |
| 50–70 | Jalankan alur mouse dan keyboard; perbaiki satu bug dan satu masalah aksesibilitas. |
| 70–83 | Uji viewport mobile, empty/error state, reload dan penyimpanan. |
| 83–90 | Demo singkat serta exit ticket tentang satu bug yang ditemukan. |

**Selesai jika:** navigasi dan komponen inti bekerja bersama tanpa state UI yang bertentangan.

### Hari 15 — Rancang dan bangun website Klub Jelajah

**Capstone dua hari:** website klub/galeri kegiatan dengan navigasi mobile, carousel pilihan kegiatan, dialog detail, form minat, dan minimal satu interaksi tambahan (mis. tema atau filter).  
**Hari ini:** rancang halaman, data, struktur komponen, lalu implementasikan alur utama.

| Menit | Arahan |
|---|---|
| 0–10 | Tinjau contoh dan checklist capstone. |
| 10–20 | Sketsa halaman dan alur pengguna; pilih fitur minimum. |
| 20–35 | Siapkan HTML semantik, stylesheet Part 1, data array objek, serta file JS. |
| 35–58 | Bangun navigasi dan komponen utama pilihan; implementasikan state dan event. |
| 58–75 | Tambah dialog/form dan validasi atau fitur tambahan pilihan. |
| 75–85 | Uji alur penting serta layout mobile; catat backlog untuk Hari 16. |
| 85–90 | Simpan checkpoint proyek. |

**Minimum:** konten klub bermakna, navigasi berfungsi, satu komponen interaktif utama, kontrol jelas, responsif, dan tanpa error Console.

### Hari 16 — Poles, uji, dan presentasikan

**Lanjutkan proyek yang sama.** Uji navigasi, carousel atau komponen pilihan, modal, form, keyboard, status error/empty, dan ukuran layar.

| Menit | Arahan |
|---|---|
| 0–10 | Buka checkpoint dan pilih tiga prioritas. |
| 10–25 | Jalankan test plan pengguna dengan mouse dan keyboard. |
| 25–50 | Perbaiki bug/fokus/label, state yang tidak sinkron, dan tampilan mobile. |
| 50–68 | Uji ulang setelah perubahan; siapkan penjelasan fungsi, state, dan event. |
| 68–82 | Presentasikan tur website 2–3 menit. |
| 82–90 | Refleksi: satu konsep Python yang dipakai ulang dan satu konsep web baru. Simpan seluruh folder. |

**Selesai jika:** siswa dapat mendemonstrasikan alur, menjelaskan kode interaktif, dan menyebut satu kasus yang diuji.

## Rubrik ringkas

Beri skor **0** (belum ada/tidak bekerja), **1** (sebagian/perlu bantuan), atau **2** (lengkap dan dapat dijelaskan):

1. Konsep JavaScript sesuai fungsi komponen.
2. DOM, event, dan state menghasilkan UI yang konsisten.
3. Validasi, loading/error/empty state ditangani dengan pesan tepat.
4. Komponen dapat digunakan dengan keyboard dan tetap terbaca di layar kecil.
5. Siswa dapat menguji serta menjelaskan alur kodenya.
