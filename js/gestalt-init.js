(() => {
  const clothCanvas = document.querySelector(".site-flow canvas");
  if (clothCanvas) {
    const cloth = clothCanvas.parentElement;
    cloth.classList.add("scene-fallback");
    clothCanvas.remove();
    const video = document.createElement("video");
    video.className = "cloth-video";
    video.poster = "assets/gestalt/cloth-cover.webp";
    video.loop = true;
    video.muted = true;
    video.autoplay = true;
    video.playsInline = true;
    video.setAttribute("muted", "");
    video.setAttribute("autoplay", "");
    video.setAttribute("playsinline", "");
    video.preload = "auto";
    video.setAttribute("aria-hidden", "true");
    video.src = "assets/gestalt/cloth-cover.mp4?v=3";
    cloth.append(video);

    let playbackPending = false;
    let waitingForInteraction = false;
    const removeInteractionRetries = () => {
      document.removeEventListener("pointerdown", retryAfterInteraction);
      document.removeEventListener("keydown", retryAfterInteraction);
    };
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
      }
    };
    const playVideo = () => {
      if (playbackPending || waitingForInteraction || !video.paused) return;
      playbackPending = true;
      video.play().catch(handlePlaybackError);
    };
    const retryAfterInteraction = () => {
      waitingForInteraction = false;
      playVideo();
    };
    const schedulePlayback = () => {
      window.setTimeout(playVideo, 150);
    };
    const resumePlayback = () => {
      waitingForInteraction = false;
      schedulePlayback();
    };

    video.addEventListener("playing", () => {
      playbackPending = false;
      waitingForInteraction = false;
      removeInteractionRetries();
    });
    video.addEventListener("pause", () => {
      playbackPending = false;
      schedulePlayback();
    });
    video.addEventListener("ended", () => {
      video.currentTime = 0;
      schedulePlayback();
    });
    video.addEventListener("error", () => {
      playbackPending = false;
      removeInteractionRetries();
    });
    document.addEventListener("visibilitychange", resumePlayback);
    window.addEventListener("focus", resumePlayback);
    window.addEventListener("pageshow", resumePlayback);
    schedulePlayback();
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
