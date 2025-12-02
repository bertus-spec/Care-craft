// Authentication and User Management Script
// Handles login validation, user sessions, and access control with backend integration

// Global user state
let currentUser = null;
let userBalance = 0;

// API base URL
const API_BASE = 'server_side/';

// Make currentUser accessible globally for other scripts
if (typeof window !== 'undefined') {
    window.currentUser = currentUser;
}

// Initialize authentication system
function initAuth() {
    console.log('Initializing authentication system...');
    // Don't call checkSessionOnLoad here - it will be called in profile.html
}

// Load user session from storage
function loadUserSession() {
    try {
        const savedUser = sessionStorage.getItem('currentUser');
        const savedBalance = sessionStorage.getItem('userBalance');

        if (savedUser) {
            currentUser = JSON.parse(savedUser);
            console.log('User session loaded:', currentUser.name);

            // Make currentUser globally accessible
            if (typeof window !== 'undefined') {
                window.currentUser = currentUser;
            }
        }

        if (savedBalance) {
            userBalance = parseInt(savedBalance);
            // Sync to currentUser if loaded
            if (currentUser) {
                currentUser.balance = userBalance;
            }
            // Synchronize global balance
            if (typeof window !== 'undefined') {
                window.userBalance = userBalance;
            }
        } else {
            // Check for legacy balance storage and migrate if found
            const legacyBalance = sessionStorage.getItem('balance');
            if (legacyBalance) {
                userBalance = parseInt(legacyBalance);
                // Save to new key and remove old
                sessionStorage.setItem('userBalance', userBalance.toString());
                sessionStorage.removeItem('balance');
                console.log('Migrated legacy balance:', userBalance);
                // Sync to currentUser if loaded
                if (currentUser) {
                    currentUser.balance = userBalance;
                }
                // Synchronize global balance
                if (typeof window !== 'undefined') {
                    window.userBalance = userBalance;
                }
            }
        }
    } catch (error) {
        console.error('Error loading user session:', error);
        currentUser = null;
        userBalance = 0;
        if (typeof window !== 'undefined') {
            window.userBalance = 0;
        }
    }
}

// Save user session to storage
function saveUserSession() {
    try {
        if (currentUser) {
            // Ensure balance is synced before saving
            currentUser.balance = userBalance;
            sessionStorage.setItem('currentUser', JSON.stringify(currentUser));
        }
        sessionStorage.setItem('userBalance', userBalance.toString());
    } catch (error) {
        console.error('Error saving user session:', error);
    }
}

function updateUIBasedOnAuth() {
    const profileBtn = document.getElementById('profileBtn');
    const userWelcome = document.getElementById('userWelcome');
    const balanceCard = document.getElementById('balanceCard');
    const loginPrompt = document.getElementById('loginPrompt');
    const userNameSpan = document.getElementById('userName');
    
    if (currentUser) {
        // User is logged in
        if (profileBtn) {
            profileBtn.style.background = 'rgba(46, 204, 113, 0.2)';
            profileBtn.style.border = '2px solid rgba(46, 204, 113, 0.3)';
            profileBtn.title = `Logged in as ${currentUser.name}`;
        }
        
        // Update balance display if exists
        updateBalanceDisplay();
        
        // Show user welcome and balance card
        if (userWelcome) {
            userWelcome.style.display = 'block';
        }
        if (balanceCard) {
            balanceCard.style.display = 'block';
        }
        if (loginPrompt) {
            loginPrompt.style.display = 'none';
        }
        if (userNameSpan) {
            userNameSpan.textContent = currentUser.name;
        }
        
    } else {
        // User is not logged in
        if (profileBtn) {
            profileBtn.style.background = 'rgba(255,255,255,0.2)';
            profileBtn.style.border = 'none';
            profileBtn.title = 'Login to your account';
        }
        
        // Hide user welcome and balance card, show login prompt
        if (userWelcome) {
            userWelcome.style.display = 'none';
        }
        if (balanceCard) {
            balanceCard.style.display = 'none';
        }
        if (loginPrompt) {
            loginPrompt.style.display = 'block';
        }
    }
}

// Update balance display
function updateBalanceDisplay() {
    // Update main balance display
    const balanceElement = document.getElementById('balanceAmount');
    if (balanceElement) {
        balanceElement.textContent = `Rp ${userBalance.toLocaleString()}`;
    }

    // Also update prominent balance display (for profile page)
    const prominentBalanceElement = document.getElementById('prominentBalance');
    if (prominentBalanceElement) {
        prominentBalanceElement.innerHTML = `Rp ${userBalance.toLocaleString()}`;
    }
}

// Check if user is logged in
function isUserLoggedIn() {
    return currentUser !== null;
}

// Get current user
function getCurrentUser() {
    return currentUser;
}

// Require login before performing action
function requireLogin(actionName = 'mengakses fitur ini') {
    if (!isUserLoggedIn()) {
        showAuthError(`Silakan login terlebih dahulu untuk ${actionName}`);
        redirectToLogin();
        return false;
    }
    return true;
}

// Show authentication error
function showAuthError(message) {
    // Use existing toast system if available
    if (typeof showMainToast === 'function') {
        showMainToast(message, 'error');
    } else if (typeof showCartToast === 'function') {
        showCartToast(message, 3000, 'error');
    } else {
        alert(message);
    }
}

// Show authentication success
function showAuthSuccess(message) {
    if (typeof showMainToast === 'function') {
        showMainToast(message, 'success');
    } else if (typeof showCartToast === 'function') {
        showCartToast(message, 3000, 'success');
    } else {
        console.log(message);
    }
}

// Redirect to login
function redirectToLogin() {
    setTimeout(() => {
        window.location.href = 'profile.html';
    }, 2000);
}

function loginUser(userData) {
    // Clear any existing session data first
    sessionStorage.removeItem('currentUser');
    // Don't remove userBalance here to preserve existing balance

    currentUser = {
        id: userData.id || Date.now(),
        name: userData.name,
        email: userData.email,
        phone: userData.phone || '+62 812-3456-7890',
        loginTime: new Date().toISOString(),
        isDemo: userData.isDemo || false,
        balance: 0 // Initialize balance
    };

    // Handle balance based on user type
    console.log('DEBUG: loginUser balance handling', {
        userData_balance: userData.balance,
        userData_balance_type: typeof userData.balance,
        userData_isDemo: userData.isDemo,
        sessionStorage_balance: sessionStorage.getItem('userBalance')
    });

    if (userData.isDemo) {
        // For demo users, always use sessionStorage balance, fallback to userData.balance or 0
        const savedBalance = sessionStorage.getItem('userBalance');
        if (savedBalance !== null) {
            userBalance = parseInt(savedBalance);
            console.log('Using demo user sessionStorage balance:', userBalance);
        } else if (userData.balance !== undefined && userData.balance !== null) {
            userBalance = parseFloat(userData.balance);
            console.log('Using demo user data balance:', userBalance);
        } else {
            userBalance = 0;
            console.log('Demo user balance set to 0');
        }
    } else {
        // For real users, ALWAYS prioritize server balance from userData
        // This fixes the balance reset issue on refresh
        if (userData.balance !== undefined && userData.balance !== null) {
            userBalance = parseFloat(userData.balance);
            console.log('FINAL: Setting userBalance to server balance:', userBalance);
        } else {
            // Server balance not available, this shouldn't happen for logged-in users
            console.log('WARNING: Server balance not available for real user, setting to 0');
            userBalance = 0;
        }
    }

    console.log('DEBUG: After balance assignment, userBalance =', userBalance, 'typeof:', typeof userBalance);

    // Sync balance to currentUser
    currentUser.balance = userBalance;

    // Make currentUser and balance globally accessible
    if (typeof window !== 'undefined') {
        window.currentUser = currentUser;
        window.userBalance = userBalance;
    }

    saveUserSession();
    updateUIBasedOnAuth();

    // Dispatch auth state change event
    if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('authStateChanged'));
    }

    console.log('User logged in:', currentUser.name, 'with balance:', userBalance);
    return currentUser;
}

// Logout function
async function logoutUser() {
    // Prevent multiple logout calls
    if (sessionStorage.getItem('loggingOut')) {
        return;
    }
    sessionStorage.setItem('loggingOut', 'true');

    try {
        // Call server-side logout to destroy PHP session
        await logoutWithBackend();
    } catch (error) {
        console.error('Server logout failed:', error);
        // Continue with client-side logout even if server logout fails
    }

    // Clear session data
    sessionStorage.removeItem('currentUser');
    sessionStorage.removeItem('userBalance');

    // Reset global variables
    currentUser = null;
    userBalance = 0;

    // Clear backward compatibility variables
    if (typeof window !== 'undefined') {
        window.currentUser = null;
        window.userBalance = 0;
    }

    updateUIBasedOnAuth();

    // Dispatch auth state change event
    if (typeof window !== 'undefined') {
        window.dispatchEvent(new CustomEvent('authStateChanged'));
    }

    console.log('User logged out');

    // Redirect to home page after logout
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 500);
}

// Add to balance (for top-up functionality)
function addToBalance(amount) {
    if (!isUserLoggedIn()) {
        showAuthError('Silakan login terlebih dahulu untuk top-up saldo');
        return false;
    }

    userBalance += amount;
    // Sync to currentUser
    if (currentUser) {
        currentUser.balance = userBalance;
    }
    // Synchronize global balance
    if (typeof window !== 'undefined') {
        window.userBalance = userBalance;
    }
    saveUserSession();
    updateBalanceDisplay();
    showAuthSuccess(`Saldo berhasil ditambah Rp ${amount.toLocaleString()}!`);
    return true;
}

// Subtract from balance (for purchases/donations)
function subtractFromBalance(amount, description = 'transaksi') {
    if (!isUserLoggedIn()) {
        showAuthError('Silakan login terlebih dahulu untuk melakukan transaksi');
        return false;
    }

    // Refresh to get latest balance
    refreshBalance();

    // Get the most current balance
    const currentBalance = getUserBalance();

    if (currentBalance < amount) {
        showAuthError('Saldo tidak mencukupi! Silakan top-up terlebih dahulu.');
        return false;
    }

    // Update balance
    userBalance = currentBalance - amount;

    // Synchronize global balance
    if (typeof window !== 'undefined') {
        window.userBalance = userBalance;
    }

    // Update currentUser.balance to keep it synchronized
    if (currentUser) {
        currentUser.balance = userBalance;
    }

    saveUserSession();
    updateBalanceDisplay();
    showAuthSuccess(`${description} berhasil! Saldo berkurang Rp ${amount.toLocaleString()}`);
    return true;
}

// Get user balance - always return the most current value
function getUserBalance() {
    // First try to get from sessionStorage to ensure freshness
    try {
        const savedBalance = sessionStorage.getItem('userBalance');
        if (savedBalance !== null) {
            const freshBalance = parseInt(savedBalance);
            // Update local variables to stay synchronized
            userBalance = freshBalance;
            // Sync to currentUser if exists
            if (currentUser) {
                currentUser.balance = freshBalance;
            }
            if (typeof window !== 'undefined') {
                window.userBalance = freshBalance;
            }
            return freshBalance;
        }
    } catch (error) {
        console.error('Error reading balance from storage:', error);
    }

    // Fallback to synchronized balance
    if (typeof window !== 'undefined' && typeof window.userBalance !== 'undefined') {
        return window.userBalance;
    }
    return userBalance;
}

// Force refresh balance from storage (useful for cross-script synchronization)
function refreshBalance() {
    try {
        const savedBalance = sessionStorage.getItem('userBalance');
        if (savedBalance) {
            userBalance = parseInt(savedBalance);
            if (typeof window !== 'undefined') {
                window.userBalance = userBalance;
            }
            updateBalanceDisplay();
            console.log('Balance refreshed:', userBalance);
        }
    } catch (error) {
        console.error('Error refreshing balance:', error);
    }
}

// Enhanced donation function with login check and invoice
async function processAuthenticatedDonation(donationId, amount, projectTitle = '') {
    if (!requireLogin('berdonasi')) {
        return false;
    }

    if (amount <= 0) {
        showAuthError('Jumlah donasi tidak valid!');
        return false;
    }

    try {
        // Process donation through backend
        const response = await fetch('server_side/process_donation.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: new URLSearchParams({
                donation_id: donationId,
                amount: amount
            }),
            credentials: 'same-origin'
        });

        const result = await response.json();

        if (result.success) {
            // Generate donation invoice data
            const donationIdStr = 'DON-' + Date.now() + '-' + Math.random().toString(36).substr(2, 5).toUpperCase();
            const donationDate = new Date().toLocaleString('id-ID', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });

            const currentUser = getCurrentUser();
            const donationInvoiceData = {
                donationId: donationIdStr,
                donationDate: donationDate,
                donor: currentUser,
                category: result.category || 'Donasi',
                projectTitle: projectTitle || result.title || 'Program Donasi',
                amount: amount,
                paymentMethod: 'Saldo CARE CRAFT',
                status: 'Berhasil'
            };

            // Store donation invoice in localStorage for history
            storeDonationInvoice(donationInvoiceData);

            // Show donation invoice modal
            showDonationInvoiceModal(donationInvoiceData);

            // Refresh balance display
            refreshBalance();

            return true;
        } else {
            showAuthError(result.message || 'Donasi gagal diproses');
            return false;
        }
    } catch (error) {
        console.error('Donation processing error:', error);
        showAuthError('Terjadi kesalahan saat memproses donasi');
        return false;
    }
}

// Enhanced purchase function with login check
function processAuthenticatedPurchase(productId, price, productName = '', image = '') {
    if (!requireLogin('berbelanja')) {
        return false;
    }
    
    if (price <= 0) {
        showAuthError('Harga produk tidak valid!');
        return false;
    }
    
    const description = `Pembelian ${productName || productId}`;
    
    if (subtractFromBalance(price, description)) {
        // Record purchase transaction
        recordTransaction('purchase', {
            productId: productId,
            name: productName,
            price: price,
            image: image,
            date: new Date().toISOString()
        });
        
        const currentUser = getCurrentUser();
        const userDisplayName = currentUser ? currentUser.name : 'Pengguna';
        showAuthSuccess(`Terima kasih ${userDisplayName}! Pembelian ${productName || productId} berhasil diproses.`);
        return true;
    }
    
    return false;
}

// Record transaction history
function recordTransaction(type, data) {
    if (!isUserLoggedIn()) return;
    
    try {
        const transactions = JSON.parse(sessionStorage.getItem('userTransactions') || '[]');
        transactions.push({
            id: Date.now(),
            type: type, // 'donation' or 'purchase'
            data: data,
            userId: currentUser.id,
            timestamp: new Date().toISOString()
        });
        
        // Keep only last 50 transactions
        if (transactions.length > 50) {
            transactions.splice(0, transactions.length - 50);
        }
        
        sessionStorage.setItem('userTransactions', JSON.stringify(transactions));
    } catch (error) {
        console.error('Error recording transaction:', error);
    }
}

// Get user transactions
function getUserTransactions() {
    if (!isUserLoggedIn()) return [];
    
    try {
        const transactions = JSON.parse(sessionStorage.getItem('userTransactions') || '[]');
        return transactions.filter(t => t.userId === currentUser.id);
    } catch (error) {
        console.error('Error getting transactions:', error);
        return [];
    }
}

// Check session on page load
async function checkSessionOnLoad() {
    // First check if there's a demo user in sessionStorage
    const savedUser = sessionStorage.getItem('currentUser');
    if (savedUser) {
        try {
            const user = JSON.parse(savedUser);
            if (user.isDemo) {
                // Load demo user directly without server check
                loginUser(user);
                console.log('Demo user session loaded:', user.name, 'with balance:', user.balance);
                return;
            }
        } catch (error) {
            console.error('Error parsing saved demo user:', error);
        }
    }

    // No demo user or error, check server session
    try {
        const response = await fetch(`${API_BASE}session_check.php`, {
            method: 'GET',
            credentials: 'same-origin'
        });
        const data = await response.json();

        if (data.success && data.logged_in) {
            // User is logged in, update local state
            loginUser(data.user);
        } else {
            // User not logged in, clear any local data
            logoutUser();
        }
    } catch (error) {
        console.error('Session check failed:', error);
        logoutUser();
    }
}

// Login with backend
async function loginWithBackend(email, password) {
    try {
        const response = await fetch(`${API_BASE}login.php`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, password }),
            credentials: 'same-origin'
        });

        const data = await response.json();

        if (data.success) {
            loginUser(data.user);
            return { success: true, user: data.user };
        } else {
            return { success: false, message: data.message };
        }
    } catch (error) {
        console.error('Login request failed:', error);
        return { success: false, message: 'Network error occurred' };
    }
}

// Register with backend
async function registerWithBackend(name, email, password, phone = null) {
    try {
        const response = await fetch(`${API_BASE}register.php`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ name, email, password, phone }),
            credentials: 'same-origin'
        });

        const data = await response.json();

        if (data.success) {
            loginUser(data.user);
            return { success: true, user: data.user };
        } else {
            return { success: false, message: data.message };
        }
    } catch (error) {
        console.error('Registration request failed:', error);
        return { success: false, message: 'Network error occurred' };
    }
}

// Logout with backend
async function logoutWithBackend() {
    try {
        await fetch(`${API_BASE}logout.php`, {
            method: 'POST',
            credentials: 'same-origin'
        });
    } catch (error) {
        console.error('Logout request failed:', error);
    }
}

// Update balance with backend
async function updateBalanceWithBackend(action, amount) {
    try {
        const response = await fetch(`${API_BASE}update_balance.php`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ action, amount }),
            credentials: 'same-origin'
        });

        const data = await response.json();

        if (data.success) {
            // Update local balance
            userBalance = data.new_balance;
            if (currentUser) {
                currentUser.balance = userBalance;
            }
            if (typeof window !== 'undefined') {
                window.userBalance = userBalance;
            }
            saveUserSession();
            updateBalanceDisplay();
            return { success: true, new_balance: data.new_balance };
        } else {
            return { success: false, message: data.message };
        }
    } catch (error) {
        console.error('Balance update failed:', error);
        return { success: false, message: 'Network error occurred' };
    }
}

// Override existing functions to use backend
const originalAddToBalance = addToBalance;
addToBalance = async function(amount) {
    if (!isUserLoggedIn()) {
        showAuthError('Silakan login terlebih dahulu untuk top-up saldo');
        return false;
    }

    const result = await updateBalanceWithBackend('add', amount);
    if (result.success) {
        showAuthSuccess(`Saldo berhasil ditambah Rp ${amount.toLocaleString()}!`);
        return true;
    } else {
        showAuthError(result.message);
        return false;
    }
};

const originalSubtractFromBalance = subtractFromBalance;
subtractFromBalance = async function(amount, description = 'transaksi') {
    if (!isUserLoggedIn()) {
        showAuthError('Silakan login terlebih dahulu untuk melakukan transaksi');
        return false;
    }

    const result = await updateBalanceWithBackend('subtract', amount);
    if (result.success) {
        showAuthSuccess(`${description} berhasil! Saldo berkurang Rp ${amount.toLocaleString()}`);
        return true;
    } else {
        showAuthError(result.message);
        return false;
    }
};

// Store donation invoice in localStorage for history
function storeDonationInvoice(donationInvoiceData) {
    try {
        const currentUser = getCurrentUser();
        if (!currentUser) return;

        const userDonationInvoices = JSON.parse(localStorage.getItem(`donationInvoices_${currentUser.id}`) || '[]');
        userDonationInvoices.push(donationInvoiceData);

        // Keep only last 20 donation invoices
        if (userDonationInvoices.length > 20) {
            userDonationInvoices.splice(0, userDonationInvoices.length - 20);
        }

        localStorage.setItem(`donationInvoices_${currentUser.id}`, JSON.stringify(userDonationInvoices));
        console.log('Donation invoice stored:', donationInvoiceData.donationId);
    } catch (error) {
        console.error('Error storing donation invoice:', error);
    }
}

// Show donation invoice modal with complete donation details
function showDonationInvoiceModal(donationInvoiceData) {
    console.log('Showing donation invoice modal:', donationInvoiceData);

    // Get the static modal from donation-detail.html
    const modal = document.getElementById('donationInvoiceModal');
    if (!modal) {
        console.error('Donation invoice modal not found in DOM');
        return;
    }

    // Populate the modal with donation data
    document.getElementById('invoiceId').textContent = donationInvoiceData.donationId;
    document.getElementById('invoiceDate').textContent = donationInvoiceData.donationDate;
    document.getElementById('donorName').textContent = donationInvoiceData.donor.name;
    document.getElementById('donorEmail').textContent = donationInvoiceData.donor.email;
    document.getElementById('donorPhone').textContent = donationInvoiceData.donor.phone || 'N/A';
    document.getElementById('donationCategory').textContent = donationInvoiceData.category;
    document.getElementById('donationProject').textContent = donationInvoiceData.projectTitle;
    document.getElementById('donationAmount').textContent = donationInvoiceData.amount.toLocaleString();
    document.getElementById('projectName').textContent = donationInvoiceData.projectTitle;

    // Update print function with current donation ID
    const printBtn = modal.querySelector('button[onclick*="printDonationInvoice"]');
    if (printBtn) {
        printBtn.setAttribute('onclick', `printDonationInvoice('${donationInvoiceData.donationId}')`);
    }

    const modalContent = modal.querySelector('.modal-content');

    // Show modal with animation
    modal.style.display = 'flex';
    setTimeout(() => {
        modal.style.opacity = '1';
        if (modalContent) {
            modalContent.style.transform = 'scale(1)';
        }
    }, 10);

    // Add hover effects to buttons
    const buttons = modal.querySelectorAll('button');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
            this.style.boxShadow = '0 4px 12px rgba(0,0,0,0.2)';
        });
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = 'none';
        });
    });
}

// Close donation invoice modal
function closeDonationInvoiceModal() {
    const modal = document.getElementById('donationInvoiceModal');
    if (modal) {
        modal.style.opacity = '0';
        const modalContent = modal.querySelector('.modal-content');
        if (modalContent) {
            modalContent.style.transform = 'scale(0.9)';
        }
        setTimeout(() => {
            modal.remove();
        }, 300);
    }
}

// Print donation invoice function
function printDonationInvoice(donationId) {
    try {
        // Create print-friendly version
        const printWindow = window.open('', '_blank');
        const donationInvoiceModal = document.getElementById('donationInvoiceModal');

        if (!donationInvoiceModal) {
            showAuthError('Bukti donasi tidak ditemukan', 2000, 'error');
            return;
        }

        const donationInvoiceContent = donationInvoiceModal.querySelector('.donation-invoice-content');
        if (!donationInvoiceContent) {
            showAuthError('Konten bukti donasi tidak ditemukan', 2000, 'error');
            return;
        }

        // Create print-friendly HTML
        const printHTML = `
            <!DOCTYPE html>
            <html>
            <head>
                <title>Bukti Donasi ${donationId} - CARE CRAFT</title>
                <style>
                    body {
                        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                        margin: 0;
                        padding: 20px;
                        color: #333;
                        line-height: 1.6;
                    }
                    .invoice-header {
                        text-align: center;
                        border-bottom: 2px solid #27ae60;
                        padding-bottom: 20px;
                        margin-bottom: 30px;
                    }
                    .invoice-title {
                        font-size: 28px;
                        font-weight: 800;
                        color: #27ae60;
                        margin: 0 0 10px 0;
                    }
                    .invoice-subtitle {
                        font-size: 14px;
                        color: #666;
                        margin: 0;
                    }
                    .section-title {
                        font-size: 16px;
                        font-weight: 700;
                        color: #333;
                        margin: 0 0 12px 0;
                        border-bottom: 1px solid #eee;
                        padding-bottom: 4px;
                    }
                    .donation-details {
                        background: #f8f9fa;
                        border-radius: 12px;
                        padding: 20px;
                        margin: 20px 0;
                    }
                    .detail-row {
                        display: flex;
                        justify-content: space-between;
                        margin-bottom: 8px;
                    }
                    .total-row {
                        display: flex;
                        justify-content: space-between;
                        font-size: 18px;
                        font-weight: 900;
                        color: #27ae60;
                        border-top: 1px solid #e0e0e0;
                        padding-top: 12px;
                        margin-top: 12px;
                    }
                    .invoice-footer {
                        background: #f8f9fa;
                        border-radius: 12px;
                        padding: 20px;
                        margin-top: 30px;
                        text-align: center;
                    }
                    .status-success {
                        color: #27ae60;
                        font-size: 18px;
                        font-weight: 700;
                    }
                    @media print {
                        body { margin: 0; }
                        .no-print { display: none; }
                    }
                </style>
            </head>
            <body>
                ${donationInvoiceContent.innerHTML}
                <div class="invoice-footer">
                    <div class="status-success">✅ DONASI BERHASIL</div>
                    <p style="margin: 10px 0 0 0; font-size: 12px; color: #666;">
                        Bukti donasi ini dicetak pada ${new Date().toLocaleString('id-ID')}
                    </p>
                </div>
            </body>
            </html>
        `;

        printWindow.document.write(printHTML);
        printWindow.document.close();

        // Wait for content to load then print
        printWindow.onload = function() {
            printWindow.print();
            printWindow.close();
        };

        showAuthSuccess('Bukti donasi sedang dicetak...', 2000);

    } catch (error) {
        console.error('Error printing donation invoice:', error);
        showAuthError('Gagal mencetak bukti donasi', 2000);
    }
}

// Initialize authentication when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    checkSessionOnLoad();
});

// Export functions for global access
if (typeof window !== 'undefined') {
    window.initAuth = initAuth;
    window.isUserLoggedIn = isUserLoggedIn;
    window.getCurrentUser = getCurrentUser;
    window.requireLogin = requireLogin;
    window.loginUser = loginUser;
    window.logoutUser = logoutUser;
    window.addToBalance = addToBalance;
    window.subtractFromBalance = subtractFromBalance;
    window.getUserBalance = getUserBalance;
    window.refreshBalance = refreshBalance;
    window.processAuthenticatedDonation = processAuthenticatedDonation;
    window.processAuthenticatedPurchase = processAuthenticatedPurchase;
    window.getUserTransactions = getUserTransactions;
    window.showAuthError = showAuthError;
    window.showAuthSuccess = showAuthSuccess;
    window.storeDonationInvoice = storeDonationInvoice;
    window.showDonationInvoiceModal = showDonationInvoiceModal;
    window.closeDonationInvoiceModal = closeDonationInvoiceModal;
    window.printDonationInvoice = printDonationInvoice;

    // Also export currentUser and userBalance for direct access
    window.currentUser = currentUser;
    window.userBalance = userBalance;
}

console.log('Authentication script loaded successfully');