(() => {
  const dialog = document.getElementById("checkoutAnimationDemo");
  const image = document.getElementById("checkoutAnimationImage");
  const title = document.getElementById("checkoutAnimationTitle");
  const description = document.getElementById("checkoutAnimationDescription");
  const toggle = document.getElementById("checkoutAnimationToggle");
  const error = document.getElementById("checkoutAnimationError");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const base = "/fcf02eb2fb2224ed/";
  const examples = {
    qr: {
      title: "Scan the QR code",
      description: "The shopper points her camera at the QR code and looks at her phone as the sample event sign-up form opens.",
    },
    nfc: {
      title: "Tap the NFC tag",
      description: "The shopper brings her phone close to the NFC tag and looks at its screen as the same sample sign-up form opens.",
    },
  };
  let opener;
  let animated = false;

  function showImage(play) {
    const key = opener.dataset.checkoutAnimation;
    animated = play;
    image.src = base + key + (animated ? "-checkout-loop.webp?v=3" : "-checkout-demo.jpg?v=3");
    toggle.textContent = animated ? "Show still image" : "Play animation";
  }

  document.querySelectorAll("[data-checkout-animation]").forEach((button) => {
    button.addEventListener("click", () => {
      const example = examples[button.dataset.checkoutAnimation];
      opener = button;
      title.textContent = example.title;
      description.textContent = example.description;
      error.hidden = true;
      toggle.hidden = false;
      button.focus({ preventScroll: true });
      dialog.showModal();
      title.focus({ preventScroll: true });
      showImage(!reducedMotion.matches);
    });
  });

  toggle.addEventListener("click", () => showImage(!animated));

  image.addEventListener("error", () => {
    if (!dialog.open) return;
    error.hidden = false;
    toggle.hidden = true;
    if (animated) showImage(false);
  });

  dialog.addEventListener("close", () => {
    if (!dialog.open) image.removeAttribute("src");
  });
})();
