// Quote data organized by categories
const quotes = {
  love: [
    { quote: "Love is composed of a single soul inhabiting two bodies.", author: "Aristotle" },
    { quote: "The best thing to hold onto in life is each other.", author: "Audrey Hepburn" },
    { quote: "We are most alive when we're in love.", author: "John Updike" },
    { quote: "Love doesn't make the world go round. Love is what makes the ride worthwhile.", author: "Franklin P. Jones" },
    { quote: "To love and be loved is to feel the sun from both sides.", author: "David Viscott" }
  ],
  
  attitude: [
    { quote: "Attitude is a little thing that makes a big difference.", author: "Winston Churchill" },
    { quote: "Your attitude, not your aptitude, will determine your altitude.", author: "Zig Ziglar" },
    { quote: "Excellence is not a skill, it's an attitude.", author: "Ralph Marston" },
    { quote: "Our attitude toward life determines life's attitude towards us.", author: "John N. Mitchell" },
    { quote: "The greatest discovery of my generation is that a human being can alter his life by altering his attitudes.", author: "William James" }
  ],
  
  sad: [
    { quote: "The good times of today, are the sad thoughts of tomorrow.", author: "Bob Marley" },
    { quote: "Tears come from the heart and not from the brain.", author: "Leonardo da Vinci" },
    { quote: "Every man has his secret sorrows which the world knows not; and often times we call a man cold when he is only sad.", author: "Henry Wadsworth Longfellow" },
    { quote: "The word 'happy' would lose its meaning if it were not balanced by sadness.", author: "Carl Jung" },
    { quote: "Behind every cloud is another cloud.", author: "Joni Mitchell" }
  ],
  
  motivation: [
    { quote: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
    { quote: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
    { quote: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius" },
    { quote: "Success is not final, failure is not fatal: It is the courage to continue that counts.", author: "Winston Churchill" },
    { quote: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" }
  ],
  
  friendship: [
    { quote: "A friend is someone who knows all about you and still loves you.", author: "Elbert Hubbard" },
    { quote: "Friendship is born at that moment when one person says to another: 'What! You too? I thought I was the only one.'", author: "C.S. Lewis" },
    { quote: "A real friend is one who walks in when the rest of the world walks out.", author: "Walter Winchell" },
    { quote: "Friendship is the only cement that will ever hold the world together.", author: "Woodrow Wilson" },
    { quote: "True friendship comes when the silence between two people is comfortable.", author: "David Tyson" }
  ],
  
  success: [
    { quote: "Success is not the key to happiness. Happiness is the key to success. If you love what you are doing, you will be successful.", author: "Albert Schweitzer" },
    { quote: "Success usually comes to those who are too busy to be looking for it.", author: "Henry David Thoreau" },
    { quote: "Opportunities don't happen. You create them.", author: "Chris Grosser" },
    { quote: "Don't be afraid to give up the good to go for the great.", author: "John D. Rockefeller" },
    { quote: "I find that the harder I work, the more luck I seem to have.", author: "Thomas Jefferson" }
  ],
  
  life: [
    { quote: "Life is what happens when you're busy making other plans.", author: "John Lennon" },
    { quote: "The purpose of our lives is to be happy.", author: "Dalai Lama" },
    { quote: "Get busy living or get busy dying.", author: "Stephen King" },
    { quote: "You only live once, but if you do it right, once is enough.", author: "Mae West" },
    { quote: "Life is really simple, but we insist on making it complicated.", author: "Confucius" }
  ],
  
  feeling: [
    { quote: "Feelings come and go like clouds in a windy sky. Conscious breathing is my anchor.", author: "Thich Nhat Hanh" },
    { quote: "The walls we build around us to keep sadness out also keeps out the joy.", author: "Jim Rohn" },
    { quote: "The emotion that can break your heart is sometimes the very one that heals it.", author: "Nicholas Sparks" },
    { quote: "Your emotions are the slaves to your thoughts, and you are the slave to your emotions.", author: "Elizabeth Gilbert" },
    { quote: "Feelings are just visitors. Let them come and go.", author: "Mooji" }
  ]
};

// Make quotes available globally
window.quotes = quotes;

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
  module.exports = quotes;
}