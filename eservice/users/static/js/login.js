// Password visibility toggle functionality
document.addEventListener('DOMContentLoaded', function() {
    const togglePassword = document.getElementById('togglePassword');
    const passwordInput = document.getElementById('password');
    
    if (togglePassword && passwordInput) {
        togglePassword.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();

            // If password is hidden → SHOW IT
            if (passwordInput.type === 'password') {
                passwordInput.type = 'text';
                togglePassword.classList.remove('fa-eye-slash');
                togglePassword.classList.add('fa-eye');   // eye = visible
            } 
            // If password is visible → HIDE IT
            else {
                passwordInput.type = 'password';
                togglePassword.classList.remove('fa-eye');
                togglePassword.classList.add('fa-eye-slash'); // eye-slash = hidden
            }
        });
    }
});

// Form validation (unchanged)
document.querySelector("form").addEventListener("submit", function (event) {
    event.preventDefault(); 

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    document.querySelectorAll(".error-message").forEach(e => e.remove());

    function showError(inputField, message) {
        const errorDiv = document.createElement("div");
        errorDiv.className = "error-message";
        errorDiv.style.color = "red";
        errorDiv.style.fontSize = "0.9em";
        errorDiv.style.marginTop = "5px";
        errorDiv.textContent = message;
        inputField.parentNode.insertAdjacentElement("afterend", errorDiv);
    }

    let isValid = true;

    if (username === "") {
        showError(document.getElementById("username"), "Username cannot be empty!");
        isValid = false;
    }

    if (password === "") {
        showError(document.getElementById("password"), "Password cannot be empty!");
        isValid = false;
    }

    if (isValid) this.submit();
});
