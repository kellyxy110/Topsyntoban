/**
 * TOPSYNTOBAN VENTURE - SHOPPING CART FUNCTIONALITY
 * CEO: Tope Oyedele
 *
 * This file handles all shopping cart operations including:
 * - Adding/removing items
 * - Updating quantities
 * - LocalStorage management
 * - Cart count updates
 * - WhatsApp checkout integration
 */

// ==========================================
// CART STATE MANAGEMENT
// ==========================================

/**
 * Get cart from localStorage
 */
function getCart() {
    const cart = localStorage.getItem('topsyntobanCart');
    return cart ? JSON.parse(cart) : [];
}

/**
 * Save cart to localStorage
 */
function saveCart(cart) {
    localStorage.setItem('topsyntobanCart', JSON.stringify(cart));
    updateCartCount();
}

/**
 * Clear cart
 */
function clearCart() {
    localStorage.removeItem('topsyntobanCart');
    updateCartCount();
}

// ==========================================
// CART OPERATIONS
// ==========================================

/**
 * Add item to cart
 */
function addToCart(productId, quantity = 1, selectedVariant = null, selectedSize = null, selectedColor = null) {
    const product = getProductById(productId);

    if (!product) {
        showNotification('Product not found', 'error');
        return false;
    }

    if (!product.inStock) {
        showNotification('Sorry, this product is currently out of stock', 'error');
        return false;
    }

    const cart = getCart();

    // Create unique cart item ID based on product + variant + size + color
    const cartItemId = `${productId}-${selectedVariant || 'default'}-${selectedSize || 'default'}-${selectedColor || 'default'}`;

    // Check if item already exists in cart
    const existingItemIndex = cart.findIndex(item => item.cartItemId === cartItemId);

    if (existingItemIndex > -1) {
        // Update quantity
        cart[existingItemIndex].quantity += quantity;
        showNotification(`Updated ${product.name} quantity in cart`, 'success');
    } else {
        // Add new item
        const cartItem = {
            cartItemId: cartItemId,
            productId: product.id,
            name: product.name,
            category: product.category,
            price: product.price,
            image: product.image,
            quantity: quantity,
            selectedVariant: selectedVariant,
            selectedSize: selectedSize,
            selectedColor: selectedColor
        };

        cart.push(cartItem);
        showNotification(`${product.name} added to cart!`, 'success');
    }

    saveCart(cart);
    return true;
}

/**
 * Remove item from cart
 */
function removeFromCart(cartItemId) {
    let cart = getCart();
    cart = cart.filter(item => item.cartItemId !== cartItemId);
    saveCart(cart);
    showNotification('Item removed from cart', 'success');

    // Refresh cart display if on cart page
    if (typeof displayCartItems === 'function') {
        displayCartItems();
    }
}

/**
 * Update item quantity in cart
 */
function updateCartItemQuantity(cartItemId, newQuantity) {
    if (newQuantity < 1) {
        removeFromCart(cartItemId);
        return;
    }

    const cart = getCart();
    const item = cart.find(item => item.cartItemId === cartItemId);

    if (item) {
        item.quantity = newQuantity;
        saveCart(cart);

        // Refresh cart display if on cart page
        if (typeof displayCartItems === 'function') {
            displayCartItems();
        }
    }
}

/**
 * Get total number of items in cart
 */
function getCartItemCount() {
    const cart = getCart();
    return cart.reduce((total, item) => total + item.quantity, 0);
}

/**
 * Get cart subtotal
 */
function getCartSubtotal() {
    const cart = getCart();
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

/**
 * Update cart count badge in header
 */
function updateCartCount() {
    const cartCountElement = document.getElementById('cart-count');
    if (cartCountElement) {
        const count = getCartItemCount();
        cartCountElement.textContent = count;

        // Add animation
        cartCountElement.classList.add('cart-count-update');
        setTimeout(() => {
            cartCountElement.classList.remove('cart-count-update');
        }, 300);
    }
}

// ==========================================
// WHATSAPP CHECKOUT INTEGRATION
// ==========================================

/**
 * Generate WhatsApp message from cart
 */
function generateWhatsAppMessage(customerInfo) {
    const cart = getCart();

    if (cart.length === 0) {
        return '';
    }

    const subtotal = getCartSubtotal();

    let message = '*New Order from Topsyntoban Venture*\n\n';
    message += `Customer: ${customerInfo.name}\n`;
    message += `Phone: ${customerInfo.phone}\n`;
    message += `Address: ${customerInfo.address}\n\n`;

    message += '*Order Details:*\n';

    cart.forEach((item, index) => {
        message += `${index + 1}. ${item.name}`;

        if (item.selectedVariant) {
            message += ` (${item.selectedVariant})`;
        }
        if (item.selectedSize) {
            message += ` - Size: ${item.selectedSize}`;
        }
        if (item.selectedColor) {
            message += ` - Color: ${item.selectedColor}`;
        }

        message += ` - Qty: ${item.quantity} - ${formatPrice(item.price * item.quantity)}\n`;
    });

    message += `\n*Total: ${formatPrice(subtotal)}*\n\n`;
    message += 'Please confirm this order and send payment details.';

    return message;
}

/**
 * Proceed to WhatsApp checkout
 */
function proceedToWhatsAppCheckout() {
    const cart = getCart();

    if (cart.length === 0) {
        showNotification('Your cart is empty', 'error');
        return;
    }

    // Show customer info modal
    showCheckoutModal();
}

/**
 * Send order to WhatsApp
 */
function sendOrderToWhatsApp(customerInfo) {
    const message = generateWhatsAppMessage(customerInfo);
    const encodedMessage = encodeURIComponent(message);
    const whatsappNumber = '2348023148092';
    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

    // Open WhatsApp in new tab
    window.open(whatsappURL, '_blank');

    // Show success message
    showNotification('Redirecting to WhatsApp...', 'success');

    // Optional: Clear cart after successful order (uncomment if desired)
    // setTimeout(() => {
    //     clearCart();
    //     if (typeof displayCartItems === 'function') {
    //         displayCartItems();
    //     }
    // }, 2000);
}

// ==========================================
// CHECKOUT MODAL
// ==========================================

/**
 * Show checkout modal for customer information
 */
function showCheckoutModal() {
    // Create modal HTML
    const modalHTML = `
        <div class="checkout-modal-overlay" id="checkout-modal">
            <div class="checkout-modal">
                <button class="modal-close" onclick="closeCheckoutModal()">
                    <i class="fas fa-times"></i>
                </button>
                <h2>Complete Your Order</h2>
                <p class="modal-subtitle">Please provide your information to proceed with WhatsApp checkout</p>

                <form id="checkout-form" onsubmit="handleCheckoutSubmit(event)">
                    <div class="form-group">
                        <label for="customer-name">
                            <i class="fas fa-user"></i> Full Name *
                        </label>
                        <input
                            type="text"
                            id="customer-name"
                            name="name"
                            required
                            placeholder="Enter your full name"
                        />
                    </div>

                    <div class="form-group">
                        <label for="customer-phone">
                            <i class="fas fa-phone"></i> Phone Number *
                        </label>
                        <input
                            type="tel"
                            id="customer-phone"
                            name="phone"
                            required
                            placeholder="e.g., 08012345678"
                        />
                    </div>

                    <div class="form-group">
                        <label for="customer-address">
                            <i class="fas fa-map-marker-alt"></i> Delivery Address *
                        </label>
                        <textarea
                            id="customer-address"
                            name="address"
                            required
                            rows="3"
                            placeholder="Enter your complete delivery address"
                        ></textarea>
                    </div>

                    <div class="form-actions">
                        <button type="button" class="btn btn-secondary" onclick="closeCheckoutModal()">
                            Cancel
                        </button>
                        <button type="submit" class="btn btn-primary">
                            <i class="fab fa-whatsapp"></i> Continue to WhatsApp
                        </button>
                    </div>
                </form>
            </div>
        </div>
    `;

    // Add modal to page
    document.body.insertAdjacentHTML('beforeend', modalHTML);

    // Add modal styles if not already present
    if (!document.getElementById('checkout-modal-styles')) {
        const styles = document.createElement('style');
        styles.id = 'checkout-modal-styles';
        styles.textContent = `
            .checkout-modal-overlay {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.8);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 10000;
                animation: fadeIn 0.3s ease;
            }

            .checkout-modal {
                background: white;
                padding: 2rem;
                border-radius: 12px;
                max-width: 500px;
                width: 90%;
                max-height: 90vh;
                overflow-y: auto;
                position: relative;
                animation: slideUp 0.3s ease;
            }

            .modal-close {
                position: absolute;
                top: 1rem;
                right: 1rem;
                background: none;
                border: none;
                font-size: 1.5rem;
                color: #999;
                cursor: pointer;
                transition: color 0.2s;
            }

            .modal-close:hover {
                color: #333;
            }

            .checkout-modal h2 {
                margin-bottom: 0.5rem;
                color: #0A1128;
            }

            .modal-subtitle {
                color: #666;
                margin-bottom: 1.5rem;
            }

            .form-group {
                margin-bottom: 1.5rem;
            }

            .form-group label {
                display: block;
                margin-bottom: 0.5rem;
                color: #333;
                font-weight: 600;
            }

            .form-group label i {
                color: #D4AF37;
                margin-right: 0.5rem;
            }

            .form-group input,
            .form-group textarea {
                width: 100%;
                padding: 0.75rem;
                border: 2px solid #E0E0E0;
                border-radius: 8px;
                font-family: inherit;
                font-size: 1rem;
                transition: border-color 0.2s;
            }

            .form-group input:focus,
            .form-group textarea:focus {
                outline: none;
                border-color: #D4AF37;
            }

            .form-actions {
                display: flex;
                gap: 1rem;
                margin-top: 2rem;
            }

            .form-actions .btn {
                flex: 1;
            }

            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }

            @keyframes slideUp {
                from {
                    opacity: 0;
                    transform: translateY(20px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }

            @media (max-width: 480px) {
                .checkout-modal {
                    padding: 1.5rem;
                }

                .form-actions {
                    flex-direction: column;
                }
            }
        `;
        document.head.appendChild(styles);
    }

    // Focus on first input
    setTimeout(() => {
        document.getElementById('customer-name').focus();
    }, 300);
}

/**
 * Close checkout modal
 */
function closeCheckoutModal() {
    const modal = document.getElementById('checkout-modal');
    if (modal) {
        modal.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => {
            modal.remove();
        }, 300);
    }
}

/**
 * Handle checkout form submission
 */
function handleCheckoutSubmit(event) {
    event.preventDefault();

    const form = event.target;
    const customerInfo = {
        name: form.name.value.trim(),
        phone: form.phone.value.trim(),
        address: form.address.value.trim()
    };

    // Validate
    if (!customerInfo.name || !customerInfo.phone || !customerInfo.address) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }

    // Close modal
    closeCheckoutModal();

    // Send to WhatsApp
    sendOrderToWhatsApp(customerInfo);
}

// ==========================================
// NOTIFICATION SYSTEM
// ==========================================

/**
 * Show notification message
 */
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;

    // Add to page
    document.body.appendChild(notification);

    // Add notification styles if not already present
    if (!document.getElementById('notification-styles')) {
        const styles = document.createElement('style');
        styles.id = 'notification-styles';
        styles.textContent = `
            .notification {
                position: fixed;
                top: 100px;
                right: 20px;
                background: white;
                padding: 1rem 1.5rem;
                border-radius: 8px;
                box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
                display: flex;
                align-items: center;
                gap: 0.75rem;
                z-index: 9999;
                animation: slideInRight 0.3s ease, slideOutRight 0.3s ease 2.7s;
                min-width: 250px;
                max-width: 400px;
            }

            .notification i {
                font-size: 1.25rem;
            }

            .notification-success {
                border-left: 4px solid #28A745;
            }

            .notification-success i {
                color: #28A745;
            }

            .notification-error {
                border-left: 4px solid #DC3545;
            }

            .notification-error i {
                color: #DC3545;
            }

            .notification-info {
                border-left: 4px solid #D4AF37;
            }

            .notification-info i {
                color: #D4AF37;
            }

            @keyframes slideInRight {
                from {
                    opacity: 0;
                    transform: translateX(100%);
                }
                to {
                    opacity: 1;
                    transform: translateX(0);
                }
            }

            @keyframes slideOutRight {
                from {
                    opacity: 1;
                    transform: translateX(0);
                }
                to {
                    opacity: 0;
                    transform: translateX(100%);
                }
            }

            .cart-count-update {
                animation: bounce-scale 0.3s ease;
            }

            @keyframes bounce-scale {
                0%, 100% {
                    transform: scale(1);
                }
                50% {
                    transform: scale(1.3);
                }
            }
        `;
        document.head.appendChild(styles);
    }

    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// ==========================================
// INITIALIZATION
// ==========================================

// Update cart count on page load
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
});
