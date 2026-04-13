// ==UserScript==
// @name         t3.chat Restyle
// @description  Book-style horizontal chat log + shrunken chat input form on t3.chat
// @version      1.2.0
// @match        https://t3.chat/chat*
// @run-at       document-idle
// @grant        none
// ==/UserScript==

(function () {
  "use strict";

  const USE_NATIVE_BUTTON_STYLE = true;

  const LUCIDE_SVG = (paths) =>
    `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;

  const ICON_EXPAND = LUCIDE_SVG(
    '<polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" x2="14" y1="3" y2="10"/><line x1="3" x2="10" y1="21" y2="14"/>'
  );
  const ICON_SHRINK = LUCIDE_SVG(
    '<polyline points="4 14 10 14 10 20"/><polyline points="20 10 14 10 14 4"/><line x1="14" x2="21" y1="10" y2="3"/><line x1="3" x2="10" y1="21" y2="14"/>'
  );

  const css = `
    html, body {
      overscroll-behavior-x: none !important;
    }

    body:not(.t3r-expanded) div:has(> div > div > div > form#chat-input-form) {
      transform: scale(0.7) !important;
      transform-origin: bottom center !important;
    }

    body:not(.t3r-expanded) #chat-scroll-container {
      padding-bottom: 50px !important;
    }

    #t3r-toggle {
      position: absolute;
      top: 4px;
      right: 4px;
      z-index: 9999;
    }
    #t3r-toggle.t3r-plain {
      background: rgba(0, 0, 0, 0.35);
      color: #fff;
      border: 1px solid rgba(255, 255, 255, 0.4);
      border-radius: 4px;
      padding: 2px 6px;
      font-size: 11px;
      line-height: 1;
      cursor: pointer;
    }
    #t3r-toggle.t3r-plain:hover {
      background: rgba(0, 0, 0, 0.55);
    }
    #t3r-toggle.t3r-native {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      height: 2rem;
      padding: 0 0.6rem;
      background: transparent;
      color: hsl(var(--foreground, 0 0% 100%));
      border: none;
      border-radius: 0.375rem;
      font-family: inherit;
      font-size: 0.8rem;
      font-weight: 500;
      line-height: 1;
      white-space: nowrap;
      cursor: pointer;
      transition: background-color 150ms ease, color 150ms ease;
    }
    #t3r-toggle.t3r-native:hover {
      background: hsl(var(--muted, 0 0% 100%) / 0.4);
    }
    #t3r-toggle.t3r-native:focus-visible {
      outline: none;
      box-shadow: 0 0 0 1px hsl(var(--ring, 0 0% 100%));
    }

    @media (min-width: 1280px) {
      [aria-label="Chat messages"] {
        display: block !important;
        column-width: 32rem !important;
        column-gap: 3rem !important;
        column-fill: auto !important;
        height: calc(100vh - 8rem) !important;
        max-height: calc(100vh - 8rem) !important;
        max-width: none !important;
        width: 100% !important;
        overflow-x: auto !important;
        overflow-y: hidden !important;
        padding-left: 2rem !important;
        padding-right: 2rem !important;
      }
      [aria-label="Chat messages"] > * {
        break-inside: auto !important;
        margin-top: 0 !important;
        margin-bottom: 1.5rem !important;
      }
    }
  `;

  const style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  const ensureButton = () => {
    const form = document.getElementById("chat-input-form");
    if (!form || form.querySelector("#t3r-toggle")) return;
    const btn = document.createElement("button");
    btn.id = "t3r-toggle";
    btn.type = "button";
    btn.title = "Toggle input size";
    btn.classList.add(USE_NATIVE_BUTTON_STYLE ? "t3r-native" : "t3r-plain");
    const render = (expanded) => {
      btn.innerHTML = expanded ? ICON_SHRINK : ICON_EXPAND;
      btn.setAttribute("aria-label", expanded ? "Shrink input" : "Expand input");
    };
    render(document.body.classList.contains("t3r-expanded"));
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      render(document.body.classList.toggle("t3r-expanded"));
    });
    form.appendChild(btn);
  };

  ensureButton();
  new MutationObserver(ensureButton).observe(document.body, {
    childList: true,
    subtree: true,
  });
})();
