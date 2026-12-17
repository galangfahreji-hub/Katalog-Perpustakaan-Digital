// NeoLibrary - JavaScript, DOM, jQuery, LocalStorage, dan AJAX
"use strict";

const STORAGE_KEY = "neolibrary_borrow_records";
let books = [];
let borrowRecords = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

const bookGrid = document.getElementById("bookGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const bookSelect = document.getElementById("bookSelect");
const borrowTable = document.getElementById("borrowTable");
const formMessage = document.getElementById("formMessage");

// AJAX: mengambil data katalog dari file JSON tanpa reload halaman.
$(document).ready(function () {
  $.get("data/buku.json")
    .done(function (data) {
      books = data;
      populateCategories();
      populateBookOptions();
      renderBooks(books);
      $("#loadStatus").text("Katalog berhasil dimuat melalui AJAX.");
      $("#heroBookCount").text(books.length + "+");
      $("#catalogCount").text(books.length);
    })
    .fail(function () {
      $("#loadStatus").text("Gagal memuat katalog. Jalankan melalui Live Server atau web server.");
      $("#bookGrid").html('<div class="loading-card">Data buku tidak dapat dimuat. Periksa file data/buku.json.</div>');
    });

  renderBorrowRecords();
  setMinimumDate();
  $("#menuToggle").on("click", function () { $("#mainNav").toggle(); });
  $(".nav-link").on("click", function () {
    $(".nav-link").removeClass("active");
    $(this).addClass("active");
    if (window.innerWidth <= 680) $("#mainNav").slideUp(180);
  });

  // Event jQuery: input, keyup, focus, blur, click, mouseenter, mouseleave.
  $("#searchInput").on("keyup", function () { filterBooks(); });
  $("#searchInput").on("focus", function () { $(this).parent().css("border-color", "#42e8ff"); });
  $("#searchInput").on("blur", function () { $(this).parent().css("border-color", "rgba(153,174,220,.15)"); });
  $("#categoryFilter").on("change", filterBooks);
  $("#resetFilter").on("click", function () {
    $("#searchInput").val("");
    $("#categoryFilter").val("Semua");
    filterBooks();
    $("#emptyState").hide();
  });

  // Delegated event .on() menangani tombol detail yang dibuat secara dinamis.
  $("#bookGrid").on("click", ".detail-btn", function () {
    const selectedId = Number($(this).attr("data-id"));
    showBookDetail(selectedId);
  });
  $("#bookGrid").on("mouseenter", ".book-card", function () {
    $(this).find(".detail-btn").text("Lihat Detail ↗");
  });
  $("#bookGrid").on("mouseleave", ".book-card", function () {
    $(this).find(".detail-btn").text("Detail Buku ↗");
  });
  $("#bookGrid").on("dblclick", ".book-card", function () {
    const selectedId = Number($(this).attr("data-id"));
    showBookDetail(selectedId);
  });

  $("#modalClose").on("click", closeModal);
  $("#detailModal").on("click", function (event) {
    if (event.target === this) closeModal();
  });
  $(document).on("keydown", function (event) {
    if (event.key === "Escape") closeModal();
  });
  $("#borrowTable").on("click", ".delete-btn", function () {
    const id = Number($(this).attr("data-id"));
    deleteBorrowRecord(id);
  });
});

function populateCategories() {
  const categories = [];
  for (let i = 0; i < books.length; i++) {
    if (categories.includes(books[i].category)) continue;
    categories.push(books[i].category);
  }
  categories.sort();
  categories.forEach(function (category) {
    $("#categoryFilter").append($("<option>").val(category).text(category));
  });
}

function populateBookOptions() {
  $("#bookSelect").html('<option value="">Pilih buku yang ingin dipinjam</option>');
  books.forEach(function (book) {
    const option = $("<option>").val(book.id).text(book.title + " — " + book.author);
    if (book.stock < 1) option.prop("disabled", true).text(book.title + " — Stok habis");
    $("#bookSelect").append(option);
  });
}

function makeCover(book, className) {
  const fallback = $('<div class="cover-fallback"></div>');
  fallback.css("--cover1", book.color1).css("--cover2", book.color2);
  fallback.append($("<b>").text(book.title));
  fallback.append($("<small>").text("NEOLIBRARY COLLECTION"));
  const image = $("<img>").attr("src", book.cover).attr("alt", "Sampul " + book.title);
  image.on("error", function () {
    $(this).replaceWith(fallback);
  });
  return image;
}

function renderBooks(bookList) {
  $("#bookGrid").empty();
  $("#catalogCount").text(bookList.length);
  if (bookList.length === 0) {
    $("#emptyState").fadeIn(180);
    return;
  }
  $("#emptyState").hide();
  // Perulangan untuk membuat kartu buku dari array.
  for (let i = 0; i < bookList.length; i++) {
    const book = bookList[i];
    if (book.stock < 0) continue;
    const card = $('<article class="book-card"></article>').attr("data-id", book.id);
    const cover = $('<div class="cover-wrap"></div>');
    cover.append(makeCover(book));
    cover.append($("<span class='category-chip'></span>").text(book.category));
    const content = $('<div class="card-content"></div>');
    content.append($("<h3></h3>").text(book.title));
    content.append($("<p class='card-author'></p>").text("Oleh " + book.author));
    const bottom = $('<div class="card-bottom"></div>');
    bottom.append($("<span class='availability'></span>").text(book.stock > 0 ? "● Tersedia " + book.stock : "● Stok habis"));
    bottom.append($("<button class='detail-btn' type='button'></button>").attr("data-id", book.id).text("Detail Buku ↗"));
    content.append(bottom);
    card.append(cover, content);
    $("#bookGrid").append(card);
  }
}

function filterBooks() {
  const keyword = $("#searchInput").val().toLowerCase().trim();
  const category = $("#categoryFilter").val();
  const filtered = books.filter(function (book) {
    const matchesText = book.title.toLowerCase().includes(keyword) ||
      book.author.toLowerCase().includes(keyword) ||
      book.description.toLowerCase().includes(keyword);
    const matchesCategory = category === "Semua" || book.category === category;
    return matchesText && matchesCategory;
  });
  renderBooks(filtered);
}

function showBookDetail(id) {
  const book = books.find(function (item) { return item.id === id; });
  if (!book) return;
  const cover = $('<div class="modal-cover"></div>');
  const fallback = $('<div class="cover-fallback"></div>').css("--cover1", book.color1).css("--cover2", book.color2);
  fallback.append($("<b>").text(book.title), $("<small>").text("NEOLIBRARY"));
  cover.append(fallback);
  const info = $('<div class="modal-info"></div>');
  info.append($("<div class='eyebrow'></div>").text(book.category.toUpperCase()));
  info.append($("<h3 id='modalTitle'></h3>").text(book.title));
  info.append($("<div class='modal-author'></div>").text("Oleh " + book.author));
  info.append($("<p></p>").text(book.description));
  info.append($("<div class='modal-meta'></div>").text("Tahun " + book.year + "  ·  ★ " + book.rating + "  ·  Stok " + book.stock + " buku"));
  const wrapper = $('<div class="modal-book"></div>').append(cover, info);
  $("#modalContent").empty().append(wrapper);
  $("#detailModal").addClass("open").attr("aria-hidden", "false").hide().fadeIn(180);
}
function closeModal() {
  $("#detailModal").fadeOut(150, function () {
    $(this).removeClass("open").attr("aria-hidden", "true");
  });
}

function setMinimumDate() {
  const today = new Date();
  const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().split("T")[0];
  $("#borrowDate").attr("min", localDate).val(localDate);
}

document.getElementById("borrowForm").addEventListener("submit", function (event) {
  event.preventDefault();
  formMessage.textContent = "";
  formMessage.className = "form-message";

  const name = document.getElementById("borrowerName").value.trim();
  const email = document.getElementById("borrowerEmail").value.trim();
  const phone = document.getElementById("borrowerPhone").value.trim();
  const bookId = Number(bookSelect.value);
  const date = document.getElementById("borrowDate").value;
  const duration = document.getElementById("borrowDuration").value;
  const note = document.getElementById("borrowNote").value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phonePattern = /^08[0-9]{8,11}$/;

  if (name.length < 3) return showFormMessage("Nama wajib diisi minimal 3 karakter.", "error");
  if (!emailPattern.test(email)) return showFormMessage("Format email belum benar. Contoh: nama@email.com", "error");
  if (!phonePattern.test(phone)) return showFormMessage("Nomor telepon harus diawali 08 dan berisi 10–13 angka.", "error");
  if (!bookId || !date) return showFormMessage("Silakan pilih buku dan tanggal peminjaman.", "error");
  const selectedBook = books.find(function (book) { return book.id === bookId; });
  if (!selectedBook) return showFormMessage("Buku tidak ditemukan. Silakan pilih ulang.", "error");
  if (selectedBook.stock < 1) return showFormMessage("Maaf, stok buku sedang habis.", "error");

  const newRecord = {
    id: Date.now(), name: name, email: email, phone: phone,
    bookId: bookId, bookTitle: selectedBook.title, date: date,
    duration: duration, note: note, status: "Menunggu"
  };
  borrowRecords.push(newRecord);
  selectedBook.stock--;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(borrowRecords));
  renderBorrowRecords();
  renderBooks(getCurrentlyFilteredBooks());
  populateBookOptions();
  this.reset();
  setMinimumDate();
  showFormMessage("Peminjaman berhasil dicatat. Terima kasih, " + name + "!", "success");
});

function showFormMessage(message, type) {
  formMessage.textContent = message;
  formMessage.classList.add(type);
}

function getCurrentlyFilteredBooks() {
  const keyword = $("#searchInput").val().toLowerCase().trim();
  const category = $("#categoryFilter").val();
  return books.filter(function (book) {
    return (book.title.toLowerCase().includes(keyword) || book.author.toLowerCase().includes(keyword) || book.description.toLowerCase().includes(keyword)) &&
      (category === "Semua" || book.category === category);
  });
}

function renderBorrowRecords() {
  $("#borrowTable").empty();
  $("#recordTotal").text(borrowRecords.length);
  if (borrowRecords.length === 0) {
    $("#borrowTable").append('<tr><td colspan="5" class="table-empty">Belum ada data peminjaman.</td></tr>');
    return;
  }
  borrowRecords.forEach(function (record) {
    const row = $("<tr></tr>");
    const borrower = $("<td></td>").append($("<strong></strong>").text(record.name), $("<small></small>").text(record.email));
    row.append(borrower);
    row.append($("<td></td>").text(record.bookTitle));
    row.append($("<td></td>").text(record.date));
    row.append($("<td></td>").text(record.duration));
    row.append($("<td></td>").append($("<button type='button' class='delete-btn'>Hapus</button>").attr("data-id", record.id)));
    $("#borrowTable").append(row);
  });
}

function deleteBorrowRecord(id) {
  const record = borrowRecords.find(function (item) { return item.id === id; });
  if (!record) return;
  if (!confirm("Hapus data peminjaman " + record.name + "?")) return;
  borrowRecords = borrowRecords.filter(function (item) { return item.id !== id; });
  // Stok dikembalikan ketika simulasi peminjaman dihapus.
  const book = books.find(function (item) { return item.id === record.bookId; });
  if (book) book.stock++;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(borrowRecords));
  renderBorrowRecords();
  populateBookOptions();
  renderBooks(getCurrentlyFilteredBooks());
}
