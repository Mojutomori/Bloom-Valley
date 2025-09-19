// Global variables
let currentPage = 'home';
let cart = [];
let orderProcessed = false;

// Page navigation
function showPage(pageId) {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.style.display = 'none');
    
    // Show selected page
    document.getElementById(pageId + 'Page').style.display = 'block';
    
    // Update navigation
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => link.classList.remove('active'));
    document.querySelector(`[data-page="${pageId}"]`).classList.add('active');
    
    currentPage = pageId;
    
    // Load cart from sessionStorage when gallery page loads
    if (pageId === 'gallery') {
        loadCartFromStorage();
    }
}

// Shopping Cart Functions
function addToCart(name, price, imageUrl) {
    if (orderProcessed) {
        alert('Previous order has been processed. Cart has been reset.');
        clearCart();
        orderProcessed = false;
    }
    
    const item = {
        id: Date.now() + Math.random(),
        name: name,
        price: price,
        image: imageUrl
    };
    
    cart.push(item);
    updateCartDisplay();
    saveCartToStorage();
    
    // Show confirmation
    const btn = event.target;
    const originalText = btn.textContent;
    btn.textContent = 'Added! ✓';
    btn.style.background = '#28a745';
    
    setTimeout(() => {
        btn.textContent = originalText;
        btn.style.background = '#6b8e23';
    }, 1500);
}

function updateCartDisplay() {
    document.getElementById('cartCount').textContent = cart.length;
}

function viewCart() {
    const cartItems = document.getElementById('cartItems');
    const cartButtons = document.getElementById('cartButtons');
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; color: #666; padding: 20px;">Your cart is empty</p>';
        cartButtons.style.display = 'none';
    } else {
        let cartHTML = '';
        let total = 0;
        
        cart.forEach(item => {
            cartHTML += `
                <div class="cart-item">
                    <div class="cart-item-info">
                        <img src="${item.image}" alt="${item.name}" class="cart-item-image" onerror="this.style.display='none'">
                        <span class="cart-item-name">${item.name}</span>
                    </div>
                    <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                </div>
            `;
            total += item.price;
        });
        
        cartHTML += `
            <div class="cart-total">
                Total: $${total.toFixed(2)}
            </div>
        `;
        
        cartItems.innerHTML = cartHTML;
        cartButtons.style.display = 'flex';
    }
    
    document.getElementById('cartModal').style.display = 'block';
}

function closeCart() {
    document.getElementById('cartModal').style.display = 'none';
}

function clearCart() {
    if (cart.length === 0) {
        alert('Cart is already empty!');
        return;
    }
    
    cart = [];
    updateCartDisplay();
    saveCartToStorage();
    closeCart();
    alert('Cart is cleared!');
}

function processOrder() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    if (orderProcessed) {
        alert('Order has already been processed!');
        return;
    }
    
    alert('Thank you for your order! Your plants will be prepared for pickup or delivery.');
    orderProcessed = true;
    cart = [];
    updateCartDisplay();
    saveCartToStorage();
    closeCart();
}

// Storage Functions
function saveCartToStorage() {
    sessionStorage.setItem('bloomValleyCart', JSON.stringify({
        items: cart,
        orderProcessed: orderProcessed
    }));
}

function loadCartFromStorage() {
    const savedCart = sessionStorage.getItem('bloomValleyCart');
    if (savedCart) {
        const cartData = JSON.parse(savedCart);
        cart = cartData.items || [];
        orderProcessed = cartData.orderProcessed || false;
        updateCartDisplay();
    }
}

// Newsletter Subscription
document.addEventListener('DOMContentLoaded', function() {
    // Newsletter subscription
    const subscribeForm = document.getElementById('subscribeForm');
    if (subscribeForm) {
        subscribeForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('subscribeEmail').value;
            
            if (email) {
                alert('Thank you for subscribing to our newsletter!');
                document.getElementById('subscribeEmail').value = '';
            }
        });
    }

    // Contact Form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = {
                name: document.getElementById('customerName').value,
                email: document.getElementById('customerEmail').value,
                phone: document.getElementById('customerPhone').value,
                address: document.getElementById('customerAddress').value,
                message: document.getElementById('customerMessage').value,
                customOrder: document.getElementById('customOrder').checked,
                timestamp: new Date().toISOString()
            };
            
            // Save to localStorage
            const existingMessages = JSON.parse(localStorage.getItem('bloomValleyMessages') || '[]');
            existingMessages.push(formData);
            localStorage.setItem('bloomValleyMessages', JSON.stringify(existingMessages));
            
            alert(`Thank you for your message, ${formData.name}! We'll get back to you soon.`);
            clearForm();
        });
    }

    // Load cart on page load
    loadCartFromStorage();
    
    // Initialize page
    showPage('home');
});

function clearForm() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.reset();
    }
}

// Modal close on outside click
window.onclick = function(event) {
    const modal = document.getElementById('cartModal');
    if (event.target === modal) {
        closeCart();
    }
};

// Input validation styling
document.addEventListener('DOMContentLoaded', function() {
    const inputs = document.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('invalid', function() {
            this.style.borderColor = '#dc3545';
        });
        
        input.addEventListener('input', function() {
            if (this.checkValidity()) {
                this.style.borderColor = '#6b8e23';
            } else {
                this.style.borderColor = '#dc3545';
            }
        });
    });
});

// Keyboard navigation support
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeCart();
    }
});

// Enhanced accessibility features
function announcePageChange(pageName) {
    // Create temporary element for screen readers
    const announcement = document.createElement('div');
    announcement.setAttribute('aria-live', 'polite');
    announcement.setAttribute('aria-atomic', 'true');
    announcement.style.position = 'absolute';
    announcement.style.left = '-10000px';
    announcement.textContent = `Navigated to ${pageName} page`;
    document.body.appendChild(announcement);
    
    setTimeout(() => {
        document.body.removeChild(announcement);
    }, 1000);
}

// Form validation enhancements
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const re = /^[\+]?[1-9][\d]{0,15}$/;
    return phone === '' || re.test(phone.replace(/[\s\-\(\)]/g, ''));
}

// Enhanced form validation
document.addEventListener('DOMContentLoaded', function() {
    const customerEmail = document.getElementById('customerEmail');
    if (customerEmail) {
        customerEmail.addEventListener('blur', function() {
            if (this.value && !validateEmail(this.value)) {
                this.setCustomValidity('Please enter a valid email address');
                this.style.borderColor = '#dc3545';
            } else {
                this.setCustomValidity('');
                this.style.borderColor = '#6b8e23';
            }
        });
    }

    const customerPhone = document.getElementById('customerPhone');
    if (customerPhone) {
        customerPhone.addEventListener('blur', function() {
            if (this.value && !validatePhone(this.value)) {
                this.setCustomValidity('Please enter a valid phone number');
                this.style.borderColor = '#dc3545';
            } else {
                this.setCustomValidity('');
                this.style.borderColor = '#8fbc8f';
            }
        });
    }
});

// Image error handling
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        img.addEventListener('error', function() {
            // If image fails to load, hide it gracefully
            this.style.display = 'none';
            // Show parent container's background gradient
            if (this.parentElement.classList.contains('gallery-item-image')) {
                this.parentElement.style.background = 'linear-gradient(135deg, #32cd32, #98fb98)';
                this.parentElement.innerHTML = '<span style="font-size: 48px; color: white;">🌱</span>';
            }
        });
        
        img.addEventListener('load', function() {
            // Fade in image when loaded
            this.style.opacity = '1';
        });
    });
});

// Smooth page transitions
function addPageTransition() {
    const activePage = document.querySelector('.page[style*="block"]');
    if (activePage) {
        activePage.classList.add('fade-in');
        setTimeout(() => {
            activePage.classList.remove('fade-in');
        }, 800);
    }
}