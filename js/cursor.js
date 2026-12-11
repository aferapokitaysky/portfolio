(() => {
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!finePointer || reducedMotion) return;

  const cursor = document.createElement('div');
  cursor.className = 'custom-cursor';
  cursor.setAttribute('aria-hidden', 'true');
  cursor.innerHTML = '<span class="custom-cursor-ring"></span><span class="custom-cursor-dot"></span>';
  document.body.appendChild(cursor);

  const ring = cursor.querySelector('.custom-cursor-ring');
  const dot = cursor.querySelector('.custom-cursor-dot');

  let targetX = -100;
  let targetY = -100;
  let x = -100;
  let y = -100;
  let vx = 0;
  let vy = 0;
  let visible = false;
  let hoveringInteractive = false;
  let pressing = false;
  let overDark = false;
  let currentScale = 1;

  document.documentElement.classList.add('has-custom-cursor');

  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      if (!visible) {
        x = e.clientX;
        y = e.clientY;
        visible = true;
        cursor.classList.add('is-visible');
      }
      targetX = e.clientX;
      targetY = e.clientY;

      const el = document.elementFromPoint(e.clientX, e.clientY);
      const interactive = Boolean(el && el.closest('a, button, summary, [role="button"], input, textarea, select'));
      if (interactive !== hoveringInteractive) {
        hoveringInteractive = interactive;
        cursor.classList.toggle('is-hover', interactive);
      }

      const darkSurface = Boolean(el && el.closest('#contact, footer'));
      if (darkSurface !== overDark) {
        overDark = darkSurface;
        cursor.classList.toggle('is-dark', darkSurface);
      }
    },
    { passive: true },
  );

  window.addEventListener(
    'pointerdown',
    () => {
      pressing = true;
      cursor.classList.add('is-down');
    },
    { passive: true },
  );

  window.addEventListener(
    'pointerup',
    () => {
      pressing = false;
      cursor.classList.remove('is-down');
    },
    { passive: true },
  );

  document.addEventListener('pointerleave', () => {
    visible = false;
    cursor.classList.remove('is-visible');
  });

  function animate() {
    requestAnimationFrame(animate);
    if (!visible) return;

    const dx = targetX - x;
    const dy = targetY - y;
    vx = vx * 0.72 + dx * 0.24;
    vy = vy * 0.72 + dy * 0.24;
    x += vx * 0.78;
    y += vy * 0.78;

    const speed = Math.min(Math.hypot(vx, vy), 42);
    const stretch = speed * 0.011;
    const squash = stretch * 0.55;
    const angle = speed > 0.35 ? Math.atan2(vy, vx) * (180 / Math.PI) : 0;

    const desiredScale = pressing ? 0.82 : hoveringInteractive ? 1.48 : 1;
    currentScale += (desiredScale - currentScale) * 0.2;

    const sx = currentScale * (1 + stretch);
    const sy = currentScale * (1 - squash);

    ring.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) translate(-50%, -50%) rotate(${angle.toFixed(2)}deg) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;
    dot.style.transform = `translate3d(${targetX.toFixed(2)}px, ${targetY.toFixed(2)}px, 0) translate(-50%, -50%)`;
  }

  requestAnimationFrame(animate);
})();
