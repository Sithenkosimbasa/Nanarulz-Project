<<<<<<< HEAD
document.addEventListener("DOMContentLoaded", () => {
  // Theme persistence and toggle
  const root = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");
  const metaTheme = document.querySelector('meta[name="theme-color"]');

  const applyTheme = (mode) => {
    if (mode === "dark") {
      root.setAttribute("data-theme", "dark");
      if (themeBtn) {
        themeBtn.textContent = "Light mode";
        themeBtn.setAttribute("aria-pressed", "true");
      }
      if (metaTheme) metaTheme.setAttribute("content", "#0a0a0a");
    } else {
      root.removeAttribute("data-theme");
      if (themeBtn) {
        themeBtn.textContent = "Dark mode";
        themeBtn.setAttribute("aria-pressed", "false");
      }
      if (metaTheme) metaTheme.setAttribute("content", "#ffffff");
    }
  };

  const saved = localStorage.getItem("nanarulz-theme");
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(saved || (prefersDark ? "dark" : "light"));

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const isDark = root.getAttribute("data-theme") === "dark";
      const next = isDark ? "light" : "dark";
      localStorage.setItem("nanarulz-theme", next);
      applyTheme(next);
    });
  }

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
=======
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for internal links
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Hover effects for service cards
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', () => card.classList.add('hover'));
        card.addEventListener('mouseleave', () => card.classList.remove('hover'));
    });

    // Testimonials carousel
    const carousel = document.querySelector('.testimonial-carousel');
    if (carousel) {
        let index = 0;
        const testimonials = carousel.querySelectorAll('.testimonial');
        const total = testimonials.length;

        function showTestimonial(i) {
            testimonials.forEach((t, j) => t.style.display = (i === j) ? 'block' : 'none');
        }

        showTestimonial(index);
        setInterval(() => {
            index = (index + 1) % total;
            showTestimonial(index);
        }, 5000);
    }

    // Mobile menu toggle
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');
    menuToggle.addEventListener('click', () => navLinks.classList.toggle('show'));
});



>>>>>>> 7362f7804c5c7eff2b76a2938918ddaa1dc45816
