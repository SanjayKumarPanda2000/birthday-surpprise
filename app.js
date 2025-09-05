// Romantic Birthday Wish Application JavaScript

// Global variables
let currentPage = "welcome";
let currentYear = "2017";
let candlesLit = 0;
let wishMade = false;

// Year data for the timeline modal
const yearData = {
  2017: {
    title: "Memories from 2017",
    photos: [
      { caption: "First beautiful moment", animation: "fade_heart_trail" },
      { caption: "Sweet beginning", animation: "slide_sparkle" },
      { caption: "Perfect day", animation: "zoom_glow" },
      { caption: "Unforgettable smile", animation: "float_petals" },
    ],
  },
  2018: {
    title: "Memories from 2018",
    photos: [
      { caption: "Getting closer", animation: "fade_heart_trail" },
      { caption: "Beautiful friendship", animation: "slide_sparkle" },
      { caption: "Sweet conversations", animation: "zoom_glow" },
      { caption: "Growing feelings", animation: "float_petals" },
    ],
  },
  2019: {
    title: "Memories from 2019",
    photos: [
      { caption: "Special moments", animation: "fade_heart_trail" },
      { caption: "Beautiful bond", animation: "slide_sparkle" },
      { caption: "Sweet memories", animation: "zoom_glow" },
      { caption: "Perfect together", animation: "float_petals" },
    ],
  },
  2020: {
    title: "Memories from 2020",
    photos: [
      { caption: "Standing strong", animation: "fade_heart_trail" },
      { caption: "Beautiful resilience", animation: "slide_sparkle" },
      { caption: "Sweet support", animation: "zoom_glow" },
      { caption: "Amazing courage", animation: "float_petals" },
    ],
  },
  2021: {
    title: "Memories from 2021",
    photos: [
      { caption: "Inspiring beauty", animation: "fade_heart_trail" },
      { caption: "Sweet inspiration", animation: "slide_sparkle" },
      { caption: "Beautiful strength", animation: "zoom_glow" },
      { caption: "Perfect motivation", animation: "float_petals" },
    ],
  },
  2022: {
    title: "Memories from 2022",
    photos: [
      { caption: "Precious moments", animation: "fade_heart_trail" },
      { caption: "Beautiful times", animation: "slide_sparkle" },
      { caption: "Sweet memories", animation: "zoom_glow" },
      { caption: "Perfect days", animation: "float_petals" },
    ],
  },
  2023: {
    title: "Memories from 2023",
    photos: [
      { caption: "Brightening days", animation: "fade_heart_trail" },
      { caption: "Beautiful light", animation: "slide_sparkle" },
      { caption: "Sweet radiance", animation: "zoom_glow" },
      { caption: "Perfect sunshine", animation: "float_petals" },
    ],
  },
  2024: {
    title: "Memories from 2024",
    photos: [
      { caption: "Amazing presence", animation: "fade_heart_trail" },
      { caption: "Beautiful year", animation: "slide_sparkle" },
      { caption: "Sweet togetherness", animation: "zoom_glow" },
      { caption: "Perfect company", animation: "float_petals" },
    ],
  },
  2025: {
    title: "Celebrating 2025",
    photos: [
      { caption: "Birthday beauty", animation: "fade_heart_trail" },
      { caption: "Celebrating you", animation: "slide_sparkle" },
      { caption: "Sweet birthday", animation: "zoom_glow" },
      { caption: "Perfect celebration", animation: "float_petals" },
    ],
  },
};

// Initialize the application
document.addEventListener("DOMContentLoaded", function () {
  initializeApp();
});

function initializeApp() {
  // Start welcome page animations
  startWelcomeAnimations();

  // Add event listeners
  addEventListeners();

  // Setup timeline interactions
  setupTimelineInteractions();

  console.log("🎂💕 Romantic Birthday Wish App initialized! 💕🎂");
}

function addEventListeners() {
  // Add keyboard navigation
  document.addEventListener("keydown", handleKeyPress);

  // Remove all existing onclick attributes and add proper event listeners
  document.addEventListener("click", function (e) {
    // Handle navigation buttons
    if (e.target.matches(".enter-btn") || e.target.closest(".enter-btn")) {
      e.preventDefault();
      goToPage("gallery");
      return;
    }

    // Handle nav buttons
    if (
      e.target.matches('button[onclick*="goToPage"]') ||
      e.target.closest('button[onclick*="goToPage"]')
    ) {
      e.preventDefault();
      const button = e.target.matches("button")
        ? e.target
        : e.target.closest("button");
      const onclickAttr = button.getAttribute("onclick");
      const pageMatch = onclickAttr.match(/goToPage\('([^']+)'\)/);
      if (pageMatch) {
        goToPage(pageMatch[1]);
      }
      return;
    }

    // Handle timeline items
    if (
      e.target.matches(".timeline-item") ||
      e.target.closest(".timeline-item")
    ) {
      e.preventDefault();
      const timelineItem = e.target.matches(".timeline-item")
        ? e.target
        : e.target.closest(".timeline-item");
      const year = timelineItem.getAttribute("data-year");
      if (year) {
        openYearModal(year);
      }
      return;
    }

    // Handle modal close
    if (
      e.target.matches(".modal-close") ||
      e.target.matches(".modal-backdrop")
    ) {
      e.preventDefault();
      closeYearModal();
      return;
    }

    // Handle modal navigation
    if (
      e.target.matches("#prev-year-btn") ||
      e.target.closest("#prev-year-btn")
    ) {
      e.preventDefault();
      navigateYear(-1);
      return;
    }

    if (
      e.target.matches("#next-year-btn") ||
      e.target.closest("#next-year-btn")
    ) {
      e.preventDefault();
      navigateYear(1);
      return;
    }

    // Handle candle lighting
    if (e.target.matches(".candle")) {
      e.preventDefault();
      lightCandle(e.target);
      return;
    }

    // Handle romantic games
    if (
      e.target.matches(".heart-shower-btn") ||
      e.target.closest(".heart-shower-btn")
    ) {
      e.preventDefault();
      createHeartShower();
      return;
    }

    if (
      e.target.matches(".petal-storm-btn") ||
      e.target.closest(".petal-storm-btn")
    ) {
      e.preventDefault();
      createPetalStorm();
      return;
    }

    if (e.target.matches(".wish-btn") || e.target.closest(".wish-btn")) {
      e.preventDefault();
      makeSpecialWish();
      return;
    }
  });

  // Add photo hover and click effects for gallery
  const photoItems = document.querySelectorAll(".photo-item");
  photoItems.forEach((item, index) => {
    item.addEventListener("click", function () {
      handlePhotoClick(this);
    });
  });

  // Add touch gestures
  addTouchGestures();
}

function setupTimelineInteractions() {
  const timelineItems = document.querySelectorAll(".timeline-item");
  timelineItems.forEach((item) => {
    item.addEventListener("mouseenter", function () {
      this.style.transform = "scale(1.02)";
      const dot = this.querySelector(".timeline-dot");
      if (dot) {
        dot.style.transform = "translate(-50%, -50%) scale(1.2)";
      }
    });

    item.addEventListener("mouseleave", function () {
      this.style.transform = "scale(1)";
      const dot = this.querySelector(".timeline-dot");
      if (dot) {
        dot.style.transform = "translate(-50%, -50%) scale(1)";
      }
    });
  });
}

function handleKeyPress(event) {
  // Don't handle keys if modal is open
  const modal = document.getElementById("year-modal");
  const isModalOpen = modal && !modal.classList.contains("hidden");

  if (isModalOpen) {
    switch (event.key) {
      case "Escape":
        closeYearModal();
        break;
      case "ArrowLeft":
        navigateYear(-1);
        break;
      case "ArrowRight":
        navigateYear(1);
        break;
    }
    return;
  }

  switch (event.key) {
    case "ArrowRight":
    case " ":
      navigateNext();
      break;
    case "ArrowLeft":
      navigatePrevious();
      break;
    case "Enter":
      if (currentPage === "welcome") {
        goToPage("gallery");
      } else if (currentPage === "finale") {
        makeSpecialWish();
      }
      break;
  }
}

function navigateNext() {
  switch (currentPage) {
    case "welcome":
      goToPage("gallery");
      break;
    case "gallery":
      goToPage("timeline");
      break;
    case "timeline":
      goToPage("finale");
      break;
  }
}

function navigatePrevious() {
  switch (currentPage) {
    case "gallery":
      goToPage("welcome");
      break;
    case "timeline":
      goToPage("gallery");
      break;
    case "finale":
      goToPage("timeline");
      break;
  }
}

function goToPage(pageId) {
  if (pageId === currentPage) return;

  const currentPageElement = document.getElementById(`page-${currentPage}`);
  const newPageElement = document.getElementById(`page-${pageId}`);

  if (!newPageElement) {
    console.error(`Page ${pageId} not found`);
    return;
  }

  // Start exit animation for current page
  currentPageElement.classList.remove("active");

  setTimeout(() => {
    // Hide current page and show new page
    currentPageElement.classList.add("hidden");
    newPageElement.classList.remove("hidden");

    // Start entrance animation for new page
    setTimeout(() => {
      newPageElement.classList.add("active");
      currentPage = pageId;

      // Initialize page-specific animations
      initializePageAnimations(pageId);
    }, 50);
  }, 250);
}

function initializePageAnimations(pageId) {
  switch (pageId) {
    case "welcome":
      startWelcomeAnimations();
      break;
    case "gallery":
      startGalleryAnimations();
      break;
    case "timeline":
      startTimelineAnimations();
      break;
    case "finale":
      startFinaleAnimations();
      break;
  }
}

function startWelcomeAnimations() {
  // Create additional floating hearts
  createContinuousHearts();

  // Create sparkle effects
  createSparkleField();
}

function startGalleryAnimations() {
  // Trigger photo fade-in animations
  const photoItems = document.querySelectorAll(".photo-item");
  photoItems.forEach((item, index) => {
    item.style.opacity = "0";
    item.style.transform = "translateY(50px)";

    setTimeout(() => {
      item.style.opacity = "1";
      item.style.transform = "translateY(0)";
      item.style.transition = "all 0.8s ease-out";

      // Add heart particle trail
      createHeartTrail(item);
    }, index * 200);
  });

  // Create floating hearts
  createGalleryHearts();
}

function startTimelineAnimations() {
  // Animate timeline items appearing
  const timelineItems = document.querySelectorAll(".timeline-item");
  timelineItems.forEach((item, index) => {
    item.style.opacity = "0";
    item.style.transform = "translateX(-50px)";

    setTimeout(() => {
      item.style.opacity = "1";
      item.style.transform = "translateX(0)";
      item.style.transition = "all 0.6s ease-out";
    }, index * 150);
  });

  // Create romantic particles around timeline
  createTimelineParticles();
}

function startFinaleAnimations() {
  // Start fireworks after a delay
  setTimeout(() => {
    createRomanticFireworks();
  }, 1000);

  // Create celebration particles
  createCelebrationParticles();
}

function openYearModal(year) {
  currentYear = year;
  const modal = document.getElementById("year-modal");
  const data = yearData[year];

  if (!data) {
    console.error(`Year data not found for ${year}`);
    return;
  }

  // Update modal title
  document.getElementById("modal-year-title").textContent = data.title;

  // Container for photos
  const grid = modal.querySelector(".year-photos-grid");
  grid.innerHTML = ""; // clear old photos

  // Dynamically create photo cards
  data.photos.forEach((photo, index) => {
    const card = document.createElement("div");
    card.className = "year-card year-photo";

    const img = document.createElement("img");
    img.className = "year-img";
    img.src = `photos/${year}/pic${index + 1}.jpg`;
    img.alt = `${photo.caption} (${year})`;

    const caption = document.createElement("p");
    caption.className = "year-caption";
    caption.textContent = photo.caption;

    card.appendChild(img);
    card.appendChild(caption);
    grid.appendChild(card);
  });

  // Update nav buttons
  updateModalNavigation();

  // Show modal with animation
  modal.classList.remove("hidden");
  setTimeout(() => {
    modal.classList.add("active");
    animateModalPhotos(data.photos); // animations stay working
  }, 10);

  createModalParticles();
}

function closeYearModal() {
  const modal = document.getElementById("year-modal");
  modal.classList.remove("active");

  setTimeout(() => {
    modal.classList.add("hidden");
  }, 300);
}

function navigateYear(direction) {
  const years = [
    "2017",
    "2018",
    "2019",
    "2020",
    "2021",
    "2022",
    "2023",
    "2024",
    "2025",
  ];
  const currentIndex = years.indexOf(currentYear);
  const newIndex = currentIndex + direction;

  if (newIndex >= 0 && newIndex < years.length) {
    openYearModal(years[newIndex]);
  }
}

function updateModalNavigation() {
  const years = [
    "2017",
    "2018",
    "2019",
    "2020",
    "2021",
    "2022",
    "2023",
    "2024",
    "2025",
  ];
  const currentIndex = years.indexOf(currentYear);

  const prevBtn = document.getElementById("prev-year-btn");
  const nextBtn = document.getElementById("next-year-btn");

  if (prevBtn) {
    prevBtn.disabled = currentIndex === 0;
    prevBtn.style.opacity = currentIndex === 0 ? "0.5" : "1";
  }

  if (nextBtn) {
    nextBtn.disabled = currentIndex === years.length - 1;
    nextBtn.style.opacity = currentIndex === years.length - 1 ? "0.5" : "1";
  }
}

function animateModalPhotos(photos) {
  const photoElements = document.querySelectorAll(".year-card");

  photoElements.forEach((photoEl, index) => {
    const animationType = photos[index].animation;

    // Reset animation
    photoEl.style.opacity = "0";
    photoEl.style.transform = "translateY(30px)";

    setTimeout(() => {
      photoEl.style.opacity = "1";
      photoEl.style.transform = "translateY(0)";
      photoEl.style.transition = "all 0.6s ease-out";

      // Apply special animation
      switch (animationType) {
        case "fade_heart_trail":
          createHeartTrail(photoEl);
          break;
        case "slide_sparkle":
          createSparkleEffect(photoEl);
          break;
        case "zoom_glow":
          createGlowEffect(photoEl);
          break;
        case "float_petals":
          createPetalEffect(photoEl);
          break;
      }
    }, index * 200);
  });
}

// Photo Click Handling
function handlePhotoClick(photoItem) {
  const caption = photoItem.querySelector(".photo-caption").textContent;

  // Add click animation
  photoItem.style.transform = "scale(0.95)";
  setTimeout(() => {
    photoItem.style.transform = "scale(1)";
  }, 150);

  // Show romantic message
  showRomanticToast(`📸 ${caption} - What a beautiful memory! 💕`);

  // Create sparkle explosion
  createSparkleExplosion(photoItem);
}

// Romantic Game Functions
function lightCandle(candleElement) {
  if (candleElement.classList.contains("lit")) return;

  candleElement.classList.add("lit");
  candlesLit++;

  // Create flame particles
  createFlameParticles(candleElement);

  // Show message
  showRomanticToast(`🕯️ Candle lit with love! ${candlesLit}/5 💕`);

  // Check if all candles are lit
  if (candlesLit === 5) {
    setTimeout(() => {
      showRomanticToast("🎂 All candles lit! Make a wish, beautiful! ✨");
      createCandlesCelebration();
    }, 500);
  }
}

function createHeartShower() {
  showRomanticToast("💕 Sending love your way, beautiful! 💕");

  for (let i = 0; i < 20; i++) {
    setTimeout(() => {
      createHeartParticle();
    }, i * 100);
  }
}

function createPetalStorm() {
  showRomanticToast("🌹 Rose petals falling like love! 🌹");

  for (let i = 0; i < 25; i++) {
    setTimeout(() => {
      createPetalParticle();
    }, i * 80);
  }
}

function makeSpecialWish() {
  if (wishMade) {
    showRomanticToast("🌟 Your wish is already among the stars, beautiful! ✨");
    return;
  }

  wishMade = true;

  // Change button text
  const wishBtn = document.querySelector(".wish-btn .game-text");
  if (wishBtn) {
    wishBtn.textContent = "Wish Made! ✨";
  }

  // Create spectacular effects
  createWishEffects();

  // Show celebration message
  showRomanticToast(
    "🌟 Your wish is flying to the stars! Happy Birthday, Beautiful! 🎂✨"
  );

  // Start grand finale fireworks
  setTimeout(() => {
    createGrandFinaleFireworks();
  }, 1000);
}

// Particle Creation Functions
function createHeartParticle() {
  const heart = document.createElement("div");
  heart.className = "heart-particle";
  heart.innerHTML = ["💖", "💕", "💗", "💝", "💘"][
    Math.floor(Math.random() * 5)
  ];

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.top = "100vh";

  document.body.appendChild(heart);

  setTimeout(() => {
    if (heart.parentNode) {
      heart.parentNode.removeChild(heart);
    }
  }, 3000);
}

function createPetalParticle() {
  const petal = document.createElement("div");
  petal.className = "petal-particle";
  petal.innerHTML = "🌹";

  petal.style.left = Math.random() * 100 + "vw";
  petal.style.top = "-50px";

  document.body.appendChild(petal);

  setTimeout(() => {
    if (petal.parentNode) {
      petal.parentNode.removeChild(petal);
    }
  }, 4000);
}

function createSparkleParticle() {
  const sparkle = document.createElement("div");
  sparkle.className = "sparkle-particle";
  sparkle.innerHTML = ["✨", "🌟", "💫", "⭐"][Math.floor(Math.random() * 4)];

  sparkle.style.left = Math.random() * 100 + "vw";
  sparkle.style.top = Math.random() * 100 + "vh";

  document.body.appendChild(sparkle);

  setTimeout(() => {
    if (sparkle.parentNode) {
      sparkle.parentNode.removeChild(sparkle);
    }
  }, 2000);
}

function createHeartTrail(element) {
  const rect = element.getBoundingClientRect();

  for (let i = 0; i < 5; i++) {
    setTimeout(() => {
      const heart = document.createElement("div");
      heart.innerHTML = "💕";
      heart.style.position = "fixed";
      heart.style.left = rect.left + rect.width / 2 + "px";
      heart.style.top = rect.top + rect.height / 2 + "px";
      heart.style.fontSize = "20px";
      heart.style.pointerEvents = "none";
      heart.style.zIndex = "1000";
      heart.style.animation = "heartParticle 2s ease-out forwards";

      document.body.appendChild(heart);

      setTimeout(() => {
        if (heart.parentNode) {
          heart.parentNode.removeChild(heart);
        }
      }, 2000);
    }, i * 200);
  }
}

function createSparkleEffect(element) {
  const rect = element.getBoundingClientRect();

  for (let i = 0; i < 8; i++) {
    setTimeout(() => {
      const sparkle = document.createElement("div");
      sparkle.innerHTML = "✨";
      sparkle.style.position = "fixed";
      sparkle.style.left = rect.left + Math.random() * rect.width + "px";
      sparkle.style.top = rect.top + Math.random() * rect.height + "px";
      sparkle.style.fontSize = "16px";
      sparkle.style.pointerEvents = "none";
      sparkle.style.zIndex = "1000";
      sparkle.style.animation = "sparkleParticle 1.5s ease-out forwards";

      document.body.appendChild(sparkle);

      setTimeout(() => {
        if (sparkle.parentNode) {
          sparkle.parentNode.removeChild(sparkle);
        }
      }, 1500);
    }, i * 100);
  }
}

function createGlowEffect(element) {
  element.style.boxShadow = "0 0 30px rgba(255, 215, 0, 0.8)";
  element.style.transition = "box-shadow 0.5s ease";

  setTimeout(() => {
    element.style.boxShadow = "";
  }, 1000);
}

function createPetalEffect(element) {
  const rect = element.getBoundingClientRect();

  for (let i = 0; i < 6; i++) {
    setTimeout(() => {
      const petal = document.createElement("div");
      petal.innerHTML = "🌹";
      petal.style.position = "fixed";
      petal.style.left = rect.left + Math.random() * rect.width + "px";
      petal.style.top = rect.top - 20 + "px";
      petal.style.fontSize = "18px";
      petal.style.pointerEvents = "none";
      petal.style.zIndex = "1000";
      petal.style.animation = "petalParticle 3s ease-out forwards";

      document.body.appendChild(petal);

      setTimeout(() => {
        if (petal.parentNode) {
          petal.parentNode.removeChild(petal);
        }
      }, 3000);
    }, i * 150);
  }
}

function createSparkleExplosion(element) {
  const rect = element.getBoundingClientRect();

  for (let i = 0; i < 12; i++) {
    setTimeout(() => {
      const sparkle = document.createElement("div");
      sparkle.innerHTML = ["✨", "🌟", "💫"][Math.floor(Math.random() * 3)];
      sparkle.style.position = "fixed";
      sparkle.style.left = rect.left + rect.width / 2 + "px";
      sparkle.style.top = rect.top + rect.height / 2 + "px";
      sparkle.style.fontSize = Math.random() * 10 + 15 + "px";
      sparkle.style.pointerEvents = "none";
      sparkle.style.zIndex = "1000";

      const angle = (i * 30 * Math.PI) / 180;
      const distance = 50 + Math.random() * 50;
      const finalX = rect.left + rect.width / 2 + Math.cos(angle) * distance;
      const finalY = rect.top + rect.height / 2 + Math.sin(angle) * distance;

      sparkle.animate(
        [
          { transform: "translate(0, 0) scale(0)", opacity: 1 },
          {
            transform: `translate(${finalX - (rect.left + rect.width / 2)}px, ${
              finalY - (rect.top + rect.height / 2)
            }px) scale(1)`,
            opacity: 1,
            offset: 0.7,
          },
          {
            transform: `translate(${finalX - (rect.left + rect.width / 2)}px, ${
              finalY - (rect.top + rect.height / 2)
            }px) scale(0)`,
            opacity: 0,
          },
        ],
        {
          duration: 1500,
          easing: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
        }
      );

      document.body.appendChild(sparkle);

      setTimeout(() => {
        if (sparkle.parentNode) {
          sparkle.parentNode.removeChild(sparkle);
        }
      }, 1500);
    }, i * 50);
  }
}

// Additional Animation Functions
function createContinuousHearts() {
  setInterval(() => {
    if (currentPage === "welcome") {
      createHeartParticle();
    }
  }, 2000);
}

function createSparkleField() {
  setInterval(() => {
    if (currentPage === "welcome") {
      createSparkleParticle();
    }
  }, 1500);
}

function createGalleryHearts() {
  for (let i = 0; i < 10; i++) {
    setTimeout(() => {
      if (currentPage === "gallery") {
        createHeartParticle();
      }
    }, i * 500);
  }
}

function createTimelineParticles() {
  for (let i = 0; i < 15; i++) {
    setTimeout(() => {
      if (currentPage === "timeline") {
        if (Math.random() > 0.5) {
          createHeartParticle();
        } else {
          createSparkleParticle();
        }
      }
    }, i * 800);
  }
}

function createCelebrationParticles() {
  for (let i = 0; i < 20; i++) {
    setTimeout(() => {
      if (currentPage === "finale") {
        const rand = Math.random();
        if (rand < 0.4) {
          createHeartParticle();
        } else if (rand < 0.7) {
          createPetalParticle();
        } else {
          createSparkleParticle();
        }
      }
    }, i * 300);
  }
}

function createModalParticles() {
  for (let i = 0; i < 8; i++) {
    setTimeout(() => {
      createSparkleParticle();
    }, i * 400);
  }
}

function createFlameParticles(candle) {
  const rect = candle.getBoundingClientRect();

  for (let i = 0; i < 5; i++) {
    setTimeout(() => {
      const flame = document.createElement("div");
      flame.innerHTML = "🔥";
      flame.style.position = "fixed";
      flame.style.left = rect.left + rect.width / 2 + "px";
      flame.style.top = rect.top + "px";
      flame.style.fontSize = "12px";
      flame.style.pointerEvents = "none";
      flame.style.zIndex = "1000";
      flame.style.animation = "sparkleParticle 1s ease-out forwards";

      document.body.appendChild(flame);

      setTimeout(() => {
        if (flame.parentNode) {
          flame.parentNode.removeChild(flame);
        }
      }, 1000);
    }, i * 100);
  }
}

function createCandlesCelebration() {
  for (let i = 0; i < 15; i++) {
    setTimeout(() => {
      createSparkleParticle();
    }, i * 100);
  }
}

function createWishEffects() {
  // Create spectacular particle explosion
  for (let i = 0; i < 30; i++) {
    setTimeout(() => {
      const rand = Math.random();
      if (rand < 0.3) {
        createHeartParticle();
      } else if (rand < 0.6) {
        createPetalParticle();
      } else {
        createSparkleParticle();
      }
    }, i * 50);
  }
}

function createRomanticFireworks() {
  const container = document.getElementById("fireworks-finale");
  if (!container) return;

  container.classList.add("active");

  for (let i = 0; i < 6; i++) {
    setTimeout(() => {
      createFireworkBurst();
    }, i * 300);
  }

  setTimeout(() => {
    container.classList.remove("active");
  }, 3000);
}

function createGrandFinaleFireworks() {
  const container = document.getElementById("fireworks-finale");
  if (!container) return;

  container.classList.add("active");

  for (let i = 0; i < 12; i++) {
    setTimeout(() => {
      createFireworkBurst();
    }, i * 200);
  }

  setTimeout(() => {
    container.classList.remove("active");
  }, 4000);
}

function createFireworkBurst() {
  const burstX = Math.random() * 80 + 10;
  const burstY = Math.random() * 60 + 20;

  for (let i = 0; i < 15; i++) {
    const particle = document.createElement("div");
    particle.style.cssText = `
            position: fixed;
            width: 8px;
            height: 8px;
            background: ${
              ["#ffd700", "#ff69b4", "#ff1493", "#ffb6c1", "#dda0dd"][
                Math.floor(Math.random() * 5)
              ]
            };
            border-radius: 50%;
            left: ${burstX}vw;
            top: ${burstY}vh;
            pointer-events: none;
            z-index: 1000;
            box-shadow: 0 0 10px currentColor;
        `;

    document.body.appendChild(particle);

    const angle = (i * 24 * Math.PI) / 180;
    const distance = 50 + Math.random() * 100;
    const finalX = burstX + (Math.cos(angle) * distance) / 5;
    const finalY = burstY + (Math.sin(angle) * distance) / 5;

    particle.animate(
      [
        { transform: "translate(0, 0) scale(0)", opacity: 1 },
        {
          transform: `translate(${finalX - burstX}vw, ${
            finalY - burstY
          }vh) scale(1)`,
          opacity: 1,
          offset: 0.6,
        },
        {
          transform: `translate(${finalX - burstX}vw, ${
            finalY - burstY
          }vh) scale(0)`,
          opacity: 0,
        },
      ],
      {
        duration: 1200,
        easing: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
      }
    );

    setTimeout(() => {
      if (particle.parentNode) {
        particle.parentNode.removeChild(particle);
      }
    }, 1200);
  }
}

function showRomanticToast(message) {
  // Remove existing toast
  const existingToast = document.querySelector(".romantic-toast");
  if (existingToast) {
    existingToast.remove();
  }

  // Create toast
  const toast = document.createElement("div");
  toast.className = "romantic-toast";
  toast.textContent = message;
  toast.style.cssText = `
        position: fixed;
        top: 80px;
        left: 50%;
        transform: translateX(-50%);
        background: linear-gradient(45deg, rgba(255, 105, 180, 0.95), rgba(255, 20, 147, 0.95));
        color: white;
        padding: 12px 24px;
        border-radius: 25px;
        font-weight: 500;
        z-index: 10000;
        box-shadow: 0 8px 32px rgba(255, 105, 180, 0.4);
        max-width: 90vw;
        text-align: center;
        backdrop-filter: blur(10px);
        border: 2px solid rgba(255, 255, 255, 0.3);
        font-family: var(--font-family-base);
        animation: toastSlideIn 0.3s ease-out forwards;
    `;

  document.body.appendChild(toast);

  // Remove toast after 3 seconds
  setTimeout(() => {
    toast.style.animation = "toastSlideOut 0.3s ease-out forwards";
    setTimeout(() => {
      if (toast.parentNode) {
        toast.parentNode.removeChild(toast);
      }
    }, 300);
  }, 3000);
}

// Touch gesture support
function addTouchGestures() {
  let touchStartX = 0;
  let touchEndX = 0;

  document.addEventListener("touchstart", function (event) {
    touchStartX = event.changedTouches[0].screenX;
  });

  document.addEventListener("touchend", function (event) {
    touchEndX = event.changedTouches[0].screenX;
    handleSwipe();
  });

  function handleSwipe() {
    const swipeThreshold = 50;
    const swipeDistance = touchEndX - touchStartX;

    if (Math.abs(swipeDistance) > swipeThreshold) {
      if (swipeDistance > 0) {
        navigatePrevious();
      } else {
        navigateNext();
      }
    }
  }
}

// Add toast animation keyframes to document
const style = document.createElement("style");
style.textContent = `
    @keyframes toastSlideIn {
        from {
            opacity: 0;
            transform: translateX(-50%) translateY(-20px);
        }
        to {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
    }

    @keyframes toastSlideOut {
        from {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
        to {
            opacity: 0;
            transform: translateX(-50%) translateY(-20px);
        }
    }
`;
document.head.appendChild(style);

// Export functions for global access (these are no longer needed as we use event delegation)
window.goToPage = goToPage;
window.openYearModal = openYearModal;
window.closeYearModal = closeYearModal;
window.navigateYear = navigateYear;
window.lightCandle = lightCandle;
window.createHeartShower = createHeartShower;
window.createPetalStorm = createPetalStorm;
window.makeSpecialWish = makeSpecialWish;

// Console romantic message
console.log(`
    💕✨🎂 HAPPY BIRTHDAY BEAUTIFUL! 🎂✨💕
    
    This romantic birthday wish app was made with love!
    
    Navigation:
    - Click heart buttons to navigate 💖
    - Use arrow keys or swipe on mobile 
    - Click years 2017-2025 to see memories
    - Light candles, send hearts, create rose petals! 🌹
    - Make a special wish for the grand finale! 🌟
    
    💖 You deserve all the love in the world! 💖
`);
