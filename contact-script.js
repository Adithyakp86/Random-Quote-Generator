// DOM Elements for Contact Page
const darkModeToggle = document.getElementById('darkModeToggle');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const contactForm = document.getElementById('contactForm');
const toast = document.getElementById('toast');

// State variables
let darkMode = localStorage.getItem('darkMode') === 'true';

// Initialize the app
document.addEventListener('DOMContentLoaded', () => {
  // Set dark mode
  if (darkMode) {
    document.body.classList.add('dark');
    darkModeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    // Update nav for dark mode
    document.querySelector('nav').classList.add('dark');
    document.querySelector('.hero').classList.add('dark');
    document.querySelector('footer').classList.add('dark');
    document.querySelector('.contact-form').classList.add('dark');
    const formControls = document.querySelectorAll('.form-control');
    formControls.forEach(control => control.classList.add('dark'));
  } else {
    document.body.classList.remove('dark');
    darkModeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    // Update nav for light mode
    document.querySelector('nav').classList.remove('dark');
    document.querySelector('.hero').classList.remove('dark');
    document.querySelector('footer').classList.remove('dark');
    document.querySelector('.contact-form').classList.remove('dark');
    const formControls = document.querySelectorAll('.form-control');
    formControls.forEach(control => control.classList.remove('dark'));
  }

  // Event Listeners
  darkModeToggle.addEventListener('click', toggleDarkMode);
  mobileMenuBtn.addEventListener('click', toggleMobileMenu);
  contactForm.addEventListener('submit', handleSubmit);
});

// Toggle dark mode
function toggleDarkMode() {
  darkMode = !darkMode;
  localStorage.setItem('darkMode', darkMode);
  
  if (darkMode) {
    document.body.classList.add('dark');
    darkModeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    // Update nav for dark mode
    document.querySelector('nav').classList.add('dark');
    document.querySelector('.hero').classList.add('dark');
    document.querySelector('footer').classList.add('dark');
    document.querySelector('.contact-form').classList.add('dark');
    const formControls = document.querySelectorAll('.form-control');
    formControls.forEach(control => control.classList.add('dark'));
  } else {
    document.body.classList.remove('dark');
    darkModeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    // Update nav for light mode
    document.querySelector('nav').classList.remove('dark');
    document.querySelector('.hero').classList.remove('dark');
    document.querySelector('footer').classList.remove('dark');
    document.querySelector('.contact-form').classList.remove('dark');
    const formControls = document.querySelectorAll('.form-control');
    formControls.forEach(control => control.classList.remove('dark'));
  }
}

// Toggle mobile menu
function toggleMobileMenu() {
  mobileMenu.classList.toggle('show');
}

// Handle form submission
function handleSubmit(event) {
  event.preventDefault();
  
  // Get form values
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const subject = document.getElementById('subject').value;
  const message = document.getElementById('message').value;
  
  // Simple validation
  if (!name || !email || !subject || !message) {
    showToast("Please fill in all fields");
    return;
  }
  
  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    showToast("Please enter a valid email address");
    return;
  }
  
  // Simulate form submission
  showToast("Message sent successfully!");
  
  // Reset form
  contactForm.reset();
}

// Show toast notification
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}