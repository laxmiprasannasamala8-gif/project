// Password visibility toggle using event delegation
document.addEventListener('click', function(e) {
  // Check if clicked element is toggle-password icon with id togglePassword
  if (e.target && e.target.id === 'togglePassword') {
    const pwdInput = document.getElementById('password');
    if (pwdInput) {
      if (pwdInput.type === 'password') {
        pwdInput.type = 'text';
        e.target.className = 'fas fa-eye toggle-password';
      } else {
        pwdInput.type = 'password';
        e.target.className = 'fas fa-eye-slash toggle-password';
      }
    }
  }
  
  // Check if clicked element is toggle-password icon with id toggleConfirmPassword
  if (e.target && e.target.id === 'toggleConfirmPassword') {
    const confirmPwdInput = document.getElementById('confirmPassword');
    if (confirmPwdInput) {
      if (confirmPwdInput.type === 'password') {
        confirmPwdInput.type = 'text';
        e.target.className = 'fas fa-eye toggle-password';
      } else {
        confirmPwdInput.type = 'password';
        e.target.className = 'fas fa-eye-slash toggle-password';
      }
    }
  }
});

document.addEventListener('DOMContentLoaded', function() {
  // Toggle for password field
  const togglePassword = document.getElementById('togglePassword');
  const passwordInput = document.getElementById('password');

  if (togglePassword && passwordInput) {
    togglePassword.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();

      if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        togglePassword.classList.remove('fa-eye-slash');
        togglePassword.classList.add('fa-eye');
      } else {
        passwordInput.type = 'password';
        togglePassword.classList.remove('fa-eye');
        togglePassword.classList.add('fa-eye-slash');
      }
    });
  }

  // Toggle for confirm password field
  const toggleConfirmPassword = document.getElementById('toggleConfirmPassword');
  const confirmPasswordInput = document.getElementById('confirmPassword');

  if (toggleConfirmPassword && confirmPasswordInput) {
    toggleConfirmPassword.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();

      if (confirmPasswordInput.type === 'password') {
        confirmPasswordInput.type = 'text';
        toggleConfirmPassword.classList.remove('fa-eye-slash');
        toggleConfirmPassword.classList.add('fa-eye');
      } else {
        confirmPasswordInput.type = 'password';
        toggleConfirmPassword.classList.remove('fa-eye');
        toggleConfirmPassword.classList.add('fa-eye-slash');
      }
    });
  }
});

// Form validation on submit
document.addEventListener('DOMContentLoaded', function() {
  const signupForm = document.getElementById('signupForm');
  
  if (signupForm) {
    signupForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Get form input values
      const fullName = document.getElementById('fullName').value.trim();
      const email = document.getElementById('email').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const password = document.getElementById('password').value.trim();
      const confirmPassword = document.getElementById('confirmPassword').value.trim();
      const city = document.getElementById('city').value.trim();
      
      // Remove any existing error messages
      const existingErrors = document.querySelectorAll('.error-message');
      existingErrors.forEach(error => error.remove());
      
      // Track if form is valid
      let isValid = true;
      
      // Validate Full Name
      if (fullName === '') {
        showError(document.getElementById('fullName'), 'fullname should not be empty!');
        isValid = false;
      }
      
      // Validate Email
      if (email === '') {
        showError(document.getElementById('email'), 'email should not be empty!');
        isValid = false;
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showError(document.getElementById('email'), 'please enter a valid email address!');
        isValid = false;
      }
      
      // Validate Phone Number
      if (phone === '') {
        showError(document.getElementById('phone'), 'phone number should not be empty!');
        isValid = false;
      } else if (!/^\d+$/.test(phone)) {
        showError(document.getElementById('phone'), 'phone number should only contain digits');
        isValid = false;
      } else if (phone.length !== 10) {
        showError(document.getElementById('phone'), 'phone number should contain exactly 10 digits');
        isValid = false;
      }

      // Validate City
      if (city === '') {
        showError(document.getElementById('city'), 'city should not be empty!');
        isValid = false;
      }
      
      // Validate Password
      if (password === '') {
        showError(document.getElementById('password'), 'password should not be empty!');
        isValid = false;
      } else if (password.length < 8) {
        showError(document.getElementById('password'), 'password should contain 8-12 characters');
        isValid = false;
      } else if (!/[a-z]/.test(password) || !/\d/.test(password) || !/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
        showError(document.getElementById('password'), 'Enter a strong password: upper case, lower case alphabets, digits and special character');
        isValid = false;
      }
      
      // Validate Confirm Password
      if (confirmPassword === '') {
        showError(document.getElementById('confirmPassword'), 'confirm password should not be empty!');
        isValid = false;
      }
      
      // Check if passwords match
      if (password !== '' && confirmPassword !== '' && password !== confirmPassword) {
        showError(document.getElementById('confirmPassword'), 'passwords do not match!');
        isValid = false;
      }
      
      // If all validations pass, submit the form
      if (isValid) {
        signupForm.submit();
      }
    });
  }
});

// Helper function to show error messages
function showError(inputElement, message) {
  const errorDiv = document.createElement('div');
  errorDiv.className = 'error-message';
  errorDiv.style.color = '#d32f2f';
  errorDiv.style.fontSize = '0.9em';
  errorDiv.style.marginTop = '5px';
  errorDiv.style.marginBottom = '10px';
  errorDiv.textContent = message;
  
  // Insert error message after the input's parent container
  inputElement.parentElement.parentElement.insertAdjacentElement('afterend', errorDiv);
}