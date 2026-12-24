export const ProjectInfo = ({ project, ...props }) => (
  <article
    className="info"
    {...props}
  >
    <h3 className="info-name">{project.name}</h3>
    {project.status && <p className="info-status">{project.status}</p>}
    <p className="info-description">{project.description}</p>
    <ul
      className="info-tech"
      aria-label="Technologies"
    >
      {project.tech.map((name) => (
        <li key={name}>{name}</li>
      ))}
    </ul>
    {project.links.length > 0 && (
      <p className="info-links">
        {project.links.map(({ label, url }) => (
          <a
            key={url}
            className="button"
            href={url}
            target="_blank"
            rel="noreferrer"
            aria-label={`${label}, ${project.name} (nouvel onglet)`}
          >
            {label}
          </a>
        ))}
      </p>
    )}
  </article>
)
