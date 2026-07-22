// Simple JavaScript for Starbucks Mobile Slide-In Drawer

const menuToggle = document.getElementById('menuToggle');
const closeDrawer = document.getElementById('closeDrawer');
const mobileDrawer = document.getElementById('mobileDrawer');
const menuOverlay = document.getElementById('menuOverlay');

// Function to open mobile menu drawer
function openMenu() {
  mobileDrawer.classList.add('active');
  menuOverlay.classList.add('active');
}

// Function to close mobile menu drawer
function closeMenu() {
  mobileDrawer.classList.remove('active');
  menuOverlay.classList.remove('active');
}

// Event Listeners
menuToggle.addEventListener('click', openMenu);
closeDrawer.addEventListener('click', closeMenu);
menuOverlay.addEventListener('click', closeMenu);
