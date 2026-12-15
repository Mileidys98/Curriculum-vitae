const progressBar = document.getElementById("reading-progress");
const timeline = document.querySelector(".timeline");
const timelineFill = document.getElementById("timeline-fill");
const hero = document.querySelector(".hero");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

window.requestAnimationFrame(() => {
  hero.classList.add("is-loaded");
});

const revealElements = document.querySelectorAll(".reveal");

if (reducedMotion || !("IntersectionObserver" in window)) {
  revealElements.forEach((element) => element.classList.add("is-visible"));
} else {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: "0px 0px -40px"
  });

  revealElements.forEach((element) => revealObserver.observe(element));
}

function updateScrollEffects() {
  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pageProgress = scrollableHeight > 0
    ? Math.min(100, Math.max(0, (window.scrollY / scrollableHeight) * 100))
    : 100;

  progressBar.style.width = `${pageProgress}%`;

  if (timeline && timelineFill) {
    const rect = timeline.getBoundingClientRect();
    const viewportPoint = window.innerHeight * 0.72;
    const timelineProgress = Math.min(
      100,
      Math.max(0, ((viewportPoint - rect.top) / rect.height) * 100)
    );
    timelineFill.style.height = `${timelineProgress}%`;
  }
}

let scrollFrame = null;

window.addEventListener("scroll", () => {
  if (scrollFrame) return;
  scrollFrame = window.requestAnimationFrame(() => {
    updateScrollEffects();
    scrollFrame = null;
  });
}, { passive: true });

window.addEventListener("resize", updateScrollEffects);
updateScrollEffects();

document.getElementById("print-cv").addEventListener("click", () => {
  window.print();
});
