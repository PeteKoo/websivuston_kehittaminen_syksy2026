/* =============================================================
   MAIN.JS – the interactive features of the website
   -------------------------------------------------------------
   Loaded with "defer", so it runs after the HTML is ready.
   Every feature checks first that its elements exist on the
   page, so the same file works on all three pages.

   1. Light / dark mode button
   2. Mobile menu (hamburger button)
   3. Header shadow + back-to-top button when scrolling
   4. Scroll reveal animations
   5. Image carousels (slideshows)
   6. Lightbox (click a photo to see it big)
   7. Contact form (shows a thank-you message, sends nothing)
   8. Current year in the footer
   ============================================================= */


/* ---------- 1. LIGHT / DARK MODE ---------- */
const themeButton = document.querySelector(".theme-toggle");

// Shows a moon in light mode and a sun in dark mode
function updateThemeIcon() {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  themeButton.textContent = isDark ? "☀" : "☾";
  themeButton.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
}

if (themeButton) {
  updateThemeIcon();
  themeButton.addEventListener("click", function () {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next); // CSS changes the colours
    localStorage.setItem("theme", next);                       // remembered on the next visit
    updateThemeIcon();
  });
}


/* ---------- 2. MOBILE MENU ---------- */
const menuButton = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");

if (menuButton && navMenu) {
  menuButton.addEventListener("click", function () {
    const isOpen = navMenu.classList.toggle("open");          // add or remove .open
    menuButton.setAttribute("aria-expanded", String(isOpen)); // tells screen readers
    menuButton.textContent = isOpen ? "✕" : "☰";
  });

  // Close the menu after a link is clicked (useful for #anchor links)
  navMenu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      navMenu.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.textContent = "☰";
    });
  });
}


/* ---------- 3. SCROLL EFFECTS ---------- */
const header = document.querySelector(".site-header");
const backToTop = document.querySelector(".back-to-top");

window.addEventListener("scroll", function () {
  const scrolled = window.scrollY > 50;
  header.classList.toggle("scrolled", scrolled);                    // shadow under the header
  if (backToTop) {
    backToTop.classList.toggle("visible", window.scrollY > 600);    // show the ↑ button
  }
});

if (backToTop) {
  backToTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}


/* ---------- 4. SCROLL REVEAL ----------
   IntersectionObserver tells us when an element enters the screen.
   Then we add .is-visible and the CSS transition fades it in. */
const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target); // animate only once
      }
    });
  }, { threshold: 0.15 });

  revealElements.forEach(function (el) {
    observer.observe(el);
  });
} else {
  // Very old browsers: just show everything
  revealElements.forEach(function (el) {
    el.classList.add("is-visible");
  });
}


/* ---------- 5. CAROUSELS ----------
   Each .carousel works on its own. The function below:
   - creates one dot button per slide
   - moves the track with translateX when arrows/dots are clicked
   - changes the slide automatically every 5 seconds
   - pauses while the mouse is over the carousel
   - supports swiping on phones */
document.querySelectorAll(".carousel").forEach(function (carousel) {
  const track = carousel.querySelector(".carousel-track");
  const slides = carousel.querySelectorAll(".carousel-slide");
  const prevBtn = carousel.querySelector(".prev");
  const nextBtn = carousel.querySelector(".next");
  const dotsBox = carousel.querySelector(".carousel-dots");
  const caption = carousel.parentElement.querySelector(".carousel-caption");
  let index = 0;
  let timer;

  // Create the dots
  slides.forEach(function (slide, i) {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", "Show photo " + (i + 1));
    dot.addEventListener("click", function () {
      goTo(i);
      restart();
    });
    dotsBox.appendChild(dot);
  });
  const dots = dotsBox.querySelectorAll("button");

  // Show slide number i
  function goTo(i) {
    index = (i + slides.length) % slides.length;          // wraps around: after the last comes the first
    track.style.transform = "translateX(-" + index * 100 + "%)";
    dots.forEach(function (dot, d) {
      dot.classList.toggle("active", d === index);
    });
    if (caption) {
      caption.textContent = slides[index].querySelector("img").alt +
        " (" + (index + 1) + " / " + slides.length + ")";
    }
  }

  // Automatic slideshow
  function start() {
    timer = setInterval(function () {
      goTo(index + 1);
    }, 5000);
  }
  function stop() {
    clearInterval(timer);
  }
  function restart() {
    stop();
    start();
  }

  prevBtn.addEventListener("click", function () {
    goTo(index - 1);
    restart();
  });
  nextBtn.addEventListener("click", function () {
    goTo(index + 1);
    restart();
  });

  carousel.addEventListener("mouseenter", stop);
  carousel.addEventListener("mouseleave", start);

  // Swipe on touch screens: compare where the finger started and ended
  let touchStartX = 0;
  carousel.addEventListener("touchstart", function (e) {
    touchStartX = e.touches[0].clientX;
  }, { passive: true });
  carousel.addEventListener("touchend", function (e) {
    const diff = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(diff) > 50) {
      goTo(diff < 0 ? index + 1 : index - 1);
      restart();
    }
  });

  goTo(0);
  start();
});


/* ---------- 6. LIGHTBOX ----------
   Clicking a carousel photo opens it big in a <dialog>.
   Escape key, the ✕ button or clicking outside closes it. */
const lightbox = document.querySelector(".lightbox");

if (lightbox) {
  const lightboxImg = lightbox.querySelector("img");
  const lightboxText = lightbox.querySelector("p");

  document.querySelectorAll(".carousel-slide img").forEach(function (img) {
    img.addEventListener("click", function () {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxText.textContent = img.alt;
      lightbox.showModal();
    });
  });

  lightbox.querySelector(".lightbox-close").addEventListener("click", function () {
    lightbox.close();
  });

  // A click on the dark background (the dialog itself, not the image) closes it
  lightbox.addEventListener("click", function (e) {
    if (e.target === lightbox) {
      lightbox.close();
    }
  });
}


/* ---------- 7. CONTACT FORM ----------
   The form does not send anything anywhere. We stop the normal
   sending (preventDefault), check the fields with the browser's
   own validation and show a thank-you message. */
const form = document.querySelector(".contact-form form");

if (form) {
  const success = document.querySelector(".form-success");
  const range = form.querySelector("#budget");
  const rangeOutput = form.querySelector(".range-value");

  // Shows the value of the slider next to it while it is dragged
  if (range && rangeOutput) {
    range.addEventListener("input", function () {
      rangeOutput.textContent = range.value + " €";
    });
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = form.querySelector("#name").value.trim();
    success.textContent = "Thank you, " + name + "! Your message was received. " +
      "(This is a demo form, so nothing was actually sent.)";
    success.classList.add("show");
    form.reset();
    if (rangeOutput) {
      rangeOutput.textContent = range.value + " €";
    }
  });
}


/* ---------- 8. FOOTER YEAR ---------- */
document.querySelectorAll(".year").forEach(function (el) {
  el.textContent = new Date().getFullYear();
});
