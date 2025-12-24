// ShopGhana Admin Dashboard JavaScript

// Global Variables
let currentSection = 'dashboard';
let products = [
    {
        id: 1,
        name: 'Traditional Kente Cloth',
        category: 'fashion',
        price: 450,
        stock: 15,
        status: 'active',
        description: 'Authentic Ghanaian Kente cloth, handwoven with traditional patterns',
        image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400'
    },
    {
        id: 2,
        name: 'Organic Shea Butter',
        category: 'health',
        price: 35,
        stock: 50,
        status: 'active',
        description: '100% organic shea butter for skin and hair care',
        image: 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=400'
    }
];

let orders = [
    {
        id: 'SG001',
        customer: 'Kwame Mensah',
        product: 'Traditional Kente Cloth',
        amount: 450,
        date: '2024-01-15',
        status: 'delivered'
    },
    {
        id: 'SG002',
        customer: 'Adwoa Asante',
        product: 'Organic Shea Butter (3x)',
        amount: 105,
        date: '2024-01-16',
        status: 'processing'
    }
];

// Initialize admin dashboard
document.addEventListener('DOMContentLoaded', function() {
    checkAdminAuth();
    updateDashboardStats();
    loadProductsTable();
    loadOrdersTable();
});

// Authentication check
function checkAdminAuth() {
    // Check if user is authenticated as admin/wholesaler
    const userRole = localStorage.getItem('shopghana_user_role');
    if (userRole !== 'wholesaler' && userRole !== 'admin') {
        alert('Access denied. Only wholesalers can access this dashboard.');
        window.location.href = 'index.html';
    }
}

// Section Navigation
function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.admin-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Remove active class from all menu items
    document.querySelectorAll('.sidebar-menu a').forEach(link => {
        link.classList.remove('active');
    });
    
    // Show selected section
    document.getElementById(sectionId).classList.add('active');
    
    // Add active class to clicked menu item
    document.querySelector(`[href="#${sectionId}"]`).classList.add('active');
    
    currentSection = sectionId;
}

// Dashboard Functions
function updateDashboardStats() {
    // Update dashboard statistics
    const totalProducts = products.length;
    const totalOrders = orders.length;
    const totalRevenue = orders.reduce((sum, order) => sum + order.amount, 0);
    const totalCustomers = new Set(orders.map(order => order.customer)).size;

    // Update stat cards (in a real app, this would update the DOM)
    console.log('Dashboard Stats:', {
        totalProducts,
        totalOrders,
        totalRevenue,
        totalCustomers
    });
}

// Product Management Functions
function loadProductsTable() {
    const tableBody = document.getElementById('productsTableBody');
    if (!tableBody) return;

    tableBody.innerHTML = products.map(product => `
        <tr>
            <td>
                <div class="product-info">
                    <img src="${product.image}" alt="${product.name}">
                    <div>
                        <strong>${product.name}</strong>
                        <small>${product.description.substring(0, 50)}...</small>
                    </div>
                </div>
            </td>
            <td>${formatCategory(product.category)}</td>
            <td>GHS ${product.price.toFixed(2)}</td>
            <td>${product.stock}</td>
            <td><span class="status ${product.status}">${formatStatus(product.status)}</span></td>
            <td>
                <button class="btn-edit" onclick="editProduct(${product.id})"><i class="fas fa-edit"></i></button>
                <button class="btn-delete" onclick="deleteProduct(${product.id})"><i class="fas fa-trash"></i></button>
            </td>
        </tr>
    `).join('');
}

function handleAddProduct(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const newProduct = {
        id: products.length + 1,
        name: formData.get('productName'),
        category: formData.get('category'),
        price: parseFloat(formData.get('price')),
        stock: parseInt(formData.get('stock')),
        status: 'active',
        description: formData.get('description'),
        image: formData.get('imageUrl') || 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400'
    };

    // Add specifications if any
    const specifications = [];
    const specRows = document.querySelectorAll('.spec-row');
    specRows.forEach(row => {
        const inputs = row.querySelectorAll('input');
        if (inputs[0].value && inputs[1].value) {
            specifications.push({
                name: inputs[0].value,
                value: inputs[1].value
            });
        }
    });

    if (specifications.length > 0) {
        newProduct.specifications = specifications;
    }

    products.push(newProduct);
    showAdminMessage('Product added successfully!', 'success');
    showSection('products');
    loadProductsTable();
    event.target.reset();
}

function editProduct(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    // Populate form with product data
    showSection('add-product');
    document.querySelector('#add-product h2').textContent = 'Edit Product';
    
    const form = document.querySelector('.product-form');
    form.productName.value = product.name;
    form.category.value = product.category;
    form.price.value = product.price;
    form.stock.value = product.stock;
    form.description.value = product.description;
    form.imageUrl.value = product.image;

    // Change form submission handler for editing
    form.onsubmit = function(event) {
        event.preventDefault();
        updateProduct(productId, event);
    };
}

function updateProduct(productId, event) {
    const formData = new FormData(event.target);
    const productIndex = products.findIndex(p => p.id === productId);
    
    if (productIndex !== -1) {
        products[productIndex] = {
            ...products[productIndex],
            name: formData.get('productName'),
            category: formData.get('category'),
            price: parseFloat(formData.get('price')),
            stock: parseInt(formData.get('stock')),
            description: formData.get('description'),
            image: formData.get('imageUrl') || products[productIndex].image
        };

        showAdminMessage('Product updated successfully!', 'success');
        showSection('products');
        loadProductsTable();
        
        // Reset form title and handler
        document.querySelector('#add-product h2').textContent = 'Add New Product';
        event.target.onsubmit = handleAddProduct;
        event.target.reset();
    }
}

function deleteProduct(productId) {
    if (confirm('Are you sure you want to delete this product?')) {
        products = products.filter(p => p.id !== productId);
        showAdminMessage('Product deleted successfully!', 'success');
        loadProductsTable();
    }
}

// Order Management Functions
function loadOrdersTable() {
    const tableBody = document.querySelector('.orders-table tbody');
    if (!tableBody) return;

    tableBody.innerHTML = orders.map(order => `
        <tr>
            <td><strong>#${order.id}</strong></td>
            <td>${order.customer}</td>
            <td>${order.product}</td>
            <td>GHS ${order.amount.toFixed(2)}</td>
            <td>${order.date}</td>
            <td><span class="status ${order.status}">${formatStatus(order.status)}</span></td>
            <td>
                <button class="btn-view" onclick="viewOrder('${order.id}')"><i class="fas fa-eye"></i></button>
                ${order.status !== 'delivered' ? `<button class="btn-update" onclick="updateOrderStatus('${order.id}')"><i class="fas fa-edit"></i></button>` : ''}
            </td>
        </tr>
    `).join('');
}

function filterOrders(status) {
    let filteredOrders = orders;
    if (status !== 'all') {
        filteredOrders = orders.filter(order => order.status === status);
    }
    
    const tableBody = document.querySelector('.orders-table tbody');
    tableBody.innerHTML = filteredOrders.map(order => `
        <tr>
            <td><strong>#${order.id}</strong></td>
            <td>${order.customer}</td>
            <td>${order.product}</td>
            <td>GHS ${order.amount.toFixed(2)}</td>
            <td>${order.date}</td>
            <td><span class="status ${order.status}">${formatStatus(order.status)}</span></td>
            <td>
                <button class="btn-view" onclick="viewOrder('${order.id}')"><i class="fas fa-eye"></i></button>
                ${order.status !== 'delivered' ? `<button class="btn-update" onclick="updateOrderStatus('${order.id}')"><i class="fas fa-edit"></i></button>` : ''}
            </td>
        </tr>
    `).join('');
}

function viewOrder(orderId) {
    const order = orders.find(o => o.id === orderId);
    if (!order) return;

    const orderDetails = `
        <div id="orderModal" class="admin-modal" style="display: block;">
            <div class="admin-modal-content">
                <span class="close" onclick="closeOrderModal()">&times;</span>
                <h2>Order Details - #${order.id}</h2>
                <div class="order-details-content">
                    <div class="detail-row">
                        <strong>Customer:</strong> ${order.customer}
                    </div>
                    <div class="detail-row">
                        <strong>Product:</strong> ${order.product}
                    </div>
                    <div class="detail-row">
                        <strong>Amount:</strong> GHS ${order.amount.toFixed(2)}
                    </div>
                    <div class="detail-row">
                        <strong>Date:</strong> ${order.date}
                    </div>
                    <div class="detail-row">
                        <strong>Status:</strong> <span class="status ${order.status}">${formatStatus(order.status)}</span>
                    </div>
                    <div class="detail-row">
                        <strong>Payment Method:</strong> MTN Mobile Money
                    </div>
                </div>
                <button class="btn-primary" onclick="closeOrderModal()">Close</button>
            </div>
        </div>
    `;

    // Add modal to body
    const modalDiv = document.createElement('div');
    modalDiv.innerHTML = orderDetails;
    document.body.appendChild(modalDiv.firstElementChild);
}

function closeOrderModal() {
    const modal = document.getElementById('orderModal');
    if (modal) {
        modal.remove();
    }
}

function updateOrderStatus(orderId) {
    const order = orders.find(o => o.id === orderId);
    if (!order) return;

    const statusOptions = ['pending', 'processing', 'shipped', 'delivered'];
    const currentStatusIndex = statusOptions.indexOf(order.status);

    const statusHTML = `
        <div id="statusModal" class="admin-modal" style="display: block;">
            <div class="admin-modal-content">
                <span class="close" onclick="closeStatusModal()">&times;</span>
                <h2>Update Order Status - #${orderId}</h2>
                <form onsubmit="saveOrderStatus(event, '${orderId}')">
                    <div class="form-group">
                        <label>Current Status:</label>
                        <span class="status ${order.status}">${formatStatus(order.status)}</span>
                    </div>
                    <div class="form-group">
                        <label>New Status:</label>
                        <select name="status" required>
                            ${statusOptions.map((status, index) => 
                                `<option value="${status}" ${index === currentStatusIndex ? 'selected' : ''}>${formatStatus(status)}</option>`
                            ).join('')}
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Notes (optional):</label>
                        <textarea name="notes" rows="3" placeholder="Add any notes about this status update..."></textarea>
                    </div>
                    <div class="form-actions">
                        <button type="submit" class="btn-primary">Update Status</button>
                        <button type="button" class="btn-secondary" onclick="closeStatusModal()">Cancel</button>
                    </div>
                </form>
            </div>
        </div>
    `;

    // Add modal to body
    const modalDiv = document.createElement('div');
    modalDiv.innerHTML = statusHTML;
    document.body.appendChild(modalDiv.firstElementChild);
}

function saveOrderStatus(event, orderId) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const newStatus = formData.get('status');
    const notes = formData.get('notes');

    const orderIndex = orders.findIndex(o => o.id === orderId);
    if (orderIndex !== -1) {
        orders[orderIndex].status = newStatus;
        if (notes) {
            orders[orderIndex].notes = notes;
        }
    }

    showAdminMessage('Order status updated successfully!', 'success');
    closeStatusModal();
    loadOrdersTable();
}

function closeStatusModal() {
    const modal = document.getElementById('statusModal');
    if (modal) {
        modal.remove();
    }
}

// Settings Functions
function handleSettingsUpdate(event) {
    event.preventDefault();
    
    // Save settings (in a real app, this would be sent to a server)
    const formData = new FormData(event.target);
    const settings = {
        businessName: formData.get('businessName'),
        contactPerson: formData.get('contactPerson'),
        phone: formData.get('phone'),
        email: formData.get('email'),
        address: formData.get('address'),
        momoNumber: formData.get('momoNumber')
    };

    localStorage.setItem('shopghana_admin_settings', JSON.stringify(settings));
    showAdminMessage('Settings updated successfully!', 'success');
}

// Specification Functions
function addSpecification() {
    const specificationsContainer = document.getElementById('specifications');
    const specRow = document.createElement('div');
    specRow.className = 'spec-row';
    specRow.innerHTML = `
        <input type="text" placeholder="Specification (e.g., Color)">
        <input type="text" placeholder="Value (e.g., Red)">
        <button type="button" class="btn-remove" onclick="removeSpec(this)">×</button>
    `;
    specificationsContainer.appendChild(specRow);
}

function removeSpec(button) {
    const specRow = button.closest('.spec-row');
    if (specRow && document.querySelectorAll('.spec-row').length > 1) {
        specRow.remove();
    }
}

// Utility Functions
function formatCategory(category) {
    const categoryNames = {
        'fashion': 'Fashion & Clothing',
        'electronics': 'Electronics',
        'food': 'Food & Groceries',
        'home': 'Home & Living',
        'health': 'Health & Beauty',
        'sports': 'Sports & Fitness'
    };
    return categoryNames[category] || category;
}

function formatStatus(status) {
    return status.charAt(0).toUpperCase() + status.slice(1);
}

function showAdminMessage(message, type = 'info') {
    const messageDiv = document.createElement('div');
    messageDiv.className = `admin-message ${type}`;
    messageDiv.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        ${message}
    `;

    // Insert at the top of the current section
    const currentSectionElement = document.querySelector('.admin-section.active');
    currentSectionElement.insertBefore(messageDiv, currentSectionElement.firstChild);

    // Remove message after 3 seconds
    setTimeout(() => {
        if (messageDiv.parentNode) {
            messageDiv.parentNode.removeChild(messageDiv);
        }
    }, 3000);
}

// Logout Function
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('shopghana_user_role');
        window.location.href = 'index.html';
    }
}

// Close modals when clicking outside
window.addEventListener('click', function(event) {
    if (event.target.classList.contains('admin-modal')) {
        event.target.remove();
    }
});

// Initialize specifications with one empty row
document.addEventListener('DOMContentLoaded', function() {
    const specificationsContainer = document.getElementById('specifications');
    if (specificationsContainer && specificationsContainer.children.length === 0) {
        addSpecification();
    }
});