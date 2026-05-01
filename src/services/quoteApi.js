// API integration for motivational quotes
const QUOTES_API = '[api.quotable.io](https://api.quotable.io/random?tags=motivational,success)';

// Fallback quotes in case API fails
const fallbackQuotes = [
  {
    content: "The secret of getting ahead is getting started.",
    author: "Mark Twain"
  },
  {
    content: "Focus on being productive instead of busy.",
    author: "Tim Ferriss"
  },
  {
    content: "It's not about having time, it's about making time.",
    author: "Unknown"
  },
  {
    content: "Small daily improvements are the key to staggering long-term results.",
    author: "Unknown"
  },
  {
    content: "The only way to do great work is to love what you do.",
    author: "Steve Jobs"
  }
];

export const fetchMotivationalQuote = async () => {
  try {
    const response = await fetch(QUOTES_API);
    
    if (!response.ok) {
      throw new Error('API request failed');
    }
    
    const data = await response.json();
    return {
      content: data.content,
      author: data.author,
      isFromApi: true
    };
  } catch (error) {
    console.log('Using fallback quote due to API error:', error.message);
    const randomIndex = Math.floor(Math.random() * fallbackQuotes.length);
    return {
      ...fallbackQuotes[randomIndex],
      isFromApi: false
    };
  }
};
