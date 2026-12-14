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
      video.setAttribute("muted", "");
      video.setAttribute("playsinline", "");
      video.preload = "none";
      video.setAttribute("aria-hidden", "true");
      video.src = "assets/gestalt/cloth-cover.mp4?v=3";
      cloth.append(video);
      let playbackPending = false;
      let waitingForInteraction = false;
      const retryAfterInteraction = () => {
        waitingForInteraction = false;
        playVideo();
      };
      const removeInteractionRetries = () => {
        document.removeEventListener("pointerdown", retryAfterInteraction);
        document.removeEventListener("keydown", retryAfterInteraction);
      };
      video.addEventListener(
        "error",
        () => {
          playbackPending = false;
          removeInteractionRetries();
          video.remove();
        },
        { once: true },
      );
      const handlePlaybackError = (error) => {
        playbackPending = false;
        if (error?.name === "AbortError") return;
        if (error?.name === "NotAllowedError") {
          waitingForInteraction = true;
          document.addEventListener("pointerdown", retryAfterInteraction, {
            once: true,
            passive: true,
          });
          document.addEventListener("keydown", retryAfterInteraction, {
            once: true,
          });
          return;
        }
        removeInteractionRetries();
        video.remove();
      };
      const playVideo = () => {
        if (
          document.hidden ||
          playbackPending ||
          waitingForInteraction ||
          !video.paused
        ) {
          return;
        }
        playbackPending = true;
        video.play().catch(handlePlaybackError);
      };
      const schedulePlayback = () => {
        if (
          document.hidden ||
          playbackPending ||
          waitingForInteraction ||
          !video.paused
        ) {
          return;
        }
        if ("requestIdleCallback" in window) {
          window.requestIdleCallback(playVideo, { timeout: 1500 });
        } else {
          window.setTimeout(playVideo, 400);
        }
      };
      video.addEventListener("playing", () => {
        playbackPending = false;
        removeInteractionRetries();
      });
      video.addEventListener("pause", () => {
        playbackPending = false;
        schedulePlayback();
      });
      video.addEventListener("ended", () => {
        if (document.hidden) return;
        video.currentTime = 0;
        schedulePlayback();
      });
      document.addEventListener("visibilitychange", () => {
        if (document.hidden) video.pause();
        else schedulePlayback();
      });
      window.addEventListener("focus", schedulePlayback);
      window.addEventListener("pageshow", schedulePlayback);
      schedulePlayback();
    }
  }

  const orbCanvas = document.getElementById("security-orbs");
  if (!orbCanvas) return;

  let scene = null;
  let isNearViewport = false;
  let isLoading = false;
  let failed = false;
  let scrollRecoveryTimer = 0;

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
  window.addEventListener(
    "scroll",
    () => {
      window.clearTimeout(scrollRecoveryTimer);
      if (!scene || !isNearViewport || document.hidden) return;
      scrollRecoveryTimer = window.setTimeout(() => {
        if (!scene || !isNearViewport || document.hidden) return;
        scene.setActive(false);
        scene.setActive(true);
      }, 240);
    },
    { passive: true },
  );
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
