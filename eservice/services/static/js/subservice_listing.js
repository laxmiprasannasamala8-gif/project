// ------------------------------
// UNIVERSAL SUBSERVICE LISTING JS
// Works for ALL subservice pages
// ------------------------------

// Set current year
const yearSpan = document.getElementById("year");
if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}

// ------------------------------
// PROFILE AVATAR UPLOAD
// ------------------------------
const profileAvatar = document.getElementById("profileAvatar");

if (profileAvatar) {
    const fileInput = document.createElement("input");
    fileInput.type = "file";
    fileInput.accept = "image/*";

    fileInput.addEventListener("change", e => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = event => {
            profileAvatar.style.backgroundImage = `url('${event.target.result}')`;
            profileAvatar.style.backgroundSize = "cover";
            profileAvatar.innerHTML = ""; // Remove default SVG
        };
        reader.readAsDataURL(file);
    });

    profileAvatar.addEventListener("click", () => fileInput.click());
}

// ------------------------------
// DRAWER (OPEN/CLOSE)
// ------------------------------
function openDrawer() {
  const drawer = document.getElementById('profileDrawer');
  const overlay = document.getElementById('drawerOverlay');
  if (drawer) drawer.classList.add('open');
  if (overlay) overlay.classList.add('open');
}

function closeDrawer() {
  const drawer = document.getElementById('profileDrawer');
  const overlay = document.getElementById('drawerOverlay');
  if (drawer) drawer.classList.remove('open');
  if (overlay) overlay.classList.remove('open');
}


// Drawer open/close event listeners
const profileToggle = document.getElementById('profileToggle');
const drawerClose = document.getElementById('drawerClose');
const drawerOverlay = document.getElementById('drawerOverlay');

if (profileToggle) {
  profileToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    openDrawer();
  });
}

if (drawerClose) {
  drawerClose.addEventListener('click', (e) => {
    e.stopPropagation();
    closeDrawer();
  });
}

if (drawerOverlay) {
  drawerOverlay.addEventListener('click', (e) => {
    if (e.target === drawerOverlay) {
      closeDrawer();
    }
  });
}

// Close drawer on ESC key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeDrawer();
  }
});

// Close drawer when clicking outside
document.addEventListener('click', (e) => {
  const drawer = document.getElementById('profileDrawer');
  const toggle = document.getElementById('profileToggle');
  if (drawer && toggle) {
    if (!drawer.contains(e.target) && !toggle.contains(e.target)) {
      closeDrawer();
    }
  }
});

const servicesBtn = document.getElementById('servicesBtn');
if (servicesBtn) {
    servicesBtn.addEventListener('click', () => {
        const cardsGrid = document.getElementById('cardsGrid');
        if (cardsGrid) {
            cardsGrid.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
}

// Search functionality
function filterCardsByQuery(q) {
  const cards = document.querySelectorAll('.card-horizontal');
  const query = q.toLowerCase();
  let visibleCount = 0;

  cards.forEach((card) => {
    const title = card.querySelector('.card-title')?.textContent || '';
    const subtitle = card.querySelector('.card-sub')?.textContent || '';
    const text = (title + ' ' + subtitle).toLowerCase();

    if (text.includes(query)) {
      card.style.display = '';
      visibleCount++;
    } else {
      card.style.display = 'none';
    }
  });
}

const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');

if (searchBtn && searchInput) {
    searchBtn.addEventListener('click', () => {
        filterCardsByQuery(searchInput.value);
});
}

if (searchBtn) {
  searchBtn.addEventListener('click', () => {
    const query = searchInput?.value || '';
    filterCardsByQuery(query);
  });
}

if (searchInput) {
  searchInput.addEventListener('keyup', (e) => {
    if (e.key === 'Enter') {
      const query = searchInput.value;
      filterCardsByQuery(query);
    }
  });
}

// Filter functionality
document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("subFilterForm");
    const clearBtn = document.querySelector(".btn.ghost");

    // APPLY button works automatically (form submit)

    // CLEAR button resets GET filters
    clearBtn.addEventListener("click", function (e) {
        e.preventDefault();
        window.location.href = window.location.pathname;
    });
});



// ------------------------------
// ADD TO CART (Universal)
// ------------------------------
document.querySelectorAll(".btn-add-to-cart").forEach(btn => {
    btn.addEventListener("click", () => {
        const id = btn.dataset.id;
        alert(`Subservice ${id} added to cart (demo).`);
        // TODO: Implement Django cart API
    });
});

console.log("Subservice listing JS loaded successfully.");
