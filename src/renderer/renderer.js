"use strict";

/**
 * Renderer process script.
 * Uses the electronAPI exposed via the preload script (contextBridge).
 */
async function init() {
  const versionEl = document.getElementById("app-version");
  if (versionEl) {
    const version = await window.electronAPI.getAppVersion();
    versionEl.textContent = `v${version}`;
  }
}

init();

