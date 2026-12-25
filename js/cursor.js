(() => {
  const pointer = matchMedia("(pointer: fine) and (hover: hover)");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  if (!pointer.matches || reducedMotion.matches) return;

  const cursor = document.createElement("div");
  cursor.className = "custom-cursor";
  cursor.setAttribute("aria-hidden", "true");
  cursor.innerHTML = '<svg viewBox="0 0 36 30" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5 4.5c-1.8-.8-3.5.9-2.7 2.7l6.5 17.2c.7 1.8 3.1 2.2 4.2.6l4.7-7.3 8.6-3.3c2-.8 2-3.5 0-4.3L5 4.5Z" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/></svg>';
  document.body.append(cursor);
  document.documentElement.classList.add("has-custom-cursor");

  let x = -100;
  let y = -100;
  let targetX = -100;
  let targetY = -100;
  let frame = 0;

  function animate() {
    const dx = targetX - x;
    const dy = targetY - y;
    x += dx * 0.22;
    y += dy * 0.22;
    const angle = Math.max(-11, Math.min(11, dx * 0.38));
    const stretch = 1 + Math.min(0.12, Math.hypot(dx, dy) * 0.002);
    cursor.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${angle}deg) scaleY(${stretch})`;
    if (Math.abs(dx) + Math.abs(dy) > 0.4) frame = requestAnimationFrame(animate);
    else frame = 0;
  }

  document.addEventListener("pointermove", (event) => {
    targetX = event.clientX;
    targetY = event.clientY;
    cursor.classList.add("is-visible");
    cursor.classList.toggle("is-link", Boolean(event.target instanceof Element && event.target.closest("a, button, summary")));
    if (!frame) frame = requestAnimationFrame(animate);
  }, { passive: true });
  document.addEventListener("pointerleave", () => {
    cursor.classList.remove("is-visible");
  });
  window.addEventListener("blur", () => cursor.classList.remove("is-visible"));
})();
