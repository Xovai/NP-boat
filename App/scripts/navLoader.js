// scripts/navLoader.js
document.addEventListener("DOMContentLoaded", async () => {
  const container = document.getElementById("navbar-container");
  if (!container) {
    console.error("navLoader: #navbar-container not found in DOM.");
    return;
  }

  const navbarPath = "../components/NavBar/navbar.html"; // <- adjust if your path differs
  try {
    console.log(`navLoader: fetching ${navbarPath} ...`);
    const response = await fetch(navbarPath, { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status} ${response.statusText}`);
    }
    const html = await response.text();
    container.innerHTML = html;
    console.log("navLoader: navbar injected.");

    // Use container-scoped queries to avoid collisions with other pages
    const navItems = container.querySelectorAll(".nav-item");
    const currentPageRaw = window.location.pathname.split("/").pop(); // e.g. 'index.html' or ''
    let currentPage = currentPageRaw.replace(".html", "");
    if (!currentPage || currentPage === "") {
      // treat root or index.html as dashboard/index
      currentPage = "index"; // change to 'dashboard' if your data-page uses that
    }
    console.log("navLoader: currentPage =", currentPage);

    navItems.forEach(item => {
      if (item.dataset && item.dataset.page === currentPage) {
        item.classList.add("active");
      } else {
        item.classList.remove("active");
      }
    });

    // Sidebar toggle inside the loaded navbar
    const toggleBtn = container.querySelector("#toggleSidebar");
    const sidePanel = container.querySelector(".side-panel");

    // Restore collapsed state from localStorage (optional)
    try {
      const saved = localStorage.getItem("sidebarCollapsed");
      if (saved === "true" && sidePanel) sidePanel.classList.add("collapsed");
    } catch (e) { /* ignore storage errors */ }

    if (toggleBtn && sidePanel) {
      toggleBtn.addEventListener("click", () => {
        const collapsed = sidePanel.classList.toggle("collapsed");
        try {
          localStorage.setItem("sidebarCollapsed", collapsed ? "true" : "false");
        } catch (e) {}
      });
    } else {
      if (!toggleBtn) console.warn("navLoader: toggle button (#toggleSidebar) not found inside navbar.");
      if (!sidePanel) console.warn("navLoader: .side-panel element not found inside navbar.");
    }

    // If you need to run more code that references elements inside the navbar, do it here.
  } catch (err) {
    console.error("navLoader: Navbar failed to load:", err);
    // Optionally show fallback UI
    container.innerHTML = "<!-- Navbar failed to load -->";
  }
});
 