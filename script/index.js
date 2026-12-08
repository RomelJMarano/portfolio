const root = document.documentElement;
const toggleBtn = document.querySelector(".theme-toggle");

function renderToggle() {
  toggleBtn.textContent = root.getAttribute("data-theme") === "dark" ? "Light mode" : "Dark mode";
}

function toggleTheme() {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  try { localStorage.setItem("theme-3", next); } catch (e) {}
  renderToggle();
}

// Contact form: sends the message to mromel0624@gmail.com through Web3Forms.
// If the background request is blocked, it falls back to a normal form submit.
async function handleSubmit(event) {
  event.preventDefault();
  const f = event.target;
  const btn = f.querySelector('button[type="submit"]');
  const original = btn.textContent;
  btn.textContent = "Sending...";
  btn.disabled = true;
  try {
    const res = await fetch(f.action, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: new FormData(f)
    });
    const data = await res.json();
    if (res.ok && data.success !== false) {
      showModal("Message sent", "Thanks! I will get back to you soon.");
      f.reset();
    } else {
      showModal("Could not send", data.message || "Please try again or email mromel0624@gmail.com.");
    }
  } catch (err) {
    showModal("Network error", "Please try again or email mromel0624@gmail.com.");
  } finally {
    btn.textContent = original;
    btn.disabled = false;
  }
}

function showModal(title, text) {
  document.getElementById("modalTitle").textContent = title;
  document.getElementById("modalText").textContent = text;
  document.getElementById("modal").classList.add("open");
}

function closeModal() {
  document.getElementById("modal").classList.remove("open");
}

document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });
renderToggle();


// animations.js — load AFTER script/index.js
(function () {
  var d = document;
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ----- Scroll progress bar, header rule and nav scroll-spy -----
  var bar = d.createElement("div");
  bar.className = "progress";
  bar.setAttribute("aria-hidden", "true");
  d.body.appendChild(bar);

  var header = d.querySelector(".site-header");
  var sections = [].slice.call(d.querySelectorAll("main section[id]"));
  var navLinks = [].slice.call(d.querySelectorAll(".nav-menu a"));
  var ticking = false;

  function frame() {
    var root = d.documentElement;
    var max = root.scrollHeight - innerHeight;
    var y = window.scrollY;
    bar.style.transform = "scaleX(" + (max > 0 ? Math.min(y / max, 1) : 0) + ")";
    if (header) header.classList.toggle("scrolled", y > 8);

    var cur = "";
    sections.forEach(function (s) { if (s.offsetTop <= y + 140) cur = s.id; });
    navLinks.forEach(function (a) {
      a.classList.toggle("on", a.getAttribute("href") === "#" + cur);
    });
    ticking = false;
  }
  addEventListener("scroll", function () {
    if (!ticking) { ticking = true; requestAnimationFrame(frame); }
  }, { passive: true });
  addEventListener("resize", frame);
  frame();

  // ----- Scroll reveals -----
  if (reduce || !("IntersectionObserver" in window)) return;

  function add(sel, cls) {
    d.querySelectorAll(sel).forEach(function (el) { el.classList.add(cls); });
  }

  add(".section", "draw");
  add(".section-title", "wipe");
  add(".job, .edu-list li", "rv");
  add(".job, .edu-list li", "draw");
  add(".contact-intro, .contact-info dl > div, .contact-form", "rv");

  // chips cascade within each group
  d.querySelectorAll(".chips").forEach(function (group) {
    [].slice.call(group.children).forEach(function (chip, i) {
      chip.classList.add("rv");
      chip.style.setProperty("--d", i * 45 + "ms");
    });
  });

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      en.target.classList.add("in");
      io.unobserve(en.target);
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -6% 0px" });

  d.querySelectorAll(".rv, .draw, .wipe").forEach(function (el) { io.observe(el); });
})();
