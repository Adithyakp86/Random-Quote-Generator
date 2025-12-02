// DOM Elements for Category Page
const darkModeToggle = document.getElementById('darkModeToggle');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const quoteModal = document.getElementById('quoteModal');
const closeModal = document.getElementById('closeModal');
const modalCopyBtn = document.getElementById('modalCopyBtn');
const modalShareBtn = document.getElementById('modalShareBtn');
const modalLikeBtn = document.getElementById('modalLikeBtn');
const modalQuoteText = document.getElementById('modalQuoteText');
const modalQuoteAuthor = document.getElementById('modalQuoteAuthor');
const modalCategoryTag = document.getElementById('modalCategoryTag');
const modalShareOptions = document.getElementById('modalShareOptions');
const modalWhatsappShare = document.getElementById('modalWhatsappShare');
const modalInstagramShare = document.getElementById('modalInstagramShare');
const modalTwitterShare = document.getElementById('modalTwitterShare');
const toast = document.getElementById('toast');

// State variables
let currentCategory = '';
let currentQuote = {};
let likedQuotes = JSON.parse(localStorage.getItem('likedQuotes')) || [];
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
  } else {
    document.body.classList.remove('dark');
    darkModeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    // Update nav for light mode
    document.querySelector('nav').classList.remove('dark');
    document.querySelector('.hero').classList.remove('dark');
    document.querySelector('footer').classList.remove('dark');
  }

  // Event Listeners
  darkModeToggle.addEventListener('click', toggleDarkMode);
  mobileMenuBtn.addEventListener('click', toggleMobileMenu);
  closeModal.addEventListener('click', () => {
    quoteModal.classList.remove('show');
  });
  modalCopyBtn.addEventListener('click', copyQuote);
  modalShareBtn.addEventListener('click', toggleShareOptions);
  modalLikeBtn.addEventListener('click', toggleLike);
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
  mobileMenu.classList.toggle('show');
}

// Generate a quote for a specific category
function generateCategoryQuote(category) {
  currentCategory = category;
  
  // Check if quotes is available
  if (typeof quotes === 'undefined') {
    showToast("Quotes data is not available");
    return;
  }
  
  // Get a random quote from the specified category
  const categoryQuotes = quotes[category];
  if (!categoryQuotes || categoryQuotes.length === 0) {
    showToast("No quotes available in this category");
    return;
  }
  
  const randomQuote = categoryQuotes[Math.floor(Math.random() * categoryQuotes.length)];
  
  // Set the current quote
  currentQuote = {
    text: randomQuote.quote,
    author: randomQuote.author || "Unknown",
    category: category
  };
  
  // Update modal UI
  updateModalQuoteDisplay();
  
  // Apply category color
  applyCategoryColor(category);
  
  // Check if quote is liked
  updateLikeButton();
  
  // Show modal
  quoteModal.classList.add('show');
}

// Generate another quote in the same category
function generateAnotherInCategory() {
  if (currentCategory) {
    generateCategoryQuote(currentCategory);
  }
}

// Update the modal quote display
function updateModalQuoteDisplay() {
  modalQuoteText.textContent = `"${currentQuote.text}"`;
  modalQuoteAuthor.textContent = `- ${currentQuote.author}`;
  modalCategoryTag.textContent = capitalizeFirstLetter(currentQuote.category);
}

// Apply color based on category
function applyCategoryColor(category) {
  // For now, we'll just update the category tag text
  // In a more advanced implementation, we could add color styling
}

// Capitalize first letter of a string
function capitalizeFirstLetter(string) {
  return string.charAt(0).toUpperCase() + string.slice(1);
}

// Copy quote to clipboard
function copyQuote() {
  const quoteToCopy = `"${currentQuote.text}" - ${currentQuote.author}`;
  
  navigator.clipboard.writeText(quoteToCopy).then(() => {
    showToast("Quote copied to clipboard!");
  }).catch(err => {
    console.error('Failed to copy: ', err);
    showToast("Failed to copy quote");
  });
}

// Toggle share options
function toggleShareOptions() {
  modalShareOptions.classList.toggle('hidden');
}

// Toggle like for a quote
function toggleLike() {
  const quoteId = `${currentQuote.text}-${currentQuote.author}`;
  
  const index = likedQuotes.findIndex(q => q.id === quoteId);
  
  if (index === -1) {
    // Add to liked quotes
    likedQuotes.push({
      id: quoteId,
      text: currentQuote.text,
      author: currentQuote.author,
      category: currentQuote.category
    });
    
    // Update like button
    modalLikeBtn.innerHTML = '<i class="fas fa-heart text-xl text-red-500"></i>';
  } else {
    // Remove from liked quotes
    likedQuotes.splice(index, 1);
    
    // Update like button
    modalLikeBtn.innerHTML = '<i class="far fa-heart text-xl"></i>';
  }
  
  // Save to localStorage
  localStorage.setItem('likedQuotes', JSON.stringify(likedQuotes));
}

// Update like button based on current quote
function updateLikeButton() {
  const quoteId = `${currentQuote.text}-${currentQuote.author}`;
  
  const isLiked = likedQuotes.some(q => q.id === quoteId);
  
  if (isLiked) {
    modalLikeBtn.innerHTML = '<i class="fas fa-heart text-xl text-red-500"></i>';
  } else {
    modalLikeBtn.innerHTML = '<i class="far fa-heart text-xl"></i>';
  }
}

// Show toast notification
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}