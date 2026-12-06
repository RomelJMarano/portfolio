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

function handleSubmit(event) {
  event.preventDefault();
  const f = event.target;
  const body = `${f.message.value}\n\nFrom: ${f.name.value} (${f.email.value})`;
  window.location.href =
    "mailto:mromel0624@gmail.com?subject=" + encodeURIComponent(f.subject.value) +
    "&body=" + encodeURIComponent(body);
  document.getElementById("modal").classList.add("open");
  f.reset();
}

function closeModal() {
  document.getElementById("modal").classList.remove("open");
}

document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });
renderToggle();
