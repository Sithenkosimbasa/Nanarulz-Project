document.addEventListener("DOMContentLoaded", () => {
  // Mobile nav toggle
  const toggle = document.querySelector(".nav-toggle");
  if (toggle) {
    toggle.addEventListener("click", () => {
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!expanded));
      document.body.classList.toggle("nav-open");
    });
  }

  // Close menu when clicking a link (mobile)
  document.querySelectorAll("#primary-nav a").forEach((a) => {
    a.addEventListener("click", () => {
      document.body.classList.remove("nav-open");
      if (toggle) toggle.setAttribute("aria-expanded", "false");
    });
  });

  // Current year in footer
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Lightbox functionality for the gallery
  const lightbox = document.getElementById("lightbox");
  if (lightbox) {
    const lightboxImg = lightbox.querySelector(".lightbox-img");
    const lightboxCaption = lightbox.querySelector(".lightbox-caption");
    const closeBtn = lightbox.querySelector(".lightbox-close");
    const galleryItems = document.querySelectorAll(".gallery-item");

    galleryItems.forEach((item) => {
      item.addEventListener("click", () => {
        const img = item.querySelector("img");
        const caption = item.querySelector("figcaption");

        lightboxImg.src = img.src;
        const altText = img.alt;
        const processedAlt = altText.replace("Haircut style", "").trim();
        lightboxCaption.textContent = caption
          ? caption.textContent
          : processedAlt;
        lightbox.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden"; // Prevent scrolling background
      });
    });

    const closeLightbox = () => {
      lightbox.setAttribute("aria-hidden", "true");
      document.body.style.overflow = ""; // Restore scrolling
    };

    closeBtn.addEventListener("click", closeLightbox);

    // Close lightbox when clicking on the background
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });

    // Close lightbox with Escape key
    document.addEventListener("keydown", (e) => {
      if (
        e.key === "Escape" &&
        lightbox.getAttribute("aria-hidden") === "false"
      ) {
        closeLightbox();
      }
    });
  }
});
