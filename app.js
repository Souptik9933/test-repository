document.addEventListener('DOMContentLoaded', () => {
    // Tab Navigation Logic
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons and contents
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active-tab'));

            // Add active class to clicked button and corresponding content
            btn.classList.add('active');
            const targetId = btn.getAttribute('data-target');
            document.getElementById(targetId).classList.add('active-tab');
        });
    });

    // Cart Logic
    let cart = [];
    const addToCartBtns = document.querySelectorAll('.add-to-cart-btn');
    const cartCountEl = document.getElementById('cart-count');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalPriceEl = document.getElementById('cart-total-price');
    const placeOrderBtn = document.getElementById('place-order-btn');

    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = e.target.getAttribute('data-id');
            const name = e.target.getAttribute('data-name');
            const price = parseFloat(e.target.getAttribute('data-price'));

            const existingItem = cart.find(item => item.id === id);

            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({ id, name, price, quantity: 1 });
            }

            updateCartUI();
            
            // Button animation feedback
            const originalText = e.target.innerText;
            e.target.innerText = 'Added!';
            e.target.style.background = 'var(--accent-blue)';
            e.target.style.color = 'var(--bg-color)';
            
            setTimeout(() => {
                e.target.innerText = originalText;
                e.target.style.background = 'transparent';
                e.target.style.color = 'var(--accent-blue)';
            }, 1000);
        });
    });

    function updateCartUI() {
        // Update count
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCountEl.innerText = totalItems;

        // Update items list
        cartItemsContainer.innerHTML = '';
        
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p class="empty-cart-msg">Your cart is empty.</p>';
            placeOrderBtn.disabled = true;
        } else {
            placeOrderBtn.disabled = false;
            cart.forEach(item => {
                const itemEl = document.createElement('div');
                itemEl.className = 'cart-item';
                itemEl.innerHTML = `
                    <div class="item-details">
                        <h4>${item.name}</h4>
                        <span class="item-price">$${item.price.toFixed(2)}</span>
                    </div>
                    <div class="item-controls">
                        <button class="qty-btn dec-btn" data-id="${item.id}">-</button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn inc-btn" data-id="${item.id}">+</button>
                        <button class="remove-btn" data-id="${item.id}">Remove</button>
                    </div>
                `;
                cartItemsContainer.appendChild(itemEl);
            });
        }

        // Update total
        const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotalPriceEl.innerText = `$${totalPrice.toFixed(2)}`;

        // Reattach event listeners to new buttons
        attachCartItemListeners();
    }

    function attachCartItemListeners() {
        document.querySelectorAll('.inc-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.target.getAttribute('data-id');
                const item = cart.find(i => i.id === id);
                if(item) { item.quantity += 1; updateCartUI(); }
            });
        });

        document.querySelectorAll('.dec-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.target.getAttribute('data-id');
                const item = cart.find(i => i.id === id);
                if(item && item.quantity > 1) { 
                    item.quantity -= 1; 
                } else if(item && item.quantity === 1) {
                    cart = cart.filter(i => i.id !== id);
                }
                updateCartUI();
            });
        });

        document.querySelectorAll('.remove-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.target.getAttribute('data-id');
                cart = cart.filter(i => i.id !== id);
                updateCartUI();
            });
        });
    }

    // Checkout Form Submission
    const paymentForm = document.getElementById('payment-form');
    paymentForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        if (cart.length === 0) return;

        // Simulate order placement
        placeOrderBtn.innerText = 'Processing...';
        placeOrderBtn.disabled = true;

        setTimeout(() => {
            alert('Order placed successfully! Thank you for choosing AeroKits.');
            cart = [];
            updateCartUI();
            paymentForm.reset();
            placeOrderBtn.innerText = 'Place Order';
            
            // Go back to store tab
            document.querySelector('.tab-btn[data-target="store"]').click();
        }, 1500);
    });
});
