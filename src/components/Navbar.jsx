// ======================================================
// Navbar Component
//
// This component displays the navigation menu at the top
// of the website.
// ======================================================

function Navbar() {
  return (
    // <nav> is a semantic HTML element for navigation.
    <nav
      className="
          fixed top-0 left-0 w-full
          bg-slate-950/80
          backdrop-blur-md
          border-b border-slate-800
        "
    >
      {/* Center the content and keep it from getting too wide */}
      <div
        className="
            max-w-7xl
            mx-auto
            px-4 
            sm:px-6 
            lg:px-8
            h-20
            flex
            items-center
            justify-between
          "
      >
        {/* Website logo / name */}
        {/* Logo Section */}
        <a
          href="#home"
          className="flex items-center gap-2"
        >
          {/* Initials inside a rounded box */}
          <div
            className="
            w-10
            h-10
            rounded-xl
            bg-blue-600
            text-white
            flex
            items-center
            justify-center
            font-bold
            "
          >
            SN
          </div>

          {/* Full name */}
          <span className="text-white text-xl font-semibold">
            Sadia Nawaz
          </span>
        </a>

        {/* Navigation links */}
        <div className="hidden md:flex gap-8 text-slate-300 font-medium">
          <a
            href="#about"
            className="
           hover:text-blue-400
           transition-colors
           duration-300
           "
          >
            About
          </a>
          <a href="#skills" className="hover:text-blue-400">
            Skills
          </a>

          <a href="#projects" className="hover:text-blue-400">
            Projects
          </a>

          <a href="#experience" className="hover:text-blue-400">
            Experience
          </a>

          <a href="#Certifications" className="hover:text-blue-400">
            Certifications
          </a>

          <a href="#contact" className="hover:text-blue-400">
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;