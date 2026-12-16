// Greeting + colour theme by local time of day.
export function getTimeOfDay(date = new Date()) {
  const h = date.getHours();
  if (h >= 5 && h < 12) return { greeting: "Good Morning", emoji: "☀️", theme: "morning" };
  if (h >= 12 && h < 17) return { greeting: "Good Afternoon", emoji: "🌤️", theme: "afternoon" };
  if (h >= 17 && h < 21) return { greeting: "Good Evening", emoji: "🌇", theme: "evening" };
  return { greeting: "Good Evening", emoji: "🌙", theme: "night" };
}

// One quote per day: stable all day, changes tomorrow.
export function quoteOfTheDay(quotes, date = new Date()) {
  const day = Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000);
  return quotes[day % quotes.length];
}
