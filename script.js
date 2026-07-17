/**
 * PICASO Web3 Landing Page Core Logic
 * High Performance Interactive Visual Engine
 */

document.addEventListener("DOMContentLoaded", () => {
  // Initialize Custom Cursor
  initCustomCursor();

  // Initialize Canvas Background Particles
  initParticles();

  // Initialize Scroll Indicators & Nav Glass Effect
  initScrollHandler();

  // Initialize Viewport-Triggered Counters
  initStatsCounters();

  // Initialize 3D Card Tilt Elements
  initCardTilt();

  // Initialize Magnetic Pull Buttons
  initMagneticElements();

  // Initialize Scroll Reveal Animations
  initScrollReveal();

  // Initialize Mobile Navigation Toggle
  initMobileMenu();

  // Real-time connector paths recalculation loop
  initDynamicConnectors();
});

/* ==========================================
   CUSTOM CURSOR & GLOW FOLLOW STATE
   ========================================== */
let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;
let glowX = mouseX;
let glowY = mouseY;
let followerX = mouseX;
let followerY = mouseY;

function initCustomCursor() {
  const cursor = document.getElementById("customCursor");
  const cursorGlow = document.getElementById("customCursorGlow");
  const bgFollower = document.getElementById("bgGlowFollower");

  if (!cursor || !cursorGlow || !bgFollower) return;

  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  // Smooth Interpolation (Lerp) Rendering Loop
  function updateCursorPosition() {
    // Primary Cursor (dot)
    cursor.style.left = `${mouseX}px`;
    cursor.style.top = `${mouseY}px`;

    // Outer Cursor Glow (Ring) with moderate lag
    glowX += (mouseX - glowX) * 0.15;
    glowY += (mouseY - glowY) * 0.15;
    cursorGlow.style.left = `${glowX}px`;
    cursorGlow.style.top = `${glowY}px`;

    // Background Gradient Follower with deep fluid lag
    followerX += (mouseX - followerX) * 0.05;
    followerY += (mouseY - followerY) * 0.05;
    bgFollower.style.left = `${followerX}px`;
    bgFollower.style.top = `${followerY}px`;

    requestAnimationFrame(updateCursorPosition);
  }
  updateCursorPosition();

  // Hover states for custom cursor scaling
  const hoverClass = "cursor-hovering";
  document.addEventListener("mouseover", (e) => {
    if (
      e.target.closest(".cursor-interactive") ||
      e.target.closest("a") ||
      e.target.closest("button") ||
      e.target.closest(".orbit-node") ||
      e.target.closest(".step-icon-wrapper")
    ) {
      document.body.classList.add(hoverClass);
    }
  });

  document.addEventListener("mouseout", (e) => {
    if (
      e.target.closest(".cursor-interactive") ||
      e.target.closest("a") ||
      e.target.closest("button") ||
      e.target.closest(".orbit-node") ||
      e.target.closest(".step-icon-wrapper")
    ) {
      document.body.classList.remove(hoverClass);
    }
  });
}

/* ==========================================
   CANVAS PARTICLE GRAPH SYSTEM
   ========================================== */
function initParticles() {
  const canvas = document.getElementById("heroParticles");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  let particles = [];
  const maxParticles = 40;
  const connectionDistance = 110;

  function resize() {
    const parentRect = canvas.parentElement.getBoundingClientRect();
    canvas.width = parentRect.width;
    canvas.height = parentRect.height;
  }

  class Particle {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2 + 1;
      this.speedX = (Math.random() - 0.5) * 0.3;
      this.speedY = (Math.random() - 0.5) * 0.3;
      this.alpha = Math.random() * 0.6 + 0.15;
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;

      // Wrap around bounds
      if (
        this.x < 0 ||
        this.x > canvas.width ||
        this.y < 0 ||
        this.y > canvas.height
      ) {
        this.reset();
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(184, 255, 0, ${this.alpha})`;
      ctx.fill();
    }
  }

  function setup() {
    particles = [];
    for (let i = 0; i < maxParticles; i++) {
      particles.push(new Particle());
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Update and draw particles
    particles.forEach((p) => {
      p.update();
      p.draw();
    });

    // Draw connection webbing lines
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < connectionDistance) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(90, 255, 0, ${(1 - dist / connectionDistance) * 0.08})`;
          ctx.lineWidth = 0.65;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(animate);
  }

  window.addEventListener("resize", () => {
    resize();
    setup();
  });

  resize();
  setup();
  animate();
}

/* ==========================================
   DYNAMIC CONNECTOR SVG PATH CALCULATOR
   ========================================== */
function initDynamicConnectors() {
  const heroVisual = document.getElementById("heroVisual");
  const cubeContainer = document.querySelector(".cube-container");
  const nodes = document.querySelectorAll(".orbit-node");

  if (!heroVisual || !cubeContainer || nodes.length === 0) return;

  function calculatePaths() {
    const visualRect = heroVisual.getBoundingClientRect();
    const cubeRect = cubeContainer.getBoundingClientRect();

    // Center point of the 3D rotating glass cube
    const cubeCenterX = cubeRect.left + cubeRect.width / 2 - visualRect.left;
    const cubeCenterY = cubeRect.top + cubeRect.height / 2 - visualRect.top;

    nodes.forEach((node) => {
      const nodeName = node.getAttribute("data-node");
      const pathElement = document.getElementById(`path-${nodeName}`);
      if (!pathElement) return;

      const nodeRect = node.getBoundingClientRect();
      const nodeCenterX = nodeRect.left + nodeRect.width / 2 - visualRect.left;
      const nodeCenterY = nodeRect.top + nodeRect.height / 2 - visualRect.top;

      // Draw curvy connector path using Quadratic Bezier Q control coordinates
      // Bends paths outwards relative to horizontal offset to make organic glowing ropes
      const controlOffsetFactor = 0.12;
      const ctrlX =
        (cubeCenterX + nodeCenterX) / 2 +
        (nodeCenterY - cubeCenterY) * controlOffsetFactor;
      const ctrlY =
        (cubeCenterY + nodeCenterY) / 2 -
        (nodeCenterX - cubeCenterX) * controlOffsetFactor;

      pathElement.setAttribute(
        "d",
        `M ${cubeCenterX} ${cubeCenterY} Q ${ctrlX} ${ctrlY} ${nodeCenterX} ${nodeCenterY}`,
      );
    });
  }

  // Draw paths on load and window resize
  window.addEventListener("load", calculatePaths);
  window.addEventListener("resize", calculatePaths);

  // Frame Loop allows lines to dynamically bend and follow float CSS keyframe animations
  function connectorFrameLoop() {
    calculatePaths();
    requestAnimationFrame(connectorFrameLoop);
  }
  requestAnimationFrame(connectorFrameLoop);
}

/* ==========================================
   SCROLL HANDLE BAR & NAVBAR SCROLL TRIGGER
   ========================================== */
function initScrollHandler() {
  const progressBar = document.getElementById("scrollProgress");
  const navbar = document.getElementById("navbar");

  window.addEventListener("scroll", () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const scrollHeight =
      document.documentElement.scrollHeight -
      document.documentElement.clientHeight;

    // Animate top progress bar
    if (progressBar && scrollHeight > 0) {
      const progressPercent = (scrollTop / scrollHeight) * 100;
      progressBar.style.width = `${progressPercent}%`;
    }

    // Toggle scroll style on header
    if (navbar) {
      if (scrollTop > 40) {
        navbar.classList.add("scrolled");
      } else {
        navbar.classList.remove("scrolled");
      }
    }
  });
}

/* ==========================================
   VIEWPORT-TRIGGERED STATS COUNTER ANIMATION
   ========================================== */
function initStatsCounters() {
  const numElements = document.querySelectorAll(".stat-num");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const targetEl = entry.target;
          const targetVal = parseFloat(targetEl.getAttribute("data-target"));
          const prefix = targetEl.getAttribute("data-prefix") || "";
          const suffix = targetEl.getAttribute("data-suffix") || "";

          // If target value is not a standard counting number, show static prefix
          if (isNaN(targetVal)) {
            targetEl.textContent = prefix;
            observer.unobserve(targetEl);
            return;
          }

          animateNumber(targetEl, targetVal, prefix, suffix);
          observer.unobserve(targetEl);
        }
      });
    },
    { threshold: 0.2 },
  );

  numElements.forEach((num) => observer.observe(num));

  function animateNumber(element, target, prefix, suffix) {
    const duration = 1800; // Counter counts for 1.8 seconds
    const startTime = performance.now();

    function frameUpdate(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Easing out quad formula for pleasant deceleration
      const easeProgress = progress * (2 - progress);
      const val = Math.floor(easeProgress * target);

      element.textContent = `${prefix}${val}${suffix}`;

      if (progress < 1) {
        requestAnimationFrame(frameUpdate);
      } else {
        element.textContent = `${prefix}${target}${suffix}`;
      }
    }
    requestAnimationFrame(frameUpdate);
  }
}

/* ==========================================
   3D CARD HOVER TILT EFFECT
   ========================================== */
function initCardTilt() {
  const cards = document.querySelectorAll(".asset-card, .eco-card");

  cards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();

      // Position coordinate within card
      const mouseXWithinCard = e.clientX - rect.left;
      const mouseYWithinCard = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      // Limit rotation matrix limits to 8 degrees max for elegance
      const rotateX = ((centerY - mouseYWithinCard) / centerY) * 8;
      const rotateY = ((mouseXWithinCard - centerX) / centerX) * 8;

      // Apply transformations and shift shine overlay slightly
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform =
        "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)";
    });
  });
}

/* ==========================================
   MAGNETIC BUTTON PULL EFFECT
   ========================================== */
function initMagneticElements() {
  const pullables = document.querySelectorAll(
    ".btn, .nav-launch-btn, .logo, .social-icon-btn",
  );

  pullables.forEach((el) => {
    el.addEventListener("mousemove", (e) => {
      const rect = el.getBoundingClientRect();

      // Compute relative distance from element center
      const offsetX = e.clientX - rect.left - rect.width / 2;
      const offsetY = e.clientY - rect.top - rect.height / 2;

      // Magnetic physical factor
      const magneticStrength = 0.35;
      const pullX = offsetX * magneticStrength;
      const pullY = offsetY * magneticStrength;

      el.style.transform = `translate(${pullX}px, ${pullY}px)`;
    });

    el.addEventListener("mouseleave", () => {
      el.style.transform = "translate(0px, 0px)";
    });
  });
}

/* ==========================================
   SCROLL REVEAL VIEWPORT HANDLER
   ========================================== */
function initScrollReveal() {
  const reveals = document.querySelectorAll(".reveal");
  const timelineSteps = document.querySelectorAll(".timeline-step");
  const progressLine = document.getElementById("timelineProgress");

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal-active");
        }
      });
    },
    {
      root: null,
      threshold: 0.08,
      rootMargin: "0px 0px -40px 0px",
    },
  );

  reveals.forEach((rev) => revealObserver.observe(rev));

  // Stagger reveal of timeline progress bar width
  const timelineObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && progressLine) {
          const stepNum = parseInt(entry.target.getAttribute("data-step"));
          const totalSteps = timelineSteps.length;
          // Adjust linear progress percent based on how far user scrolled
          const activePercent = ((stepNum - 1) / (totalSteps - 1)) * 100;
          progressLine.style.width = `${activePercent}%`;
        }
      });
    },
    {
      root: null,
      threshold: 0.65,
    },
  );

  timelineSteps.forEach((step) => timelineObserver.observe(step));
}

/* ==========================================
   MOBILE MENU DRAWER DRAWER TOGGLE
   ========================================== */
function initMobileMenu() {
  const toggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");

  if (!toggle || !navMenu) return;

  toggle.addEventListener("click", (e) => {
    e.stopPropagation();
    navMenu.classList.toggle("active");
    document.body.classList.toggle("navbar-mobile-open");
  });

  // Close drawer if user clicks outside links or on layout backdrop
  document.addEventListener("click", (e) => {
    if (
      navMenu.classList.contains("active") &&
      !navMenu.contains(e.target) &&
      !toggle.contains(e.target)
    ) {
      navMenu.classList.remove("active");
      document.body.classList.remove("navbar-mobile-open");
    }
  });

  // Handle closing menu drawer on link click navigation
  const links = document.querySelectorAll(".nav-link");
  links.forEach((l) => {
    l.addEventListener("click", () => {
      navMenu.classList.remove("active");
      document.body.classList.remove("navbar-mobile-open");
    });
  });
}
