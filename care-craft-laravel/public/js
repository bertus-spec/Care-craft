// Updated Main Script with Authentication Integration
// Global variables - authentication handled by authentication.js

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    console.log('Initializing main script...');

    // Load authentication first
    if (typeof initAuth === 'function') {
        initAuth();
    } else {
        console.warn('Authentication system not loaded');
    }

    initializeSidebar();
    initializeModals();

    // Update UI based on auth status
    updateUIForAuth();
});

// Update UI based on authentication status
function updateUIForAuth() {
    const isLoggedIn = typeof isUserLoggedIn === 'function' ? isUserLoggedIn() : false;
    const currentUser = typeof getCurrentUser === 'function' ? getCurrentUser() : null;
    
    // Update profile button appearance
    const profileBtn = document.getElementById('profileBtn');
    if (profileBtn) {
        if (isLoggedIn) {
            profileBtn.style.background = 'rgba(46, 204, 113, 0.2)';
            profileBtn.style.border = '2px solid rgba(46, 204, 113, 0.3)';
            profileBtn.title = currentUser ? `Logged in as ${currentUser.name}` : 'Profile';
        } else {
            profileBtn.style.background = 'rgba(255,255,255,0.2)';
            profileBtn.style.border = 'none';
            profileBtn.title = 'Login to your account';
        }
    }
    
    // Update user welcome section
    updateUserDisplay();
}

// Enhanced Add to Cart with Authentication Check
function addToCartWithAuth(productId, price, name = '', image = '') {
    // Check if user is logged in using the auth system
    if (!requireLogin('berbelanja')) {
        return false;
    }

    // Use the original addToCart function if available
    if (typeof addToCart === 'function') {
        return addToCart(productId, price, name, image);
    }

    console.error('addToCart function not available');
    return false;
}

// Enhanced Donation Processing with Authentication
function processDonationWithAuth(category, amount, projectTitle = '') {
    // Check if user is logged in
    if (typeof processAuthenticatedDonation === 'function') {
        return processAuthenticatedDonation(category, amount, projectTitle);
    } else if (!requireLogin('berdonasi')) {
        return false;
    }

    // Fallback to legacy donation processing
    return processLegacyDonation(category, amount, projectTitle);
}

// Legacy donation processing
function processLegacyDonation(category, amount, projectTitle) {
    if (amount <= 0) {
        showMainToast('Pilih jumlah donasi terlebih dahulu!', 'error');
        return false;
    }

    // Refresh balance to ensure we have the latest value
    if (typeof refreshBalance === 'function') {
        refreshBalance();
    }
    const currentBalance = getUserBalance();
    if (currentBalance < amount) {
        showMainToast('Saldo tidak mencukupi untuk donasi ini!', 'error');
        return false;
    }

    const currentUser = typeof getCurrentUser === 'function' ? getCurrentUser() : null;
    const userDisplayName = currentUser ? currentUser.name : 'Pengguna';

    const description = projectTitle
        ? `Donasi untuk ${projectTitle}`
        : `Donasi kategori ${category}`;

    showMainToast(`Terima kasih ${userDisplayName}! ${description} sebesar Rp ${amount.toLocaleString()} berhasil diproses.`);

    subtractFromBalance(amount, description);

    return true;
}

// Enhanced topup function
function topup(amount) {
    return addToBalance(amount);
}

function updateBalanceDisplay() {
    const balanceElement = document.getElementById('balanceAmount');
    if (balanceElement && typeof getUserBalance === 'function') {
        const currentBalance = getUserBalance();
        balanceElement.textContent = `Rp ${currentBalance.toLocaleString()}`;
    }
}

function goToProfile() {
    window.location.href = 'profile.html';
}

// Enhanced login function
function login() {
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    
    if (!emailInput || !passwordInput) {
        showMainToast('Form login tidak ditemukan!', 'error');
        return;
    }
    
    const email = emailInput.value;
    const password = passwordInput.value;

    if (!email || !password) {
        showMainToast('Harap isi semua field!', 'error');
        return;
    }

    const userData = {
        name: email.split('@')[0],
        email: email,
        phone: '+62 812-3456-7890'
    };

    loginUser(userData);
    showMainToast('Login berhasil!');
    updateUIForAuth();

    const loginModal = document.getElementById('loginModal');
    if (loginModal) {
        loginModal.classList.remove('show');
    }
}



function updateUserDisplay() {
    const userWelcome = document.getElementById('userWelcome');
    const userNameSpan = document.getElementById('userName');

    const currentUser = typeof getCurrentUser === 'function' ? getCurrentUser() : null;
    const displayName = currentUser ? currentUser.name : '';

    if (displayName && userNameSpan && userWelcome) {
        userNameSpan.textContent = displayName;
        userWelcome.classList.add('show');
    } else if (userWelcome) {
        userWelcome.classList.remove('show');
    }
}

// Navigation functions
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function scrollToDonation() {
    const donationSection = document.getElementById('donationSection');
    if (donationSection) {
        donationSection.scrollIntoView({ behavior: 'smooth' });
    }
}

function scrollToProducts() {
    const productsSection = document.getElementById('productsSection');
    if (productsSection) {
        productsSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// Modal functions
function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('show');
    }
}

// Main toast notification (different from cart toast)
function showMainToast(message, type = 'success') {
    let toast = document.getElementById('mainToast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'mainToast';
        toast.style.cssText = `
            position: fixed;
            top: 90px;
            left: 20px;
            right: 20px;
            background: #27ae60;
            color: white;
            padding: 14px 20px;
            border-radius: 16px;
            font-size: 15px;
            font-weight: 700;
            z-index: 3500;
            transform: translateY(-120px);
            opacity: 0;
            transition: all 0.4s ease;
        `;
        document.body.appendChild(toast);
    }
    
    // Set color based on type
    switch(type) {
        case 'error':
            toast.style.background = '#e74c3c';
            break;
        case 'warning':
            toast.style.background = '#f39c12';
            break;
        case 'info':
            toast.style.background = '#3498db';
            break;
        default:
            toast.style.background = '#27ae60';
    }
    
    toast.textContent = message;
    toast.style.transform = 'translateY(0)';
    toast.style.opacity = '1';
    
    setTimeout(() => {
        toast.style.transform = 'translateY(-120px)';
        toast.style.opacity = '0';
    }, 3000);
}

// Alias for showMainToast to maintain compatibility
function showToast(message, type = 'success') {
    showMainToast(message, type);
}

// Contact Form
function handleContactFormSubmit(event) {
    event.preventDefault();

    const form = event.target;
    const nameInput = form.querySelector('#contactName');
    const emailInput = form.querySelector('#contactEmail');
    const whatsAppInput = form.querySelector('#contactWhatsApp');
    const messageInput = form.querySelector('#contactMessage');

    // Simple validation
    if (!nameInput?.value.trim()) {
        showMainToast('Nama harus diisi!', 'error');
        return;
    }
    
    if (!emailInput?.value.trim()) {
        showMainToast('Email harus diisi!', 'error');
        return;
    }
    
    if (!messageInput?.value.trim()) {
        showMainToast('Pesan harus diisi!', 'error');
        return;
    }

    // Show loading state
    const submitBtn = form.querySelector('.form-submit-btn');
    if (submitBtn) {
        const originalText = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Mengirim...';

        setTimeout(() => {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalText;
            showMainToast('Pesan berhasil dikirim!');
            form.reset();
        }, 2000);
    }
}

// Sidebar functions
function initializeSidebar() {
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    
    if (hamburgerBtn) {
        hamburgerBtn.addEventListener('click', toggleSidebar);
    }
    
    // Create overlay
    let sidebarOverlay = document.querySelector('.sidebar-overlay');
    if (!sidebarOverlay) {
        sidebarOverlay = document.createElement('div');
        sidebarOverlay.className = 'sidebar-overlay';
        sidebarOverlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.5);
            z-index: 1400;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
        `;
        document.body.appendChild(sidebarOverlay);
        sidebarOverlay.addEventListener('click', closeSidebar);
    }
}

function toggleSidebar() {
    const sidebarMenu = document.getElementById('sidebarMenu');
    const sidebarOverlay = document.querySelector('.sidebar-overlay');
    
    if (!sidebarMenu || !sidebarOverlay) return;

    if (sidebarMenu.classList.contains('open')) {
        closeSidebar();
    } else {
        sidebarMenu.classList.add('open');
        sidebarOverlay.style.opacity = '1';
        sidebarOverlay.style.visibility = 'visible';
    }
}

function closeSidebar() {
    const sidebarMenu = document.getElementById('sidebarMenu');
    const sidebarOverlay = document.querySelector('.sidebar-overlay');

    if (sidebarMenu) sidebarMenu.classList.remove('open');
    if (sidebarOverlay) {
        sidebarOverlay.style.opacity = '0';
        sidebarOverlay.style.visibility = 'hidden';
    }
}

// Modal initialization and improved handling
function initializeModals() {
    // Add click handlers to close buttons
    const closeButtons = document.querySelectorAll('[onclick*="closeModal"]');
    closeButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            const modalId = this.getAttribute('onclick').match(/closeModal\(['"]([^'"]+)['"]\)/)[1];
            closeModal(modalId);
        });
    });

    // Add click handlers to modal overlays
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                this.classList.remove('show');
            }
        });
    });

    // Prevent modal content clicks from closing modal
    const modalContents = document.querySelectorAll('.modal-content');
    modalContents.forEach(content => {
        content.addEventListener('click', function(e) {
            e.stopPropagation();
        });
    });
}

// Modal handling
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('modal')) {
        e.target.classList.remove('show');
    }
});

// Keyboard navigation
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        const modals = document.querySelectorAll('.modal.show');
        modals.forEach(modal => modal.classList.remove('show'));
        closeSidebar();
        
        // Close donation modal if open
        if (typeof closeDonationModal === 'function') {
            closeDonationModal();
        }
        
        // Close success popup if open
        if (typeof closeSuccessPopup === 'function') {
            closeSuccessPopup();
        }
    }
});

// Export functions for global access
window.addToCartWithAuth = addToCartWithAuth;
window.processDonationWithAuth = processDonationWithAuth;
window.goToProfile = goToProfile;
window.login = login;
window.logout = logout;
window.topup = topup;
window.scrollToDonation = scrollToDonation;
window.scrollToProducts = scrollToProducts;
window.closeModal = closeModal;
window.showMainToast = showMainToast;
window.showToast = showToast;
window.handleContactFormSubmit = handleContactFormSubmit;
window.toggleSidebar = toggleSidebar;
window.closeSidebar = closeSidebar;

console.log('Updated main script with authentication loaded successfully');

// Password show/hide toggle for login modal
document.addEventListener('DOMContentLoaded', function() {
    const togglePasswordBtn = document.getElementById('togglePassword');
    const passwordInput = document.getElementById('password');

    if (togglePasswordBtn && passwordInput) {
        togglePasswordBtn.addEventListener('click', function() {
            if (passwordInput.type === 'password') {
                passwordInput.type = 'text';
                togglePasswordBtn.style.color = '#4285f4';
            } else {
                passwordInput.type = 'password';
                togglePasswordBtn.style.color = '#666';
            }
        });
    }
});