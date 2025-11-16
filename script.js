// Form validation
document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLoginSubmit);
        
        // Add input validation
        const emailInput = document.getElementById('email');
        const passwordInput = document.getElementById('password');
        
        if (emailInput) {
            emailInput.addEventListener('input', () => {
                validateEmail(emailInput);
            });
        }
        
        if (passwordInput) {
            passwordInput.addEventListener('input', () => {
                validatePassword(passwordInput);
            });
        }
    }
});

function validateEmail(input) {
    const errorElement = input.nextElementSibling;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!input.value) {
        showError(input, errorElement, 'Email is required');
        return false;
    } else if (!emailRegex.test(input.value)) {
        showError(input, errorElement, 'Please enter a valid email address');
        return false;
    } else {
        hideError(input, errorElement);
        return true;
    }
}

function validatePassword(input) {
    const errorElement = input.nextElementSibling;
    
    if (!input.value) {
        showError(input, errorElement, 'Password is required');
        return false;
    } else if (input.value.length < 6) {
        showError(input, errorElement, 'Password must be at least 6 characters');
        return false;
    } else {
        hideError(input, errorElement);
        return true;
    }
}

function showError(input, errorElement, message) {
    input.classList.add('error');
    errorElement.textContent = message;
    errorElement.classList.add('visible');
}

function hideError(input, errorElement) {
    input.classList.remove('error');
    errorElement.classList.remove('visible');
    errorElement.textContent = '';
}

function handleLoginSubmit(e) {
    e.preventDefault();
    
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    
    const isEmailValid = validateEmail(emailInput);
    const isPasswordValid = validatePassword(passwordInput);
    
    if (isEmailValid && isPasswordValid) {
        // Handle successful form submission
        console.log('Form submitted:', {
            email: emailInput.value,
            password: passwordInput.value,
            remember: document.querySelector('input[name="remember"]').checked
        });
    }
}

// Previous functionality remains unchanged
// Add smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Add hover effect for cards
const cards = document.querySelectorAll('.path-card, .style-card');
cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'scale(1.05)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'scale(1)';
    });
});

// Mobile menu toggle
function toggleMobileMenu() {
    const navLinks = document.querySelector('.nav-links');
    navLinks.classList.toggle('show');
}