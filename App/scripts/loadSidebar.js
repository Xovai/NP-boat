document.addEventListener("DOMContentLoaded", async () => {
    const container = document.getElementById("sidebar-container");
    if (!container) return;

    try {
        // '../' goes up one level from /Settings/ to the root
        const response = await fetch("../Sidebar/sidebar.html");
        const html = await response.text();
        container.innerHTML = html;

        // HIGHLIGHT LOGIC
        // We look at the actual folder name or filename
        const pathArray = window.location.pathname.split("/");
        // Gets 'Settings' from '.../Settings/settings.html'
        const currentFolder = pathArray[pathArray.length - 2].toLowerCase(); 
        
        const navItems = container.querySelectorAll('.nav-item[data-page]');
        navItems.forEach(item => {
            if(item.dataset.page.toLowerCase() === currentFolder){
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });

    } catch (err) {
        console.error("Failed to load sidebar:", err);
    }
});