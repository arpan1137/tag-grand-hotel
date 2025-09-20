document.addEventListener('DOMContentLoaded', () => {
    
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const messageArea = document.getElementById('message-area');

    // Function to display messages to the user
    function showMessage(text, type) {
        if (!messageArea) return; // Only run if the message area exists
        messageArea.textContent = text;
        messageArea.className = type === 'success' ? 'message-success' : 'message-error';
    }

    // --- Registration Logic (runs only if on the register page) ---
    if (registerForm) {
        registerForm.addEventListener('submit', (event) => {
            event.preventDefault(); // Stop the form from submitting the traditional way
            
            const username = registerForm.username.value.trim();
            const email = registerForm.email.value.trim();
            const password = registerForm.password.value;
            const confirmPassword = registerForm.confirm_password.value;

            // --- Validation ---
            if (password.length < 6) {
                showMessage('Password must be at least 6 characters long.', 'error');
                return;
            }
            if (password !== confirmPassword) {
                showMessage('Passwords do not match.', 'error');
                return;
            }
            // Check if the username already exists in local storage
            if (localStorage.getItem(username)) {
                showMessage('Username already exists. Please choose another.', 'error');
                return;
            }

            // Store the new user's data in local storage
            const userData = { email, password };
            localStorage.setItem(username, JSON.stringify(userData));
            
            showMessage('Registration successful! Redirecting to login...', 'success');
            
            // Redirect to the login page after a short delay
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 1500);
        });
    }

    // --- Login Logic (runs only if on the login page) ---
    if (loginForm) {
        loginForm.addEventListener('submit', (event) => {
            event.preventDefault();

            const username = loginForm.username.value.trim();
            const password = loginForm.password.value;

            // Get the user's data from local storage
            const storedUserData = localStorage.getItem(username);

            if (!storedUserData) {
                showMessage('Invalid username or password.', 'error');
                return;
            }
            
            const userData = JSON.parse(storedUserData);
            
            // Check if the password matches
            if (userData.password === password) {
                showMessage('Login successful! Redirecting to homepage...', 'success');
                
                // Redirect to the main hotel homepage
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 1000);
            } else {
                showMessage('Invalid username or password.', 'error');
            }
        });
    }
});