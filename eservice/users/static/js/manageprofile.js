const profilePic = document.querySelector('.profile-pic');
const addPicBtn = document.querySelector('.add-pic-btn');
const fileInput = document.getElementById('profile_image_input');

if (addPicBtn && fileInput) {
  addPicBtn.addEventListener('click', () => fileInput.click());

  fileInput.addEventListener('change', function () {
    const file = this.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = function (e) {
        if (profilePic) {
          profilePic.style.backgroundImage = `url(${e.target.result})`;
          profilePic.style.backgroundSize = 'cover';
          profilePic.style.color = 'transparent';
        }
      };
      reader.readAsDataURL(file);
    }
  });
}

const showToast = (msg) => {
  const toast = document.createElement('div');
  toast.textContent = msg;
  toast.style.position = 'fixed';
  toast.style.bottom = '20px';
  toast.style.left = '50%';
  toast.style.transform = 'translateX(-50%)';
  toast.style.background = 'rgba(0,0,0,0.8)';
  toast.style.color = '#fff';
  toast.style.padding = '12px 20px';
  toast.style.borderRadius = '10px';
  toast.style.fontSize = '15px';
  toast.style.zIndex = '9999';
  toast.style.opacity = '0';

  document.body.appendChild(toast);
  setTimeout(() => (toast.style.opacity = '1'), 50);
  setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 400);
  }, 2000);
};

// Change Password popup
const changePassBtn = document.querySelectorAll('.btn')[0];
if (changePassBtn) {
  changePassBtn.addEventListener('click', () => {
    const popup = document.createElement('div');
    popup.id = 'popupOverlay';
    popup.style.position = 'fixed';
    popup.style.top = '0';
    popup.style.left = '0';
    popup.style.width = '100%';
    popup.style.height = '100%';
    popup.style.backdropFilter = 'blur(6px)';
    popup.style.background = 'rgba(0,0,0,0.4)';
    popup.style.display = 'flex';
    popup.style.justifyContent = 'center';
    popup.style.alignItems = 'center';
    popup.style.zIndex = '9998';

    popup.innerHTML = `
      <div style="background:white;padding:20px;border-radius:15px;width:90%;max-width:350px;box-shadow:0 4px 15px rgba(0,0,0,0.2);">
        <h3 style="margin-bottom:10px;font-size:20px;">Change Password</h3>

        <p style="margin:0 0 10px;font-weight:bold;">Old Password:</p>
        <div style="position:relative;margin-bottom:12px;">
          <i class="fas fa-lock" style="position:absolute;left:12px;top:50%;transform:translateY(-50%);color:#7b2cbf;font-size:16px;"></i>
          <input type="password" id="oldPass" class="popup-input" style="padding-left:40px;">
        </div>

        <p style="margin:0 0 10px;font-weight:bold;">New Password:</p>
        <div style="position:relative;margin-bottom:12px;">
          <i class="fas fa-lock" style="position:absolute;left:12px;top:50%;transform:translateY(-50%);color:#7b2cbf;font-size:16px;"></i>
          <input type="password" id="newPass" class="popup-input" style="padding-left:40px;">
        </div>
        <div class="password-strength-meter">
          <div class="password-strength-bar" id="strengthBar"></div>
        </div>
        <div class="password-criteria">
          <div class="criteria-item" id="lengthCheck">
            <div class="criteria-icon">✓</div>
            <div class="criteria-text">At least 8 characters</div>
          </div>
          <div class="criteria-item" id="uppercaseCheck">
            <div class="criteria-icon">✓</div>
            <div class="criteria-text">Uppercase letter (A-Z)</div>
          </div>
          <div class="criteria-item" id="lowercaseCheck">
            <div class="criteria-icon">✓</div>
            <div class="criteria-text">Lowercase letter (a-z)</div>
          </div>
          <div class="criteria-item" id="numberCheck">
            <div class="criteria-icon">✓</div>
            <div class="criteria-text">Number (0-9)</div>
          </div>
          <div class="criteria-item" id="specialCheck">
            <div class="criteria-icon">✓</div>
            <div class="criteria-text">Special character (!@#$%^&*)</div>
          </div>
        </div>

        <p style="margin:15px 0 10px;font-weight:bold;">Confirm Password:</p>
        <div style="position:relative;margin-bottom:12px;">
          <i class="fas fa-lock" style="position:absolute;left:12px;top:50%;transform:translateY(-50%);color:#7b2cbf;font-size:16px;"></i>
          <input type="password" id="confirmPass" class="popup-input" style="padding-left:40px;">
        </div>

        <button id="submitPass" style="width:100%;padding:12px;background:linear-gradient(to right,#7b2cbf,#ff3cac);border:none;border-radius:10px;color:white;font-size:16px;cursor:pointer;">Submit</button>
      </div>`;

    document.body.appendChild(popup);

    // Password strength checker
    const newPassInput = document.getElementById('newPass');
    const strengthBar = document.getElementById('strengthBar');
    const criteria = {
      length: document.getElementById('lengthCheck'),
      uppercase: document.getElementById('uppercaseCheck'),
      lowercase: document.getElementById('lowercaseCheck'),
      number: document.getElementById('numberCheck'),
      special: document.getElementById('specialCheck')
    };

    const checkPassword = (pass) => {
      let strength = 0;

      const hasLength = pass.length >= 8;
      criteria.length.classList.toggle('met', hasLength);
      if (hasLength) strength += 20;

      const hasUppercase = /[A-Z]/.test(pass);
      criteria.uppercase.classList.toggle('met', hasUppercase);
      if (hasUppercase) strength += 20;

      const hasLowercase = /[a-z]/.test(pass);
      criteria.lowercase.classList.toggle('met', hasLowercase);
      if (hasLowercase) strength += 20;

      const hasNumber = /[0-9]/.test(pass);
      criteria.number.classList.toggle('met', hasNumber);
      if (hasNumber) strength += 20;

      const hasSpecial = /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>\/?]/.test(pass);
      criteria.special.classList.toggle('met', hasSpecial);
      if (hasSpecial) strength += 20;

      strengthBar.style.width = strength + '%';
      if (strength <= 20) strengthBar.style.backgroundColor = '#f44336';
      else if (strength <= 40) strengthBar.style.backgroundColor = '#ff9800';
      else if (strength <= 60) strengthBar.style.backgroundColor = '#ffc107';
      else if (strength <= 80) strengthBar.style.backgroundColor = '#8bc34a';
      else strengthBar.style.backgroundColor = '#4caf50';
    };

    newPassInput.addEventListener('input', (e) => checkPassword(e.target.value));

    document.getElementById('submitPass').addEventListener('click', () => {
      const oldPass = document.getElementById('oldPass').value;
      const newPass = document.getElementById('newPass').value;
      const confirmPass = document.getElementById('confirmPass').value;

      if (oldPass === '' || newPass === '' || confirmPass === '') {
        showToast('Please fill all fields');
        return;
      }
      if (newPass !== confirmPass) {
        showToast('Passwords do not match');
        return;
      }

      document.getElementById('popupOverlay').remove();
      showToast('Password changed successfully!');
    });
  });
}

// If redirected with saved=1, show toast
if (window.location.search.indexOf('saved=1') !== -1) {
  showToast('Profile saved successfully');
}