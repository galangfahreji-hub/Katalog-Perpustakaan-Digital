# NeoLibrary — Katalog Perpustakaan Digital

## Identitas Mahasiswa
- Nama: **[Galang Fahreji]**
- NIM: **[241091700116]**
- Nomor absensi: **9**
- Mata kuliah: Pemrograman Web 1
- Tema: **Website Katalog Perpustakaan Digital**

## Deskripsi
NeoLibrary merupakan website katalog perpustakaan digital. Website ini membantu pengguna melihat koleksi buku, mencari buku berdasarkan judul atau penulis, memfilter kategori, membaca detail buku, serta melakukan simulasi peminjaman.

## Tujuan
Menerapkan materi HTML, CSS, JavaScript, DOM, event handling, jQuery, dan AJAX dalam sebuah website yang responsif dan interaktif.

## Fitur Utama
1. Halaman utama dan navigasi.
2. Katalog buku beserta sampul, penulis, kategori, stok, dan deskripsi.
3. Pencarian buku dan filter kategori.
4. Detail buku melalui modal.
5. Formulir peminjaman dengan validasi nama, email, nomor telepon, buku, dan tanggal.
6. Tabel data peminjaman, tambah data, dan hapus data.
7. Penyimpanan data simulasi menggunakan LocalStorage.
8. AJAX jQuery `$.get()` untuk mengambil katalog dari `data/buku.json`.
9. Tampilan responsif untuk desktop dan smartphone.

## Teknologi
- HTML5 semantik
- CSS3 dan media query
- JavaScript (array, fungsi, percabangan, perulangan, DOM, event handling)
- jQuery 3.7.1
- AJAX (`$.get()`)
- JSON
- LocalStorage

## Struktur Folder
```text
katalog-perpustakaan-digital/
├── index.html
├── style.css
├── script.js
├── README.md
└── data/
    └── buku.json
```

## Cara Menjalankan
1. Ekstrak folder proyek.
2. Buka folder menggunakan Visual Studio Code.
3. Jalankan `index.html` menggunakan ekstensi **Live Server**.
4. Pastikan file `data/buku.json` tetap berada di dalam folder `data`.
5. Website dapat digunakan melalui browser.

> Catatan: Jangan membuka `index.html` langsung dengan `file://` jika AJAX tidak berjalan. Gunakan Live Server atau web server lokal.

## Penerapan Materi yang Bisa Dijelaskan
- **HTML semantik:** menggunakan `header`, `nav`, `main`, `section`, `article`, `form`, dan `footer`.
- **CSS responsif:** menggunakan CSS Grid, Flexbox, dan media query.
- **JavaScript:** variabel, tipe data, operator, percabangan, fungsi, array, dan perulangan.
- **DOM & event:** `getElementById`, `addEventListener`, membaca input, mengubah isi elemen, dan validasi form.
- **jQuery:** selector, `.text()`, `.html()`, `.val()`, `.append()`, `.remove()`, `.fadeIn()`, `.fadeOut()`, `.hide()`, `.show()`, `.toggle()`, serta event `.click()`, `.keyup()`, `.focus()`, `.blur()`, `.mouseenter()`, `.mouseleave()`, `.dblclick()`, dan `.on()`.
- **AJAX:** `$.get("data/buku.json")` mengambil data katalog tanpa memuat ulang halaman.
- **LocalStorage:** menyimpan data peminjaman agar tetap tersedia setelah halaman dimuat ulang.

## Dokumentasi
- Screenshot website: ![Screenshot Website](assets/screenshot_website.png)
- Link GitHub Repository: https://github.com/galangfahreji-hub/Katalog-Perpustakaan-Digital.git
- Link website GitHub Pages: https://galangfahreji-hub.github.io/Katalog-Perpustakaan-Digital/
- Link video tutorial: https://youtu.be/ATPtaQRBC-Q

## Catatan Pengumpulan
Lengkapi nama dan NIM, ambil screenshot website, rekam video tutorial sesuai ketentuan dosen, lalu unggah seluruh folder proyek ke repository GitHub. Pastikan repository dapat diakses dosen.
