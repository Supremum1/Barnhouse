const BOOKING_URL = "https://api.whatsapp.com/send/?phone=77087759643&text&type=phone_number&app_absent=0&utm_source=ig";

document.querySelectorAll(".booking-link").forEach((link) => {
  link.href = BOOKING_URL;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
});

document.querySelector("#year").textContent = new Date().getFullYear();

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px" },
);

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const reviewVideoObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      const video = entry.target;
      if (entry.isIntersecting) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  },
  { threshold: 0.25 },
);

document.querySelectorAll(".review-video").forEach((video) => reviewVideoObserver.observe(video));

document.querySelectorAll("[data-film-reel]").forEach((reel) => {
  const track = reel.querySelector(".film-reel-track");
  const group = reel.querySelector(".film-reel-group");
  const clone = group.cloneNode(true);
  clone.setAttribute("aria-hidden", "true");
  clone.querySelectorAll("img").forEach((image) => image.alt = "");
  track.append(clone);

  const updateDistance = () => {
    const gap = Number.parseFloat(getComputedStyle(track).gap) || 0;
    track.style.setProperty("--reel-distance", `${group.getBoundingClientRect().width + gap}px`);
  };

  updateDistance();
  window.addEventListener("load", updateDistance, { once: true });
  new ResizeObserver(updateDistance).observe(group);
});

const galleries = {
  house: [
    ["про_дом_1.png", ""],
    ["про_дом_2.png", ""],
    ["про_дом_3.png", ""],
  ],
  bath: [
    ["инфраструктура/баня1.png", ""], ["инфраструктура/баня2.png", ""],
    ["инфраструктура/баня3.png", ""], ["инфраструктура/баня4.jpg", ""],
    ["инфраструктура/баня5.jpg", ""], ["инфраструктура/баня6.jpg", ""],
    ["инфраструктура/баня7.png", ""],
  ],
};

document.querySelectorAll("[data-carousel]").forEach((carousel) => {
  const viewport = carousel.querySelector(".carousel-viewport");
  const slides = [...carousel.querySelectorAll("[data-carousel-item]")];
  const current = carousel.querySelector(".carousel-current");
  const move = (direction) => {
    const gap = Number.parseFloat(getComputedStyle(carousel.querySelector(".carousel-track")).columnGap) || 0;
    const step = slides[0].getBoundingClientRect().width + gap;
    viewport.scrollBy({ left: direction * step, behavior: "smooth" });
  };
  carousel.querySelector(".carousel-prev").addEventListener("click", () => move(-1));
  carousel.querySelector(".carousel-next").addEventListener("click", () => move(1));
  viewport.addEventListener("scroll", () => {
    if (!current) return;
    const gap = Number.parseFloat(getComputedStyle(carousel.querySelector(".carousel-track")).columnGap) || 0;
    const step = slides[0].getBoundingClientRect().width + gap;
    const index = Math.min(slides.length - 1, Math.max(0, Math.round(viewport.scrollLeft / step)));
    current.textContent = String(index + 1).padStart(2, "0");
  }, { passive: true });
});

const lightbox = document.querySelector(".lightbox");
const lightboxImage = lightbox.querySelector("img");
const lightboxCaption = lightbox.querySelector("figcaption");
let currentGallery = "place";
let currentIndex = 0;

function showLightboxImage() {
  const [source, caption] = galleries[currentGallery][currentIndex];
  lightboxImage.src = source;
  lightboxImage.alt = caption;
  lightboxCaption.textContent = caption ? `${caption} · ${currentIndex + 1} / ${galleries[currentGallery].length}` : "";
}

document.querySelectorAll("[data-gallery]").forEach((button) => {
  button.addEventListener("click", () => {
    currentGallery = button.dataset.gallery;
    currentIndex = Number(button.dataset.index);
    showLightboxImage();
    lightbox.showModal();
    document.body.classList.add("lightbox-open");
  });
});

function moveLightbox(direction) {
  const length = galleries[currentGallery].length;
  currentIndex = (currentIndex + direction + length) % length;
  showLightboxImage();
}

lightbox.querySelector(".lightbox-prev").addEventListener("click", () => moveLightbox(-1));
lightbox.querySelector(".lightbox-next").addEventListener("click", () => moveLightbox(1));
lightbox.querySelector(".lightbox-close").addEventListener("click", () => lightbox.close());
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.close();
});
lightbox.addEventListener("close", () => document.body.classList.remove("lightbox-open"));

document.addEventListener("keydown", (event) => {
  if (!lightbox.open) return;
  if (event.key === "ArrowLeft") moveLightbox(-1);
  if (event.key === "ArrowRight") moveLightbox(1);
});
