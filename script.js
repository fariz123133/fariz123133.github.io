// Mengambil elemen tombol menu dan daftar menu mobile berdasarkan ID
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

// 1. Buka / tutup menu mobile saat tombol diklik
menuBtn.addEventListener("click", function () {
  mobileMenu.classList.toggle("hidden");
});

// 2. Tutup menu mobile otomatis saat salah satu link menu diklik
const mobileLinks = mobileMenu.querySelectorAll("a");
mobileLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    mobileMenu.classList.add("hidden");
  });
});

// =========================================================
// Tulis kode JavaScript tambahan kamu di bawah baris ini
// =========================================================

// 3. Menampilkan tahun berjalan secara otomatis di Footer
const yearSpan = document.getElementById("year");
yearSpan.textContent = new Date().getFullYear();

// 4. Tombol sapaan di Hero: menampilkan pop-up alert saat diklik
const greetBtn = document.getElementById("greetBtn");
greetBtn.addEventListener("click", function () {
  alert("Halo! Terima kasih sudah mampir ke portofolio Muhammad Hikmal Alfaridzy Bachtiar 👋");
});
