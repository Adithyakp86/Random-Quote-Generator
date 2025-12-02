// DOM Elements
const darkModeToggle = document.getElementById('darkModeToggle');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const generateQuoteBtn = document.getElementById('generateQuoteBtn');
const newQuoteBtn = document.getElementById('newQuoteBtn');
const copyBtn = document.getElementById('copyBtn');
const shareBtn = document.getElementById('shareBtn');
const shareOptions = document.getElementById('shareOptions');
const likeBtn = document.getElementById('likeBtn');
const quoteText = document.getElementById('quoteText');
const quoteAuthor = document.getElementById('quoteAuthor');
const categoryTag = document.getElementById('categoryTag');
const quoteContainer = document.getElementById('quoteContainer');
const toast = document.getElementById('toast');
const whatsappShare = document.getElementById('whatsappShare');
const instagramShare = document.getElementById('instagramShare');
const twitterShare = document.getElementById('twitterShare');

// State variables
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
  generateQuoteBtn.addEventListener('click', generateRandomQuote);
  newQuoteBtn.addEventListener('click', generateRandomQuote);
  copyBtn.addEventListener('click', copyQuote);
  shareBtn.addEventListener('click', toggleShareOptions);
  likeBtn.addEventListener('click', toggleLike);

  // Initialize with a random quote
  generateRandomQuote();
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
    document.querySelector('.quote-container').classList.add('dark');
    document.querySelector('.category-tag').classList.add('dark');
    document.querySelector('.quote-author').classList.add('dark');
    const actionButtons = document.querySelectorAll('.action-btn');
    actionButtons.forEach(btn => btn.classList.add('dark'));
  } else {
    document.body.classList.remove('dark');
    darkModeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    // Update nav for light mode
    document.querySelector('nav').classList.remove('dark');
    document.querySelector('.hero').classList.remove('dark');
    document.querySelector('footer').classList.remove('dark');
    document.querySelector('.quote-container').classList.remove('dark');
    document.querySelector('.category-tag').classList.remove('dark');
    document.querySelector('.quote-author').classList.remove('dark');
    const actionButtons = document.querySelectorAll('.action-btn');
    actionButtons.forEach(btn => btn.classList.remove('dark'));
  }
}

// Toggle mobile menu
function toggleMobileMenu() {
  mobileMenu.classList.toggle('show');
}

// Generate a random quote from any category
async function generateRandomQuote() {
  try {
    // Show loading state
    quoteText.textContent = "Finding inspiration...";
    quoteAuthor.textContent = "";
    categoryTag.textContent = "Loading";
    
    // Add animation class
    quoteContainer.classList.remove('show');
    
    // Wait a bit for animation
    await new Promise(resolve => setTimeout(resolve, 300));
    
    // Check if quotes is available
    if (typeof quotes === 'undefined') {
      throw new Error('Quotes data is not available');
    }
    
    // Get a random category
    const categories = Object.keys(quotes);
    if (categories.length === 0) {
      throw new Error('No categories found');
    }
    const randomCategory = categories[Math.floor(Math.random() * categories.length)];
    
    // Get a random quote from that category
    const categoryQuotes = quotes[randomCategory];
    if (!categoryQuotes || categoryQuotes.length === 0) {
      throw new Error(`No quotes found in category: ${randomCategory}`);
    }
    const randomQuote = categoryQuotes[Math.floor(Math.random() * categoryQuotes.length)];
    
    // Set the current quote
    currentQuote = {
      text: randomQuote.quote,
      author: randomQuote.author || "Unknown",
      category: randomCategory
    };
    
    // Update UI
    updateQuoteDisplay();
    
    // Apply category color
    applyCategoryColor(randomCategory);
    
    // Check if quote is liked
    updateLikeButton();
    
    // Add animation
    quoteContainer.classList.add('show');
  } catch (error) {
    console.error("Error generating quote:", error);
    quoteText.textContent = "Oops! Something went wrong. Please try again.";
    quoteAuthor.textContent = "";
    categoryTag.textContent = "Error";
  }
}

// Update the quote display
function updateQuoteDisplay() {
  quoteText.textContent = `"${currentQuote.text}"`;
  quoteAuthor.textContent = `- ${currentQuote.author}`;
  categoryTag.textContent = capitalizeFirstLetter(currentQuote.category);
}

// Apply color based on category
function applyCategoryColor(category) {
  // Change background color of hero section based on category
  const heroSection = document.querySelector('.hero');
  if (heroSection) {
    const gradientColors = {
      love: 'linear-gradient(135deg, #ec4899, #f43f5e)',
      attitude: 'linear-gradient(135deg, #ef4444, #f97316)',
      sad: 'linear-gradient(135deg, #3b82f6, #6366f1)',
      motivation: 'linear-gradient(135deg, #10b981, #059669)',
      friendship: 'linear-gradient(135deg, #eab308, #f59e0b)',
      success: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
      life: 'linear-gradient(135deg, #6366f1, #3b82f6)',
      feeling: 'linear-gradient(135deg, #0d9488, #0f766e)'
    };
    
    // Apply gradient
    heroSection.style.background = gradientColors[category] || gradientColors.motivation;
  }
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
  shareOptions.classList.toggle('hidden');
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
    likeBtn.innerHTML = '<i class="fas fa-heart text-xl text-red-500"></i>';
  } else {
    // Remove from liked quotes
    likedQuotes.splice(index, 1);
    
    // Update like button
    likeBtn.innerHTML = '<i class="far fa-heart text-xl"></i>';
  }
  
  // Save to localStorage
  localStorage.setItem('likedQuotes', JSON.stringify(likedQuotes));
}

// Update like button based on current quote
function updateLikeButton() {
  const quoteId = `${currentQuote.text}-${currentQuote.author}`;
  
  const isLiked = likedQuotes.some(q => q.id === quoteId);
  
  if (isLiked) {
    likeBtn.innerHTML = '<i class="fas fa-heart text-xl text-red-500"></i>';
  } else {
    likeBtn.innerHTML = '<i class="far fa-heart text-xl"></i>';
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

// Fetch quotes from API as fallback
async function fetchQuotesFromAPI() {
  try {
    const response = await fetch('https://type.fit/api/quotes');
    const data = await response.json();
    
    // Transform API data to our format
    const apiQuotes = data.map(item => ({
      quote: item.text,
      author: item.author || "Unknown"
    }));
    
    return apiQuotes;
  } catch (error) {
    console.error("Error fetching quotes from API:", error);
    return [];
  }
}