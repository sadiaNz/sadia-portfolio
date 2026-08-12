// ======================================================
// Import Components
//
// Think of imports as inviting different LEGO blocks
// into our main application.
// ======================================================

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";

// ======================================================
// Main App Component
//
// This is the "manager" of our website.
// It decides which components appear and in what order.
// ======================================================

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Certifications />
      <Contact />


    </>
  );
}

// Allow other files (like main.jsx) to use App
export default App;