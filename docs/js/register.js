
const registerForm = document.getElementById("registerForm");

registerForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const password = document.getElementById("regPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    const role = document.getElementById("role").value;
    const department = document.getElementById("department").value;

    // Check password length
    if (password.length < 8) {
        alert("Password must contain at least 8 characters.");
        return;
    }

    // Check password matching
    if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
    }

    // Check role and department
    if (!role || !department) {
        alert("Please select your role and department.");
        return;
    }

    // Demo registration
    alert(
        "Registration form submitted successfully!\n\n" +
        "Role: " + role + "\n" +
        "Department: " + department + "\n\n" +
        "Actual account creation and hospital verification will be implemented with the backend."
    );

    registerForm.reset();

});
