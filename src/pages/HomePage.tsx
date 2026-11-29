import { Link } from "react-router";
import { PROJECTS } from "../projects";

export function HomePage() {
  return (
    <section aria-labelledby="projects-heading">
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fix, minmax(240px, 1fr))",
          gap: "1rem",
        }}
      >
        {PROJECTS.map((project) => {
          return (
            <article
              key={project.slug}
              className="border border-slate-400 rounded-2xl p-10 mx-40 my-10"
            >
              <h2>{project.title}</h2>
              <p>{project.description}</p>
              <Link
                to={project.path}
                className="underline decoration-2 decoration-orange-400 hover:no-underline"
              >
                Open {project.title}
              </Link>
            </article>
          );
        })}
      </div>
    </section>
  );
}
