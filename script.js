// ShopGhana E-Commerce Platform JavaScript

// Global Variables
let currentUser = null;
let cart = [];
let products = [];
let isAuthenticated = false;

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    loadProducts();
    updateCartUI();
    checkAuthStatus();
});

// Product Data
const sampleProducts = [
    {
        id: 1,
        name: "Traditional Kente Cloth",
        seller: "Kente Masters Ghana",
        price: 450.00,
        category: "fashion",
        image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400",
        description: "Authentic Ghanaian Kente cloth, handwoven with traditional patterns",
        inStock: true,
        rating: 4.8,
        reviews: 124
    },
    {
        id: 2,
        name: "Samsung Galaxy A54",
        seller: "TechHub Ghana",
        price: 3200.00,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400",
        description: "Latest Samsung smartphone with advanced features",
        inStock: true,
        rating: 4.6,
        reviews: 89
    },
    {
        id: 3,
        name: "Organic Shea Butter",
        seller: "Natural Beauty Ghana",
        price: 35.00,
        category: "health",
        image: "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=400",
        description: "100% organic shea butter for skin and hair care",
        inStock: true,
        rating: 4.9,
        reviews: 256
    },
    {
        id: 4,
        name: "Handcrafted Wooden Mask",
        seller: "African Art Gallery",
        price: 180.00,
        category: "home",
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400",
        description: "Traditional African mask, handcrafted by local artisans",
        inStock: true,
        rating: 4.7,
        reviews: 67
    },
    {
        id: 5,
        name: "Fresh Plantains",
        seller: "Farm Fresh Ghana",
        price: 12.00,
        category: "food",
        image: "https://images.unsplash.com/photo-1543286386-713b5b5e3f83?w=400",
        description: "Fresh, ripe plantains from local farms",
        inStock: true,
        rating: 4.5,
        reviews: 45
    },
    {
        id: 6,
        name: "Fitness Resistance Bands",
        seller: "SportPlus Ghana",
        price: 65.00,
        category: "sports",
        image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400",
        description: "Professional resistance bands for home workouts",
        inStock: true,
        rating: 4.4,
        reviews: 78
    }
];

// Load Products
function loadProducts() {
    products = sampleProducts;
    displayProducts(products);
}

// Display Products
function displayProducts(productsToShow) {
    const productGrid = document.getElementById('productGrid');
    if (!productGrid) return;

    productGrid.innerHTML = '';

    productsToShow.forEach(product => {
        const productCard = createProductCard(product);
        productGrid.innerHTML += productCard;
    });
}

// Create Product Card HTML
function createProductCard(product) {
    return `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                <span class="product-badge">NEW</span>
            </div>
            <div class="product-info">
                <div class="product-title">${product.name}</div>
                <div class="product-seller">Sold by ${product.seller}</div>
                <div class="product-price">GHS ${product.price.toFixed(2)}</div>
                <div class="product-actions">
                    <button class="btn-add-cart" onclick="addToCart(${product.id})">
                        <i class="fas fa-cart-plus"></i> Add to Cart
                    </button>
                    <button class="btn-view-details" onclick="viewProductDetails(${product.id})">
                        <i class="fas fa-eye"></i> Details
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Shopping Cart Functions
function addToCart(productId) {
    if (!isAuthenticated) {
        showMessage('Please login to add items to cart', 'error');
        openAuthModal();
        return;
    }

    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCartUI();
    showMessage(`${product.name} added to cart!`, 'success');
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
    displayCartItems();
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCartUI();
            displayCartItems();
        }
    }
}

function updateCartUI() {
    const cartCount = document.querySelector('.cart-count');
    const cartTotal = document.getElementById('cartTotal');
    
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
    }
    
    if (cartTotal) {
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotal.textContent = total.toFixed(2);
    }
}

// Cart Modal Functions
function openCart() {
    if (!isAuthenticated) {
        showMessage('Please login to view your cart', 'error');
        openAuthModal();
        return;
    }

    const modal = document.getElementById('cartModal');
    modal.style.display = 'block';
    displayCartItems();
}

function closeCart() {
    const modal = document.getElementById('cartModal');
    modal.style.display = 'none';
}

function displayCartItems() {
    const cartItemsContainer = document.getElementById('cartItems');
    if (!cartItemsContainer) return;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="info-message">Your cart is empty</p>';
        return;
    }

    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-details">
                <div class="cart-item-title">${item.name}</div>
                <div class="cart-item-price">GHS ${item.price.toFixed(2)}</div>
                <div class="cart-item-quantity">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    <button class="quantity-btn" onclick="removeFromCart(${item.id})" style="margin-left: 0.5rem;">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Authentication Modal Functions
function openAuthModal() {
    const modal = document.getElementById('authModal');
    modal.style.display = 'block';
}

function closeAuthModal() {
    const modal = document.getElementById('authModal');
    modal.style.display = 'none';
}

function switchAuthTab(tabName) {
    // Hide all forms
    document.querySelectorAll('.auth-form').forEach(form => {
        form.classList.remove('active');
    });
    
    // Remove active class from all tabs
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show selected form
    document.getElementById(tabName + 'Form').classList.add('active');
    
    // Add active class to clicked tab
    event.target.classList.add('active');
}

// Authentication Functions
function showBuyerSignup() {
    openAuthModal();
    switchAuthTabByButton('buyer-signup');
}

function showWholesalerSignup() {
    openAuthModal();
    switchAuthTabByButton('wholesaler-signup');
}

function switchAuthTabByButton(tabName) {
    // Hide all forms
    document.querySelectorAll('.auth-form').forEach(form => {
        form.classList.remove('active');
    });
    
    // Remove active class from all tabs
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show selected form
    document.getElementById(tabName + 'Form').classList.add('active');
    
    // Add active class to corresponding tab
    document.querySelectorAll('.tab-btn').forEach(btn => {
        if (btn.textContent.toLowerCase().includes(tabName.replace('-', ' '))) {
            btn.classList.add('active');
        }
    });
}

function handleLogin(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const phoneNumber = formData.get('phone') || event.target.querySelector('input[type="tel"]').value;
    const password = formData.get('password') || event.target.querySelector('input[type="password"]').value;
    
    // Simulate authentication
    if (phoneNumber && password) {
        currentUser = {
            phone: phoneNumber,
            type: 'buyer', // Default to buyer
            name: 'User'
        };
        isAuthenticated = true;
        
        showMessage('Login successful! Welcome back to ShopGhana', 'success');
        closeAuthModal();
        updateAuthUI();
    }
}

function handleBuyerSignup(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const userData = {
        type: 'buyer',
        fullName: event.target.querySelector('input[type="text"]').value,
        phone: event.target.querySelectorAll('input[type="tel"]')[0].value,
        email: event.target.querySelector('input[type="email"]').value,
        password: event.target.querySelectorAll('input[type="password"]')[0].value,
        address: event.target.querySelector('textarea').value
    };
    
    // Simulate registration
    currentUser = {
        ...userData,
        name: userData.fullName
    };
    isAuthenticated = true;
    
    showMessage('Registration successful! Welcome to ShopGhana', 'success');
    closeAuthModal();
    updateAuthUI();
}

function handleWholesalerSignup(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const userData = {
        type: 'wholesaler',
        businessName: event.target.querySelector('input[type="text"]').value,
        registrationNumber: event.target.querySelectorAll('input[type="text"]')[1].value,
        contactPerson: event.target.querySelectorAll('input[type="text"]')[2].value,
        phone: event.target.querySelector('input[type="tel"]').value,
        email: event.target.querySelector('input[type="email"]').value,
        password: event.target.querySelector('input[type="password"]').value,
        address: event.target.querySelector('textarea').value,
        category: event.target.querySelector('select').value
    };
    
    // Simulate registration
    currentUser = {
        ...userData,
        name: userData.businessName
    };
    isAuthenticated = true;
    
    showMessage('Wholesaler registration successful! Welcome to ShopGhana', 'success');
    closeAuthModal();
    updateAuthUI();
}

function updateAuthUI() {
    const loginBtn = document.querySelector('.btn-login');
    if (loginBtn && currentUser) {
        loginBtn.textContent = currentUser.name;
        loginBtn.onclick = () => {
            if (confirm('Do you want to logout?')) {
                logout();
            }
        };
    }
}

function checkAuthStatus() {
    // Check if user is already logged in (from localStorage)
    const savedUser = localStorage.getItem('shopghana_user');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        isAuthenticated = true;
        updateAuthUI();
    }
}

function logout() {
    currentUser = null;
    isAuthenticated = false;
    localStorage.removeItem('shopghana_user');
    
    const loginBtn = document.querySelector('.btn-login');
    if (loginBtn) {
        loginBtn.textContent = 'Login/Register';
        loginBtn.onclick = openAuthModal;
    }
    
    showMessage('You have been logged out successfully', 'info');
}

// Product Details
function viewProductDetails(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    showMessage(`Viewing details for ${product.name}`, 'info');
    // In a real application, this would navigate to a product detail page
}

// Checkout and Payment
function proceedToCheckout() {
    if (cart.length === 0) {
        showMessage('Your cart is empty', 'error');
        return;
    }

    closeCart();
    showPaymentModal();
}

function showPaymentModal() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    const paymentHTML = `
        <div id="paymentModal" class="modal" style="display: block;">
            <div class="modal-content">
                <span class="close" onclick="closePaymentModal()">&times;</span>
                <h2>Checkout with MTN Mobile Money</h2>
                <div class="payment-summary">
                    <h3>Order Summary</h3>
                    <div id="orderItems"></div>
                    <div class="order-total">
                        <strong>Total: GHS ${total.toFixed(2)}</strong>
                    </div>
                </div>
                <form onsubmit="processPayment(event)">
                    <div class="form-group">
                        <label>MTN Mobile Money Number</label>
                        <input type="tel" placeholder="+233..." value="${currentUser?.phone || ''}" required>
                    </div>
                    <div class="form-group">
                        <label>Confirm Phone Number</label>
                        <input type="tel" placeholder="+233..." required>
                    </div>
                    <div class="form-group">
                        <label>Delivery Address</label>
                        <textarea placeholder="Enter delivery address" required>${currentUser?.address || ''}</textarea>
                    </div>
                    <div class="payment-note">
                        <p><i class="fas fa-info-circle"></i> You will receive a prompt on your phone to confirm the payment</p>
                    </div>
                    <button type="submit" class="btn-primary">
                        <i class="fas fa-mobile-alt"></i> Pay with MTN Mobile Money
                    </button>
                </form>
            </div>
        </div>
    `;

    // Add to body
    const paymentDiv = document.createElement('div');
    paymentDiv.innerHTML = paymentHTML;
    document.body.appendChild(paymentDiv.firstElementChild);

    // Display order items
    const orderItemsContainer = document.getElementById('orderItems');
    if (orderItemsContainer) {
        orderItemsContainer.innerHTML = cart.map(item => `
            <div class="order-item">
                <span>${item.name} x ${item.quantity}</span>
                <span>GHS ${(item.price * item.quantity).toFixed(2)}</span>
            </div>
        `).join('');
    }
}

function closePaymentModal() {
    const paymentModal = document.getElementById('paymentModal');
    if (paymentModal) {
        paymentModal.remove();
    }
}

function processPayment(event) {
    event.preventDefault();
    
    const phoneNumber = event.target.querySelector('input[type="tel"]').value;
    const address = event.target.querySelector('textarea').value;
    
    // Simulate MTN Mobile Money payment processing
    showMessage('Processing payment...', 'info');
    
    setTimeout(() => {
        // Simulate successful payment
        const orderId = 'SG' + Date.now();
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        
        showMessage(`Payment successful! Order ID: ${orderId}`, 'success');
        
        // Clear cart
        cart = [];
        updateCartUI();
        
        // Close payment modal
        closePaymentModal();
        
        // Show order confirmation
        showOrderConfirmation(orderId, total, address);
    }, 3000);
}

function showOrderConfirmation(orderId, total, address) {
    const confirmationHTML = `
        <div id="confirmationModal" class="modal" style="display: block;">
            <div class="modal-content">
                <div class="success-message">
                    <i class="fas fa-check-circle"></i>
                    <h2>Order Confirmed!</h2>
                </div>
                <div class="order-details">
                    <h3>Order Details</h3>
                    <p><strong>Order ID:</strong> ${orderId}</p>
                    <p><strong>Total Amount:</strong> GHS ${total.toFixed(2)}</p>
                    <p><strong>Payment Method:</strong> MTN Mobile Money</p>
                    <p><strong>Delivery Address:</strong> ${address}</p>
                    <p><strong>Estimated Delivery:</strong> 3-5 business days</p>
                </div>
                <button class="btn-primary" onclick="closeConfirmationModal()">Continue Shopping</button>
            </div>
        </div>
    `;

    // Add to body
    const confirmationDiv = document.createElement('div');
    confirmationDiv.innerHTML = confirmationHTML;
    document.body.appendChild(confirmationDiv.firstElementChild);
}

function closeConfirmationModal() {
    const confirmationModal = document.getElementById('confirmationModal');
    if (confirmationModal) {
        confirmationModal.remove();
    }
}

// Utility Functions
function showMessage(message, type = 'info') {
    // Create message element
    const messageDiv = document.createElement('div');
    messageDiv.className = `${type}-message`;
    messageDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 9999;
        padding: 1rem 1.5rem;
        border-radius: 5px;
        max-width: 300px;
        animation: slideInRight 0.3s ease-out;
    `;
    messageDiv.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        ${message}
    `;

    document.body.appendChild(messageDiv);

    // Remove message after 3 seconds
    setTimeout(() => {
        messageDiv.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => {
            if (messageDiv.parentNode) {
                messageDiv.parentNode.removeChild(messageDiv);
            }
        }, 300);
    }, 3000);
}

// Add CSS animations for messages
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Category click handlers
document.addEventListener('click', function(event) {
    if (event.target.closest('.category-card')) {
        const categoryCard = event.target.closest('.category-card');
        const categoryName = categoryCard.querySelector('h3').textContent;
        
        // Filter products by category
        const categoryProducts = products.filter(product => {
            const categoryMap = {
                'Fashion': 'fashion',
                'Electronics': 'electronics',
                'Home & Living': 'home',
                'Food & Groceries': 'food',
                'Health & Beauty': 'health',
                'Sports': 'sports'
            };
            return product.category === categoryMap[categoryName];
        });
        
        if (categoryProducts.length > 0) {
            displayProducts(categoryProducts);
            document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
            showMessage(`Showing ${categoryProducts.length} products in ${categoryName}`, 'info');
        }
    }
});

// Search functionality
document.addEventListener('input', function(event) {
    if (event.target.closest('.search-box input')) {
        const searchTerm = event.target.value.toLowerCase();
        
        if (searchTerm.length > 2) {
            const filteredProducts = products.filter(product => 
                product.name.toLowerCase().includes(searchTerm) ||
                product.seller.toLowerCase().includes(searchTerm) ||
                product.description.toLowerCase().includes(searchTerm)
            );
            
            displayProducts(filteredProducts);
            
            if (filteredProducts.length === 0) {
                document.getElementById('productGrid').innerHTML = '<p class="info-message">No products found matching your search</p>';
            }
        } else if (searchTerm.length === 0) {
            displayProducts(products);
        }
    }
});

// Close modals when clicking outside
window.addEventListener('click', function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
    }
});

// Smooth scrolling for navigation links
document.addEventListener('click', function(event) {
    if (event.target.tagName === 'A' && event.target.getAttribute('href').startsWith('#')) {
        event.preventDefault();
        const targetId = event.target.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
            targetElement.scrollIntoView({ behavior: 'smooth' });
        }
    }
});