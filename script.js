const products = [
    { id: 1, name: "Modern Velvet Sofa", price: 899, image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80", description: "A luxurious velvet sofa perfect for modern living rooms. Features high-density foam cushions and sturdy wooden legs.", featured: true },
    { id: 2, name: "Wooden Dining Table", price: 549, image: "https://images.unsplash.com/photo-1530018607912-eff2daa1bac4?auto=format&fit=crop&w=800&q=80", description: "Solid oak dining table that seats 6 comfortably. The perfect centerpiece for your family meals.", featured: true },
    { id: 3, name: "Ergonomic Office Chair", price: 299, image: "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&w=800&q=80", description: "Stay comfortable all day with this ergonomic office chair. Adjustable height, lumbar support, and breathable mesh.", featured: true },
    { id: 4, name: "Minimalist Bookshelf", price: 199, image: "https://images.unsplash.com/photo-1594620302200-9a762244a156?auto=format&fit=crop&w=800&q=80", description: "Display your favorite books and decor in style. Simple, sturdy, and elegant.", featured: false },
    { id: 5, name: "Leather Lounge Chair", price: 450, image: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=800&q=80", description: "A classic leather lounge chair for reading or relaxing. Premium genuine leather with a timeless design.", featured: false },
    { id: 6, name: "Glass Coffee Table", price: 250, image: "https://images.unsplash.com/photo-1532372320572-cda25653a26d?auto=format&fit=crop&w=800&q=80", description: "Sleek glass top coffee table with metal legs. Adds a touch of modern sophistication to any space.", featured: false },
    { id: 7, name: "Ceramic Table Lamp", price: 85, image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80", description: "Warm ambient lighting with a beautifully textured ceramic base. Perfect for nightstands or side tables.", featured: false },
    { id: 8, name: "Woven Floor Rug", price: 120, image: "https://images.unsplash.com/photo-1574861459733-4177b9492e70?auto=format&fit=crop&w=800&q=80", description: "Add texture and warmth to your room with this hand-woven, durable cotton rug.", featured: false }
];

// Initialize Cart from localStorage
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Update Cart Badge on all pages
function updateCartBadge() {
    const badge = document.getElementById('cart-badge');
    if (badge) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        badge.textContent = totalItems;
        badge.style.display = totalItems > 0 ? 'inline-block' : 'none';
    }
}

// Navigate to Product Page
function viewProduct(id) {
    localStorage.setItem('currentProductId', id);
    window.location.href = 'product.html';
}

// Render Products (for index.html and shop.html)
function renderProducts(containerId, onlyFeatured = false) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = '';
    const displayProducts = onlyFeatured ? products.filter(p => p.featured) : products;

    displayProducts.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.onclick = () => viewProduct(product.id);
        
        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3>${product.name}</h3>
                <div class="product-price">$${product.price}</div>
                <button class="btn btn-outline" onclick="event.stopPropagation(); viewProduct(${product.id})">View Details</button>
            </div>
        `;
        container.appendChild(card);
    });
}

// Load Product Details (for product.html)
function loadProductDetails() {
    const container = document.getElementById('product-detail-container');
    if (!container) return;

    const productId = localStorage.getItem('currentProductId');
    const product = products.find(p => p.id == productId);

    if (!product) {
        container.innerHTML = '<h2>Product not found</h2><br><a href="shop.html" class="btn">Back to Shop</a>';
        return;
    }

    container.innerHTML = `
        <div class="product-detail-layout">
            <img src="${product.image}" alt="${product.name}" class="detail-image">
            <div class="detail-info">
                <h1>${product.name}</h1>
                <div class="detail-price">$${product.price}</div>
                <p class="detail-desc">${product.description}</p>
                
                <div class="quantity-wrap">
                    <label for="qty">Quantity:</label>
                    <input type="number" id="qty" value="1" min="1" max="10">
                </div>
                
                <button class="btn btn-secondary" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        </div>
    `;
}

// Add to Cart
function addToCart(id) {
    const qtyInput = document.getElementById('qty');
    const quantity = qtyInput ? parseInt(qtyInput.value) : 1;
    const product = products.find(p => p.id === id);
    
    if (!product) return;

    const existingItem = cart.find(item => item.id === id);
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({ ...product, quantity });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartBadge();
    
    alert(`${product.name} added to cart!`);
}

// Render Cart (for cart.html)
function renderCart() {
    const container = document.getElementById('cart-items-container');
    const summaryContainer = document.getElementById('cart-summary-container');
    if (!container || !summaryContainer) return;

    if (cart.length === 0) {
        container.innerHTML = '<p>Your cart is empty.</p><a href="shop.html" class="btn" style="margin-top: 1rem;">Shop Now</a>';
        summaryContainer.style.display = 'none';
        return;
    }

    summaryContainer.style.display = 'block';
    container.innerHTML = '';
    let subtotal = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;

        const row = document.createElement('div');
        row.className = 'cart-item';
        row.innerHTML = `
            <div class="cart-item-details">
                <img src="${item.image}" alt="${item.name}">
                <div>
                    <h4>${item.name}</h4>
                    <div style="color: var(--gray); font-size: 0.9rem;">$${item.price} each</div>
                </div>
            </div>
            <div class="cart-item-actions">
                <input type="number" value="${item.quantity}" min="1" onchange="updateQuantity(${item.id}, this.value)">
                <div class="item-total" style="font-weight:bold; margin: 0 1rem;">$${itemTotal}</div>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">✖</button>
            </div>
        `;
        container.appendChild(row);
    });

    const tax = subtotal * 0.08;
    const total = subtotal + tax;

    document.getElementById('cart-subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('cart-tax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('cart-total').textContent = `$${total.toFixed(2)}`;
}

// Update Quantity
function updateQuantity(id, newQty) {
    const qty = parseInt(newQty);
    if (qty < 1) return;

    const item = cart.find(item => item.id === id);
    if (item) {
        item.quantity = qty;
        localStorage.setItem('cart', JSON.stringify(cart));
        renderCart();
        updateCartBadge();
    }
}

// Remove from Cart
function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
    updateCartBadge();
}

// Handle Checkout Form (for checkout.html)
function setupCheckout() {
    const form = document.getElementById('checkout-form');
    if (!form) return;

    // Show summary
    const summary = document.getElementById('checkout-summary');
    let total = 0;
    cart.forEach(item => {
        total += item.price * item.quantity;
    });
    total = total * 1.08; // add tax

    summary.innerHTML = `
        <h3>Order Summary</h3>
        <p style="margin-top: 1rem;">Total Items: ${cart.reduce((sum, item) => sum + item.quantity, 0)}</p>
        <p class="summary-row total" style="margin-top: 1rem; border-top: 1px solid #eee; padding-top: 1rem;">Total to pay: <span>$${total.toFixed(2)}</span></p>
    `;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (cart.length === 0) {
            alert('Your cart is empty!');
            return;
        }
        alert('Order placed successfully! Thank you for shopping with us.');
        localStorage.removeItem('cart');
        cart = [];
        updateCartBadge();
        window.location.href = 'index.html';
    });
}

// Initialize based on current page
document.addEventListener('DOMContentLoaded', () => {
    updateCartBadge();
    renderProducts('featured-products', true);
    renderProducts('all-products', false);
    loadProductDetails();
    renderCart();
    setupCheckout();
    
    // Contact form dummy submit
    const contactForm = document.getElementById('contact-form');
    if(contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Message sent successfully! We will get back to you soon.');
            contactForm.reset();
        });
    }
});
