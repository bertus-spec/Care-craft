// Sidebar toggle functions
function toggleSidebar() {
    const sidebarMenu = document.getElementById('sidebarMenu');
    const sidebarOverlay = document.querySelector('.sidebar-overlay');
    if (sidebarMenu.classList.contains('open')) {
        sidebarMenu.classList.remove('open');
        sidebarOverlay.classList.remove('show');
        sidebarMenu.setAttribute('aria-hidden', 'true');
    } else {
        sidebarMenu.classList.add('open');
        sidebarOverlay.classList.add('show');
        sidebarMenu.setAttribute('aria-hidden', 'false');
    }
}

function closeSidebar() {
    const sidebarMenu = document.getElementById('sidebarMenu');
    const sidebarOverlay = document.querySelector('.sidebar-overlay');
    sidebarMenu.classList.remove('open');
    sidebarOverlay.classList.remove('show');
    sidebarMenu.setAttribute('aria-hidden', 'true');
}

// Initialize sidebar event listeners
document.addEventListener('DOMContentLoaded', function() {
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const sidebarOverlay = document.createElement('div');
    sidebarOverlay.className = 'sidebar-overlay';
    document.body.appendChild(sidebarOverlay);

    if (hamburgerBtn) {
        hamburgerBtn.addEventListener('click', toggleSidebar);
    }
    sidebarOverlay.addEventListener('click', closeSidebar);
});
