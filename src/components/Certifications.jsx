function Certifications() {
    const certifications = [
      {
        id: 1,
        title: "Intro to iOS Development",
        issuer: "CodePath",
        description:
          "Completed CodePath's Intro to iOS Development program with Honors, building hands-on mobile applications using Swift, UIKit, and Xcode.",
        skills: ["Swift", "UIKit", "Xcode", "iOS Development"],
        preview: "/previews/codepath-ios-final-preview.jpg",
      },
  
      {
        id: 2,
        title: "Web Designing",
        issuer: "Digital's Flare",
        description:
          "Completed professional training in web design, responsive layouts, and user-focused website development.",
        skills: ["Web Design", "Responsive Design", "UI Design"],
        preview: "/previews/web-design-final-preview.jpg",
      },
  
      {
        id: 3,
        title: "Supervised Learning with scikit-learn",
        issuer: "DataCamp",
        description:
          "Completed training in supervised machine learning workflows using scikit-learn.",
        skills: ["Python", "scikit-learn", "Machine Learning"],
        preview: "/previews/scikit-learn-final-preview.jpg",
      },
  
      {
        id: 4,
        title: "Data Visualization in Power BI",
        issuer: "DataCamp",
        description:
          "Completed training focused on creating meaningful visualizations and dashboards using Power BI.",
        skills: ["Power BI", "Data Visualization", "Dashboards"],
        preview: "/previews/power-bi-final-preview.jpg",
      },
  
      {
        id: 5,
        title: "Data Manipulation with pandas",
        issuer: "DataCamp",
        description:
          "Completed hands-on training in cleaning, transforming, and analyzing data using pandas.",
        skills: [
          "Python",
          "pandas",
          "Data Cleaning",
          "Data Analysis",
        ],
        preview: "/previews/pandas-final-preview.jpg",
      },
  
      {
        id: 6,
        title: "Introduction to Deep Learning in Python",
        issuer: "DataCamp",
        description:
          "Completed introductory deep learning training in Python, covering neural-network concepts and model development.",
        skills: [
          "Python",
          "Deep Learning",
          "Neural Networks",
        ],
        preview: "/previews/deep-learning-final-preview.jpg",
      },
    ];
  
    const additionalTraining = [
      "Unsupervised Learning in Python",
      "Dimensionality Reduction in Python",
      "Exploratory Data Analysis",
      "Data Visualization with Seaborn",
      "Bayesian Data Analysis",
      "Machine Learning for Time Series Data",
      "Data Importing with Python",
      "Data Types in Python",
    ];
  
    return (
      <section
        id="Certifications"
        className="bg-slate-900 text-white py-24"
      >
        <div className="max-w-7xl mx-auto px-8">
  
          {/* Section Heading */}
          <h2 className="text-4xl font-bold">
            Certifications
          </h2>
  
          <p className="mt-4 text-slate-400 max-w-3xl leading-7">
            Selected certifications in mobile development, web design,
            machine learning, data analysis, and visualization.
          </p>
  
          {/* Main Certification Cards */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  
            {certifications.map((certificate) => (
              <article
                key={certificate.id}
                className="
                  bg-slate-950
                  border
                  border-slate-800
                  rounded-2xl
                  overflow-hidden
                  hover:border-blue-500
                  transition-all
                  duration-300
                "
              >
  
                {/* Protected Certificate Preview */}
                <div className="relative overflow-hidden bg-slate-900">
  
                  <img
                    src={certificate.preview}
                    alt={`${certificate.title} certificate preview`}
                    draggable="false"
                    className="
                      w-full
                      h-52
                      object-cover
                      select-none
                      pointer-events-none
                    "
                  />
  
                  {/* Preview Label */}
                  <div
                    className="
                      absolute
                      bottom-3
                      right-3
                      bg-black/70
                      text-white
                      text-xs
                      px-3
                      py-1
                      rounded-full
                    "
                  >
                    Preview Only
                  </div>
  
                </div>
  
                {/* Certificate Information */}
                <div className="p-6">
  
                  {/* Issuer */}
                  <p className="text-sm text-blue-400 font-semibold">
                    {certificate.issuer}
                  </p>
  
                  {/* Certificate Title */}
                  <h3 className="mt-3 text-xl font-bold">
                    {certificate.title}
                  </h3>
  
                  {/* Description */}
                  <p className="mt-4 text-slate-400 leading-7">
                    {certificate.description}
                  </p>
  
                  {/* Skills */}
                  <div className="mt-5 flex flex-wrap gap-2">
  
                    {certificate.skills.map((skill) => (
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
  
                  {/* Privacy Note */}
                  <p className="mt-6 text-xs text-slate-500">
                    Public preview only. Original certificate is not published.
                  </p>
  
                </div>
  
              </article>
            ))}
  
          </div>
  
          {/* Additional Training */}
          <div className="mt-16">
  
            <h3 className="text-2xl font-bold">
              Additional Training
            </h3>
  
            <p className="mt-3 text-slate-400 max-w-3xl leading-7">
              Additional coursework completed across data science,
              machine learning, Python, and data visualization.
            </p>
  
            {/* Additional Course Tags */}
            <div className="mt-6 flex flex-wrap gap-3">
  
              {additionalTraining.map((course) => (
                <span
                  key={course}
                  className="
                    bg-slate-800
                    border
                    border-slate-700
                    text-slate-300
                    px-4
                    py-2
                    rounded-full
                    text-sm
                    hover:border-blue-500
                    transition-colors
                  "
                >
                  ✓ {course}
                </span>
              ))}
  
            </div>
  
          </div>
  
        </div>
      </section>
    );
  }
  
  export default Certifications;