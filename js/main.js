/* ============================================================
   PlayStudio — main.js
   ============================================================ */

/* ------------------------------------------------------------
   CONFIG  ·  EDITAR ACÁ
   ------------------------------------------------------------
   WHATSAPP_NUMBER: número en formato internacional SIN "+", SIN espacios.
   Argentina móvil = 54 9 + característica + número.
   >>> IMPORTANTE: confirmar/reemplazar por el WhatsApp REAL del salón.
   (El 4627-5385 del frente es la línea fija; para WhatsApp se necesita el celular.)
------------------------------------------------------------ */
const CONFIG = {
  WHATSAPP_NUMBER: "5491126485388", // WhatsApp PlayStudio (+54 9 11 2648-5388)
};

(function () {
  "use strict";

  /* ---------- WhatsApp links ---------- */
  const waBase = "https://wa.me/" + CONFIG.WHATSAPP_NUMBER;
  document.querySelectorAll(".js-wa").forEach(function (el) {
    const msg = el.getAttribute("data-msg") || "Hola PlayStudio, quiero hacer una consulta.";
    el.setAttribute("href", waBase + "?text=" + encodeURIComponent(msg));
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener");
  });

  /* ---------- Año en footer ---------- */
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  /* ---------- Header scroll state ---------- */
  const header = document.querySelector("[data-header]");
  const onScroll = function () {
    if (window.scrollY > 24) header.classList.add("scrolled");
    else header.classList.remove("scrolled");
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Menú mobile ---------- */
  const toggle = document.getElementById("navToggle");
  const menu = buildMobileMenu();

  function buildMobileMenu() {
    const nav = document.getElementById("nav");
    const m = document.createElement("div");
    m.className = "mobile-menu";
    m.id = "mobileMenu";
    // Copiar links del nav + CTA
    nav.querySelectorAll("a").forEach(function (a) {
      const link = document.createElement("a");
      link.href = a.getAttribute("href");
      link.textContent = a.textContent;
      m.appendChild(link);
    });
    const cta = document.createElement("a");
    cta.className = "btn btn-primary js-wa";
    cta.setAttribute("data-msg", "Hola PlayStudio, quiero consultar disponibilidad para un cumpleaños.");
    cta.href = waBase + "?text=" + encodeURIComponent("Hola PlayStudio, quiero consultar disponibilidad para un cumpleaños.");
    cta.target = "_blank"; cta.rel = "noopener";
    cta.innerHTML = '<span class="wa-ico" aria-hidden="true"></span>Reservar por WhatsApp';
    m.appendChild(cta);
    document.body.appendChild(m);
    return m;
  }

  function closeMenu() {
    menu.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }
  if (toggle) {
    toggle.addEventListener("click", function () {
      const open = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.style.overflow = open ? "hidden" : "";
    });
    menu.addEventListener("click", function (e) {
      if (e.target.tagName === "A") closeMenu();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });
  }

  /* ---------- Smooth scroll con offset de header ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      const id = a.getAttribute("href");
      if (id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 64;
      window.scrollTo({ top: top, behavior: "smooth" });
    });
  });

  /* ---------- Reveal on scroll ----------
     Método basado en getBoundingClientRect + red de seguridad.
     No depende de IntersectionObserver, así el contenido nunca
     queda atrapado en opacity:0 si el observer no dispara. */
  const revealEls = Array.prototype.slice.call(
    document.querySelectorAll(".reveal, .section-head, .event-card, .feature, .step, .quote, .stat-card, .g-item, .acc-item")
  );
  revealEls.forEach(function (el) {
    if (!el.classList.contains("reveal")) el.classList.add("reveal");
  });

  let ticking = false;
  function checkReveal() {
    const vh = window.innerHeight || document.documentElement.clientHeight;
    for (let i = revealEls.length - 1; i >= 0; i--) {
      const el = revealEls[i];
      const rc = el.getBoundingClientRect();
      if (rc.top < vh * 0.92 && rc.bottom > 0) {
        el.classList.add("in");
        revealEls.splice(i, 1);
      }
    }
    ticking = false;
  }
  function requestReveal() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(checkReveal);
  }
  checkReveal();
  window.addEventListener("scroll", requestReveal, { passive: true });
  window.addEventListener("resize", requestReveal, { passive: true });
  window.addEventListener("load", checkReveal);
  // Red de seguridad: si algo no se reveló, mostrarlo igual.
  setTimeout(function () { revealEls.forEach(function (el) { el.classList.add("in"); }); }, 2600);

  /* ---------- Acordeón FAQ ---------- */
  document.querySelectorAll(".acc-item").forEach(function (item) {
    const btn = item.querySelector(".acc-btn");
    btn.addEventListener("click", function () {
      const open = item.classList.contains("open");
      document.querySelectorAll(".acc-item.open").forEach(function (o) {
        if (o !== item) { o.classList.remove("open"); o.querySelector(".acc-btn").setAttribute("aria-expanded", "false"); }
      });
      item.classList.toggle("open", !open);
      btn.setAttribute("aria-expanded", (!open).toString());
    });
  });

  /* ---------- Lightbox galería ---------- */
  const gItems = Array.from(document.querySelectorAll(".g-item"));
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lbImg");
  const lbCap = document.getElementById("lbCap");
  let current = 0;

  function openLb(i) {
    current = (i + gItems.length) % gItems.length;
    const el = gItems[current];
    lbImg.src = el.getAttribute("data-src");
    lbImg.alt = el.querySelector("img") ? el.querySelector("img").alt : "";
    lbCap.textContent = el.getAttribute("data-cap") || "";
    lb.classList.add("open");
    lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
  function closeLb() {
    lb.classList.remove("open");
    lb.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
  gItems.forEach(function (el, i) {
    el.addEventListener("click", function () { openLb(i); });
  });
  if (lb) {
    lb.querySelector(".lb-close").addEventListener("click", closeLb);
    lb.querySelector(".lb-next").addEventListener("click", function () { openLb(current + 1); });
    lb.querySelector(".lb-prev").addEventListener("click", function () { openLb(current - 1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) closeLb(); });
    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") closeLb();
      if (e.key === "ArrowRight") openLb(current + 1);
      if (e.key === "ArrowLeft") openLb(current - 1);
    });
  }
})();
