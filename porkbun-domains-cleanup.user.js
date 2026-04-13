// ==UserScript==
// @name         Porkbun Domains Cleanup
// @match        https://porkbun.com/account/domainsSpeedy*
// @run-at       document-idle
// @grant        none
// @description  html removal
// @version      1.0.1
// ==/UserScript==

(function () {
  "use strict";

  const TARGET_INDICES = [3, 6, 7];
  const NEEDED = Math.max(...TARGET_INDICES) + 1; // 8

  const logAndRemove = (el, label) => {
    console.log(
      `[PorkbunCleanup] removing ${label}:`,
      el.outerHTML.slice(0, 300),
      el,
    );
    el.remove();
  };

  let done = false;
  const tryCleanup = () => {
    if (done) return;
    const containers = document.querySelectorAll("div.container");
    if (containers.length < NEEDED) return; // wait for more to load

    done = true;
    // Snapshot the actual elements BEFORE removing anything, so shifting indices can't bite us.
    const victims = TARGET_INDICES.map((i) => ({ i, el: containers[i] }));

    document.getElementById("domainManagementHeader")?.remove();
    document.getElementById("supportWidgetLauncher")?.remove();
    victims.forEach(({ i, el }) => logAndRemove(el, `div.container[${i}]`));

    obs.disconnect();
  };

  tryCleanup();
  const obs = new MutationObserver(tryCleanup);
  obs.observe(document.body, { childList: true, subtree: true });
})();
