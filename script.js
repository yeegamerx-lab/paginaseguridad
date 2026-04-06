const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
const navLinks = document.querySelectorAll('.site-nav a[href^="#"], .footer-nav a[href^="#"], .brand[href^="#"]');
const revealElements = document.querySelectorAll(".reveal");
const contactForm = document.querySelector("#contact-form");

function updateHeaderState() {
  if (!header) return;
  header.classList.toggle("is-scrolled", window.scrollY > 12);
}

function closeMenu() {
  if (!menuToggle || !siteNav) return;
  menuToggle.setAttribute("aria-expanded", "false");
  siteNav.classList.remove("is-open");
}

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    siteNav.classList.toggle("is-open", !isOpen);
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    closeMenu();
  });
});

window.addEventListener("scroll", updateHeaderState);
updateHeaderState();

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18 }
);

revealElements.forEach((element) => revealObserver.observe(element));

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const nombre = formData.get("nombre")?.toString().trim() || "";
    const empresa = formData.get("empresa")?.toString().trim() || "";
    const telefono = formData.get("telefono")?.toString().trim() || "";
    const correo = formData.get("correo")?.toString().trim() || "";
    const mensaje = formData.get("mensaje")?.toString().trim() || "";

    // Cambia el correo destino aquí si necesitas enviar el formulario a otra dirección.
    const subject = encodeURIComponent(`Solicitud de información - ${nombre || "Nuevo contacto"}`);
    const body = encodeURIComponent(
      [
        "Hola, me gustaría recibir información sobre sus servicios.",
        "",
        `Nombre: ${nombre}`,
        `Empresa: ${empresa || "No especificada"}`,
        `Teléfono: ${telefono}`,
        `Correo: ${correo}`,
        "",
        "Detalle de la solicitud:",
        mensaje
      ].join("\n")
    );

    window.location.href = `mailto:ventas@ehsconsultores.com.mx?subject=${subject}&body=${body}`;
  });
}
