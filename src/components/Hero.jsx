function Hero() {
  return (
    <section
      id="home"
      className="bg-slate-950 text-white"
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-32 overflow-hidden">

        {/* Main professional focus */}
        <p className="text-blue-400 font-semibold uppercase tracking-widest text-sm sm:text-base">
          Front-End Developer • Software Developer • UI/UX
        </p>

        {/* Main heading */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mt-6 leading-tight wrap-break-word max-w-full">
          Building modern digital experiences
          <br />
          through thoughtful software development.
        </h1>

        {/* Short introduction */}
        <p className="mt-8 text-base sm:text-lg lg:text-xl text-slate-300 max-w-full sm:max-w-3xl leading-8 break-words">
          Computer Science graduate focused on front-end development,
          responsive web applications, software development, and
          user-friendly digital experiences.
        </p>

        {/* Action buttons */}
        <div className="mt-10 flex flex-col sm:flex-row gap-4">

          {/* Scrolls directly to Projects */}
          <a
          href="#projects"
          className="
            w-full
            sm:w-auto
            text-center
            bg-blue-600
            hover:bg-blue-700
            px-6
            py-3
            rounded-xl
            font-semibold
          "
           >
          View My Work
        </a>

          {/* Scrolls to Contact / Resume section */}
          <a
            href="#contact"
            className="
              border
              border-slate-500
              px-6
              py-3
              rounded-xl
              font-semibold
              hover:bg-slate-800
              transition-colors
              duration-300
            "
          >
            Request Resume
          </a>

        </div>

      </div>
    </section>
  );
}

export default Hero;