document.addEventListener("DOMContentLoaded", async () => {
    const container = document.getElementById("topbar-container");
    if (!container) return;

    // Detect depth: index.html depth is 1, Settings/settings.html is 2
    const pathSegments = window.location.pathname.split('/').filter(Boolean);
    const isInSubfolder = pathSegments.length > 1 && !window.location.pathname.endsWith('index.html');

    // Set paths based on location
    const fetchPath = isInSubfolder ? "../Topbar/topbar.html" : "Topbar/topbar.html";
    const scriptPath = isInSubfolder ? "../Topbar/topbarclock.js" : "Topbar/topbarclock.js";

    try {
        // 1. Load topbar HTML
        const response = await fetch(fetchPath);
        if (!response.ok) throw new Error(`Topbar not found at ${fetchPath}`);
        
        const html = await response.text();
        container.innerHTML = html;

        // 2. FIX IMAGE PATHS INSIDE TOPBAR (e.g., User Profile Icon)
        const images = container.querySelectorAll('img');
        images.forEach(img => {
            let src = img.getAttribute('src');
            if (src) {
                if (isInSubfolder) {
                    if (!src.startsWith('../')) img.setAttribute('src', '../' + src);
                } else {
                    img.setAttribute('src', src.replace(/^\.\.\//, ""));
                }
            }
        });

        // 3. Load the clock/date script
        const clockScript = document.createElement("script");
        clockScript.src = scriptPath;
        document.body.appendChild(clockScript);
        
        console.log("Topbar and Clock loaded successfully");
    } catch (err) {
        console.error("Error loading top bar:", err);
    }
});