(() => {
  const clothCanvas = document.querySelector(".site-flow canvas");
  if (clothCanvas) {
    const cloth = clothCanvas.parentElement;
    cloth.classList.add("scene-fallback");
    clothCanvas.remove();
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const video = document.createElement("video");
      video.className = "cloth-video";
      video.src = "assets/gestalt/cloth-cover.mp4";
      video.poster = "assets/gestalt/cloth-cover.webp";
      video.autoplay = true;
      video.loop = true;
      video.muted = true;
      video.playsInline = true;
      video.preload = "auto";
      video.setAttribute("aria-hidden", "true");
      cloth.append(video);
      const syncPlayback = () => {
        if (document.hidden) video.pause();
        else video.play().catch(() => video.remove());
      };
      document.addEventListener("visibilitychange", syncPlayback);
      syncPlayback();
    }
  }

  const scenes = window.portfolioScenes;
  if (!scenes) return;
  const orbCanvas = document.getElementById("security-orbs");
  if (orbCanvas) {
    scenes
      .orbs(orbCanvas)
      .then((scene) => {
        document.querySelector(".contact")?.addEventListener("click", (event) => scene.pulseAt(event));
        const observer = new IntersectionObserver(
          ([entry]) => scene.setActive(entry.isIntersecting),
          { rootMargin: "200px" },
        );
        observer.observe(orbCanvas);
      })
      .catch(() => {
        orbCanvas.parentElement.classList.add("scene-fallback");
      });
  }
})();
