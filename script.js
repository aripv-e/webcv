// =========================
// MENU RESPONSIF
// =========================
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("show");
  menuToggle.setAttribute("aria-expanded", isOpen);
});

// Tutup menu setelah salah satu link diklik
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("show");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// =========================
// TAHUN OTOMATIS DI FOOTER
// =========================
document.getElementById("year").textContent = new Date().getFullYear();

// =========================
// PENANDA MENU AKTIF
// =========================
const sections = document.querySelectorAll("main section[id]");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let currentSection = "home";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 130;
    if (window.scrollY >= sectionTop) {
      currentSection = section.id;
    }
  });

  navItems.forEach((item) => {
    item.classList.toggle(
      "active",
      item.getAttribute("href") === `#${currentSection}`
    );
  });
});
