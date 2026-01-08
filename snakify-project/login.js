// login.js - JavaScript for login page

// DOM elements
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mainNav = document.getElementById('mainNav');
const loginBox = document.getElementById('loginBox');
const signupBox = document.getElementById('signupBox');
const showSignup = document.getElementById('showSignup');
const showLogin = document.getElementById('showLogin');
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');
const forgotPassword = document.getElementById('forgotPassword');

// Initialize the login page
function initLoginPage() {
    // Check if signup parameter is in URL
    const urlParams = new URLSearchParams(window.location.search);
    const showSignupParam = urlParams.get('signup');
    
    if (showSignupParam === 'true') {
        showSignupForm();
    }
    
    // Add event listeners
    setupEventListeners();
    
    // Update active nav link
    updateActiveNavLink();
    
    // Update auth buttons in header
    updateAuthButtons();
}

// Set up event listeners
function setupEventListeners() {
    // Mobile menu toggle
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            mainNav.classList.toggle('active');
        });
    }
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('nav') && !e.target.closest('.mobile-menu-btn')) {
            mainNav.classList.remove('active');
        }
    });
    
    // Show signup form
    if (showSignup) {
        showSignup.addEventListener('click', (e) => {
            e.preventDefault();
            showSignupForm();
        });
    }
    
    // Show login form
    if (showLogin) {
        showLogin.addEventListener('click', (e) => {
            e.preventDefault();
            showLoginForm();
        });
    }
    
    // Login form submission
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            handleLogin();
        });
    }
    
    // Signup form submission
    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            handleSignup();
        });
    }
    
    // Forgot password
    if (forgotPassword) {
        forgotPassword.addEventListener('click', (e) => {
            e.preventDefault();
            showForgotPasswordModal();
        });
    }
    
    // Social login buttons
    setupSocialLogin();
}

// Update active navigation link
function updateActiveNavLink() {
    const navLinks = document.querySelectorAll('nav a');
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        
        if (link.getAttribute('href') === 'login.html' || 
            link.getAttribute('href').includes('login.html')) {
            link.classList.add('active');
        }
    });
}

// Update auth buttons in header
function updateAuthButtons() {
    const authButtons = document.querySelectorAll('.auth-buttons a');
    
    authButtons.forEach(button => {
        if (button.classList.contains('btn-outline') && button.textContent.includes('Login')) {
            button.classList.add('active');
        }
    });
}

// Show signup form
function showSignupForm() {
    if (loginBox && signupBox) {
        loginBox.style.display = 'none';
        signupBox.style.display = 'block';
        
        // Update URL without reloading page
        window.history.pushState({}, '', 'login.html?signup=true');
    }
}

// Show login form
function showLoginForm() {
    if (loginBox && signupBox) {
        loginBox.style.display = 'block';
        signupBox.style.display = 'none';
        
        // Update URL without reloading page
        window.history.pushState({}, '', 'login.html');
    }
}

// Handle login
function handleLogin() {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const remember = document.getElementById('remember').checked;
    
    // Simple validation
    if (!email || !password) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    // Simple email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    // For demo purposes, accept any password
    showNotification('Login successful! Redirecting...', 'success');
    
    // Simulate API call
    setTimeout(() => {
        // Store user session (in a real app, this would be a token)
        if (remember) {
            localStorage.setItem('snakify_user', email);
        } else {
            sessionStorage.setItem('snakify_user', email);
        }
        
        // Redirect to home page
        window.location.href = 'index.html';
    }, 1500);
}

// Handle signup
function handleSignup() {
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const terms = document.getElementById('terms').checked;
    
    // Validation
    if (!name || !email || !password || !confirmPassword) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    if (!terms) {
        showNotification('Please agree to the terms and conditions', 'error');
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    // Password validation
    if (password.length < 6) {
        showNotification('Password must be at least 6 characters long', 'error');
        return;
    }
    
    if (password !== confirmPassword) {
        showNotification('Passwords do not match', 'error');
        return;
    }
    
    showNotification('Account created successfully! Logging you in...', 'success');
    
    // Simulate API call
    setTimeout(() => {
        // Store user session
        localStorage.setItem('snakify_user', email);
        localStorage.setItem('snakify_user_name', name);
        
        // Redirect to home page
        window.location.href = 'index.html';
    }, 1500);
}

// Setup social login buttons
function setupSocialLogin() {
    const socialButtons = document.querySelectorAll('.social-icon');
    
    socialButtons.forEach(button => {
        button.addEventListener('click', () => {
            const provider = button.classList.contains('facebook') ? 'Facebook' :
                           button.classList.contains('google') ? 'Google' : 'Twitter';
            
            showNotification(`${provider} login would be implemented in a full application`, 'info');
        });
    });
}

// Show forgot password modal
function showForgotPasswordModal() {
    // Create modal HTML
    const modalHTML = `
        <div class="modal" id="forgotPasswordModal">
            <div class="modal-content">
                <button class="close-modal" id="closeModal">&times;</button>
                <h3>Reset Your Password</h3>
                <p>Enter your email address and we'll send you a link to reset your password.</p>
                <div class="form-group">
                    <input type="email" id="resetEmail" placeholder="Enter your email">
                </div>
                <button class="btn btn-primary" id="resetPasswordBtn">Send Reset Link</button>
            </div>
        </div>
    `;
    
    // Add modal to page
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    // Get modal elements
    const modal = document.getElementById('forgotPasswordModal');
    const closeModal = document.getElementById('closeModal');
    const resetPasswordBtn = document.getElementById('resetPasswordBtn');
    
    // Show modal
    modal.style.display = 'flex';
    
    // Close modal when clicking X
    closeModal.addEventListener('click', () => {
        modal.remove();
    });
    
    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
    
    // Handle reset password
    resetPasswordBtn.addEventListener('click', () => {
        const resetEmail = document.getElementById('resetEmail').value;
        
        if (!resetEmail) {
            showNotification('Please enter your email address', 'error');
            return;
        }
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(resetEmail)) {
            showNotification('Please enter a valid email address', 'error');
            return;
        }
        
        showNotification('Password reset link sent to your email', 'success');
        
        // Close modal after delay
        setTimeout(() => {
            modal.remove();
        }, 2000);
    });
}

// Show notification
function showNotification(message, type = 'info') {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <span>${message}</span>
        <button class="close-notification">&times;</button>
    `;
    
    // Add styles for notification
    const style = document.createElement('style');
    style.textContent = `
        .notification {
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 20px;
            border-radius: var(--border-radius);
            background-color: white;
            box-shadow: var(--shadow);
            display: flex;
            align-items: center;
            justify-content: space-between;
            min-width: 300px;
            max-width: 400px;
            z-index: 1000;
            animation: slideIn 0.3s ease;
            border-left: 4px solid var(--primary);
        }
        
        .notification.success {
            border-left-color: #4CAF50;
        }
        
        .notification.error {
            border-left-color: #f44336;
        }
        
        .notification.info {
            border-left-color: #2196F3;
        }
        
        .close-notification {
            background: none;
            border: none;
            font-size: 1.5rem;
            cursor: pointer;
            color: var(--gray);
            margin-left: 15px;
        }
        
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
    `;
    
    document.head.appendChild(style);
    document.body.appendChild(notification);
    
    // Close notification when clicking X
    notification.querySelector('.close-notification').addEventListener('click', () => {
        notification.remove();
        style.remove();
    });
    
    // Auto-remove notification after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
            style.remove();
        }
    }, 5000);
}

// Check if user is already logged in
function checkLoginStatus() {
    const user = localStorage.getItem('snakify_user') || sessionStorage.getItem('snakify_user');
    
    if (user) {
        // User is logged in, update UI
        const authButtons = document.querySelector('.auth-buttons');
        if (authButtons) {
            const userName = localStorage.getItem('snakify_user_name') || user.split('@')[0];
            authButtons.innerHTML = `
                <a href="#" class="btn btn-outline" id="userMenu">
                    <i class="fas fa-user"></i> ${userName}
                </a>
                <a href="#" class="btn btn-primary" id="logoutBtn">Logout</a>
            `;
            
            // Add logout functionality
            document.getElementById('logoutBtn')?.addEventListener('click', (e) => {
                e.preventDefault();
                localStorage.removeItem('snakify_user');
                localStorage.removeItem('snakify_user_name');
                sessionStorage.removeItem('snakify_user');
                window.location.reload();
            });
        }
    }
}

// Initialize the login page when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initLoginPage();
    checkLoginStatus();
});