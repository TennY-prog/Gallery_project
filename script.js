// Theme toggle functionality
const themeToggle = document.getElementById('themeToggle');

if (themeToggle) {
    const themeIcon = themeToggle.querySelector('i');
    const themeText = themeToggle.querySelector('span');
    
    // Check for saved theme or prefer-color-scheme
    const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');
    const savedTheme = localStorage.getItem('theme');
    
    // Apply theme based on saved preference or system preference
    if (savedTheme === 'dark' || (!savedTheme && prefersDarkScheme.matches)) {
        document.body.classList.add('dark-theme');
        themeIcon.className = 'fas fa-sun';
        themeText.textContent = 'Light Mode';
    }
    
    // Toggle theme on button click
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');
        
        if (document.body.classList.contains('dark-theme')) {
            themeIcon.className = 'fas fa-sun';
            themeText.textContent = 'Light Mode';
            localStorage.setItem('theme', 'dark');
        } else {
            themeIcon.className = 'fas fa-moon';
            themeText.textContent = 'Dark Mode';
            localStorage.setItem('theme', 'light');
        }
    });
}

// Add to cart functionality
const addToCartButtons = document.querySelectorAll('.card-button');

addToCartButtons.forEach(button => {
    button.addEventListener('click', function() {
        const card = this.closest('.card');
        const productTitle = card.querySelector('.card-title').textContent;
        const productPrice = card.querySelector('.card-price').textContent.split(' ')[0];
        
        // Visual feedback
        const originalText = this.innerHTML;
        this.innerHTML = '<i class="fas fa-check"></i> Added!';
        this.style.backgroundColor = '#4CAF50';
        
        // Log to console (in a real app, this would add to cart)
        console.log(`Added to cart: ${productTitle} for ${productPrice}`);
        
        // Revert button after 1.5 seconds
        setTimeout(() => {
            this.innerHTML = originalText;
            this.style.backgroundColor = '';
        }, 1500);
    });
});

// Add hover effect for cards with touch devices support
const cards = document.querySelectorAll('.card');

cards.forEach(card => {
    // For touch devices
    card.addEventListener('touchstart', function() {
        this.classList.add('hover-touch');
    });
    
    card.addEventListener('touchend', function() {
        setTimeout(() => {
            this.classList.remove('hover-touch');
        }, 300);
    });
});
