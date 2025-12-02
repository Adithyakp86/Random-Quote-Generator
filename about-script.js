// DOM Elements for About Page
const darkModeToggle = document.getElementById('darkModeToggle');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');

// State variables
let darkMode = localStorage.getItem('darkMode') === 'true';

// Initialize the app
document.addEventListener('DOMContentLoaded', () => {
  // Set dark mode
  if (darkMode) {
    document.body.classList.add('dark');
    darkModeToggle.innerHTML = '<i class="fas fa-sun"></i>';
  } else {
    document.body.classList.remove('dark');
    darkModeToggle.innerHTML = '<i class="fas fa-moon"></i>';
  }

  // Event Listeners
  darkModeToggle.addEventListener('click', toggleDarkMode);
  mobileMenuBtn.addEventListener('click', toggleMobileMenu);
});

// Toggle dark mode
function toggleDarkMode() {
  darkMode = !darkMode;
  localStorage.setItem('darkMode', darkMode);
  
  if (darkMode) {
    document.body.classList.add('dark');
    darkModeToggle.innerHTML = '<i class="fas fa-sun"></i>';
  } else {
    document.body.classList.remove('dark');
    darkModeToggle.innerHTML = '<i class="fas fa-moon"></i>';
  }
}

// Toggle mobile menu
function toggleMobileMenu() {
  mobileMenu.classList.toggle('hidden');
}