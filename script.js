
document.addEventListener("DOMContentLoaded", function () {
    const coverBox = document.querySelector(".cover_box");
    const loginForm = document.querySelector(".form-box.login");
    const registerForm = document.querySelector(".form-box.register");
    const closeButton = document.querySelector(".icon-close");
    const forgotPasswordLinkLogin = document.querySelector(".form-box.login .remember-forget a");
    const forgotPasswordLinkRegister = document.querySelector(".form-box.register .remember-forget a");
    const loginButton = document.querySelector(".btnLogin-popup");
    const registerLink = document.querySelector(".login-register p a");
    const registerButton = document.querySelector(".btn-register");
    const loginLink = document.querySelector(".register-to-login");
    const loginSubmit = document.querySelector(".btn-login");
    
    // Open login form
    if (loginButton) {
        loginButton.addEventListener("click", () => {
            coverBox.classList.add("active-popup");
            coverBox.classList.remove("active");
        });
    }
    
    // Switch to register form
    if (registerLink) {
        registerLink.addEventListener("click", (e) => {
            e.preventDefault();
            coverBox.classList.add("active");
        });
    }
    
    // Switch to login form from register page
    if (loginLink) {
        loginLink.addEventListener("click", (e) => {
            e.preventDefault();
            coverBox.classList.remove("active");
        });
    }
    
    // Close popup when clicking on close button
    if (closeButton) {
        closeButton.addEventListener("click", () => {
            coverBox.classList.remove("active-popup");
            coverBox.classList.remove("active");
        });
    }
    
    // Redirect to forgot password page from login form
    if (forgotPasswordLinkLogin) {
        forgotPasswordLinkLogin.addEventListener("click", (e) => {
            e.preventDefault();
            alert("Redirecting to Forgot Password Page");
            window.location.href = "forgot-password.html";
        });
    }
    
    // Redirect to forgot password page from register form
    if (forgotPasswordLinkRegister) {
        forgotPasswordLinkRegister.addEventListener("click", (e) => {
            e.preventDefault();
            alert("Redirecting to Forgot Password Page");
            window.location.href = "forgot-password.html";
        });
    }
    
    // Register button functionality
    if (registerButton) {
        registerButton.addEventListener("click", (e) => {
            e.preventDefault();
            const username = document.querySelector(".form-box.register input[type='text']").value;
            const password = document.querySelector(".form-box.register input[type='password']").value;
            
            if (username && password) {
                alert("Registration successful! You can now log in.");
                coverBox.classList.remove("active"); // Switch back to login
            } else {
                alert("Please fill in all fields.");
            }
        });
    }
    
    // Login button functionality
    if (loginSubmit) {
        loginSubmit.addEventListener("click", (e) => {
            e.preventDefault();
            const email = document.querySelector(".form-box.login input[type='email']").value;
            const password = document.querySelector(".form-box.login input[type='password']").value;
    
            if (email && password) {
                alert("Login successful! Welcome back.");
                coverBox.classList.remove("active-popup");
            } else {
                alert("Please enter both email and password.");
            }
      
        });
    }
});





document.addEventListener("DOMContentLoaded", function () {
    const forgotPasswordSubmit = document.querySelector(".forgot-password-btn");

    // Handle Forgot Password Submission
    if (forgotPasswordSubmit) {
        forgotPasswordSubmit.addEventListener("click", (e) => {
            e.preventDefault();
            const email = document.getElementById("forgotEmail").value;
            if (email) {
                alert("Password reset link sent to: " + email);
                window.location.href = "index.html"; // Redirect back to login page
            } else {
                alert("Please enter your email.");
            }
        });
    }
});
document.addEventListener("DOMContentLoaded", function () {
    const backToLoginLink = document.querySelector(".back-to-login");

    if (backToLoginLink) {
        backToLoginLink.addEventListener("click", (e) => {
            e.preventDefault();
            window.location.href = "index.html"; // Redirect to the login page
        });
    }
});
















