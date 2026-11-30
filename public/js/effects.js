// The page's WebGL layers: the hero's gradient mesh and the contact
// section's contour lines. The palettes follow the light/dark theme.

import fx from "../assets/effects/fx.js";

const hosts = [...document.querySelectorAll("[data-fx]")];
const controllers = new Map();

function readParams(host) {
  try {
    return JSON.parse(host.dataset.fxParams || "{}");
  } catch (error) {
    console.warn(
      `effects: could not parse parameters for ${host.dataset.fx}`,
      error
    );
    return {};
  }
}

function mount(host) {
  return fx
    .mount(host, host.dataset.fx, {
      palette: fx.readPalette(host),
      params: readParams(host),
      seed: host.dataset.fxSeed || 7,
    })
    .then((controller) => {
      controllers.set(host, controller);
    })
    .catch((error) => {
      // The kit draws a CSS fallback where it can; hide the layer otherwise.
      console.warn(`effects: ${host.dataset.fx} unavailable`, error);
      host.classList.add("fx-failed");
    });
}

hosts.forEach((host) => mount(host));

// Let new CSS variables settle for one frame before reading them.
window.addEventListener("themechange", () => {
  requestAnimationFrame(() => {
    controllers.forEach((controller, host) => {
      controller.setPalette(fx.readPalette(host));
    });
  });
});
