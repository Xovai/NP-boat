document.addEventListener("DOMContentLoaded", async () => {
    const container = document.getElementById("sidebar-container");
    if (!container) return;

    const pathsToTry = ["Sidebar/sidebar.html", "../Sidebar/sidebar.html"];
    let htmlData = null;

    for (const path of pathsToTry) {
        try {
            const response = await fetch(path);
            if (response.ok) {
                htmlData = await response.text();
                break; 
            }
        } catch (e) {}
    }

    if (htmlData) {
        container.innerHTML = htmlData;

        // Determine depth: index.html depth is usually 1, Settings/settings.html is 2
        const pathSegments = window.location.pathname.split('/').filter(Boolean);
        const isInSubfolder = pathSegments.length > 1 && !window.location.pathname.endsWith('index.html');

//LOGO
        const images = container.querySelectorAll('img');
        images.forEach(img => {
            let src = img.getAttribute('src');
            if (src) {
                if (isInSubfolder) {
                    // Ensure subfolder paths start with ../
                    if (!src.startsWith('../')) img.setAttribute('src', '../' + src);
                } else {
                    // Ensure root paths do NOT have ../
                    img.setAttribute('src', src.replace(/^\.\.\//, ""));
                }
            }
        });


        const navLinks = container.querySelectorAll('.nav-item');
        navLinks.forEach(link => {
            let href = link.getAttribute('href');
            if (href) {
                if (isInSubfolder) {
                    if (!href.startsWith('../')) link.setAttribute('href', '../' + href);
                } else {
                    link.setAttribute('href', href.replace(/^\.\.\//, ""));
                }
            }
        });

        // 3. Highlight Active Page
        const currentPage = pathSegments[pathSegments.length - 1]?.replace(".html", "") || "index";
        navLinks.forEach(item => {
            const href = item.getAttribute('href');
            if (href && href.includes(currentPage)) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
    }
});