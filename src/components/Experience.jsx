function Experience() {
    const experiences = [
      {
        id: 1,
        role: "Web Developer",
        company: "Home Advisor NYC",
        type: "Web Development",
  
        description:
          "Designed and developed the company website using React and JavaScript. Created responsive layouts, organized service information, improved navigation, and built a professional online presence for the home improvement business.",
  
        skills: [
          "React",
          "JavaScript",
          "Responsive Web Design",
          "UI/UX",
          "Frontend Development",
          "Website Development",
        ],
  
        website: "https://homeadvisornyc.com/",
      },
  
      {
        id: 2,
        role: "Web Scraping Intern",
        company: "Codistan",
        type: "Software & Data",
  
        description:
          "Worked with web data extraction and processing using Python and Beautiful Soup. Extracted information from websites, parsed HTML content, cleaned collected data, and transformed unstructured web information into organized and readable formats.",
  
        skills: [
          "Python",
          "Beautiful Soup",
          "Web Scraping",
          "HTML Parsing",
          "Data Extraction",
          "Data Cleaning",
        ],
  
        website: "",
      },
  
      {
        id: 3,
        role: "Robotics Teaching Assistant",
        company: "Renaissance Youth Center",
        type: "Robotics & STEM Education",
  
        description:
          "Support students through hands-on robotics, programming, and engineering activities. Assist students with coding, robotics concepts, sensors, and technology-based projects while encouraging problem-solving, creativity, and technical confidence.",
  
        skills: [
          "Robotics",
          "Arduino",
          "ESP32",
          "Sensors",
          "Programming",
          "STEM Education",
          "Student Mentoring",
        ],
  
        website: "",
      },
  
      {
        id: 4,
        role: "App Design Mentor",
        company: "CUNY",
        type: "Technology Education",
  
        description:
          "Mentored students in app design and development activities. Helped students understand application planning, interface design, problem-solving, and the process of transforming ideas into digital projects.",
  
        skills: [
          "App Design",
          "UI/UX",
          "Mentoring",
          "Problem Solving",
          "Technology Education",
        ],
  
        website: "",
      },
      {
        id: 5,
        role: "STEM Instructor",
        company: "Nexplore",
        type: "STEM & Technology Education",
      
        description:
          "Led engaging STEM and technology-based activities for students through hands-on learning. Guided students through structured lessons, supported problem-solving and creativity, and helped create an interactive learning environment.",
      
        skills: [
          "STEM Education",
          "Technology Instruction",
          "Classroom Management",
          "Hands-on Learning",
          "Student Engagement",
          "Problem Solving",
        ],
      
        website: "",
      },
    ];
  
    return (
      <section
        id="experience"
        className="bg-slate-950 text-white py-24"
      >
        <div className="max-w-7xl mx-auto px-8">
  
          {/* Section Heading */}
          <h2 className="text-4xl font-bold">
            Work Experience
          </h2>
  
          <p className="mt-4 text-slate-400 max-w-3xl leading-7">
            My professional experience combines web development,
            data extraction, robotics, STEM education, and technology
            mentoring.
          </p>
  
          {/* Experience Cards */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
  
            {experiences.map((experience) => (
              <article
                key={experience.id}
                className="
                  bg-slate-900
                  border
                  border-slate-800
                  rounded-2xl
                  p-7
                  hover:border-blue-500
                  transition-all
                  duration-300
                "
              >
  
                {/* Experience Type */}
                <p className="text-blue-400 text-sm font-semibold">
                  {experience.type}
                </p>
  
                {/* Job Title */}
                <h3 className="mt-3 text-2xl font-bold">
                  {experience.role}
                </h3>
  
                {/* Company */}
                <p className="mt-2 text-slate-300 font-semibold">
                  {experience.company}
                </p>
  
                {/* Description */}
                <p className="mt-5 text-slate-400 leading-7">
                  {experience.description}
                </p>
  
                {/* Skills */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {experience.skills.map((skill) => (
                    <span
                      key={skill}
                      className="
                        bg-slate-800
                        text-slate-300
                        px-3
                        py-1
                        rounded-lg
                        text-sm
                      "
                    >
                      {skill}
                    </span>
                  ))}
                </div>
  
                {/* Website Link */}
                {experience.website && (
                  <a
                    href={experience.website}
                    target="_blank"
                    rel="noreferrer"
                    className="
                      inline-block
                      mt-6
                      text-blue-400
                      hover:text-blue-300
                      font-semibold
                      transition-colors
                    "
                  >
                    Visit Website →
                  </a>
                )}
  
              </article>
            ))}
  
          </div>
  
        </div>
      </section>
    );
  }
  
  export default Experience;