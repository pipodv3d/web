// Completa estos datos una sola vez y aparecerán en el pie de todas las páginas.
window.PIPODV3D_CONTACTO = {
  whatsapp: "34672558103", // Número internacional sin +, espacios ni guiones.
  email: "info@pipodv3d.com",
  instagram: "https://www.instagram.com/pipodv3d/",
  tiktok: "https://www.tiktok.com/@pipodv3d",
  makerworld: "https://makerworld.com/es/@PipodV3D"
};

(() => {
  const contact = window.PIPODV3D_CONTACTO;
  document.querySelectorAll(".maker-icon").forEach(icon => {
    icon.setAttribute("viewBox", "0 0 28 28");
    icon.style.fill = "currentColor";
    icon.style.stroke = "none";
    icon.innerHTML = '<path d="M27.2867 2.68142 20.8492 .160571 20.4386 0 20.0257 .160571 13.9977 2.51861 7.96978 .160571 7.56139 0 7.15188 .160571 .713275 2.68142 0 2.96102V25.0401l.713275 .2785 6.438605 2.5208L7.56139 28l.40952-.1606L14 25.4814l6.028 2.358L20.4386 28l.4105-.1606 6.4376-2.5208L28 25.0401V2.96102l-.7133-.2796ZM20.4386 1.20372l6.4386 2.52198v9.1099l-6.4386-2.5198V1.20372Zm-6.0291 12.67498 6.0291-2.358 6.0291 2.358 .3071 .1202-.3071 .1201-6.0291 2.3581-6.0291-2.3581-.3071-.12 .3071-.1203ZM7.56139 1.20372 14 3.7257v9.1099l-6.43861-2.5209V1.20372ZM1.53343 13.8787l6.02796-2.358 6.02911 2.358 .3071 .1202-.3071 .1201-6.02911 2.3581-6.02796-2.3581-.30714-.12 .30714-.1203ZM1.12504 24.2732v-9.1144l6.43861 2.5197v9.111l-6.43861-2.5163Zm12.87716 0v-9.1144l6.4387 2.5197v9.111l-6.4387-2.5163Z"/>';
  });
  const links = [];
  const phone = String(contact.whatsapp || "").replace(/\D/g, "");
  if (/^\d{8,15}$/.test(phone)) links.push(`<a href="https://wa.me/${phone}" target="_blank" rel="noopener noreferrer">WhatsApp</a>`);
  if (contact.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email)) links.push(`<a href="mailto:${contact.email}?subject=${encodeURIComponent("Consulta desde PipodV 3D")}" aria-label="Enviar un correo a ${contact.email}">${contact.email}</a>`);
  for (const [label, value] of [["Instagram", contact.instagram], ["TikTok", contact.tiktok], ["MakerWorld", contact.makerworld]]) {
    try {
      const url = new URL(value);
      if (url.protocol === "https:") links.push(`<a href="${url.href}" target="_blank" rel="noopener noreferrer">${label}</a>`);
    } catch { /* No se muestra una red social hasta que se añada un enlace válido. */ }
  }
  document.querySelectorAll("[data-contact-links]").forEach(container => {
    container.innerHTML = links.length ? links.join("") : '<span class="contact-pending">Datos de contacto pendientes de añadir.</span>';
  });
})();
