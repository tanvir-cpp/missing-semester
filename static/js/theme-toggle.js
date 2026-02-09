// Theme toggle (dark/light mode)
(function () {
  const toggle = document.getElementById("theme-toggle");
  const html = document.documentElement;

  // Check saved preference or system preference
  const saved = localStorage.getItem("theme");
  if (saved) {
    html.setAttribute("data-theme", saved);
  } else if (window.matchMedia("(prefers-color-scheme: light)").matches) {
    html.setAttribute("data-theme", "light");
  }

  toggle.addEventListener("click", () => {
    const current = html.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    html.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);

    // Update Giscus theme if present
    const giscusFrame = document.querySelector("iframe.giscus-frame");
    if (giscusFrame) {
      giscusFrame.contentWindow.postMessage(
        {
          giscus: { setConfig: { theme: next === "dark" ? "dark" : "light" } },
        },
        "https://giscus.app",
      );
    }
  });
})();
