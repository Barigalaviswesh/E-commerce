// JavaScript for interactive elements
document.addEventListener('DOMContentLoaded', function() {
    // Add to Cart functionality with localStorage
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    const cartCount = document.querySelector('.cart-count');
    const notification = document.getElementById('notification');
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cartCount.textContent = cart.length;
    if (cart.length > 0) cartCount.classList.add('show');

    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productCard = button.closest('.product-card');
            const title = productCard.querySelector('.product-title').textContent;
            const price = productCard.querySelector('.current-price').textContent;
            const img = productCard.querySelector('img').src;
            const product = { title, price, img };

            // Prevent duplicate add
            if (!cart.some(item => item.title === title)) {
                cart.push(product);
                localStorage.setItem('cart', JSON.stringify(cart));
            }
            cartCount.textContent = cart.length;
            cartCount.classList.add('show');

            // Show notification
            notification.classList.add('show');
            setTimeout(() => {
                notification.classList.remove('show');
            }, 3000);

            // Animation for button
            const originalText = button.innerHTML;
            button.innerHTML = '<i class="fas fa-check"></i> Added';
            button.style.background = '#4caf50';
            button.style.color = 'white';

            setTimeout(() => {
                button.innerHTML = originalText;
                button.style.background = '';
                button.style.color = '';
            }, 2000);
        });
    });
    // Cart page rendering
    if (window.location.pathname.includes('cart.html')) {
        const cartItemsDiv = document.querySelector('.cart-items');
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        if (cart.length === 0) {
            cartItemsDiv.innerHTML = '<p>Your cart is empty.</p>';
        } else {
            cartItemsDiv.innerHTML = cart.map(item => `
                <div class="cart-item">
                    <img src="${item.img}" alt="${item.title}" class="cart-item-img">
                    <div class="cart-item-details">
                        <h4>${item.title}</h4>
                        <p class="cart-item-price">${item.price}</p>
                    </div>
                </div>
            `).join('');
        }
    }
    
    // Search functionality
    const searchInput = document.querySelector('.search-bar input');
    const searchButton = document.querySelector('.search-bar button');
    
    searchButton.addEventListener('click', function() {
        if (searchInput.value.trim() !== '') {
            alert(`Searching for: ${searchInput.value}`);
            searchInput.value = '';
        }
    });
    
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter' && searchInput.value.trim() !== '') {
            alert(`Searching for: ${searchInput.value}`);
            searchInput.value = '';
        }
    });
    
    // Category selection
    const categories = document.querySelectorAll('.category');
    
    categories.forEach(category => {
        category.addEventListener('click', function() {
            const categoryName = this.querySelector('span').textContent;
            alert(`Showing products in: ${categoryName}`);
        });
    });
    
    // Scroll animations
    function revealElements() {
        const elements = document.querySelectorAll('.reveal');
        
        elements.forEach(element => {
            const windowHeight = window.innerHeight;
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < windowHeight - elementVisible) {
                element.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', revealElements);
    revealElements(); // Initial check
});