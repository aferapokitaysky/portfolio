(() => {
  const scenes = window.portfolioScenes;
  if (!scenes) return;

  const clothCanvas = document.querySelector(".site-flow canvas");
  if (clothCanvas) {
    scenes
      .cloth(clothCanvas)
      .then((scene) => scene.setActive(true))
      .catch(() => {
        clothCanvas.parentElement.classList.add("scene-fallback");
      });
  }

  const orbCanvas = document.getElementById("security-orbs");
  if (orbCanvas) {
    scenes
      .orbs(orbCanvas)
      .then((scene) => {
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
