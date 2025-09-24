// Products page functionality
document.addEventListener('DOMContentLoaded', function() {
    let cart = [];
    let cartTotal = 0;

    const products = {
        1: {
            name: 'Professional Design Template Pack',
            price: 49.99,
            image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800'
        },
        2: {
            name: 'Complete Brand Guidelines Kit',
            price: 79.99,
            image: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=800'
        },
        3: {
            name: 'Design Masterclass: From Concept to Creation',
            price: 199.99,
            image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=800'
        },
        4: {
            name: 'UI/UX Design Resource Bundle',
            price: 129.99,
            image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800'
        },
        5: {
            name: 'Social Media Template Collection',
            price: 39.99,
            image: 'https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=800'
        },
        6: {
            name: 'Professional Photo Presets Pack',
            price: 29.99,
            image: 'https://images.pexels.com/photos/3184394/pexels-photo-3184394.jpeg?auto=compress&cs=tinysrgb&w=800'
        }
    };

    // Cart elements
    const cartSidebar = document.getElementById('cartSidebar');
    const cartOverlay = document.getElementById('cartOverlay');
    const closeCartBtn = document.getElementById('closeCart');
    const cartItemsContainer = document.getElementById('cartItems');
    const cartTotalElement = document.getElementById('cartTotal');

    // Add to cart functionality
    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn, .add-to-cart');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productId = this.getAttribute('data-product');
            addToCart(productId);
        });
    });

    // Quick view functionality
    const quickViewButtons = document.querySelectorAll('.quick-view');
    quickViewButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productId = this.getAttribute('data-product');
            showQuickView(productId);
        });
    });

    // Cart sidebar controls
    closeCartBtn.addEventListener('click', closeCart);
    cartOverlay.addEventListener('click', closeCart);

    function addToCart(productId) {
        const product = products[productId];
        if (!product) return;

        // Check if product already in cart
        const existingItem = cart.find(item => item.id === productId);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                id: productId,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: 1
            });
        }

        updateCart();
        showCart();
        showSuccessMessage('Product added to cart!');
    }

    function updateCart() {
        cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
        cartTotalElement.textContent = cartTotal.toFixed(2);

        // Update cart items display
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = `
                <div class="empty-cart">
                    <i class="fas fa-shopping-cart"></i>
                    <p>Your cart is empty</p>
                </div>
            `;
        } else {
            cartItemsContainer.innerHTML = cart.map(item => `
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.name}">
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <div class="price">$${item.price.toFixed(2)} x ${item.quantity}</div>
                    </div>
                </div>
            `).join('');
        }
    }

    function showCart() {
        cartSidebar.classList.add('open');
        cartOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeCart() {
        cartSidebar.classList.remove('open');
        cartOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    function showQuickView(productId) {
        const product = products[productId];
        if (!product) return;

        // Simple alert for demo purposes
        // In a real application, this would open a modal with product details
        alert(`Quick View: ${product.name}\nPrice: $${product.price}`);
    }

    function showSuccessMessage(message) {
        // Remove existing success messages
        const existingMessages = document.querySelectorAll('.success-message');
        existingMessages.forEach(msg => msg.remove());

        // Create new success message
        const successMessage = document.createElement('div');
        successMessage.className = 'success-message';
        successMessage.innerHTML = `
            <i class="fas fa-check-circle"></i>
            ${message}
        `;

        document.body.appendChild(successMessage);

        // Show message
        setTimeout(() => {
            successMessage.classList.add('show');
        }, 100);

        // Hide message after 3 seconds
        setTimeout(() => {
            successMessage.classList.remove('show');
            setTimeout(() => {
                successMessage.remove();
            }, 300);
        }, 3000);
    }

    // Checkout functionality
    const checkoutBtn = document.querySelector('.checkout-btn');
    checkoutBtn.addEventListener('click', function() {
        if (cart.length === 0) {
            alert('Your cart is empty!');
            return;
        }

        // Simple checkout simulation
        alert(`Checkout simulation:\nTotal: $${cartTotal.toFixed(2)}\nItems: ${cart.length}`);
        
        // Clear cart after "checkout"
        cart = [];
        updateCart();
        closeCart();
        showSuccessMessage('Thank you for your purchase!');
    });

    // Initialize cart
    updateCart();
});