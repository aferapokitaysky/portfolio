(() => {
  const scenes = window.portfolioScenes;
  if (!scenes) return;

  const clothCanvas = document.querySelector(".site-flow canvas");
  if (clothCanvas) {
    scenes
      .cloth(clothCanvas)
      .then((scene) => scene.setActive(true))
      .catch((error) => {
        document.body.insertAdjacentHTML('beforeend', `<pre style="position:fixed;inset:90px auto auto 0;z-index:9999;background:red;color:white">${error.message}</pre>`);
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
