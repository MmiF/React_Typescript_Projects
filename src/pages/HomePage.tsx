import { Link } from "react-router";
import { PROJECTS } from "../projects";

export function HomePage() {
  return (
    <section aria-labelledby="projects-heading">
      <div className="grid grid-cols-[repeat(auto-fit, minmax(240px, 1fr))] gap-5">
        {PROJECTS.map((project) => {
          return (
            <article
              key={project.slug}
              className="border border-slate-400 rounded-2xl p-5 mx-40 nth-of-type-[1]:mt-5"
            >
              <h2 className="text-5xl">{project.title}</h2>
              <p className="my-4">{project.description}</p>
              <Link
                to={project.path}
                className="relative after:absolute after:bg-orange-500 after after:h-0.5 after:content-[''] after:w-full after:bottom-0 mt-4 hover:text-orange-200 inline-block hover:after:w-0 after:transition-all after:left-0 py-2 font-bold"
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
