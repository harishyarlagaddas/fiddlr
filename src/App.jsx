import { useEffect, useState } from "react";
import Hero from "./components/Hero.jsx";
import ProjectCard from "./components/ProjectCard.jsx";
import { PROJECTS, HOBBIES } from "./data.js";
import { getTimeOfDay } from "./timeOfDay.js";

export default function App() {
  const [now, setNow] = useState(() => new Date());

  // Refresh every minute so greeting/theme update if the tab stays open.
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    document.body.dataset.theme = getTimeOfDay(now).theme;
  }, [now]);

  return (
    <>
      <Hero now={now} />
      <main>
        <section id="projects">
          <h2>Projects</h2>
          <p className="section-sub">Things I build for fun, to learn, and to scratch my own itch.</p>
          <div className="grid">
            {PROJECTS.map((p) => <ProjectCard key={p.title} project={p} />)}
          </div>
        </section>
        <section id="hobbies">
          <h2>Hobbies</h2>
          <p className="section-sub">What I do when I'm not at the keyboard (or when I am).</p>
          <ul className="chips">
            {HOBBIES.map((h) => <li key={h}>{h}</li>)}
          </ul>
        </section>
      </main>
      <footer>
        <p>© {now.getFullYear()} Harish Yarlagadda · <a href="https://fiddlr.org">fiddlr.org</a></p>
      </footer>
    </>
  );
}
