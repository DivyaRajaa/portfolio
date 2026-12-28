document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const toggle = document.getElementById("menuToggle");
  const nav = document.getElementById("navLinks");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("show");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("show");
      toggle.setAttribute("aria-expanded", "false");
    }));
  }

  const modal = document.getElementById("certificateModal");
  const modalImage = document.getElementById("modalImage");
  const modalTitle = document.getElementById("modalTitle");
  const close = document.getElementById("modalClose");
  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    if (modalImage) modalImage.src = "";
  };
  document.querySelectorAll(".cert-card").forEach(card => card.addEventListener("click", () => {
    const image = card.dataset.image;
    if (!modal || !modalImage || !image) return;
    modalImage.src = image;
    modalImage.alt = card.dataset.title || "Certificate preview";
    if (modalTitle) modalTitle.textContent = card.dataset.title || "Certificate";
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  }));
  if (close) close.addEventListener("click", closeModal);
  if (modal) {
    modal.addEventListener("click", event => { if (event.target === modal) closeModal(); });
    document.addEventListener("keydown", event => { if (event.key === "Escape") closeModal(); });
  }
});
