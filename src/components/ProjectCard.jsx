const LABELS = { live: "Live", building: "Building", idea: "Idea" };

export default function ProjectCard({ project: p }) {
  return (
    <article className={"card" + (p.status === "idea" ? " soon" : "")}>
      <div className="icon">{p.icon}</div>
      <h3>{p.title}</h3>
      <p>{p.description}</p>
      <ul className="tags">
        {p.tags.map((t) => <li key={t}>{t}</li>)}
      </ul>
      <div className="foot">
        <span className={"badge " + p.status}>{LABELS[p.status] ?? p.status}</span>
        {p.link && (
          <a className="btn" href={p.link} target="_blank" rel="noopener noreferrer">View →</a>
        )}
      </div>
    </article>
  );
}
