// Navbar Scroll Effect
window.addEventListener('scroll', function() {
    const nav = document.getElementById('mainNav');
    if (window.scrollY > 50) {
        nav.classList.add('scrolled');
        nav.classList.remove('bg-transparent');
    } else {
        nav.classList.remove('scrolled');
        nav.classList.add('bg-transparent');
    }
});

// Shopping Cart Logic
let cart = [];

function addToCart(name, price) {
    cart.push({ name, price });
    updateCartUI();
    
    // Subtle flash effect on badge
    const badge = document.getElementById('cart-count');
    badge.style.transform = 'scale(1.2)';
    setTimeout(() => badge.style.transform = 'scale(1)', 200);
}

function updateCartUI() {
    document.getElementById('cart-count').innerText = cart.length;
    
    const cartList = document.getElementById('cart-items');
    const totalEl = document.getElementById('cart-total');
    
    if (cart.length === 0) {
        cartList.innerHTML = '<li class="list-group-item text-center text-muted">Your basket is empty.</li>';
        totalEl.innerText = '0.00';
        return;
    }

    let html = '';
    let total = 0;
    
    cart.forEach((item, index) => {
        total += item.price;
        html += `
            <li class="list-group-item d-flex justify-content-between align-items-center">
                ${item.name}
                <span class="text-success fw-bold">$${item.price.toFixed(2)}</span>
            </li>
        `;
    });
    
    cartList.innerHTML = html;
    totalEl.innerText = total.toFixed(2);
}

function clearCart() {
    cart = [];
    updateCartUI();
}

function checkout() {
    if(cart.length === 0) {
        alert("Your basket is empty!");
    } else {
        alert(`Thank you for your order! Total: $${document.getElementById('cart-total').innerText}`);
        clearCart();
        const modal = bootstrap.Modal.getInstance(document.getElementById('cartModal'));
        modal.hide();
    }
}

// Initialize navbar background if page is refreshed halfway down
if (window.scrollY > 50) {
    document.getElementById('mainNav').classList.add('scrolled');
} else {
    document.getElementById('mainNav').classList.add('bg-transparent');
}