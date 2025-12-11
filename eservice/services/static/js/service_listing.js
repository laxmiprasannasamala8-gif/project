// service_listing.js - drawer and interactions

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Profile photo upload
const profileAvatar = document.getElementById('profileAvatar');
if (profileAvatar) {
  // Create hidden file input
  const fileInput = document.createElement('input');
  fileInput.type = 'file';
  fileInput.accept = 'image/*';
  fileInput.style.display = 'none';
  document.body.appendChild(fileInput);

  // Handle file selection
  fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        profileAvatar.style.backgroundImage = `url(${event.target.result})`;
        profileAvatar.style.backgroundSize = 'cover';
        profileAvatar.style.backgroundPosition = 'center';
        // Clear the SVG icon
        profileAvatar.innerHTML = '';
      };
      reader.readAsDataURL(file);
    }
  });

  // Trigger file input on avatar click
  profileAvatar.addEventListener('click', () => {
    fileInput.click();
  });
}

const profileToggle = document.getElementById('profileToggle');
const profileDrawer = document.getElementById('profileDrawer');
const drawerClose = document.getElementById('drawerClose');
const drawerOverlay = document.getElementById('drawerOverlay');

console.log('Elements found:', { profileToggle: !!profileToggle, profileDrawer: !!profileDrawer, drawerClose: !!drawerClose, drawerOverlay: !!drawerOverlay });

function openDrawer() {
  console.log('Opening drawer');
  profileDrawer.classList.add('open');
  drawerOverlay.classList.add('open');
  profileDrawer.setAttribute('aria-hidden', 'false');
  drawerOverlay.setAttribute('aria-hidden', 'false');
}

function closeDrawer() {
  console.log('Closing drawer');
  profileDrawer.classList.remove('open');
  drawerOverlay.classList.remove('open');
  profileDrawer.setAttribute('aria-hidden', 'true');
  drawerOverlay.setAttribute('aria-hidden', 'true');
}

profileToggle.addEventListener('click', (e) => {
  e.stopPropagation();
  openDrawer();
});

drawerClose.addEventListener('click', (e) => {
  e.stopPropagation();
  closeDrawer();
});

drawerOverlay.addEventListener('click', (e) => {
  if (e.target === drawerOverlay) {
    closeDrawer();
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && profileDrawer.classList.contains('open')) {
    closeDrawer();
  }
});

document.addEventListener('click', (e) => {
  const isDrawerOpen = profileDrawer.classList.contains('open');
  if (!isDrawerOpen) return;
  const clickedInDrawer = profileDrawer.contains(e.target);
  const clickedToggle = profileToggle.contains(e.target);
  const clickedOverlay = drawerOverlay.contains(e.target);
  if (!clickedInDrawer && !clickedToggle && !clickedOverlay) {
    closeDrawer();
  }
});

// Services button - scroll to cards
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
  const query = (q || '').toLowerCase().trim();
  const cards = Array.from(document.querySelectorAll('.card'));
  cards.forEach(card => {
    const title = card.querySelector('.card-title')?.textContent.toLowerCase() || '';
    const sub = card.querySelector('.card-sub')?.textContent.toLowerCase() || '';
    const match = !query || title.includes(query) || sub.includes(query);
    card.style.display = match ? '' : 'none';
  });
}

const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const applyBtn = document.getElementById('applyBtn');
const clearBtn = document.getElementById('clearBtn');

if (searchBtn) {
  searchBtn.addEventListener('click', () => {
    filterCardsByQuery(searchInput?.value);
  });
}

if (searchInput) {
  searchInput.addEventListener('keyup', (e) => {
    if (e.key === 'Enter') {
      filterCardsByQuery(searchInput?.value);
    }
  });
}

//Filter section
document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("filterForm");

    // Auto-submit when filter changes
    form.querySelectorAll("input[type=checkbox], input[type=radio]").forEach(input => {
        input.addEventListener("change", () => {
            form.submit();
        });
    });

    // Clear button
    const clearBtn = document.getElementById("clearBtn");
    clearBtn?.addEventListener("click", function (e) {
        e.preventDefault();
        window.location.href = window.location.pathname;
    });
});
