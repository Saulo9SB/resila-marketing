/* =========================================================
   RESILA MARKETING · Interacciones
   ========================================================= */

/* ⚠️ CAMBIA AQUÍ TU NÚMERO DE WHATSAPP
   Formato: 52 + 10 dígitos, sin espacios ni signos. Ej: 5215512345678 */
const WHATSAPP = "5214791043726";

const waLink = (msg) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;

/* Todos los botones con la clase .js-wa abren WhatsApp con su mensaje */
document.querySelectorAll(".js-wa").forEach((el) => {
  el.href = waLink(el.dataset.msg || "Hola Resila, quiero información.");
  el.target = "_blank";
  el.rel = "noopener";
});

/* Menú móvil */
const toggle = document.getElementById("navToggle");
const menu = document.getElementById("menu");
toggle.addEventListener("click", () => {
  const open = toggle.getAttribute("aria-expanded") === "true";
  toggle.setAttribute("aria-expanded", String(!open));
  toggle.setAttribute("aria-label", open ? "Abrir menú" : "Cerrar menú");
  menu.classList.toggle("is-open", !open);
});
menu.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Abrir menú");
    menu.classList.remove("is-open");
  })
);

/* Línea inferior de la navegación al hacer scroll */
const nav = document.querySelector(".nav");
const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 40);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* Pestañas de precios (con flechas del teclado) */
const tabs = [...document.querySelectorAll(".tab")];
const selectTab = (tab) => {
  tabs.forEach((t) => {
    const active = t === tab;
    t.classList.toggle("is-active", active);
    t.setAttribute("aria-selected", String(active));
    t.tabIndex = active ? 0 : -1;
    document.getElementById(t.getAttribute("aria-controls")).hidden = !active;
  });
};
tabs.forEach((tab, i) => {
  tab.addEventListener("click", () => selectTab(tab));
  tab.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const next = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
    selectTab(next);
    next.focus();
  });
});

/* Formulario de contacto → mensaje de WhatsApp */
const form = document.getElementById("contactForm");
const error = document.getElementById("formError");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const nombre = (data.get("nombre") || "").trim();
  const nameInput = document.getElementById("f-nombre");

  if (!nombre) {
    error.hidden = false;
    nameInput.setAttribute("aria-invalid", "true");
    nameInput.focus();
    return;
  }
  error.hidden = true;
  nameInput.removeAttribute("aria-invalid");

  const negocio = (data.get("negocio") || "").trim();
  const mensaje = (data.get("mensaje") || "").trim();
  const texto = [
    `Hola Resila, soy ${nombre}${negocio ? ` de ${negocio}` : ""}.`,
    `Me interesa: ${data.get("servicio")}.`,
    mensaje && `Detalles: ${mensaje}`,
  ].filter(Boolean).join("\n");

  window.open(waLink(texto), "_blank", "noopener");
});

/* Año actual en el pie */
document.getElementById("year").textContent = new Date().getFullYear();
