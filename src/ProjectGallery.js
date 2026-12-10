import React from "react";
import { Link } from "react-router-dom";

export default function ProjectGallery({ projects }) {
  if (projects.length === 0) {
    return null;
  }

  return (
    <section className="project-gallery" aria-label="Featured projects">
      {[...projects].sort((a, b) => b.year - a.year).map((project) => (
        <Link to={project.path} className="project-gallery-link" key={project.image}>
          <img className="project-gallery-image" src={project.image} alt={project.alt} />
          <span className="project-gallery-title">{project.title}</span>
        </Link>
      ))}
    </section>
  );
}
