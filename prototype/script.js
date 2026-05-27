// Flight data
const flights = [
    {
        id: 1,
        airline: 'United Airlines',
        departure: '1:38 PM',
        arrival: '7:20 AM',
        route: 'MIA - FRA',
        stops: '1 Stop CLT',
        duration: '26h 57m',
        preferred: true,
        co2: '1611 kg CO2e',
        products: [
            { name: 'Brand Name Product', type: 'Round-trip', price: 1250 },
            { name: 'Brand Name Product', type: 'Round-trip', price: 1250 },
            { name: 'Brand Name Product', type: 'Round-trip', price: 1250 },
            { name: 'Brand Name Product', type: 'Round-trip', price: 1250 }
        ]
    },
    {
        id: 2,
        airline: 'United Airlines',
        departure: '1:38 PM',
        arrival: '7:20 AM',
        route: 'MIA - FRA',
        stops: '1 Stop CLT',
        duration: '26h 57m',
        preferred: true,
        co2: '1611 kg CO2e',
        products: [
            { name: 'Brand Name Product', type: 'Round-trip', price: 1250 },
            { name: 'Brand Name Product', type: 'Round-trip', price: 1250 },
            { name: 'Brand Name Product', type: 'Round-trip', price: 1250 },
            { name: 'Brand Name Product', type: 'Round-trip', price: 1250 }
        ]
    },
    {
        id: 3,
        airline: 'United Airlines',
        departure: '1:38 PM',
        arrival: '7:20 AM',
        route: 'MIA - FRA',
        stops: '1 Stop CLT',
        duration: '26h 57m',
        preferred: true,
        co2: '1611 kg CO2e',
        products: [
            { name: 'Brand Name Product', type: 'Round-trip', price: 1250 },
            { name: 'Brand Name Product', type: 'Round-trip', price: 1250 },
            { name: 'Brand Name Product', type: 'Round-trip', price: 1250 },
            { name: 'Brand Name Product', type: 'Round-trip', price: 1250 }
        ]
    }
];

// Cart state
let cart = [];

// Initialize the app
function init() {
    renderFlights();
    setupEventListeners();
}

// Render flight cards
function renderFlights() {
    const flightList = document.getElementById('flightList');
    flightList.innerHTML = flights.map(flight => createFlightCard(flight)).join('');
}

// Create flight card HTML
function createFlightCard(flight) {
    return `
        <div class="flight-card">
            <div class="flight-header">
                <span class="airline-logo">✈️</span>
                <span class="airline-name">${flight.airline}</span>
            </div>
            <div class="flight-details">
                <div>
                    <div class="flight-time">${flight.departure} - ${flight.arrival}</div>
                    <div class="flight-route">${flight.route} · ${flight.stops} · ${flight.duration}</div>
                </div>
                ${flight.preferred ? '<span class="flight-badge">Preferred</span>' : ''}
                <span class="flight-badge">🌱 ${flight.co2}</span>
            </div>
            <div class="products-grid">
                ${flight.products.map((product, index) => `
                    <div class="product-card">
                        <div class="product-name">${product.name}</div>
                        <div class="product-type">${product.type}</div>
                        <div class="product-price">$${product.price}</div>
                        <button class="add-to-cart-btn" onclick="addToCart(${flight.id}, ${index})">
                            Add to Cart
                        </button>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

// Add item to cart
function addToCart(flightId, productIndex) {
    const flight = flights.find(f => f.id === flightId);
    const product = flight.products[productIndex];

    const cartItem = {
        id: Date.now(),
        flightId: flightId,
        airline: flight.airline,
        departure: flight.departure,
        arrival: flight.arrival,
        route: flight.route,
        productName: product.name,
        productType: product.type,
        price: product.price
    };

    cart.push(cartItem);
    updateCart();
    openCart();
}

// Remove item from cart
function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    updateCart();
}

// Update cart display
function updateCart() {
    const cartCount = document.getElementById('cartCount');
    const cartContent = document.getElementById('cartContent');
    const cartTotal = document.getElementById('cartTotal');
    const checkoutBtn = document.getElementById('checkoutBtn');

    cartCount.textContent = cart.length;

    if (cart.length === 0) {
        cartContent.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        checkoutBtn.disabled = true;
        cartTotal.textContent = '$0';
    } else {
        const total = cart.reduce((sum, item) => sum + item.price, 0);
        cartContent.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-header">
                    <span class="cart-item-title">${item.airline}</span>
                    <button class="remove-item" onclick="removeFromCart(${item.id})">✕</button>
                </div>
                <div class="cart-item-details">
                    ${item.departure} - ${item.arrival}<br>
                    ${item.route}<br>
                    ${item.productName} · ${item.productType}
                </div>
                <div class="cart-item-price">$${item.price}</div>
            </div>
        `).join('');
        checkoutBtn.disabled = false;
        cartTotal.textContent = `$${total}`;
    }
}

// Open cart panel
function openCart() {
    document.getElementById('cartPanel').classList.add('open');
}

// Close cart panel
function closeCart() {
    document.getElementById('cartPanel').classList.remove('open');
}

// Setup event listeners
function setupEventListeners() {
    document.querySelector('.cart-btn').addEventListener('click', openCart);
    document.getElementById('closeCart').addEventListener('click', closeCart);
    document.getElementById('checkoutBtn').addEventListener('click', () => {
        alert('Proceeding to checkout with ' + cart.length + ' item(s)');
    });
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', init);
