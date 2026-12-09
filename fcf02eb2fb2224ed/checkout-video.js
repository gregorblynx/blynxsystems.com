(() => {
  const dialog = document.getElementById("checkoutVideoDemo");
  const player = document.getElementById("checkoutVideoPlayer");
  const title = document.getElementById("checkoutVideoTitle");
  const description = document.getElementById("checkoutVideoDescription");
  const error = document.getElementById("checkoutVideoError");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const base = "/fcf02eb2fb2224ed/";
  const examples = {
    qr: {
      title: "Scan the QR code",
      description: "Open the camera, point it at the QR code, and tap the link to open the store page.",
      clip: "qr-checkout-demo",
    },
    nfc: {
      title: "Tap the NFC tag",
      description: "Hold a compatible phone close to the NFC tag and tap the notification to open the same store page.",
      clip: "nfc-checkout-demo",
    },
  };
  let opener;

  document.querySelectorAll("[data-checkout-video]").forEach((button) => {
    button.addEventListener("click", () => {
      const example = examples[button.dataset.checkoutVideo];
      opener = button;
      title.textContent = example.title;
      description.textContent = example.description;
      error.hidden = true;
      player.poster = base + example.clip + ".jpg";
      player.src = base + example.clip + ".mp4";
      dialog.showModal();
      title.focus({ preventScroll: true });
      if (!reducedMotion.matches) player.play().catch(() => {});
    });
  });

  player.addEventListener("error", () => {
    if (dialog.open && player.error) error.hidden = false;
  });

  dialog.addEventListener("close", () => {
    player.pause();
    player.removeAttribute("src");
    player.removeAttribute("poster");
    player.load();
    opener.focus({ preventScroll: true });
  });
})();
