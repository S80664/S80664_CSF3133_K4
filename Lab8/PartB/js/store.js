document.addEventListener('DOMContentLoaded', () => {
    let cart = [];

    const cartBadge = document.getElementById('cartBadge');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    const toastEl = document.getElementById('cartToast');
    const toastMsg = document.getElementById('toastMsg');
    const cartToast = new bootstrap.Toast(toastEl);

    function renderCart() {
        const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
        cartBadge.textContent = totalItems;

        cartItems.innerHTML = '';
        if (cart.length === 0) {
            cartItems.innerHTML = '<li class="list-group-item text-muted text-center">Your cart is empty.</li>';
            cartTotal.textContent = 'RM 0.00';
            return;
        }

        let totalCost = 0;
        cart.forEach((item) => {
            const subtotal = item.price * item.qty;
            totalCost += subtotal;

            const li = document.createElement('li');
            li.className = 'list-group-item d-flex justify-content-between align-items-center';
            li.innerHTML = `
                <div>
                    <strong>${item.name}</strong>
                    <div class="small text-muted">RM ${item.price.toFixed(2)} &times; ${item.qty}</div>
                </div>
                <span class="fw-bold">RM ${subtotal.toFixed(2)}</span>
            `;
            cartItems.appendChild(li);
        });

        cartTotal.textContent = `RM ${totalCost.toFixed(2)}`;
    }

    document.querySelectorAll('.add-to-cart').forEach((btn) => {
        btn.addEventListener('click', () => {
            const name = btn.getAttribute('data-name');
            const price = parseFloat(btn.getAttribute('data-price'));

            const found = cart.find((item) => item.name === name);
            if (found) {
                found.qty += 1;
            } else {
                cart.push({ name, price, qty: 1 });
            }

            renderCart();
            toastMsg.textContent = `"${name}" added to your cart!`;
            cartToast.show();
        });
    });

    document.getElementById('clearCartBtn').addEventListener('click', () => {
        cart = [];
        renderCart();
    });

    document.getElementById('checkoutBtn').addEventListener('click', () => {
        if (cart.length === 0) {
            toastMsg.textContent = 'Your cart is empty.';
            cartToast.show();
            return;
        }
        alert('Order confirmed! Thank you for shopping at TechZone Gadget Store.');
        cart = [];
        renderCart();
        bootstrap.Modal.getInstance(document.getElementById('cartModal')).hide();
    });

    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            toastMsg.textContent = 'Message sent! We will reply soon.';
            cartToast.show();
            contactForm.reset();
        });
    }
});