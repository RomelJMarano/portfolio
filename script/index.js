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
