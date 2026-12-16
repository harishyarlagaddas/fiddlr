// ✏️ Edit this file to add projects, hobbies and quotes.

// status: "live" | "building" | "idea"
// link: leave "" if there's nothing to link to yet.
export const PROJECTS = [
  {
    icon: "📰",
    title: "News Aggregator",
    description:
      "An AI news pipeline: pulls business and tech stories from RSS feeds and APIs, removes duplicates with embeddings, ranks them, and has a multi-agent crew write a daily briefing of the top 10 stories, emailed to me every morning.",
    tags: ["Python", "CrewAI", "LangGraph", "Amazon Bedrock", "AWS", "Terraform"],
    status: "live",
    link: "https://github.com/harishyarlagaddas/news-aggregator-ai"
  },
  {
    icon: "🧪",
    title: "Next Experiment",
    description: "The next pet project lands here. Copy a block in src/data.js to add it.",
    tags: ["Coming soon"],
    status: "idea",
    link: ""
  }
];

export const HOBBIES = [
  "💻 Tinkering with code",
  "🤖 Playing with AI",
  "📚 Reading",
  "🎵 Music"
  // add your own…
];

export const QUOTES = [
  { text: "The best way to predict the future is to invent it.", author: "Alan Kay" },
  { text: "Well begun is half done.", author: "Aristotle" },
  { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
  { text: "What we think, we become.", author: "Buddha" },
  { text: "It always seems impossible until it's done.", author: "Nelson Mandela" },
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { text: "Whether you think you can, or you think you can't, you're right.", author: "Henry Ford" },
  { text: "Simplicity is the ultimate sophistication.", author: "Leonardo da Vinci" },
  { text: "A journey of a thousand miles begins with a single step.", author: "Lao Tzu" },
  { text: "Make it work, make it right, make it fast.", author: "Kent Beck" }
];
