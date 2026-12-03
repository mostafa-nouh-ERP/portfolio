/* Loading screen: counts to 100, then fades out */
const loader = document.getElementById("loader");
const loaderCount = document.getElementById("loader-count");
const loaderFill = document.getElementById("loader-fill");

let loaded = 0;
const loadTimer = setInterval(() => {
  loaded = Math.min(100, loaded + Math.round(6 + Math.random() * 12));
  loaderCount.textContent = loaded;
  loaderFill.style.width = loaded + "%";
  if (loaded >= 100) {
    clearInterval(loadTimer);
    setTimeout(() => loader.classList.add("is-done"), 260);
  }
}, 90);

window.addEventListener("load", () => {
  loaded = 100;
  loaderCount.textContent = "100";
  loaderFill.style.width = "100%";
  clearInterval(loadTimer);
  setTimeout(() => loader.classList.add("is-done"), 200);
});

/* Starfield background, drawn on a canvas */
const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let stars = [];
let mouseX = 0;
let mouseY = 0;

function sizeCanvas() {
  const ratio = window.devicePixelRatio || 1;
  canvas.width = window.innerWidth * ratio;
  canvas.height = window.innerHeight * ratio;
  canvas.style.width = window.innerWidth + "px";
  canvas.style.height = window.innerHeight + "px";
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  buildStars();
}

function buildStars() {
  const count = Math.min(190, Math.round((window.innerWidth * window.innerHeight) / 9000));
  stars = [];
  for (let i = 0; i < count; i++) {
    stars.push({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 1.5 + 0.35,
      base: Math.random() * 0.45 + 0.2,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.012 + 0.004,
      depth: Math.random() * 0.7 + 0.3
    });
  }
}

function drawStars(time) {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  for (const star of stars) {
    const twinkle = reduceMotion ? 1 : 0.65 + 0.35 * Math.sin(time * star.speed + star.phase);
    const x = star.x + mouseX * 14 * star.depth;
    const y = star.y + mouseY * 14 * star.depth;
    ctx.beginPath();
    ctx.arc(x, y, star.r, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(198, 226, 255, " + (star.base * twinkle).toFixed(3) + ")";
    ctx.fill();
  }
  if (!reduceMotion) requestAnimationFrame(drawStars);
}

sizeCanvas();
requestAnimationFrame(drawStars);
window.addEventListener("resize", sizeCanvas);
window.addEventListener("mousemove", (event) => {
  mouseX = (event.clientX / window.innerWidth - 0.5) * 2;
  mouseY = (event.clientY / window.innerHeight - 0.5) * 2;
});

/* Typing subtitle in the hero */
const typeText = document.getElementById("type-text");
const phrases = ["clean interfaces.", "fast, responsive pages.", "React apps.", "systems that work."];
let phraseIndex = 0;
let charIndex = 0;
let deleting = false;

function typeLoop() {
  const phrase = phrases[phraseIndex];
  if (!deleting) {
    charIndex++;
    typeText.textContent = phrase.slice(0, charIndex);
    if (charIndex === phrase.length) {
      deleting = true;
      setTimeout(typeLoop, 1600);
      return;
    }
    setTimeout(typeLoop, 65);
  } else {
    charIndex--;
    typeText.textContent = phrase.slice(0, charIndex);
    if (charIndex === 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      setTimeout(typeLoop, 320);
      return;
    }
    setTimeout(typeLoop, 30);
  }
}

if (reduceMotion) {
  typeText.textContent = phrases[0];
} else {
  setTimeout(typeLoop, 900);
}

/* Highlight the nav link of the section in view */
const sections = document.querySelectorAll("main section");
const navLinks = document.querySelectorAll(".nav-link");

function setActiveLink() {
  let current = sections[0].id;
  const offset = window.innerHeight * 0.35;
  sections.forEach((section) => {
    if (section.getBoundingClientRect().top <= offset) current = section.id;
  });
  navLinks.forEach((link) => {
    link.classList.toggle("is-active", link.getAttribute("href") === "#" + current);
  });
}

window.addEventListener("scroll", setActiveLink, { passive: true });
setActiveLink();

/* Fade sections in as they scroll into view */
const revealItems = document.querySelectorAll(".reveal");
const canObserve = "IntersectionObserver" in window;

if (!canObserve) {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealItems.forEach((item) => revealObserver.observe(item));

/* Count the stat numbers up when they appear */
const counters = document.querySelectorAll(".stat-num");
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const target = Number(entry.target.dataset.count);
    let value = 0;
    const step = Math.max(1, Math.round(target / 24));
    const tick = setInterval(() => {
      value += step;
      if (value >= target) {
        value = target;
        clearInterval(tick);
      }
      entry.target.textContent = value;
    }, 45);
    counterObserver.unobserve(entry.target);
  });
}, { threshold: 0.5 });

counters.forEach((counter) => counterObserver.observe(counter));

/* Portfolio tabs */
const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll(".panel");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const name = tab.dataset.tab;
    tabs.forEach((item) => {
      const on = item === tab;
      item.classList.toggle("is-active", on);
      item.setAttribute("aria-selected", on ? "true" : "false");
    });
    panels.forEach((panel) => {
      panel.classList.toggle("is-active", panel.dataset.panel === name);
    });
  });
});

/* 3D badge: spring swing, drag and pointer tilt */
const swing = document.getElementById("badge-swing");
const scene = document.getElementById("badge-scene");

let swingAngle = -2.5;
let swingSpeed = 0;
let tiltX = 0;
let tiltY = 0;
let targetTiltX = 0;
let targetTiltY = 0;
let isDragging = false;
let dragStartX = 0;
let dragStartY = 0;
let dragStartAngle = 0;

function drawBadge() {
  const turn = tiltY + swingAngle * 0.3 - 6;
  swing.style.transform =
    "rotateZ(" + swingAngle.toFixed(2) + "deg) rotateX(" + tiltX.toFixed(2) + "deg) rotateY(" + turn.toFixed(2) + "deg)";
}

function badgeLoop() {
  if (!isDragging) {
    swingSpeed += -swingAngle * 0.014;
    swingSpeed *= 0.965;
    swingAngle += swingSpeed;
  }
  tiltX += (targetTiltX - tiltX) * 0.08;
  tiltY += (targetTiltY - tiltY) * 0.08;
  drawBadge();
  requestAnimationFrame(badgeLoop);
}

if (swing && scene) {
  if (reduceMotion) {
    swingAngle = -2.5;
    drawBadge();
  } else {
    requestAnimationFrame(badgeLoop);
  }

  swing.addEventListener("pointerdown", (event) => {
    isDragging = true;
    swing.classList.add("is-dragging");
    swing.setPointerCapture(event.pointerId);
    dragStartX = event.clientX;
    dragStartY = event.clientY;
    dragStartAngle = swingAngle;
    swingSpeed = 0;
  });

  swing.addEventListener("pointermove", (event) => {
    if (!isDragging) return;
    const dx = event.clientX - dragStartX;
    const dy = event.clientY - dragStartY;
    const next = Math.max(-32, Math.min(32, dragStartAngle + dx * 0.26));
    swingSpeed = (next - swingAngle) * 0.55;
    swingAngle = next;
    targetTiltX = Math.max(-20, Math.min(20, -dy * 0.16));
  });

  function releaseBadge() {
    if (!isDragging) return;
    isDragging = false;
    swing.classList.remove("is-dragging");
    targetTiltX = 0;
    swingSpeed = Math.max(-3, Math.min(3, swingSpeed));
  }

  swing.addEventListener("pointerup", releaseBadge);
  swing.addEventListener("pointercancel", releaseBadge);

  scene.addEventListener("pointermove", (event) => {
    if (isDragging) return;
    const box = scene.getBoundingClientRect();
    targetTiltY = ((event.clientX - box.left) / box.width - 0.5) * 16;
    targetTiltX = -((event.clientY - box.top) / box.height - 0.5) * 12;
  });

  scene.addEventListener("pointerleave", () => {
    targetTiltX = 0;
    targetTiltY = 0;
  });
}

/* Back-to-top button */
const toTop = document.getElementById("to-top");

window.addEventListener("scroll", () => {
  toTop.classList.toggle("is-shown", window.scrollY > 600);
}, { passive: true });

toTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
});

/* Contact form: validate, then open the mail app */
const contactForm = document.getElementById("contact-form");
const formNote = document.getElementById("form-note");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    formNote.textContent = "Fill in your name, email and message first.";
    return;
  }

  const subject = encodeURIComponent("Portfolio contact from " + name);
  const body = encodeURIComponent(message + "\n\nFrom: " + name + " (" + email + ")");
  window.location.href = "mailto:mostafanooh75@gmail.com?subject=" + subject + "&body=" + body;
  formNote.textContent = "Opening your email app...";
});
