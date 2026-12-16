import { QUOTES } from "../data.js";
import { getTimeOfDay, quoteOfTheDay } from "../timeOfDay.js";

export default function Hero({ now }) {
  const { greeting, emoji } = getTimeOfDay(now);
  const quote = quoteOfTheDay(QUOTES, now);
  const date = now.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" });

  return (
    <header className="hero">
      <p className="eyebrow">{date}</p>
      <h1>
        <span aria-hidden="true">{emoji}</span> {greeting},
        <br />
        I'm <span className="name">Harish Yarlagadda</span>
      </h1>
      <figure className="quote">
        <blockquote>{"“" + quote.text + "”"}</blockquote>
        <figcaption>{quote.author}</figcaption>
      </figure>
      <nav className="jump">
        <a href="#projects">Projects</a>
        <a href="#hobbies">Hobbies</a>
      </nav>
    </header>
  );
}
