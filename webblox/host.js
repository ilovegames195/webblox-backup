// Security-review build: intentionally does not authenticate or contact Roblox.
const root = new URL("./", import.meta.url);
const overlay = document.getElementById("loading-overlay");
if (overlay) overlay.hidden = true;
const page = document.createElement("main");
page.className = "launcher";
const title = document.createElement("h1");
title.textContent = "Webblox security review";
const detail = document.createElement("p");
detail.textContent = "Credential entry, engine loading and external networking are disabled in this review build.";
const result = document.createElement("p");
result.setAttribute("role", "status");
const button = document.createElement("button");
button.textContent = "Clear saved Webblox session data";
button.addEventListener("click", clear);
page.append(title, detail, button, result);
document.body.append(page);
function clear() {
  try {
    for (const key of ["blox.cookies", "blox.manual", "blox.wisp"]) localStorage.removeItem(key);
    result.textContent = "Saved Webblox browser data cleared on this origin. This does not revoke sessions at Roblox.";
  } catch {
    result.textContent = "Browser storage could not be cleared. Use browser site settings.";
  }
}
clear();
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.getRegistrations().then(registrations => Promise.all(
    registrations.filter(reg => reg.scope === root.href).map(reg => reg.unregister())
  )).catch(() => {});
}
