
// Show / Hide Password

const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

togglePassword.addEventListener("click", function () {

    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        togglePassword.textContent = "Hide";
    } else {
        passwordInput.type = "password";
        togglePassword.textContent = "Show";
    }

});


// Demo Login Form

const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const email = document.getElementById("email").value;
    const password = passwordInput.value;

    if (email.trim() === "" || password.trim() === "") {
        alert("Please fill in all fields.");
        return;
    }

    alert("Demo login successful! Welcome to SecureCare.");

    window.location.href = "welcome.html";

});


// Forgot Password Demo

const forgotPassword = document.getElementById("forgotPassword");

forgotPassword.addEventListener("click", function (event) {
    event.preventDefault();

    alert("Password recovery feature will be available later.");
});
