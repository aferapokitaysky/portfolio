(() => {
  const clothCanvas = document.querySelector(".site-flow canvas");
  if (clothCanvas) {
    const cloth = clothCanvas.parentElement;
    cloth.classList.add("scene-fallback");
    clothCanvas.remove();
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const saveData = navigator.connection?.saveData === true;
    if (!reduceMotion && !saveData) {
      const video = document.createElement("video");
      video.className = "cloth-video";
      video.poster = "assets/gestalt/cloth-cover.webp";
      video.loop = true;
      video.muted = true;
      video.playsInline = true;
      video.preload = "none";
      video.setAttribute("aria-hidden", "true");
      video.src = "assets/gestalt/cloth-cover.mp4?v=3";
      cloth.append(video);
      let hasWindowFocus = document.hasFocus();
      const playVideo = () => {
        if (document.hidden || !hasWindowFocus) {
          video.pause();
          return;
        }
        video.play().catch((error) => {
          if (error?.name !== "AbortError") video.remove();
        });
      };
      const schedulePlayback = () => {
        if ("requestIdleCallback" in window) {
          window.requestIdleCallback(playVideo, { timeout: 1500 });
        } else {
          window.setTimeout(playVideo, 400);
        }
      };
      document.addEventListener("visibilitychange", () => {
        if (document.hidden) video.pause();
        else schedulePlayback();
      });
      window.addEventListener("blur", () => {
        hasWindowFocus = false;
        video.pause();
      });
      window.addEventListener("focus", () => {
        hasWindowFocus = true;
        schedulePlayback();
      });
      schedulePlayback();
    }
  }

  const orbCanvas = document.getElementById("security-orbs");
  if (!orbCanvas) return;

  let scene = null;
  let isNearViewport = false;
  let isLoading = false;
  let failed = false;

  const syncSceneActivity = () => {
    scene?.setActive(isNearViewport && !document.hidden);
  };

  const initializeScene = async () => {
    if (scene || isLoading || failed || !isNearViewport || document.hidden) {
      return;
    }
    isLoading = true;
    try {
      await import("./gestalt-scenes.js?v=3");
      const scenes = window.portfolioScenes;
      if (!scenes) throw new Error("Orb scene is unavailable");
      scene = await scenes.orbs(orbCanvas);
      document
        .querySelector(".contact")
        ?.addEventListener("click", (event) => scene?.pulseAt(event));
      syncSceneActivity();
    } catch {
      failed = true;
      orbCanvas.parentElement.classList.add("scene-fallback");
    } finally {
      isLoading = false;
    }
  };

  document.addEventListener("visibilitychange", () => {
    syncSceneActivity();
    if (!document.hidden && isNearViewport) initializeScene();
  });
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      ([entry]) => {
        isNearViewport = entry.isIntersecting;
        if (isNearViewport) initializeScene();
        else syncSceneActivity();
      },
      { rootMargin: "200px" },
    );
    observer.observe(orbCanvas);
  } else {
    isNearViewport = true;
    initializeScene();
  }
})();
