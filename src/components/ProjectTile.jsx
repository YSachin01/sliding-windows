import { Link } from "react-router-dom";
import SmartImage from "./SmartImage";

export default function ProjectTile({ project, onSelect }) {
  const content = (
    <>
      <SmartImage className="media--fill" src={project.image} alt={project.alt} />
      <span className="project-tile__shade" aria-hidden="true" />
      <span className="project-tile__caption">
        {project.sample ? <span className="pill">Sample photo</span> : null}
        <strong>{project.title}</strong>
      </span>
    </>
  );

  if (onSelect) {
    return (
      <button type="button" className="project-tile" onClick={() => onSelect(project)}>
        {content}
      </button>
    );
  }

  return (
    <Link className="project-tile" to="/projects">
      {content}
    </Link>
  );
}
