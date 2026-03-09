document.addEventListener("DOMContentLoaded", function () {

  const root = document.documentElement;

  /* =========================
     SAFE SELECTOR HELPER
  ========================== */
  function safeQuery(selector) {
    return document.querySelector(selector);
  }

  function safeQueryAll(selector) {
    return document.querySelectorAll(selector);
  }

  /* =========================
     DARK MODE
  ========================== */

  const toggle = safeQuery("#theme-toggle");

  // Load theme dari localStorage
  if (localStorage.getItem("theme") === "dark") {
    root.classList.add("dark");
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      root.classList.toggle("dark");

      localStorage.setItem(
        "theme",
        root.classList.contains("dark") ? "dark" : "light"
      );
    });
  }

  /* =========================
     SCROLL REVEAL (Mobile Safe)
  ========================== */

  const reveals = safeQueryAll(".reveal");

  if (reveals.length > 0) {

    function revealOnScroll() {
      const windowHeight = window.innerHeight;

      reveals.forEach(function (el) {
        const elementTop = el.getBoundingClientRect().top;

        if (elementTop < windowHeight - 80) {
          el.classList.add("active");
        }
      });
    }

    window.addEventListener("scroll", revealOnScroll);
    revealOnScroll(); // trigger saat load
  }

  /* =========================
     PILIH PAKET
  ========================== */

  const buttons = safeQueryAll(".pilih-paket");
  const paketInput = safeQuery("#paket");
  const formPembayaran = safeQuery("#form-pembayaran");

  if (buttons.length > 0) {
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {

        const selectedPaket = this.dataset.paket || "";

        if (paketInput) {
          paketInput.value = selectedPaket;
        }

        if (formPembayaran) {
          formPembayaran.scrollIntoView({
            behavior: "smooth"
          });
        }

      });
    });
  }

  /* =========================
     MOBILE MENU SAFE
  ========================== */

  const mobileButton = safeQuery("#menu-toggle");
  const mobileMenu = safeQuery("#mobileMenu");

  if (mobileButton && mobileMenu) {
    mobileButton.addEventListener("click", function () {
      mobileMenu.classList.toggle("hidden");
    });
  }

});
