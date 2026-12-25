(function () {
  "use strict";

  const root = document.documentElement;
  const THEME_KEY = "site-theme";
  const TREE_KEY = "sidebar-open";

  /* ------------------------------------------------------------------------
     1. Light / Dark Theme Toggle (persistent)
     ------------------------------------------------------------------------ */
  const themeBtn = document.getElementById("theme-btn");

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (themeBtn) {
      const isDark = theme === "dark";
      themeBtn.textContent = isDark ? "☀" : "☾";
      themeBtn.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
      );
      themeBtn.setAttribute("aria-pressed", String(isDark));
    }
  }

  const savedTheme = localStorage.getItem(THEME_KEY);
  const initialTheme =
    savedTheme ||
    (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light");
  applyTheme(initialTheme);

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      localStorage.setItem(THEME_KEY, next);
      applyTheme(next);
    });
  }

  /* ------------------------------------------------------------------------
     2. Sidebar Phylogenetic Tree Collapse / Expand (persistent)
     ------------------------------------------------------------------------ */
  function readOpenBranches() {
    try {
      const parsed = JSON.parse(localStorage.getItem(TREE_KEY) || "null");
      return Array.isArray(parsed) ? parsed : ["research"];
    } catch {
      return ["research"];
    }
  }

  function saveOpenBranches(ids) {
    try {
      localStorage.setItem(TREE_KEY, JSON.stringify(ids));
    } catch {
      // ignore storage errors
    }
  }

  const openBranches = new Set(readOpenBranches());
  document.querySelectorAll("[data-branch-toggle]").forEach((btn) => {
    const id = btn.getAttribute("data-branch-toggle");
    const panel = document.getElementById("branch-" + id);
    if (!panel) return;

    const containsActive = Boolean(panel.querySelector("a.active, a[aria-current='page']"));
    if (containsActive) openBranches.add(id);

    function setExpanded(expanded) {
      panel.hidden = !expanded;
      btn.setAttribute("aria-expanded", String(expanded));
      btn.textContent = expanded ? "−" : "+";
    }

    setExpanded(openBranches.has(id));

    btn.addEventListener("click", () => {
      const expanded = btn.getAttribute("aria-expanded") !== "true";
      setExpanded(expanded);
      if (expanded) openBranches.add(id);
      else openBranches.delete(id);
      saveOpenBranches(Array.from(openBranches));
    });
  });

  /* ------------------------------------------------------------------------
     3. Accessible Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const sidebar = document.getElementById("site-navigation");
  const openMenuBtn = document.getElementById("mobile-menu-open");
  const closeMenuBtn = document.getElementById("mobile-menu-close");
  const mainEl = document.querySelector("main.column");
  const chromeEl = document.querySelector(".chrome");

  function setDrawer(open) {
    if (!sidebar) return;
    sidebar.classList.toggle("mobile-open", open);
    if (openMenuBtn) openMenuBtn.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
    if (mainEl) mainEl.inert = open;
    if (chromeEl) chromeEl.inert = open;
    if (open && closeMenuBtn) closeMenuBtn.focus();
    else if (!open && openMenuBtn) openMenuBtn.focus();
  }

  if (openMenuBtn) openMenuBtn.addEventListener("click", () => setDrawer(true));
  if (closeMenuBtn) closeMenuBtn.addEventListener("click", () => setDrawer(false));
  if (sidebar) {
    sidebar.addEventListener("click", (e) => {
      if (e.target.closest("a") && sidebar.classList.contains("mobile-open")) {
        setDrawer(false);
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && sidebar && sidebar.classList.contains("mobile-open")) {
      setDrawer(false);
    }
  });

  /* ------------------------------------------------------------------------
     4. Site-Wide Search Dialog (⌘K / Ctrl+K)
     ------------------------------------------------------------------------ */
  const searchDialog = document.getElementById("search-dialog");
  const searchOpenBtn = document.getElementById("search-open-btn");
  const searchCloseBtn = document.getElementById("search-close-btn");
  const searchInput = document.getElementById("search-input");
  const searchResults = document.getElementById("search-results");

  let searchIndex = null;
  let activeIndex = -1;

  async function loadSearchIndex() {
    if (searchIndex) return searchIndex;
    try {
      const resp = await fetch("/search-index.json");
      if (!resp.ok) throw new Error("Search index unavailable");
      searchIndex = await resp.json();
    } catch {
      // Fallback to sidebar links if served without index
      searchIndex = Array.from(document.querySelectorAll("#site-navigation a[href]")).map(
        (a) => ({
          title: a.textContent.trim(),
          category: "Page",
          url: a.getAttribute("href"),
          content: ""
        })
      );
    }
    return searchIndex;
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderSearch(query) {
    if (!searchResults || !searchIndex) return;
    const q = (query || "").trim().toLowerCase();
    const matches = q
      ? searchIndex.filter((item) => {
          const hay = (
            (item.title || "") +
            " " +
            (item.category || "") +
            " " +
            (item.content || "") +
            " " +
            (item.tags || "")
          ).toLowerCase();
          return hay.includes(q);
        })
      : searchIndex.slice(0, 12);

    activeIndex = -1;
    if (!matches.length) {
      searchResults.innerHTML =
        '<li class="search-empty">No matching pages, publications, or articles found.</li>';
      return;
    }

    searchResults.innerHTML = matches
      .slice(0, 24)
      .map(
        (item) =>
          `<li><a href="${escapeHtml(item.url)}">` +
          `<span class="search-result-cat">${escapeHtml(item.category || "Page")}</span>` +
          `<span class="search-result-title">${escapeHtml(item.title)}</span>` +
          (item.content
            ? `<span class="search-result-snippet">${escapeHtml(item.content.slice(0, 120))}${item.content.length > 120 ? "…" : ""}</span>`
            : "") +
          `</a></li>`
      )
      .join("");
  }

  async function openSearch() {
    if (!searchDialog) return;
    if (typeof searchDialog.showModal === "function") searchDialog.showModal();
    else searchDialog.setAttribute("open", "");
    await loadSearchIndex();
    if (searchInput) {
      searchInput.value = "";
      renderSearch("");
      searchInput.focus();
    }
  }

  function closeSearch() {
    if (!searchDialog) return;
    if (typeof searchDialog.close === "function") searchDialog.close();
    else searchDialog.removeAttribute("open");
  }

  if (searchOpenBtn) searchOpenBtn.addEventListener("click", openSearch);
  if (searchCloseBtn) searchCloseBtn.addEventListener("click", closeSearch);
  if (searchDialog) {
    searchDialog.addEventListener("click", (e) => {
      if (e.target === searchDialog) closeSearch();
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", () => renderSearch(searchInput.value));
    searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeSearch();
        return;
      }
      const links = searchResults ? Array.from(searchResults.querySelectorAll("a")) : [];
      if (!links.length) return;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        activeIndex = (activeIndex + 1) % links.length;
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        activeIndex = (activeIndex - 1 + links.length) % links.length;
      } else if (e.key === "Enter" && activeIndex >= 0) {
        e.preventDefault();
        links[activeIndex].click();
        return;
      } else {
        return;
      }
      links.forEach((a, i) => a.classList.toggle("is-selected", i === activeIndex));
      links[activeIndex].scrollIntoView({ block: "nearest" });
    });
  }

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (searchDialog && searchDialog.open) closeSearch();
      else openSearch();
    }
  });

  /* ------------------------------------------------------------------------
     5. Publications Filtering & Copy-Citation / BibTeX Toggle
     ------------------------------------------------------------------------ */
  const pubFilterInput = document.getElementById("pub-search");
  const pubYearSelect = document.getElementById("pub-year-filter");
  const pubTypeSelect = document.getElementById("pub-type-filter");
  const pubEntries = Array.from(document.querySelectorAll("[data-pub-entry]"));
  const pubCountEl = document.getElementById("pub-count");

  function filterPublications() {
    if (!pubEntries.length) return;
    const q = (pubFilterInput ? pubFilterInput.value : "").trim().toLowerCase();
    const year = pubYearSelect ? pubYearSelect.value : "all";
    const type = pubTypeSelect ? pubTypeSelect.value : "all";
    let visible = 0;

    pubEntries.forEach((el) => {
      const matchesQ = !q || el.textContent.toLowerCase().includes(q);
      const matchesYear = year === "all" || el.getAttribute("data-year") === year;
      const matchesType = type === "all" || el.getAttribute("data-type") === type;
      const show = matchesQ && matchesYear && matchesType;
      el.hidden = !show;
      if (show) visible += 1;
    });

    // Hide empty year headings
    document.querySelectorAll("[data-year-group]").forEach((group) => {
      const anyVisible = Array.from(group.querySelectorAll("[data-pub-entry]")).some(
        (el) => !el.hidden
      );
      group.hidden = !anyVisible;
    });

    if (pubCountEl) {
      pubCountEl.textContent = `Showing ${visible} of ${pubEntries.length}`;
    }
  }

  if (pubFilterInput) pubFilterInput.addEventListener("input", filterPublications);
  if (pubYearSelect) pubYearSelect.addEventListener("change", filterPublications);
  if (pubTypeSelect) pubTypeSelect.addEventListener("change", filterPublications);
  if (pubEntries.length) filterPublications();

  // Copy citation & BibTeX toggles
  document.addEventListener("click", async (e) => {
    const bibBtn = e.target.closest("[data-toggle-bib]");
    if (bibBtn) {
      const target = document.getElementById(bibBtn.getAttribute("data-toggle-bib"));
      if (target) {
        const isHidden = target.hasAttribute("hidden");
        if (isHidden) target.removeAttribute("hidden");
        else target.setAttribute("hidden", "");
        bibBtn.setAttribute("aria-expanded", String(isHidden));
      }
      return;
    }

    const copyBtn = e.target.closest("[data-copy-text]");
    if (copyBtn) {
      const text = copyBtn.getAttribute("data-copy-text") || "";
      const original = copyBtn.textContent;
      try {
        await navigator.clipboard.writeText(text);
        copyBtn.textContent = "Copied";
      } catch {
        const ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
        copyBtn.textContent = "Copied";
      }
      setTimeout(() => {
        copyBtn.textContent = original;
      }, 1600);
    }
  });

  /* ------------------------------------------------------------------------
     6. Beyond the Lab Blog Search & Category Filter
     ------------------------------------------------------------------------ */
  const blogSearch = document.getElementById("blog-search");
  const blogCategory = document.getElementById("blog-category-filter");
  const blogCards = Array.from(document.querySelectorAll("[data-blog-card]"));
  const blogCountEl = document.getElementById("blog-count");

  function filterBlog() {
    if (!blogCards.length) return;
    const q = (blogSearch ? blogSearch.value : "").trim().toLowerCase();
    const cat = blogCategory ? blogCategory.value : "all";
    let visible = 0;

    blogCards.forEach((card) => {
      const matchesQ = !q || card.textContent.toLowerCase().includes(q);
      const matchesCat = cat === "all" || card.getAttribute("data-category") === cat;
      const show = matchesQ && matchesCat;
      card.hidden = !show;
      if (show) visible += 1;
    });

    if (blogCountEl) {
      blogCountEl.textContent = `Showing ${visible} of ${blogCards.length} articles`;
    }
  }

  if (blogSearch) blogSearch.addEventListener("input", filterBlog);
  if (blogCategory) blogCategory.addEventListener("change", filterBlog);
  if (blogCards.length) filterBlog();
})();
