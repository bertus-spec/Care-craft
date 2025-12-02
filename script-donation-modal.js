// Donation Modal Functionality
let selectedModalAmount = 0;
let selectedModalTitle = '';
let selectedModalCategory = '';

// Initialize donation modal functionality
document.addEventListener('DOMContentLoaded', function() {
    console.log('Initializing donation modal functionality...');
    initializeDonationModals();
});

// Initialize donation modal event listeners
function initializeDonationModals() {
    // Add event listeners for donation modal
    const donationModal = document.getElementById('donationModal');
    const modalCloseBtn = document.querySelector('.donation-modal-close');
    const modalCustomAmount = document.getElementById('modalCustomAmount');

    if (modalCloseBtn) {
        modalCloseBtn.addEventListener('click', closeDonationModal);
    }

    // Close modal when clicking outside
    if (donationModal) {
        donationModal.addEventListener('click', function(e) {
            if (e.target === this) {
                closeDonationModal();
            }
        });
    }

    // Handle custom amount input
    if (modalCustomAmount) {
        modalCustomAmount.addEventListener('input', function() {
            const amount = parseInt(this.value) || 0;
            if (amount > 0) {
                selectedModalAmount = amount;
                // Remove selected class from all amount buttons
                const amountBtns = document.querySelectorAll('.donation-modal .amount-btn');
                amountBtns.forEach(btn => btn.classList.remove('selected'));
            }
        });
    }

    // Handle keyboard events
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeDonationModal();
        }
    });
}

// Open donation modal
function openDonationModal(title, category) {
    const modal = document.getElementById('donationModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalCategory = document.getElementById('modalCategory');

    if (modal && modalTitle && modalCategory) {
        selectedModalTitle = title;
        selectedModalCategory = category;
        selectedModalAmount = 0;

        modalTitle.textContent = title;
        modalCategory.textContent = category;

        // Reset form
        const amountBtns = document.querySelectorAll('.donation-modal .amount-btn');
        amountBtns.forEach(btn => btn.classList.remove('selected'));

        const customAmount = document.getElementById('modalCustomAmount');
        if (customAmount) {
            customAmount.value = '';
        }

        // Show modal
        modal.classList.add('show');
        console.log('Donation modal opened for:', title);
    }
}

// Close donation modal
function closeDonationModal() {
    const modal = document.getElementById('donationModal');
    if (modal) {
        modal.classList.remove('show');
        selectedModalAmount = 0;
        selectedModalTitle = '';
        selectedModalCategory = '';
        console.log('Donation modal closed');
    }
}

// Select amount in modal
function selectModalAmount(button, amount) {
    selectedModalAmount = amount;

    // Remove selected class from all buttons
    const amountBtns = document.querySelectorAll('.donation-modal .amount-btn');
    amountBtns.forEach(btn => btn.classList.remove('selected'));

    // Add selected class to clicked button
    button.classList.add('selected');

    // Clear custom amount
    const customAmount = document.getElementById('modalCustomAmount');
    if (customAmount) {
        customAmount.value = '';
    }

    console.log('Selected modal amount:', amount);
}

// Process modal donation
function processModalDonation() {
    if (selectedModalAmount <= 0) {
        showMainToast('Pilih jumlah donasi terlebih dahulu!', 'error');
        return;
    }

    // Robust login check - use authentication system first, then fallbacks
    const isLoggedIn = typeof isUserLoggedIn === 'function' ? isUserLoggedIn() : (window.currentUser !== null && window.currentUser !== undefined);
    if (!isLoggedIn) {
        showMainToast('Silakan login terlebih dahulu untuk berdonasi!', 'error');
        const loginModal = document.getElementById('loginModal');
        if (loginModal) {
            loginModal.classList.add('show');
        }
        closeDonationModal();
        return;
    }

    // Refresh balance to ensure we have the latest value
    if (typeof refreshBalance === 'function') {
        refreshBalance();
    }

    // Check balance sufficiency
    const currentBalance = getUserBalance();
    if (currentBalance < selectedModalAmount) {
        showMainToast('Saldo tidak mencukupi untuk donasi ini!', 'error');
        closeDonationModal();
        return;
    }

    const currentUser = typeof getCurrentUser === 'function' ? getCurrentUser() : window.currentUser;
    const userDisplayName = currentUser ? currentUser.name : 'Pengguna';

    // Process the donation
    console.log('Processing donation:', {
        title: selectedModalTitle,
        category: selectedModalCategory,
        amount: selectedModalAmount,
        user: userDisplayName
    });

    // Subtract from balance
    subtractFromBalance(selectedModalAmount, `Donasi ${selectedModalTitle}`);

    // Show success message
    showMainToast(`Donasi berhasil! Terima kasih ${userDisplayName} telah berdonasi Rp ${selectedModalAmount.toLocaleString()} untuk ${selectedModalTitle}`, 'success');

    // Close modal
    closeDonationModal();
}

// Donation form functions for inline forms
function selectAmount(button, amount) {
    // Remove selected class from all buttons in the same form
    const form = button.closest('.donation-form');
    if (form) {
        const amountBtns = form.querySelectorAll('.amount-btn');
        amountBtns.forEach(btn => btn.classList.remove('selected'));
    }

    // Add selected class to clicked button
    button.classList.add('selected');

    // Clear custom amount in the same form
    const customAmount = form ? form.querySelector('.custom-amount') : document.getElementById('customAmount');
    if (customAmount) {
        customAmount.value = '';
    }

    console.log('Selected amount:', amount);
}

// Process donation from inline forms
async function processDonation(category) {
    let form = null;
    if (typeof event !== 'undefined' && event && event.target) {
        form = event.target.closest('.donation-form');
    } else {
        // Fallback: find the relevant form (first donation form or by category if data attribute exists)
        form = document.querySelector('.donation-form');
        // If multiple forms, you might need to adjust based on category
        if (!form) {
            showMainToast('Form donasi tidak ditemukan!', 'error');
            return;
        }
    }

    let amount = 0;

    if (form) {
        // Check if custom amount is filled
        const customAmount = form.querySelector('.custom-amount');
        if (customAmount && customAmount.value) {
            amount = parseInt(customAmount.value) || 0;
        } else {
            // Check selected amount button
            const selectedBtn = form.querySelector('.amount-btn.selected');
            if (selectedBtn) {
                const onclick = selectedBtn.getAttribute('onclick');
                const amountMatch = onclick.match(/selectAmount\(this,\s*(\d+)\)/);
                if (amountMatch) {
                    amount = parseInt(amountMatch[1]) || 0;
                }
            }
        }
    }

    if (amount <= 0) {
        showMainToast('Pilih jumlah donasi terlebih dahulu!', 'error');
        return;
    }

    // Robust login check - use authentication system first, then fallbacks
    const isLoggedIn = typeof isUserLoggedIn === 'function' ? isUserLoggedIn() : (window.currentUser !== null && window.currentUser !== undefined);
    if (!isLoggedIn) {
        showMainToast('Silakan login terlebih dahulu untuk berdonasi!', 'error');
        const loginModal = document.getElementById('loginModal');
        if (loginModal) {
            loginModal.classList.add('show');
        }
        return;
    }

    // Refresh balance to ensure we have the latest value
    if (typeof refreshBalance === 'function') {
        refreshBalance();
    }

    // Check balance sufficiency
    const currentBalance = getUserBalance();
    if (currentBalance < amount) {
        showMainToast('Saldo tidak mencukupi untuk donasi ini!', 'error');
        return;
    }

    const currentUser = typeof getCurrentUser === 'function' ? getCurrentUser() : window.currentUser;
    const userDisplayName = currentUser ? currentUser.name : 'Pengguna';

    // Process the donation through backend
    const success = await processAuthenticatedDonation(category, amount, `Donasi kategori ${category}`);

    if (!success) {
        return;
    }
}

// Tab functionality for donation categories
function showDonationTab(categoryId) {
    // Hide all donation content
    const contents = document.querySelectorAll('.donation-content');
    contents.forEach(content => content.classList.remove('active'));

    // Remove active class from all tabs
    const tabs = document.querySelectorAll('.donation-tab');
    tabs.forEach(tab => tab.classList.remove('active'));

    // Show selected content
    const selectedContent = document.getElementById(categoryId);
    if (selectedContent) {
        selectedContent.classList.add('active');
    }

    // Add active class to clicked tab
    const activeTab = Array.from(tabs).find(tab => tab.onclick && tab.onclick.toString().includes(categoryId));
    if (activeTab) {
        activeTab.classList.add('active');
    }

    console.log('Switched to donation tab:', categoryId);
}

// Export functions for global access
window.openDonationModal = openDonationModal;
window.closeDonationModal = closeDonationModal;
window.selectModalAmount = selectModalAmount;
window.processModalDonation = processModalDonation;
window.selectAmount = selectAmount;
window.processDonation = processDonation;
window.showDonationTab = showDonationTab;

console.log('Donation modal script loaded successfully');
