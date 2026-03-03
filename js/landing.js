// Scroll suave
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const y = el.getBoundingClientRect().top + window.scrollY - 80;
  window.scrollTo({ top: y, behavior: "smooth" });
}

// Reveal
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("reveal-visible");
      }
    });
  },
  { threshold: 0.18 }
);

document
  .querySelectorAll(".section, .card-produto, .parallax, .video-portal, .beneficio-card, .depo-card, .cta-final-content")
  .forEach((el) => {
    el.classList.add("reveal");
    observer.observe(el);
  });

// Neve
const snowLayer = document.getElementById("snow-layer");
const isMobile = window.matchMedia("(max-width: 768px)").matches;
const SNOW_COUNT = isMobile ? 20 : 65;

for (let i = 0; i < SNOW_COUNT; i++) {
  const flake = document.createElement("span");
  const size = Math.random() * 3 + 1.2;
  const left = Math.random() * 100;
  const duration = Math.random() * 14 + 10;
  const delay = Math.random() * 12;

  flake.style.cssText = `
    position: absolute;
    top: -5%;
    left: ${left}%;
    width: ${size}px;
    height: ${size}px;
    border-radius: 50%;
    background: rgba(255,255,255,0.75);
    box-shadow: 0 0 8px rgba(255,255,255,0.7);
    opacity: 0.9;
    animation: snow-fall ${duration}s linear ${delay}s infinite;
    will-change: transform;
  `;

  snowLayer.appendChild(flake);
}

// Keyframes neve
const style = document.createElement("style");
style.innerHTML = `
@keyframes snow-fall {
  0% { transform: translateY(0); opacity: 0.9; }
  100% { transform: translateY(120vh); opacity: 0.2; }
}
`;
document.head.appendChild(style);

// Menu mobile
const hamburgerBtn = document.getElementById("hamburgerBtn");
const mainNav = document.getElementById("mainNav");

hamburgerBtn.addEventListener("click", () => {
  hamburgerBtn.classList.toggle("active");
  mainNav.classList.toggle("open");
});
