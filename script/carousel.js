// Projects carousel: Prev / Next buttons. Swiping still works too.
(function () {
  var track = document.querySelector("#projects .showcase-sub + div");
  if (!track) return;
  var slides = track.children;
  if (slides.length < 2) return;

  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  var controls = document.createElement("div");
  controls.className = "carousel-controls";

  function makeButton(text, label) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "btn btn-secondary";
    b.textContent = text;
    b.setAttribute("aria-label", label);
    return b;
  }
  var prev = makeButton("\u2190 Prev", "Previous project");
  var next = makeButton("Next \u2192", "Next project");
  var count = document.createElement("span");
  count.className = "carousel-count";
  count.setAttribute("aria-live", "polite");

  controls.append(prev, count, next);
  track.after(controls);
  track.classList.add("is-carousel");

  function step() { return slides[1].offsetLeft - slides[0].offsetLeft; }
  function current() { return Math.round(track.scrollLeft / step()); }

  function update() {
    var text = (current() + 1) + " / " + slides.length;
    if (count.textContent !== text) count.textContent = text;
  }
  // Goes back to the first project after the last one, and the reverse
  function go(i) {
    var n = slides.length;
    track.scrollTo({ left: ((i + n) % n) * step(), behavior: reduce ? "auto" : "smooth" });
  }

  prev.addEventListener("click", function () { go(current() - 1); });
  next.addEventListener("click", function () { go(current() + 1); });
  track.addEventListener("scroll", update, { passive: true });
  addEventListener("resize", update);
  update();
})();
