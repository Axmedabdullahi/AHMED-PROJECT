const products = [
    {
        id: 1,
        name: "Tropical Island Paradise",
        category: "land",
        price: 2500000,
        description: "5 acres of pristine beachfront property",
        icon: "🏝️"
    },
    {
        id: 2,
        name: "Mountain Valley Estate",
        category: "land",
        price: 1800000,
        description: "50 acres in scenic mountain region",
        icon: "⛰️"
    },
    {
        id: 3,
        name: "Urban Plot Downtown",
        category: "land",
        price: 950000,
        description: "Prime commercial development land",
        icon: "🏙️"
    },
    {
        id: 4,
        name: "Epic Fantasy RPG",
        category: "game",
        price: 59,
        description: "Immersive open-world adventure",
        icon: "🎮"
    },
    {
        id: 5,
        name: "Space Explorer VR",
        category: "game",
        price: 49,
        description: "Virtual reality space simulation",
        icon: "🚀"
    },
    {
        id: 6,
        name: "Racing Championship",
        category: "game",
        price: 39,
        description: "High-speed racing action",
        icon: "🏎️"
    },
    {
        id: 7,
        name: "Premium Diamond Set",
        category: "other",
        price: 15000,
        description: "Certified natural diamonds collection",
        icon: "💎"
    },
    {
        id: 8,
        name: "Vintage Wine Collection",
        category: "other",
        price: 8500,
        description: "Rare wines from prestigious vineyards",
        icon: "🍷"
    },
    {
        id: 9,
        name: "Luxury Watch Set",
        category: "other",
        price: 25000,
        description: "Swiss-made timepiece collection",
        icon: "⌚"
    },
    {
        id: 10,
        name: "Forest Retreat Land",
        category: "land",
        price: 650000,
        description: "100 acres of untouched forest",
        icon: "🌲"
    },
    {
        id: 11,
        name: "Strategy Empire Builder",
        category: "game",
        price: 45,
        description: "Build and manage your civilization",
        icon: "🏰"
    },
    {
        id: 12,
        name: "Rare Art Collection",
        category: "other",
        price: 45000,
        description: "Curated contemporary art pieces",
        icon: "🎨"
    }
];

let cart = [];
let currentFilter = 'all';

function renderProducts(filter = 'all') {
    const container = document.getElementById('productsContainer');
    const filteredProducts = filter === 'all' 
        ? products 
        : products.filter(p => p.category === filter);
    
    container.innerHTML = filteredProducts.map(product => `
        <div class="product-card" data-category="${product.category}">
            <div class="product-image">${product.icon}</div>
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-footer">
                    <span class="product-price">$${product.price.toLocaleString()}</span>
                    <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    updateCart();
    showNotification('Added to cart!');
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCart();
        }
    }
}

function updateCart() {
    const cartCount = document.getElementById('cartCount');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    cartCount.textContent = totalItems;
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">${item.icon}</div>
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">$${item.price.toLocaleString()}</div>
                    <div class="cart-item-controls">
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">−</button>
                        <span class="quantity">${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                        <button class="remove-item" onclick="removeFromCart(${item.id})">Remove</button>
                    </div>
                </div>
            </div>
        `).join('');
    }
    
    cartTotal.textContent = `$${totalPrice.toLocaleString()}`;
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #4caf50;
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 2000;
        font-weight: 600;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

document.getElementById('cartIcon').addEventListener('click', () => {
    document.getElementById('cartSidebar').classList.add('open');
});

document.getElementById('closeCart').addEventListener('click', () => {
    document.getElementById('cartSidebar').classList.remove('open');
});

document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        const category = e.target.dataset.category;
        renderProducts(category);
    });
});

document.querySelector('.checkout-btn').addEventListener('click', () => {
    if (cart.length === 0) {
        alert('Your cart is empty!');
    } else {
        alert('Checkout feature coming soon! Total: $' + 
            cart.reduce((sum, item) => sum + (item.price * item.quantity), 0).toLocaleString());
    }
});

const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(400px); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(400px); opacity: 0; }
    }
`;
document.head.appendChild(style);

renderProducts();
