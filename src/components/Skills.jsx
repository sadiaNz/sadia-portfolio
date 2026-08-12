import { useState, useEffect } from "react";

function Skills() {
  // Stores the title of the category that is currently open.
  // null means no category is open.
  const [openCategory, setOpenCategory] = useState(null);

  const skillCategories = [
    {
      title: "Front-End Development",
      skills: [
        "React",
        "JavaScript",
        "TypeScript",
        "HTML5",
        "CSS3",
        "Tailwind CSS",
        "Responsive Design",
        "UI/UX"
      ],
      description:
        "I use these technologies to build responsive, accessible, and user-friendly web interfaces with a strong focus on clean design and usability."
    },

    {
      title: "Programming & Software Development",
      skills: [
        "Python",
        "Java",
        "C++",
        "C#",
        "SQL",
        "Swift",
        "Kotlin"
      ],
      description:
        "I use multiple programming languages across web, mobile, academic, and software-development projects."
    },

    {
      title: "Back-End & Data",
      skills: [
        "Node.js",
        "Express.js",
        "Flask",
        "PostgreSQL",
        "MongoDB",
        "REST APIs",
        "pandas"
      ],
      description:
        "I have experience working with back-end technologies, APIs, databases, and data-processing tools that support full-stack application development."
    },

    {
      title: "Tools & Platforms",
      skills: [
        "Git",
        "GitHub",
        "Figma",
        "Jira",
        "Linux",
        "WordPress",
        "Xcode",
        "Android Studio",
        "Power BI"
      ],
      description:
        "I use these tools for version control, design, development, debugging, project organization, mobile development, and data visualization."
    },

    {
      title: "Robotics & Embedded Systems",
      skills: [
        "Arduino",
        "ESP32",
        "Sensors",
        "Circuit Design",
        "Soldering",
        "Wi-Fi Communication",
        "IoT"
      ],
      description:
        "I build interactive robotics and embedded-system projects using microcontrollers, sensors, electronics, and connected-device technologies."
    }
  ];

  // Automatically closes the open category after 30 seconds.
  useEffect(() => {
    if (openCategory === null) {
      return;
    }

    const timer = setTimeout(() => {
      setOpenCategory(null);
    }, 30000);

    // Clears the old timer when another category is clicked.
    return () => clearTimeout(timer);
  }, [openCategory]);

  // Opens or closes a category.
  function handleCategoryClick(categoryTitle) {
    if (openCategory === categoryTitle) {
      setOpenCategory(null);
    } else {
      setOpenCategory(categoryTitle);
    }
  }

  return (
    <section
      id="skills"
      className="bg-slate-950 text-white py-24"
    >
      <div className="max-w-5xl mx-auto px-8">

        {/* Section heading */}
        <h2 className="text-4xl font-bold">
          Skills
        </h2>

        <p className="mt-4 text-slate-400 max-w-3xl leading-7">
          Explore the technologies and tools I use across software
          development and technical projects.
        </p>

        {/* Skill categories */}
        <div className="mt-12 space-y-4">

          {skillCategories.map((category) => {
            // Checks whether this particular category is open.
            const isOpen = openCategory === category.title;

            return (
              <div
                key={category.title}
                className="
                  bg-slate-900
                  border
                  border-slate-800
                  rounded-2xl
                  overflow-hidden
                  hover:border-slate-700
                  transition-colors
                  duration-300
                "
              >
                {/* Clickable category heading */}
                <button
                  type="button"
                  onClick={() => handleCategoryClick(category.title)}
                  className="
                    w-full
                    flex
                    items-center
                    justify-between
                    p-6
                    text-left
                    hover:bg-slate-800
                    transition-colors
                    duration-300
                  "
                >
                  <h3 className="text-xl font-semibold">
                    {category.title}
                  </h3>

                  {/* Shows minus when open and plus when closed */}
                  <span className="text-2xl text-blue-400">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                {/* Details only appear when this category is open */}
                {isOpen && (
                  <div
                    className="
                      px-6
                      pb-6
                      border-t
                      border-slate-800
                    "
                  >
                    <p className="mt-5 text-slate-300 leading-7">
                      {category.description}
                    </p>

                    {/* Skill badges */}
                    <div className="mt-5 flex flex-wrap gap-3">
                      {category.skills.map((skill) => (
                        <span
                          key={skill}
                          className="
                            bg-slate-800
                            text-slate-200
                            px-4
                            py-2
                            rounded-lg
                            text-sm
                          "
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                    {/* Projects information */}
                    <p className="mt-6 text-sm text-slate-400">
                      Related projects, demonstrations, and additional
                      details are available in the Projects section.
                    </p>

                    <a
                      href="#projects"
                      className="
                        inline-block
                        mt-4
                        text-blue-400
                        font-semibold
                        hover:text-blue-300
                        transition-colors
                      "
                    >
                      View related projects →
                    </a>

                  </div>
                )}
              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
}

export default Skills;