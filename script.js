document.addEventListener("DOMContentLoaded", () => {
  // Fade-up animation observer
  const fadeElements = document.querySelectorAll(".fade-up");
  if (fadeElements.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
            entry.target.classList.remove("hide");
          } else {
            entry.target.classList.remove("show");
            entry.target.classList.add("hide");
          }
        });
      },
      { threshold: 0.15 }
    );
    fadeElements.forEach(el => observer.observe(el));
  }

  /* ================= ✅ FIXED Expandable Search ================= */

const searchBox = document.getElementById("searchBox");
const toggleBtn = document.getElementById("searchToggle");
const searchInput = document.getElementById("searchInput");

let timeout;

if (searchBox && toggleBtn && searchInput) {

  toggleBtn.addEventListener("click", (e) => {
    e.stopPropagation();

    if (searchBox.classList.contains("active")) {
      searchPage(); 
    } else {
      searchBox.classList.add("active");
      searchInput.focus();
      startAutoClose();
    }
  });

  searchInput.addEventListener("input", () => {
    startAutoClose();
  });

  searchInput.addEventListener("focus", () => {
    startAutoClose();
  });

  function startAutoClose() {
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      searchBox.classList.remove("active");
    }, 3000);
  }

  document.addEventListener("click", (e) => {
    if (!searchBox.contains(e.target)) {
      searchBox.classList.remove("active");
    }
  });
}

/* Enter key search */
  if (searchInput) {
    searchInput.addEventListener("keypress", function(e) {
      if (e.key === "Enter") {
        searchPage();
      }
    });
  }
});

/* Search Redirect */
function searchPage() {
  let input = document.getElementById("searchInput").value.toLowerCase().trim();

  if (input.includes("home")) window.location.href = "index.html";
  else if (input.includes("dwarka")) window.location.href = "dwarka.html";
  else if (input.includes("mohenjo") || input.includes("mohenjodaro") || input.includes("mohenjo-daro"))  window.location.href = "mohenjo-daro.html";
  else if (input.includes("lothal")) window.location.href = "lothal.html";
  else if (input.includes("takshashila")) window.location.href = "takshahshila.html";
  else if (input.includes("nalanda")) window.location.href = "nalanda.html";
  else if (input.includes("hampi") || input.includes("vijayanagar")) window.location.href = "hampi.html";
  else if (input.includes("reflection")) window.location.href = "reflection.html";
  else alert("Location not found. Try Dwarka, Nalanda, Hampi, etc.");
}

  // Active link management
  const links = document.querySelectorAll(".nav-link");
  if (links.length > 0) {
    links.forEach(link => {
      link.addEventListener("click", () => {
        links.forEach(l => l.classList.remove("active"));
        link.classList.add("active");
      });
    });
  }

  // Hero Slider logic
  const hero = document.getElementById("hero");
  const slides = document.querySelectorAll(".slider img");

  if (hero && slides.length > 0) {
    let currentSlide = 0;
    let sliderInterval = null;
    let hoverTimer = null;

    function showSlide(index) {
      slides.forEach((img, i) => {
        img.style.opacity = (i === index) ? "1" : "0";
      });
    }

    function startSlider() {
      if (slides.length === 0 || sliderInterval !== null) return;
      showSlide(currentSlide);
      sliderInterval = setInterval(() => {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
      }, 4000);
    }

    function stopSlider() {
      if (sliderInterval !== null) {
        clearInterval(sliderInterval);
        sliderInterval = null;
      }
      slides.forEach(img => img.style.opacity = "0");
      currentSlide = 0;
    }

    hero.addEventListener("mouseenter", () => {
      hoverTimer = setTimeout(() => {
        hero.classList.add("explore");
        startSlider();
      }, 700);
    });

    hero.addEventListener("mouseleave", () => {
      clearTimeout(hoverTimer);
      hero.classList.remove("explore");
      stopSlider();
    });
  }

  // Underwater frame logic (Dwarka)
  const frame = document.getElementById("underwaterFrame");
  const overlay = document.getElementById("overlay");

  if (frame && overlay) {
    frame.addEventListener("mousemove", function(e) {
      const rect = frame.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      overlay.style.background = `
        radial-gradient(circle 250px at ${x}px ${y}px,
        rgba(255, 255, 255, 0.25) 0%,
        rgba(0,15,30,0.4) 70%)
      `;
      frame.classList.add("active");
    });

    frame.addEventListener("mouseleave", function() {
      overlay.style.background = "rgba(0, 15, 30, 0.5)";
      frame.classList.remove("active");
    });
  }

  // Comparison Slider logic (Nalanda)
  const compSlider = document.getElementById("comparisonSlider");
  const afterWrapper = document.getElementById("afterWrapper");
  const handle = document.getElementById("sliderHandle");

  if (compSlider && afterWrapper && handle) {
    let isDragging = false;

    function moveSlider(clientX) {
      const rect = compSlider.getBoundingClientRect();
      let offsetX = clientX - rect.left;

      if (offsetX < 0) offsetX = 0;
      if (offsetX > rect.width) offsetX = rect.width;

      const percentage = (offsetX / rect.width) * 100;

      afterWrapper.style.width = percentage + "%";
      handle.style.left = percentage + "%";
    }

    compSlider.addEventListener("mousedown", function (e) {
      isDragging = true;
      moveSlider(e.clientX);
    });

    window.addEventListener("mousemove", function (e) {
      if (!isDragging) return;
      moveSlider(e.clientX);
    });

    window.addEventListener("mouseup", function () {
      isDragging = false;
    });

    compSlider.addEventListener("touchstart", function (e) {
      isDragging = true;
      moveSlider(e.touches[0].clientX);
    });

    window.addEventListener("touchmove", function (e) {
      if (!isDragging) return;
      moveSlider(e.touches[0].clientX);
    });

    window.addEventListener("touchend", function () {
      isDragging = false;
    });
  }

  /* Back To Top */
  const backToTop = document.getElementById("backToTop");

  if (backToTop) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 300) {
        backToTop.classList.add("show");
      } else {
        backToTop.classList.remove("show");
      }
    });

    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    const sections = document.querySelectorAll(".terracotta-section, .parchment-section");

    window.addEventListener("scroll", () => {
      let currentSection = null;
      let minDistance = Infinity;

      sections.forEach(section => {
        const rect = section.getBoundingClientRect();
        const distance = Math.abs(rect.top - window.innerHeight / 2);

        if (distance < minDistance) {
          minDistance = distance;
          currentSection = section;
        }
      });

      if (!currentSection) return;

      if (currentSection.classList.contains("parchment-section")) {
        backToTop.classList.add("maroon");
      } else {
        backToTop.classList.remove("maroon");
      }
    });
  }