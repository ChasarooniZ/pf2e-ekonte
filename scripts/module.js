import { setupAnimationHooks } from "./hooks.js";

Hooks.once("init", async function () {});

Hooks.once("ready", async function () {
  setupAnimationHooks();
});
