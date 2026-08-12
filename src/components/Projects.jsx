import { useState } from "react";
import projects from "../data/projects";

function Projects() {
  // Stores the title of the project that is currently open
  const [openProject, setOpenProject] = useState(null);

  return (
    <section
      id="projects"
      className="bg-slate-900 text-white py-24"
    >
      <div className="max-w-7xl mx-auto px-8">

        {/* Section heading */}
        <h2 className="text-4xl font-bold">
          Featured Projects
        </h2>

        <p className="mt-4 text-slate-400 max-w-3xl">
          A collection of my web, mobile, robotics,
          academic, and design projects.
        </p>

        {/* Project cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {projects.map((project) => (
            <article
              key={project.id}
              className="
                bg-slate-950
                border
                border-slate-800
                rounded-2xl
                p-6
                hover:border-blue-500
                transition-all
                duration-300
              "
            >

              {/* Category */}
              <p className="text-sm text-blue-400 font-semibold">
                {project.category}
              </p>

              {/* Status */}
              <p className="mt-1 text-xs text-slate-400">
                {project.status}
              </p>

              {/* Project title */}
              <h3 className="mt-3 text-2xl font-bold">
                {project.title}
              </h3>

              {/* Short description */}
              <p className="mt-4 text-slate-400 leading-7">
                {project.description}
              </p>

              {/* Technologies */}
              <div className="mt-5 flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="
                      bg-slate-800
                      px-3
                      py-1
                      rounded-lg
                      text-sm
                    "
                  >
                    {technology}
                  </span>
                ))}
              </div>

              {/* Project links */}
              <div className="mt-6 flex flex-wrap gap-4">

                {/* GitHub link */}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="
                      text-blue-400
                      hover:text-blue-300
                      font-semibold
                      transition-colors
                    "
                  >
                    View on GitHub →
                  </a>
                )}

                {/* Live website link */}
                {project.liveDemo && (
                  <a
                    href={project.liveDemo}
                    target="_blank"
                    rel="noreferrer"
                    className="
                      text-emerald-400
                      hover:text-emerald-300
                      font-semibold
                      transition-colors
                    "
                  >
                    Visit Live Website →
                  </a>
                )}

              </div>

              {/* View or hide details button */}
              <button
                onClick={() =>
                  setOpenProject(
                    openProject === project.title
                      ? null
                      : project.title
                  )
                }
                className="
                  block
                  mt-5
                  w-full
                  bg-blue-600
                  hover:bg-blue-700
                  py-3
                  rounded-xl
                  font-semibold
                  transition-colors
                  duration-300
                "
              >
                {openProject === project.title
                  ? "Hide Details"
                  : "View Details"}
              </button>

              {/* Expanded project details */}
              {openProject === project.title && (
                <div
                  className="
                    mt-6
                    border-t
                    border-slate-700
                    pt-5
                  "
                >
                  <h4 className="text-lg font-semibold">
                    Project Description
                  </h4>

                  <p className="mt-3 text-slate-400 leading-7">
                    {project.description}
                  </p>

                  {/* Only show Features when the project has them */}
                  {project.features?.length > 0 && (
                    <>
                      <h4 className="mt-6 text-lg font-semibold">
                        Features
                      </h4>

                      <ul className="mt-3 space-y-2 text-slate-300">
                        {project.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex gap-2"
                          >
                            <span className="text-blue-400">
                              ✓
                            </span>

                            <span>
                              {feature}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}

                  {/* Mobile development projects */}
                  {project.mobileProjects && (
                    <div className="mt-6">

                      {/* iOS Projects */}
                      <h4 className="text-xl font-semibold">
                        iOS Projects
                      </h4>

                      <div className="mt-4 space-y-4">
                        {project.mobileProjects.ios.map((mobileProject) => (
                          <div
                            key={mobileProject.title}
                            className="
                              rounded-xl
                              border
                              border-slate-700
                              bg-slate-900
                              p-4
                            "
                          >
                            <h5 className="font-semibold text-white">
                              {mobileProject.title}
                            </h5>

                            <p className="mt-2 text-sm text-slate-400 leading-6">
                              {mobileProject.description}
                            </p>

                            {mobileProject.demo && (
                              <a
                                href={mobileProject.demo}
                                target="_blank"
                                rel="noreferrer"
                                className="
                                  mt-3
                                  inline-block
                                  text-sm
                                  font-semibold
                                  text-blue-400
                                  hover:text-blue-300
                                "
                              >
                                View Demo →
                              </a>
                            )}
                          </div>
                        ))}
                      </div>

                      {/* Android Projects */}
                      <h4 className="mt-8 text-xl font-semibold">
                        Android Projects
                      </h4>

                      <div className="mt-4 space-y-4">
                        {project.mobileProjects.android.map((mobileProject) => (
                          <div
                            key={mobileProject.title}
                            className="
                              rounded-xl
                              border
                              border-slate-700
                              bg-slate-900
                              p-4
                            "
                          >
                            <h5 className="font-semibold text-white">
                              {mobileProject.title}
                            </h5>

                            <p className="mt-2 text-sm text-slate-400 leading-6">
                              {mobileProject.description}
                            </p>

                            {mobileProject.demo && (
                              <a
                                href={mobileProject.demo}
                                target="_blank"
                                rel="noreferrer"
                                className="
                                  mt-3
                                  inline-block
                                  text-sm
                                  font-semibold
                                  text-blue-400
                                  hover:text-blue-300
                                "
                              >
                                View Demo →
                              </a>
                            )}
                          </div>
                        ))}
                      </div>

                    </div>
                  )}

                  {/* Technologies Used */}
                  <h4 className="mt-6 text-lg font-semibold">
                    Technologies Used
                  </h4>

                  <p className="mt-3 text-slate-400">
                    {project.technologies.join(", ")}
                  </p>

                  {/* Live Website also shown inside details */}
                  {project.liveDemo && (
                    <div className="mt-6">
                      <a
                        href={project.liveDemo}
                        target="_blank"
                        rel="noreferrer"
                        className="
                          inline-block
                          rounded-lg
                          bg-emerald-600
                          px-4
                          py-2
                          font-semibold
                          text-white
                          hover:bg-emerald-700
                          transition-colors
                        "
                      >
                        Visit Live Website
                      </a>
                    </div>
                  )}

                </div>
              )}

            </article>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;