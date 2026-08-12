import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <nav
      className="
        fixed
        top-0
        left-0
        w-full
        z-50
        bg-slate-950/80
        backdrop-blur-md
        border-b
        border-slate-800
      "
    >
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
        {/* Logo */}
        <a
          href="#home"
          onClick={closeMenu}
          className="flex items-center gap-2"
        >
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

          <span className="text-white text-xl font-semibold">
            Sadia Nawaz
          </span>
        </a>

        {/* Desktop navigation */}
        <div className="hidden md:flex gap-8 text-slate-300 font-medium">
          <a href="#about" className="hover:text-blue-400">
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

        {/* Mobile hamburger button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="
            md:hidden
            text-white
            text-3xl
            leading-none
            p-2
          "
          aria-label="Open navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="
            md:hidden
            bg-slate-950
            border-t
            border-slate-800
            px-6
            py-5
          "
        >
          <div className="flex flex-col gap-5 text-slate-300 font-medium">
            <a
              href="#about"
              onClick={closeMenu}
              className="hover:text-blue-400"
            >
              About
            </a>

            <a
              href="#skills"
              onClick={closeMenu}
              className="hover:text-blue-400"
            >
              Skills
            </a>

            <a
              href="#projects"
              onClick={closeMenu}
              className="hover:text-blue-400"
            >
              Projects
            </a>

            <a
              href="#experience"
              onClick={closeMenu}
              className="hover:text-blue-400"
            >
              Experience
            </a>

            <a
              href="#certifications"
              onClick={closeMenu}
              className="hover:text-blue-400"
            >
              Certifications
            </a>

            <a
              href="#contact"
              onClick={closeMenu}
              className="hover:text-blue-400"
            >
              Contact
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;