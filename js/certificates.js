(() => {
  const dialog = document.getElementById("certificate-dialog");
  if (!dialog?.showModal) return;

  const image = document.getElementById("certificate-dialog-image");
  const issuer = document.getElementById("certificate-dialog-issuer");
  const title = document.getElementById("certificate-dialog-title");
  const link = document.getElementById("certificate-dialog-link");
  const close = dialog.querySelector(".certificate-close");
  let trigger = null;

  document.querySelectorAll(".credential").forEach((card) => {
    card.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      trigger = card;
      const badge = card.querySelector("img");
      image.src = badge.currentSrc || badge.src;
      image.alt = badge.alt;
      issuer.textContent = card.querySelector("small").textContent;
      title.textContent = card.querySelector("strong").textContent;
      link.href = card.href;
      dialog.showModal();
      dialog.focus();
    });
  });

  close.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => trigger?.focus());
})();
