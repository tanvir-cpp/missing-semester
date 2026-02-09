// Fuse.js client-side search for Hugo
(function () {
  const searchToggle = document.getElementById("search-toggle");
  const searchOverlay = document.getElementById("search-overlay");
  const searchInput = document.getElementById("search-input");
  const searchResults = document.getElementById("search-results");
  let fuse = null;
  let indexLoaded = false;

  // Toggle search overlay
  searchToggle.addEventListener("click", () => {
    searchOverlay.classList.toggle("hidden");
    if (!searchOverlay.classList.contains("hidden")) {
      searchInput.focus();
      if (!indexLoaded) loadSearchIndex();
    }
  });

  // Close on Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !searchOverlay.classList.contains("hidden")) {
      searchOverlay.classList.add("hidden");
    }
    // Ctrl+K or Cmd+K to open search
    if ((e.ctrlKey || e.metaKey) && e.key === "k") {
      e.preventDefault();
      searchOverlay.classList.remove("hidden");
      searchInput.focus();
      if (!indexLoaded) loadSearchIndex();
    }
  });

  // Close when clicking outside
  searchOverlay.addEventListener("click", (e) => {
    if (e.target === searchOverlay) {
      searchOverlay.classList.add("hidden");
    }
  });

  // Load search index
  async function loadSearchIndex() {
    try {
      const response = await fetch("/index.json");
      const data = await response.json();
      fuse = new Fuse(data, {
        keys: [
          { name: "title", weight: 0.4 },
          { name: "tags", weight: 0.3 },
          { name: "content", weight: 0.2 },
          { name: "summary", weight: 0.1 },
        ],
        includeScore: true,
        includeMatches: true,
        threshold: 0.3,
        minMatchCharLength: 2,
      });
      indexLoaded = true;
    } catch (err) {
      console.error("Failed to load search index:", err);
      searchResults.innerHTML =
        '<p class="search-error">Failed to load search index.</p>';
    }
  }

  // Debounce function
  function debounce(func, wait) {
    let timeout;
    return function (...args) {
      clearTimeout(timeout);
      timeout = setTimeout(() => func.apply(this, args), wait);
    };
  }

  // Perform search
  searchInput.addEventListener(
    "input",
    debounce(function () {
      const query = this.value.trim();
      if (!query || !fuse) {
        searchResults.innerHTML = "";
        return;
      }

      const results = fuse.search(query).slice(0, 10);

      if (results.length === 0) {
        searchResults.innerHTML =
          '<p class="search-no-results">No results found for "' +
          escapeHtml(query) +
          '"</p>';
        return;
      }

      let html = '<ul class="search-result-list">';
      results.forEach(({ item }) => {
        html += `
        <li class="search-result-item">
          <a href="${item.permalink}">
            <span class="result-title">${escapeHtml(item.title)}</span>
            <span class="result-meta">${item.section} · ${item.date}</span>
            <span class="result-summary">${escapeHtml(item.summary)}</span>
          </a>
        </li>`;
      });
      html += "</ul>";
      searchResults.innerHTML = html;
    }, 200),
  );

  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }
})();
