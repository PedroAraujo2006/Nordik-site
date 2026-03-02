// Scroll suave para seções
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const y = el.getBoundingClientRect().top + window.scrollY - 80;
  window.scrollTo({ top: y, behavior: "smooth" });
}

// Reveal cinematográfico ao rolar
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("reveal-visible");
      }
    });
  },
  { threshold: 0.15 }
);

document
  .querySelectorAll(".section, .card-produto, .parallax, .video-portal")
  .forEach((el) => {
    el.classList.add("reveal");
    observer.observe(el);
  });

// Neve minimalista
const snowLayer = document.getElementById("snow-layer");
const isMobile = window.matchMedia("(max-width: 768px)").matches;
const SNOW_COUNT = isMobile ? 25 : 55;

for (let i = 0; i < SNOW_COUNT; i++) {
  const flake = document.createElement("span");
  const size = Math.random() * 3 + 1;
  const left = Math.random() * 100;
  const duration = Math.random() * 12 + 8;
  const delay = Math.random() * 10;

  flake.style.position = "absolute";
  flake.style.top = "-5%";
  flake.style.left = left + "%";
  flake.style.width = size + "px";
  flake.style.height = size + "px";
  flake.style.borderRadius = "50%";
  flake.style.background = "rgba(255,255,255,0.7)";
  flake.style.boxShadow = "0 0 6px rgba(255,255,255,0.6)";
  flake.style.opacity = "0.8";
  flake.style.animation = `snow-fall ${duration}s linear ${delay}s infinite`;

  snowLayer.appendChild(flake);
}

// Animação da neve
const style = document.createElement("style");
style.innerHTML = `
@keyframes snow-fall {
  0% {
    transform: translateY(0) translateX(0);
    opacity: 0;
  }
  10% {
    opacity: 0.8;
  }
  100% {
    transform: translateY(110vh) translateX(20px);
    opacity: 0;
  }
}
`;
document.head.appendChild(style);

// Cursor de luz (somente desktop)
const cursorLight = document.querySelector(".cursor-light");
if (!isMobile && cursorLight) {
  document.addEventListener("mousemove", (e) => {
    cursorLight.style.opacity = "1";
    cursorLight.style.left = e.clientX + "px";
    cursorLight.style.top = e.clientY + "px";
  });
}

// Menu hambúrguer
const hamburgerBtn = document.getElementById("hamburgerBtn");
const mainNav = document.getElementById("mainNav");

if (hamburgerBtn && mainNav) {
  hamburgerBtn.addEventListener("click", () => {
    hamburgerBtn.classList.toggle("active");
    mainNav.classList.toggle("open");
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      if (mainNav.classList.contains("open")) {
        mainNav.classList.remove("open");
        hamburgerBtn.classList.remove("active");
      }
    });
  });
}

// Botão flutuante com runa (leva ao ritual)
const floatingRuneBtn = document.getElementById("floatingRuneBtn");
if (floatingRuneBtn) {
  floatingRuneBtn.addEventListener("click", () => {
    scrollToSection("ritual");
  });
}
