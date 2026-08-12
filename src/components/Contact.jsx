function Contact() {
    return (
      <section
        id="contact"
        className="bg-slate-900 text-white py-24"
      >
        <div className="max-w-6xl mx-auto px-8">
  
          {/* Section Heading */}
          <h2 className="text-4xl font-bold">
            Contact
          </h2>
  
          <p className="mt-4 text-slate-400 max-w-3xl leading-7">
            I'm open to front-end development, software development,
            web development, and UI-focused opportunities.
          </p>
  
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-10">
  
            {/* Contact Information */}
            <div
              className="
                bg-slate-950
                border
                border-slate-800
                rounded-2xl
                p-7
              "
            >
              <h3 className="text-2xl font-bold">
                Let's Connect
              </h3>
  
              <p className="mt-4 text-slate-400 leading-7">
                Feel free to reach out regarding software development,
                front-end development, web projects, or professional opportunities.
              </p>
  
              <div className="mt-8 space-y-5">
  
                {/* Email */}
                <div>
                  <p className="text-sm text-slate-500">
                    Email
                  </p>
  
                  <a
                    href="mailto:saadianawaz1@gmail.com"
                    className="
                      text-blue-400
                      hover:text-blue-300
                      font-semibold
                    "
                  >
                    saadianawaz1@gmail.com
                  </a>
                </div>
  
                {/* LinkedIn */}
                <div>
                  <p className="text-sm text-slate-500">
                    LinkedIn
                  </p>
  
                  <a
                    href="https://linkedin.com/in/sadianz"
                    target="_blank"
                    rel="noreferrer"
                    className="
                      text-blue-400
                      hover:text-blue-300
                      font-semibold
                    "
                  >
                    linkedin.com/in/sadianz
                  </a>
                </div>
  
                {/* GitHub */}
                <div>
                  <p className="text-sm text-slate-500">
                    GitHub
                  </p>
  
                  <a
                    href="https://github.com/sadiaNz"
                    target="_blank"
                    rel="noreferrer"
                    className="
                      text-blue-400
                      hover:text-blue-300
                      font-semibold
                    "
                  >
                    github.com/sadiaNz
                  </a>
                </div>
  
              </div>
            </div>
  
            {/* Protected Resume Preview */}
            <div
              className="
                bg-slate-950
                border
                border-slate-800
                rounded-2xl
                p-7
              "
            >
              <h3 className="text-2xl font-bold">
                Resume
              </h3>
  
              <p className="mt-4 text-slate-400 leading-7">
                A protected preview of my software development resume is shown below.
                The full resume is available upon request.
              </p>
  
              <div
                className="
                  mt-6
                  relative
                  overflow-hidden
                  rounded-xl
                  border
                  border-slate-800
                  bg-slate-900
                "
              >
                <img
                  src="/previews/resume-preview.jpg"
                  alt="Protected resume preview"
                  draggable="false"
                  className="
                    w-full
                    h-80
                    object-cover
                    object-top
                    select-none
                    pointer-events-none
                  "
                />
  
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
  
              <p className="mt-5 text-sm text-slate-500">
                Full resume available upon request.
              </p>
  
              <a
                href="mailto:saadianawaz1@gmail.com?subject=Resume Request - Sadia Nawaz&body=Hi Sadia,%0D%0A%0D%0AI viewed your portfolio and would like to request a copy of your full resume.%0D%0A%0D%0AThank you."
                className="
                  inline-block
                  mt-5
                  bg-blue-600
                  hover:bg-blue-700
                  px-6
                  py-3
                  rounded-xl
                  font-semibold
                  transition-colors
                  duration-300
                "
              >
                Request Full Resume
              </a>
            </div>
  
          </div>
  
        </div>
      </section>
    );
  }
  
  export default Contact;