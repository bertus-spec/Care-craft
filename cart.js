// Updated Shopping Cart with Authentication Integration
let cart = [];
let cartModal = null;

// Initialize cart
function initCart() {
    console.log('Initializing cart...');
    // Load cart from localStorage
    try {
        const savedCart = localStorage.getItem('cart');
        if (savedCart) {
            cart = JSON.parse(savedCart);
        } else {
            cart = [];
        }
    } catch (e) {
        console.error('Failed to load cart from storage:', e);
        cart = [];
    }
    updateCartCount();
    console.log('Cart initialized:', cart);
}

// Save cart to localStorage
function saveCart() {
    try {
        localStorage.setItem('cart', JSON.stringify(cart));
    } catch (e) {
        console.error('Failed to save cart to storage:', e);
    }
}

// Update cart count display
function updateCartCount() {
    try {
        const count = cart.reduce((total, item) => total + item.quantity, 0);
        console.log('Updating cart count:', count);
        
        const cartCountElements = document.querySelectorAll('#cartCount, .cart-count');
        
        cartCountElements.forEach(element => {
            if (element) {
                element.textContent = count;
                if (count > 0) {
                    element.style.display = 'flex';
                } else {
                    element.style.display = 'none';
                }
            }
        });
    } catch (error) {
        console.error('Error updating cart count:', error);
    }
}

// Enhanced Add item to cart with authentication check
function addToCart(productId, price, name = '', image = '') {
    console.log('Adding to cart:', { productId, price, name, image });
    
    // Check authentication first
    if (typeof isUserLoggedIn === 'function' && !isUserLoggedIn()) {
        showAuthenticationError('berbelanja');
        return false;
    } else if (typeof isUserLoggedIn !== 'function' && !getUserName()) {
        showAuthenticationError('berbelanja');
        return false;
    }
    
    try {
        // Ensure we have proper parameters
        if (!productId || !price) {
            console.error('Invalid parameters:', { productId, price });
            showCartToast('Produk tidak valid!', 3000, 'error');
            return false;
        }

        const existingItem = cart.find(item => item.id === productId);

        if (existingItem) {
            existingItem.quantity += 1;
            console.log('Updated existing item:', existingItem);
        } else {
            const newItem = {
                id: productId,
                name: name || getProductName(productId) || productId,
                price: parseInt(price),
                image: image || getProductImage(productId) || '🛍️',
                quantity: 1
            };
            cart.push(newItem);
            console.log('Added new item:', newItem);
        }

        updateCartCount();
        saveCart();
        showCartToast('Produk ditambahkan ke keranjang!');
        animateCartButton();
        
        console.log('Current cart:', cart);
        return true;
    } catch (error) {
        console.error('Error adding to cart:', error);
        showCartToast('Gagal menambahkan produk ke keranjang', 3000, 'error');
        return false;
    }
}

// Show authentication error with redirect to login
function showAuthenticationError(action) {
    const message = `Silakan login terlebih dahulu untuk ${action}!`;
    
    if (typeof showAuthError === 'function') {
        showAuthError(message);
    } else if (typeof showMainToast === 'function') {
        showMainToast(message, 'error');
    } else {
        showCartToast(message, 3000, 'error');
    }
    
    // Redirect to profile page after delay
    setTimeout(() => {
        window.location.href = 'profile.html';
    }, 2500);
}

// Get username using authentication system
function getUserName() {
    if (typeof getCurrentUser === 'function') {
        const user = getCurrentUser();
        return user ? user.name : '';
    }
    return '';
}

// Helper function to get product name if not provided
function getProductName(productId) {
    const productNames = {
        'tas-rotan': 'Tas Anyaman Rotan',
        'keripik-singkong': 'Keripik Singkong',
        'keramik': 'Keramik Tradisional',
        'kacang-mete': 'Kacang Mete Organik',
        'kain-tenun': 'Kain Tenun Ikat',
        'madu-hutan': 'Madu Hutan Murni'
    };
    return productNames[productId] || productId;
}

// Helper function to get product image if not provided
function getProductImage(productId) {
    const productImages = {
        'tas-rotan': '🧺',
        'keripik-singkong': '🍪',
        'keramik': '🏺',
        'kacang-mete': '🥜',
        'kain-tenun': '🧶',
        'madu-hutan': '🍯'
    };
    return productImages[productId] || '🛍️';
}

// Animate cart button
function animateCartButton() {
    try {
        const cartBtns = document.querySelectorAll('.cart-btn, .add-to-cart');
        cartBtns.forEach(cartBtn => {
            if (cartBtn) {
                cartBtn.style.transform = 'scale(1.2)';
                cartBtn.style.transition = 'transform 0.3s ease';
                setTimeout(() => {
                    cartBtn.style.transform = 'scale(1)';
                }, 300);
            }
        });
    } catch (error) {
        console.error('Error animating cart button:', error);
    }
}

// Toggle cart modal
function toggleCart() {
    console.log('Toggling cart modal');
    try {
        if (cartModal && cartModal.classList.contains('show')) {
            closeCart();
        } else {
            openCart();
        }
    } catch (error) {
        console.error('Error toggling cart:', error);
    }
}

// Open cart modal
function openCart() {
    console.log('Opening cart modal');
    try {
        // Create modal if it doesn't exist
        if (!cartModal) {
            createCartModal();
        }

        // Show modal with proper animations
        cartModal.style.display = 'flex';
        cartModal.style.opacity = '1';
        cartModal.style.visibility = 'visible';

        // Trigger animation
        setTimeout(() => {
            cartModal.classList.add('show');
            const modalContent = cartModal.querySelector('.modal-content');
            if (modalContent) {
                modalContent.style.transform = 'scale(1)';
            }
        }, 10);

        renderCart();
    } catch (error) {
        console.error('Error opening cart:', error);
        showCartToast('Gagal membuka keranjang', 3000, 'error');
    }
}

// Close cart modal
function closeCart() {
    console.log('Closing cart modal');
    try {
        if (cartModal) {
            cartModal.classList.remove('show');
            setTimeout(() => {
                cartModal.style.display = 'none';
                cartModal.style.opacity = '0';
                cartModal.style.visibility = 'hidden';
            }, 300);
        }
    } catch (error) {
        console.error('Error closing cart:', error);
    }
}

// Create cart modal HTML
function createCartModal() {
    console.log('Creating cart modal');
    try {
        // Remove existing modal if any
        const existingModal = document.getElementById('cartModal');
        if (existingModal) {
            existingModal.remove();
        }

        const modalHTML = `
            <div class="modal cart-modal" id="cartModal" style="display: none; position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.6); z-index: 3500; padding: 20px; opacity: 0; visibility: hidden; transition: all 0.3s ease; align-items: center; justify-content: center; backdrop-filter: blur(5px);">
                <div class="modal-content" style="background: white; border-radius: 24px; padding: 0; margin: auto; max-width: 420px; width: 100%; max-height: 90vh; position: relative; box-shadow: 0 20px 60px rgba(0,0,0,0.3); transform: scale(0.9); transition: transform 0.3s ease;">
                    <div class="modal-header" style="padding: 24px; border-bottom: 1px solid #f0f0f0; display: flex; justify-content: space-between; align-items: center; background: linear-gradient(135deg, #4285f4, #5aa3f0); border-radius: 24px 24px 0 0; color: white;">
                        <h2 class="modal-title" style="font-size: 22px; font-weight: 800; margin: 0;">🛒 Keranjang Belanja</h2>
                        <button class="close-btn" onclick="closeCart()" type="button" style="background: rgba(255,255,255,0.2); border: none; border-radius: 50%; width: 40px; height: 40px; font-size: 24px; color: white; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: all 0.3s ease;">&times;</button>
                    </div>
                    <div class="cart-content" id="cartContent" style="max-height: 60vh; overflow-y: auto;">
                        <!-- Cart content will be inserted here -->
                    </div>
                </div>
            </div>
        `;

        document.body.insertAdjacentHTML('beforeend', modalHTML);
        cartModal = document.getElementById('cartModal');

        // Close modal when clicking outside
        cartModal.addEventListener('click', function(e) {
            if (e.target === cartModal) {
                closeCart();
            }
        });

        // Improve close button hover effect
        const closeBtn = cartModal.querySelector('.close-btn');
        if (closeBtn) {
            closeBtn.addEventListener('mouseenter', function() {
                this.style.background = 'rgba(255,255,255,0.3)';
                this.style.transform = 'scale(1.1)';
            });
            closeBtn.addEventListener('mouseleave', function() {
                this.style.background = 'rgba(255,255,255,0.2)';
                this.style.transform = 'scale(1)';
            });
        }

        console.log('Cart modal created successfully');
    } catch (error) {
        console.error('Error creating cart modal:', error);
    }
}

// Show cart toast notification (separate from main toast)
function showCartToast(message, duration = 3000, type = 'success') {
    console.log('Showing cart toast:', message);
    try {
        // Remove existing cart toast if any
        const existingToast = document.getElementById('cartToast');
        if (existingToast) {
            existingToast.remove();
        }

        // Create new toast
        const toast = document.createElement('div');
        toast.id = 'cartToast';
        toast.className = 'cart-toast';
        
        // Set background color based on type
        let backgroundColor = '#4285f4';
        switch(type) {
            case 'success':
                backgroundColor = '#27ae60';
                break;
            case 'error':
                backgroundColor = '#e74c3c';
                break;
            case 'warning':
                backgroundColor = '#f39c12';
                break;
        }
        
        toast.style.cssText = `
            position: fixed;
            top: 90px;
            left: 20px;
            right: 20px;
            background: ${backgroundColor};
            color: white;
            padding: 14px 20px;
            border-radius: 16px;
            font-size: 15px;
            font-weight: 700;
            z-index: 4000;
            transform: translateY(-120px);
            opacity: 0;
            transition: all 0.4s ease;
            user-select: none;
            box-shadow: 0 4px 12px rgba(66, 133, 244, 0.3);
            text-align: center;
        `;
        document.body.appendChild(toast);

        // Set message and show
        toast.textContent = message;
        setTimeout(() => {
            toast.style.transform = 'translateY(0)';
            toast.style.opacity = '1';
        }, 10);

        // Auto hide after specified duration
        setTimeout(() => {
            toast.style.transform = 'translateY(-120px)';
            toast.style.opacity = '0';
            setTimeout(() => {
                if (toast.parentNode) {
                    toast.remove();
                }
            }, 400);
        }, duration);
    } catch (error) {
        console.error('Error showing cart toast:', error);
    }
}

// Render cart content
function renderCart() {
    console.log('Rendering cart:', cart);
    try {
        const cartContent = document.getElementById('cartContent');
        if (!cartContent) {
            console.error('Cart content element not found');
            return;
        }

        if (cart.length === 0) {
            cartContent.innerHTML = `
                <div class="empty-cart" style="text-align: center; padding: 60px 30px;">
                    <div class="empty-cart-icon" style="font-size: 64px; margin-bottom: 20px; opacity: 0.6;">🛒</div>
                    <h3 style="font-size: 22px; font-weight: 700; color: #666; margin-bottom: 12px;">Keranjang Kosong</h3>
                    <p style="font-size: 16px; color: #999; margin-bottom: 30px;">Keranjang belanja Anda masih kosong. Mari tambahkan beberapa produk!</p>
                    <button class="btn-primary" onclick="closeCart(); goToProducts()" style="background: #4285f4; color: white; border: none; padding: 16px 32px; border-radius: 25px; font-size: 16px; font-weight: 700; cursor: pointer; transition: all 0.3s ease;">Mulai Belanja</button>
                </div>
            `;
            return;
        }

        // Calculate subtotal for each item
        const cartItemsHTML = cart.map(item => {
            console.log('Rendering item image:', item.image);
            const subtotal = item.price * item.quantity;
            // Check if image is a URL (simple check)
            const isImageUrl = typeof item.image === 'string' && (item.image.startsWith('http://') || item.image.startsWith('https://'));
            const imageHTML = isImageUrl
                ? `<img src="${item.image}" alt="${item.name}" style="width: 60px; height: 60px; border-radius: 12px; object-fit: cover; flex-shrink: 0;">`
                : `<div style="width: 60px; height: 60px; border-radius: 12px; background: linear-gradient(135deg, #4285f4, #5aa3f0); display: flex; align-items: center; justify-content: center; font-size: 24px; color: white; flex-shrink: 0;">${item.image}</div>`;
            return `
                <div class="cart-item" data-id="${item.id}" style="display: flex; align-items: center; gap: 16px; padding: 20px; background: #f8f9fa; border-radius: 16px; margin-bottom: 16px; border: 1px solid #e6e6e6; transition: all 0.3s ease;">
                    ${imageHTML}
                    <div class="cart-item-details" style="flex: 1; min-width: 0;">
                        <div class="cart-item-title" style="font-size: 16px; font-weight: 700; color: #333; margin-bottom: 6px; word-wrap: break-word; overflow-wrap: break-word;">${item.name}</div>
                        <div class="cart-item-price" style="font-size: 18px; font-weight: 900; color: #4285f4; margin-bottom: 10px;">Rp ${item.price.toLocaleString()}</div>
                        <div class="cart-item-controls" style="display: flex; align-items: center; gap: 12px;">
                            <div class="cart-item-quantity" style="display: flex; align-items: center; gap: 8px; background: white; border-radius: 20px; padding: 4px; border: 1px solid #e0e0e0;">
                                <button class="quantity-btn minus-btn" onclick="updateQuantity('${item.id}', ${item.quantity - 1})" type="button" style="width: 32px; height: 32px; border: none; background: #ff6b6b; color: white; border-radius: 50%; cursor: pointer; font-size: 16px; font-weight: 700; display: flex; align-items: center; justify-content: center; transition: all 0.3s ease;">-</button>
                                <span class="quantity-display" style="font-size: 16px; font-weight: 700; min-width: 24px; text-align: center;">${item.quantity}</span>
                                <button class="quantity-btn plus-btn" onclick="updateQuantity('${item.id}', ${item.quantity + 1})" type="button" style="width: 32px; height: 32px; border: none; background: #4285f4; color: white; border-radius: 50%; cursor: pointer; font-size: 16px; font-weight: 700; display: flex; align-items: center; justify-content: center; transition: all 0.3s ease;">+</button>
                            </div>
                            <button class="cart-item-remove" onclick="removeFromCart('${item.id}')" type="button" style="background: #ff4757; color: white; border: none; width: 36px; height: 36px; border-radius: 50%; cursor: pointer; font-size: 16px; transition: all 0.3s ease; display: flex; align-items: center; justify-content: center;">🗑️</button>
                        </div>
                    </div>
                </div>
            `;
        }).join('');

        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

        cartContent.innerHTML = `
            <div class="cart-items" style="max-height: 350px; overflow-y: auto; padding: 20px;">
                ${cartItemsHTML}
            </div>
            <div class="cart-summary" style="background: white; border-top: 2px solid #f0f0f0; padding: 24px; border-radius: 0 0 24px 24px;">
                <div class="summary-row" style="display: flex; justify-content: space-between; font-size: 16px; color: #666; margin-bottom: 8px;">
                    <span>Jumlah Item:</span>
                    <span style="font-weight: 700;">${itemCount} item</span>
                </div>
                <div class="summary-row total" style="display: flex; justify-content: space-between; font-size: 20px; font-weight: 900; color: #4285f4; margin-bottom: 20px; border-top: 1px solid #e0e0e0; padding-top: 12px;">
                    <span>Total</span>
                    <span>Rp ${total.toLocaleString()}</span>
                </div>
                <button class="checkout-btn" onclick="processEnhancedCheckout()" type="button" style="width: 100%; background: linear-gradient(135deg, #4285f4, #5aa3f0); color: white; border: none; padding: 18px; border-radius: 16px; font-size: 18px; font-weight: 700; cursor: pointer; box-shadow: 0 6px 20px rgba(66, 133, 244, 0.3); transition: all 0.3s ease; text-transform: uppercase; letter-spacing: 0.5px;">
                    Checkout Sekarang
                </button>
            </div>
        `;

        // Add hover effects to quantity buttons
        const quantityBtns = cartContent.querySelectorAll('.quantity-btn');
        quantityBtns.forEach(btn => {
            btn.addEventListener('mouseenter', function() {
                this.style.transform = 'scale(1.1)';
            });
            btn.addEventListener('mouseleave', function() {
                this.style.transform = 'scale(1)';
            });
        });

        // Add hover effect to checkout button
        const checkoutBtn = cartContent.querySelector('.checkout-btn');
        if (checkoutBtn) {
            checkoutBtn.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-2px)';
                this.style.boxShadow = '0 8px 25px rgba(66, 133, 244, 0.4)';
            });
            checkoutBtn.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0)';
                this.style.boxShadow = '0 6px 20px rgba(66, 133, 244, 0.3)';
            });
        }

    } catch (error) {
        console.error('Error rendering cart:', error);
    }
}

// Update item quantity
function updateQuantity(productId, newQuantity) {
    console.log('Updating quantity:', productId, newQuantity);
    try {
        if (newQuantity <= 0) {
            removeFromCart(productId);
            return;
        }

        const item = cart.find(item => item.id === productId);
        if (item) {
            item.quantity = newQuantity;
            renderCart();
            updateCartCount();
            saveCart();
            showCartToast(`Jumlah ${item.name} diperbarui`);
        }
    } catch (error) {
        console.error('Error updating quantity:', error);
    }
}

// Remove item from cart
function removeFromCart(productId) {
    console.log('Removing from cart:', productId);
    try {
        const item = cart.find(item => item.id === productId);
        cart = cart.filter(item => item.id !== productId);
        updateCartCount();
        renderCart();
        saveCart();
        if (item) {
            showCartToast(`${item.name} dihapus dari keranjang`, 2000);
        } else {
            showCartToast('Produk dihapus dari keranjang', 2000);
        }
    } catch (error) {
        console.error('Error removing from cart:', error);
    }
}

// Enhanced checkout process with authentication, balance check, and address selection
function processEnhancedCheckout() {
    console.log('Processing enhanced checkout');
    try {
        if (cart.length === 0) {
            showCartToast('Keranjang kosong!', 2000, 'error');
            return;
        }

        // Check authentication
        if (typeof isUserLoggedIn === 'function' && !isUserLoggedIn()) {
            showAuthenticationError('melakukan checkout');
            return;
        } else if (typeof isUserLoggedIn !== 'function' && !getUserName()) {
            showAuthenticationError('melakukan checkout');
            return;
        }

        const currentUser = getCurrentUser();
        if (!currentUser) {
            showAuthenticationError('melakukan checkout');
            return;
        }

        // Check if user has addresses
        const userAddresses = JSON.parse(localStorage.getItem(`addresses_${currentUser.id}`) || '[]');
        if (userAddresses.length === 0) {
            showCartToast('Silakan tambahkan alamat pengiriman terlebih dahulu', 3000, 'warning');
            setTimeout(() => {
                closeCart();
                window.location.href = 'profile.html';
            }, 2500);
            return;
        }

        // Show address selection modal
        showAddressSelectionModal();

    } catch (error) {
        console.error('Error processing checkout:', error);
        showCartToast('Gagal memproses checkout', 3000, 'error');
    }
}

// Show address selection modal for checkout
function showAddressSelectionModal() {
    console.log('Showing address selection modal');

    const currentUser = getCurrentUser();
    const userAddresses = JSON.parse(localStorage.getItem(`addresses_${currentUser.id}`) || '[]');

    // Create address selection modal
    const modalHTML = `
        <div id="addressSelectionModal" class="modal address-selection-modal" style="
            display: flex;
            align-items: center;
            justify-content: center;
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0,0,0,0.6);
            z-index: 4500;
            opacity: 0;
            transition: opacity 0.3s ease;
            backdrop-filter: blur(8px);
        ">
            <div class="modal-content" style="
                background: white;
                border-radius: 24px;
                max-width: 500px;
                width: 95%;
                max-height: 80vh;
                overflow-y: auto;
                box-shadow: 0 20px 60px rgba(0,0,0,0.3);
                transform: scale(0.9);
                transition: transform 0.3s ease;
            ">
                <div class="modal-header" style="padding: 24px; border-bottom: 1px solid #f0f0f0; background: linear-gradient(135deg, #4285f4, #5aa3f0); border-radius: 24px 24px 0 0; color: white; display: flex; justify-content: space-between; align-items: center;">
                    <h2 class="modal-title" style="font-size: 22px; font-weight: 800; margin: 0;">📍 Pilih Alamat Pengiriman</h2>
                    <button class="close-btn" onclick="closeAddressSelectionModal()" type="button" style="background: rgba(255,255,255,0.2); border: none; border-radius: 50%; width: 40px; height: 40px; font-size: 24px; color: white; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: all 0.3s ease;">&times;</button>
                </div>
                <div class="modal-body" style="padding: 24px;">
                    <div class="address-list" style="display: flex; flex-direction: column; gap: 16px;">
                        ${userAddresses.map((address, index) => `
                            <div class="address-option" data-index="${index}" onclick="selectAddressForCheckout(${index})" style="
                                border: 2px solid #e0e0e0;
                                border-radius: 16px;
                                padding: 16px;
                                cursor: pointer;
                                transition: all 0.3s ease;
                                background: white;
                            ">
                                <div style="display: flex; align-items: flex-start; gap: 12px;">
                                    <input type="radio" name="selectedAddress" value="${index}" style="margin-top: 4px; accent-color: #4285f4;">
                                    <div style="flex: 1;">
                                        <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px;">
                                            <h4 style="margin: 0; font-size: 16px; font-weight: 700; color: #333;">${address.label}</h4>
                                            ${address.isDefault ? '<span style="background: #d4edda; color: #155724; padding: 2px 8px; border-radius: 8px; font-size: 10px; font-weight: 600;">UTAMA</span>' : ''}
                                        </div>
                                        <p style="margin: 4px 0; font-size: 14px; color: #333; font-weight: 600;">${address.name}</p>
                                        <p style="margin: 4px 0; font-size: 14px; color: #666;">${address.phone}</p>
                                        <p style="margin: 0; font-size: 14px; color: #666;">${address.fullAddress}</p>
                                    </div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                    <button onclick="addNewAddressFromCheckout()" style="width: 100%; background: #f8f9fa; color: #4285f4; border: 2px dashed #4285f4; padding: 16px; border-radius: 16px; font-size: 16px; font-weight: 700; cursor: pointer; margin-top: 20px; transition: all 0.3s ease;">+ Tambah Alamat Baru</button>
                </div>
                <div class="modal-footer" style="padding: 24px; border-top: 1px solid #f0f0f0; background: #f8f9fa; border-radius: 0 0 24px 24px; display: flex; gap: 12px;">
                    <button onclick="closeAddressSelectionModal()" style="flex: 1; background: #6c757d; color: white; border: none; padding: 16px; border-radius: 12px; font-size: 16px; font-weight: 700; cursor: pointer; transition: all 0.3s ease;">Batal</button>
                    <button onclick="proceedToPayment()" id="proceedToPaymentBtn" style="flex: 1; background: linear-gradient(135deg, #4285f4, #5aa3f0); color: white; border: none; padding: 16px; border-radius: 12px; font-size: 16px; font-weight: 700; cursor: pointer; transition: all 0.3s ease;" disabled>Lanjutkan Pembayaran</button>
                </div>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHTML);

    const modal = document.getElementById('addressSelectionModal');
    const modalContent = modal.querySelector('.modal-content');

    // Show modal with animation
    setTimeout(() => {
        modal.style.opacity = '1';
        modalContent.style.transform = 'scale(1)';
    }, 10);

    // Close on outside click
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeAddressSelectionModal();
        }
    });

    // Add hover effects
    const addressOptions = modal.querySelectorAll('.address-option');
    addressOptions.forEach(option => {
        option.addEventListener('mouseenter', function() {
            this.style.borderColor = '#4285f4';
            this.style.background = '#f8f9ff';
        });
        option.addEventListener('mouseleave', function() {
            if (!this.classList.contains('selected')) {
                this.style.borderColor = '#e0e0e0';
                this.style.background = 'white';
            }
        });
    });
}

// Close address selection modal
function closeAddressSelectionModal() {
    const modal = document.getElementById('addressSelectionModal');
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
    closeCart();
}

// Select address for checkout
function selectAddressForCheckout(index) {
    console.log('Selected address index:', index);

    const modal = document.getElementById('addressSelectionModal');
    if (!modal) return;

    const addressOptions = modal.querySelectorAll('.address-option');
    const radios = modal.querySelectorAll('input[name="selectedAddress"]');
    const proceedBtn = document.getElementById('proceedToPaymentBtn');

    // Update visual selection
    addressOptions.forEach((option, i) => {
        if (i === index) {
            option.classList.add('selected');
            option.style.borderColor = '#4285f4';
            option.style.background = '#f0f4ff';
            radios[i].checked = true;
        } else {
            option.classList.remove('selected');
            option.style.borderColor = '#e0e0e0';
            option.style.background = 'white';
            radios[i].checked = false;
        }
    });

    // Store selected address index
    window.selectedAddressIndex = index;

    // Enable proceed button
    if (proceedBtn) {
        proceedBtn.disabled = false;
        proceedBtn.style.opacity = '1';
        proceedBtn.style.background = 'linear-gradient(135deg, #4285f4, #5aa3f0)';
    }
}

// Add new address from checkout
function addNewAddressFromCheckout() {
    closeAddressSelectionModal();
    window.location.href = 'profile.html';
}

// Proceed to payment after address selection
function proceedToPayment() {
    console.log('Proceeding to payment');

    if (window.selectedAddressIndex === undefined) {
        showCartToast('Silakan pilih alamat pengiriman', 2000, 'error');
        return;
    }

    const currentUser = getCurrentUser();
    const userAddresses = JSON.parse(localStorage.getItem(`addresses_${currentUser.id}`) || '[]');
    const selectedAddress = userAddresses[window.selectedAddressIndex];

    if (!selectedAddress) {
        showCartToast('Alamat tidak valid', 2000, 'error');
        return;
    }

    // Store selected address for the order
    window.selectedShippingAddress = selectedAddress;

    // Close address modal
    closeAddressSelectionModal();

    // Now proceed with balance check and payment
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

    // Check balance if available
    if (typeof getUserBalance === 'function') {
        // Refresh balance to ensure we have the latest value
        if (typeof refreshBalance === 'function') {
            refreshBalance();
        }

        const currentBalance = getUserBalance();
        if (currentBalance < total) {
            showCartToast(`Saldo tidak mencukupi! Saldo: Rp ${currentBalance.toLocaleString()}, Total: Rp ${total.toLocaleString()}`, 4000, 'error');
            return;
        }
    }

    // Show processing toast
    showCartToast('Memproses pesanan...', 2000);

    // Simulate processing delay
    setTimeout(async () => {
        // Process purchase using backend balance update
        let purchaseSuccess = false;

        try {
            // Use backend balance update for the total amount
            if (typeof updateBalanceWithBackend === 'function') {
                const result = await updateBalanceWithBackend('subtract', total);
                if (result.success) {
                    purchaseSuccess = true;
                    // Update local balance to match server
                    if (typeof window !== 'undefined') {
                        window.userBalance = result.new_balance;
                    }
                    console.log('Balance updated successfully:', result.new_balance);
                } else {
                    showCartToast(`Checkout gagal! ${result.message}`, 3000, 'error');
                    return;
                }
            } else if (typeof subtractFromBalance === 'function') {
                purchaseSuccess = subtractFromBalance(total, 'Checkout produk');
            } else {
                purchaseSuccess = true; // Fallback for demo
            }
        } catch (error) {
            console.error('Purchase processing error:', error);
            showCartToast('Terjadi kesalahan saat memproses pembelian', 3000, 'error');
            return;
        }

        if (purchaseSuccess) {
            // Generate invoice data
            const orderId = 'INV-' + Date.now() + '-' + Math.random().toString(36).substr(2, 5).toUpperCase();
            const orderDate = new Date().toLocaleString('id-ID', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });

            const invoiceData = {
                orderId: orderId,
                orderDate: orderDate,
                customer: currentUser,
                items: cart.map(item => ({
                    id: item.id,
                    name: item.name,
                    price: item.price,
                    quantity: item.quantity,
                    subtotal: item.price * item.quantity
                })),
                shippingAddress: selectedAddress,
                subtotal: total,
                tax: 0, // No tax for now
                total: total
            };

            // Store invoice in localStorage for history
            storeInvoice(invoiceData);

            // Show invoice modal instead of success popup
            showInvoiceModal(invoiceData);

            // Clear cart after showing invoice
            setTimeout(() => {
                cart = [];
                updateCartCount();
                saveCart();
            }, 1000);
        } else {
            showCartToast('Checkout gagal! Silakan coba lagi.', 3000, 'error');
        }

    }, 1500);

}

// Navigate to products page
function goToProducts() {
    window.location.href = 'products-detail.html';
}

// Enhanced success popup with auto-close
function showSuccessPopup(message, autoCloseDelay = 3000) {
    console.log('Showing success popup:', message);
    
    // Remove existing success popup if any
    const existingPopup = document.getElementById('successPopup');
    if (existingPopup) {
        existingPopup.remove();
    }
    
    // Create success popup
    const successPopupHTML = `
        <div id="successPopup" class="modal success-modal" style="
            display: flex;
            align-items: center;
            justify-content: center;
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0,0,0,0.6);
            z-index: 4000;
            opacity: 0;
            transition: opacity 0.3s ease;
            backdrop-filter: blur(8px);
        ">
            <div class="modal-content" style="
                background: white;
                border-radius: 24px;
                max-width: 400px;
                width: 95%;
                text-align: center;
                box-shadow: 0 20px 60px rgba(0,0,0,0.3);
                transform: scale(0.9);
                transition: transform 0.3s ease;
            ">
                <div class="modal-header" style="padding: 32px 24px 20px 24px; background: linear-gradient(135deg, #4285f4, #5aa3f0); border-radius: 24px 24px 0 0; color: white;">
                    <div class="success-icon" style="font-size: 64px; margin-bottom: 16px; animation: successBounce 0.8s ease forwards; color: #4285f4;">✅</div>
                    <h2 class="modal-title" style="color: white; font-size: 28px; font-weight: 800; margin: 0;">Berhasil!</h2>
                </div>
                <div class="success-message" style="font-size: 16px; color: #333; margin: 0 24px 32px 24px; line-height: 1.5; padding: 0 16px;">
                    ${message}
                </div>
                <div class="auto-close-indicator" style="margin: 0 24px 24px 24px; font-size: 12px; color: #4285f4; font-weight: 500;">
                    Popup akan tertutup otomatis dalam <span id="countdownTimer" style="font-weight: 700; color: #4285f4;">${Math.ceil(autoCloseDelay/1000)}</span> detik
                </div>
                <div class="success-actions" style="padding: 0 24px 32px 24px;">
                    <button type="button" class="btn-primary" onclick="closeSuccessPopup()" style="
                        background: linear-gradient(135deg, #4285f4, #5aa3f0);
                        color: white;
                        border: none;
                        padding: 16px 32px;
                        border-radius: 16px;
                        font-weight: 700;
                        cursor: pointer;
                        transition: all 0.3s ease;
                        font-size: 16px;
                        box-shadow: 0 4px 12px rgba(66, 133, 244, 0.3);
                    ">Tutup</button>
                </div>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', successPopupHTML);
    
    const successPopup = document.getElementById('successPopup');
    const modalContent = successPopup.querySelector('.modal-content');
    
    // Show popup with animation
    setTimeout(() => {
        successPopup.style.opacity = '1';
        modalContent.style.transform = 'scale(1)';
    }, 10);

    // Countdown timer
    let countdown = Math.ceil(autoCloseDelay / 1000);
    const countdownElement = document.getElementById('countdownTimer');
    
    const countdownInterval = setInterval(() => {
        countdown--;
        if (countdownElement) {
            countdownElement.textContent = countdown;
        }
        if (countdown <= 0) {
            clearInterval(countdownInterval);
            closeSuccessPopup();
        }
    }, 1000);

    // Auto close after delay
    setTimeout(() => {
        if (document.getElementById('successPopup')) {
            closeSuccessPopup();
        }
    }, autoCloseDelay);

    // Close on outside click
    successPopup.addEventListener('click', function(e) {
        if (e.target === successPopup) {
            closeSuccessPopup();
        }
    });

    // Add hover effect to close button
    const closeBtn = successPopup.querySelector('.btn-primary');
    if (closeBtn) {
        closeBtn.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
            this.style.boxShadow = '0 6px 20px rgba(66, 133, 244, 0.4)';
        });
        closeBtn.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 4px 12px rgba(66, 133, 244, 0.3)';
        });
    }

    return successPopup;
}

// Close success popup
function closeSuccessPopup() {
    const successPopup = document.getElementById('successPopup');
    if (successPopup) {
        successPopup.style.opacity = '0';
        const modalContent = successPopup.querySelector('.modal-content');
        if (modalContent) {
            modalContent.style.transform = 'scale(0.9)';
        }
        
        setTimeout(() => {
            successPopup.remove();
        }, 300);
    }
}

// Initialize cart when page loads
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing cart...');
    initCart();
});

// Close modals with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeCart();
        closeSuccessPopup();
    }
});

// Add CSS animations for cart
const cartStyle = document.createElement('style');
cartStyle.textContent = `
    @keyframes successBounce {
        0% { transform: scale(0.3); opacity: 0; }
        50% { transform: scale(1.1); }
        70% { transform: scale(0.9); }
        100% { transform: scale(1); opacity: 1; }
    }
    
    .cart-item:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    }
    
    .quantity-btn:active {
        transform: scale(0.9) !important;
    }
    
    .cart-item-remove:hover {
        transform: scale(1.1);
        background: #ff3742 !important;
    }
    
    .cart-items::-webkit-scrollbar {
        width: 6px;
    }
    
    .cart-items::-webkit-scrollbar-track {
        background: #f1f1f1;
        border-radius: 3px;
    }
    
    .cart-items::-webkit-scrollbar-thumb {
        background: #c1c1c1;
        border-radius: 3px;
    }
    
    .cart-items::-webkit-scrollbar-thumb:hover {
        background: #a1a1a1;
    }
`;
document.head.appendChild(cartStyle);

// Store invoice in localStorage for history
function storeInvoice(invoiceData) {
    try {
        const currentUser = getCurrentUser();
        if (!currentUser) return;

        const userInvoices = JSON.parse(localStorage.getItem(`invoices_${currentUser.id}`) || '[]');
        userInvoices.push(invoiceData);

        // Keep only last 20 invoices
        if (userInvoices.length > 20) {
            userInvoices.splice(0, userInvoices.length - 20);
        }

        localStorage.setItem(`invoices_${currentUser.id}`, JSON.stringify(userInvoices));
        console.log('Invoice stored:', invoiceData.orderId);
    } catch (error) {
        console.error('Error storing invoice:', error);
    }
}

// Show invoice modal with complete order details
function showInvoiceModal(invoiceData) {
    console.log('Showing invoice modal:', invoiceData);

    // Remove existing invoice modal if any
    const existingModal = document.getElementById('invoiceModal');
    if (existingModal) {
        existingModal.remove();
    }

    // Generate invoice HTML
    const invoiceHTML = `
        <div id="invoiceModal" class="modal invoice-modal" style="
            display: flex;
            align-items: center;
            justify-content: center;
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0,0,0,0.6);
            z-index: 5000;
            opacity: 0;
            transition: opacity 0.3s ease;
            backdrop-filter: blur(8px);
        ">
            <div class="modal-content" style="
                background: white;
                border-radius: 24px;
                max-width: 600px;
                width: 95%;
                max-height: 90vh;
                overflow-y: auto;
                box-shadow: 0 20px 60px rgba(0,0,0,0.3);
                transform: scale(0.9);
                transition: transform 0.3s ease;
            ">
                <div class="modal-header" style="padding: 24px; border-bottom: 1px solid #f0f0f0; background: linear-gradient(135deg, #4285f4, #5aa3f0); border-radius: 24px 24px 0 0; color: white; display: flex; justify-content: space-between; align-items: center;">
                    <h2 class="modal-title" style="font-size: 24px; font-weight: 800; margin: 0;">🧾 Invoice Pembelian</h2>
                    <button class="close-btn" onclick="closeInvoiceModal()" type="button" style="background: rgba(255,255,255,0.2); border: none; border-radius: 50%; width: 40px; height: 40px; font-size: 24px; color: white; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: all 0.3s ease;">&times;</button>
                </div>
                <div class="invoice-content" style="padding: 24px;">
                    <!-- Invoice Header -->
                    <div class="invoice-header" style="margin-bottom: 24px; padding-bottom: 16px; border-bottom: 2px solid #f0f0f0;">
                        <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 16px;">
                            <div>
                                <h3 style="font-size: 20px; font-weight: 800; color: #4285f4; margin: 0 0 4px 0;">CARE CRAFT</h3>
                                <p style="font-size: 12px; color: #666; margin: 0;">Platform Donasi & Belanja Produk UMKM</p>
                            </div>
                            <div style="text-align: right;">
                                <div style="font-size: 14px; font-weight: 700; color: #333;">Invoice #${invoiceData.orderId}</div>
                                <div style="font-size: 12px; color: #666;">${invoiceData.orderDate}</div>
                            </div>
                        </div>
                    </div>

                    <!-- Customer & Shipping Info -->
                    <div class="invoice-details" style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-bottom: 24px;">
                        <div class="customer-info">
                            <h4 style="font-size: 16px; font-weight: 700; color: #333; margin: 0 0 12px 0;">Informasi Pembeli</h4>
                            <div style="font-size: 14px; color: #666;">
                                <div style="font-weight: 600; color: #333; margin-bottom: 4px;">${invoiceData.customer.name}</div>
                                <div>${invoiceData.customer.email}</div>
                                <div>${invoiceData.customer.phone || 'N/A'}</div>
                            </div>
                        </div>
                        <div class="shipping-info">
                            <h4 style="font-size: 16px; font-weight: 700; color: #333; margin: 0 0 12px 0;">Alamat Pengiriman</h4>
                            <div style="font-size: 14px; color: #666;">
                                <div style="font-weight: 600; color: #333; margin-bottom: 4px;">${invoiceData.shippingAddress.label}</div>
                                <div>${invoiceData.shippingAddress.name}</div>
                                <div>${invoiceData.shippingAddress.phone}</div>
                                <div>${invoiceData.shippingAddress.fullAddress}</div>
                            </div>
                        </div>
                    </div>

                    <!-- Items Table -->
                    <div class="invoice-items" style="margin-bottom: 24px;">
                        <h4 style="font-size: 16px; font-weight: 700; color: #333; margin: 0 0 16px 0;">Detail Produk</h4>
                        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
                            <thead>
                                <tr style="background: #f8f9fa;">
                                    <th style="padding: 12px; text-align: left; border: 1px solid #e0e0e0; font-weight: 700; color: #333;">Produk</th>
                                    <th style="padding: 12px; text-align: center; border: 1px solid #e0e0e0; font-weight: 700; color: #333;">Qty</th>
                                    <th style="padding: 12px; text-align: right; border: 1px solid #e0e0e0; font-weight: 700; color: #333;">Harga</th>
                                    <th style="padding: 12px; text-align: right; border: 1px solid #e0e0e0; font-weight: 700; color: #333;">Subtotal</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${invoiceData.items.map(item => `
                                    <tr>
                                        <td style="padding: 12px; border: 1px solid #e0e0e0; color: #333;">${item.name}</td>
                                        <td style="padding: 12px; text-align: center; border: 1px solid #e0e0e0; color: #333;">${item.quantity}</td>
                                        <td style="padding: 12px; text-align: right; border: 1px solid #e0e0e0; color: #333;">Rp ${item.price.toLocaleString()}</td>
                                        <td style="padding: 12px; text-align: right; border: 1px solid #e0e0e0; color: #333; font-weight: 600;">Rp ${item.subtotal.toLocaleString()}</td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>

                    <!-- Invoice Summary -->
                    <div class="invoice-summary" style="border-top: 2px solid #f0f0f0; padding-top: 16px;">
                        <div style="display: flex; justify-content: flex-end; margin-bottom: 16px;">
                            <div style="width: 200px;">
                                <div style="display: flex; justify-content: space-between; margin-bottom: 8px; font-size: 14px;">
                                    <span>Subtotal:</span>
                                    <span>Rp ${invoiceData.subtotal.toLocaleString()}</span>
                                </div>
                                ${invoiceData.tax > 0 ? `
                                    <div style="display: flex; justify-content: space-between; margin-bottom: 8px; font-size: 14px;">
                                        <span>Pajak:</span>
                                        <span>Rp ${invoiceData.tax.toLocaleString()}</span>
                                    </div>
                                ` : ''}
                                <div style="display: flex; justify-content: space-between; font-size: 18px; font-weight: 900; color: #4285f4; border-top: 1px solid #e0e0e0; padding-top: 8px;">
                                    <span>Total:</span>
                                    <span>Rp ${invoiceData.total.toLocaleString()}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Status & Notes -->
                    <div class="invoice-footer" style="background: #f8f9fa; border-radius: 12px; padding: 16px; margin-top: 24px;">
                        <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 12px;">
                            <span style="color: #27ae60; font-size: 18px;">✅</span>
                            <span style="font-size: 14px; font-weight: 600; color: #333;">Pembayaran Berhasil</span>
                        </div>
                        <p style="font-size: 12px; color: #666; margin: 0; line-height: 1.5;">
                            Terima kasih telah berbelanja di CARE CRAFT. Barang akan segera dikirim ke alamat yang telah ditentukan.
                            Jika ada pertanyaan, silakan hubungi customer service kami.
                        </p>
                    </div>
                </div>

                <div class="modal-footer" style="padding: 24px; border-top: 1px solid #f0f0f0; background: #f8f9fa; border-radius: 0 0 24px 24px; display: flex; gap: 12px;">
                    <button onclick="printInvoice('${invoiceData.orderId}')" style="flex: 1; background: #28a745; color: white; border: none; padding: 16px; border-radius: 12px; font-size: 16px; font-weight: 700; cursor: pointer; transition: all 0.3s ease; display: flex; align-items: center; justify-content: center; gap: 8px;">
                        🖨️ Print Invoice
                    </button>
                    <button onclick="closeInvoiceModal()" style="flex: 1; background: #4285f4; color: white; border: none; padding: 16px; border-radius: 12px; font-size: 16px; font-weight: 700; cursor: pointer; transition: all 0.3s ease;">
                        Tutup
                    </button>
                </div>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', invoiceHTML);

    const modal = document.getElementById('invoiceModal');
    const modalContent = modal.querySelector('.modal-content');

    // Show modal with animation
    setTimeout(() => {
        modal.style.opacity = '1';
        modalContent.style.transform = 'scale(1)';
    }, 10);

    // Close on outside click
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeInvoiceModal();
        }
    });

    // Add hover effects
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

// Close invoice modal
function closeInvoiceModal() {
    const modal = document.getElementById('invoiceModal');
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

// Print invoice function
function printInvoice(orderId) {
    try {
        // Create print-friendly version
        const printWindow = window.open('', '_blank');
        const invoiceModal = document.getElementById('invoiceModal');

        if (!invoiceModal) {
            showCartToast('Invoice tidak ditemukan', 2000, 'error');
            return;
        }

        const invoiceContent = invoiceModal.querySelector('.invoice-content');
        if (!invoiceContent) {
            showCartToast('Konten invoice tidak ditemukan', 2000, 'error');
            return;
        }

        // Create print-friendly HTML
        const printHTML = `
            <!DOCTYPE html>
            <html>
            <head>
                <title>Invoice ${orderId} - CARE CRAFT</title>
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
                        border-bottom: 2px solid #4285f4;
                        padding-bottom: 20px;
                        margin-bottom: 30px;
                    }
                    .invoice-title {
                        font-size: 28px;
                        font-weight: 800;
                        color: #4285f4;
                        margin: 0 0 10px 0;
                    }
                    .invoice-subtitle {
                        font-size: 14px;
                        color: #666;
                        margin: 0;
                    }
                    .invoice-details {
                        display: grid;
                        grid-template-columns: 1fr 1fr;
                        gap: 30px;
                        margin-bottom: 30px;
                    }
                    .section-title {
                        font-size: 16px;
                        font-weight: 700;
                        color: #333;
                        margin: 0 0 12px 0;
                        border-bottom: 1px solid #eee;
                        padding-bottom: 4px;
                    }
                    table {
                        width: 100%;
                        border-collapse: collapse;
                        margin: 20px 0;
                        font-size: 14px;
                    }
                    th, td {
                        padding: 12px;
                        text-align: left;
                        border: 1px solid #e0e0e0;
                    }
                    th {
                        background: #f8f9fa;
                        font-weight: 700;
                        color: #333;
                    }
                    .text-right {
                        text-align: right;
                    }
                    .text-center {
                        text-align: center;
                    }
                    .invoice-summary {
                        margin-top: 30px;
                        border-top: 2px solid #f0f0f0;
                        padding-top: 20px;
                    }
                    .summary-row {
                        display: flex;
                        justify-content: flex-end;
                        margin-bottom: 8px;
                    }
                    .summary-row.total {
                        border-top: 1px solid #e0e0e0;
                        padding-top: 8px;
                        font-size: 18px;
                        font-weight: 900;
                        color: #4285f4;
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
                ${invoiceContent.innerHTML}
                <div class="invoice-footer">
                    <div class="status-success">✅ PEMBAYARAN BERHASIL</div>
                    <p style="margin: 10px 0 0 0; font-size: 12px; color: #666;">
                        Invoice ini dicetak pada ${new Date().toLocaleString('id-ID')}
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

        showCartToast('Invoice sedang dicetak...', 2000, 'success');

    } catch (error) {
        console.error('Error printing invoice:', error);
        showCartToast('Gagal mencetak invoice', 2000, 'error');
    }
}

// Make functions globally available
window.addToCart = addToCart;
window.toggleCart = toggleCart;
window.closeCart = closeCart;
window.updateQuantity = updateQuantity;
window.removeFromCart = removeFromCart;
window.processEnhancedCheckout = processEnhancedCheckout;
window.goToProducts = goToProducts;
window.showSuccessPopup = showSuccessPopup;
window.closeSuccessPopup = closeSuccessPopup;
window.showCartToast = showCartToast;
window.showInvoiceModal = showInvoiceModal;
window.closeInvoiceModal = closeInvoiceModal;
window.printInvoice = printInvoice;

console.log('Updated cart script with invoice system loaded successfully');
