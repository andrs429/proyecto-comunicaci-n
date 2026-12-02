const root = document.documentElement;
const themeToggle = document.querySelector(".theme-toggle");
const progress = document.querySelector(".progress");

const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
  root.dataset.theme = savedTheme;
}

function updateThemeButton() {
  const isDark = root.dataset.theme === "dark";
  themeToggle.textContent = isDark ? "☀" : "◐";
  themeToggle.setAttribute("aria-label", isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro");
  themeToggle.setAttribute("title", isDark ? "Modo claro" : "Modo oscuro");
}

updateThemeButton();

themeToggle.addEventListener("click", () => {
  const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = nextTheme;
  localStorage.setItem("theme", nextTheme);
  updateThemeButton();
});

function updateProgress() {
  const available = document.documentElement.scrollHeight - window.innerHeight;
  const percentage = available > 0 ? (window.scrollY / available) * 100 : 0;
  progress.style.width = `${Math.min(100, percentage)}%`;
}

window.addEventListener("scroll", updateProgress, { passive: true });
window.addEventListener("resize", updateProgress);
updateProgress();

const revealItems = document.querySelectorAll(".card, section h2, .flow li");
revealItems.forEach((item) => item.classList.add("reveal"));

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}

const sections = [...document.querySelectorAll("section[id]")];
const navLinks = [...document.querySelectorAll(".top nav a")];

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (!visible) return;

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.hash === `#${visible.target.id}`);
    });
  }, { rootMargin: "-20% 0px -65%", threshold: [0.05, 0.25, 0.5] });

  sections.forEach((section) => sectionObserver.observe(section));
}

const evidenceModal = document.querySelector(".evidence-modal");
const modalImage = evidenceModal?.querySelector(".modal-image");
const modalTitle = evidenceModal?.querySelector(".modal-title");
const modalClose = evidenceModal?.querySelector(".modal-close");

document.querySelectorAll(".evidence-item").forEach((item) => {
  item.addEventListener("click", () => {
    modalTitle.textContent = item.dataset.title;
    modalImage.src = item.dataset.image;
    modalImage.alt = item.querySelector("img").alt;
    evidenceModal.showModal();
  });
});

modalClose?.addEventListener("click", () => evidenceModal.close());

evidenceModal?.addEventListener("click", (event) => {
  if (event.target === evidenceModal) evidenceModal.close();
});
