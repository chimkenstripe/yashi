const fadeItems = document.querySelectorAll(".fade-up");
const polaroids = document.querySelectorAll(".polaroid");
const lightbox = document.querySelector("#lightbox");
const lightboxCaption = document.querySelector("#lightbox-caption");
const closeLightbox = document.querySelector("#close-lightbox");
const siteMusic = document.querySelector("#site-music");
const musicToggle = document.querySelector("#music-toggle");
const closing = document.querySelector("#closing");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  },
  { threshold: 0.04 }
);

fadeItems.forEach((item) => observer.observe(item));

const closingObserver = new IntersectionObserver(
  ([entry]) => {
    if (!entry.isIntersecting) return;
    closing.classList.add("started");
    closingObserver.disconnect();
  },
  { threshold: 0.35 }
);

closingObserver.observe(closing);

polaroids.forEach((polaroid) => {
  polaroid.addEventListener("click", () => {
    polaroids.forEach((item) => item.classList.remove("open"));
    polaroid.classList.add("open");
    lightboxCaption.textContent = polaroid.dataset.caption;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  });
});

function hideLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  polaroids.forEach((item) => item.classList.remove("open"));
}

closeLightbox.addEventListener("click", hideLightbox);
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) hideLightbox();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") hideLightbox();
});

siteMusic.volume = 0.42;

function updateMusicButton() {
  const isPlaying = !siteMusic.paused;
  musicToggle.textContent = isPlaying ? "pause" : "play";
  musicToggle.setAttribute("aria-pressed", String(isPlaying));
}

async function startMusic() {
  try {
    await siteMusic.play();
    updateMusicButton();
    removeMusicFallback();
  } catch {
    updateMusicButton();
  }
}

function removeMusicFallback() {
  window.removeEventListener("pointerdown", startMusic);
  window.removeEventListener("keydown", startMusic);
  window.removeEventListener("scroll", startMusic);
}

musicToggle.addEventListener("pointerdown", (event) => event.stopPropagation());
musicToggle.addEventListener("keydown", (event) => event.stopPropagation());
musicToggle.addEventListener("click", () => {
  if (siteMusic.paused) {
    startMusic();
  } else {
    siteMusic.pause();
    updateMusicButton();
  }
});

siteMusic.addEventListener("play", updateMusicButton);
siteMusic.addEventListener("pause", updateMusicButton);
startMusic();
window.addEventListener("pointerdown", startMusic, { once: true });
window.addEventListener("keydown", startMusic, { once: true });
window.addEventListener("scroll", startMusic, { once: true, passive: true });
updateMusicButton();
