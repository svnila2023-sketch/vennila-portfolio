import Loader from './components/Loader';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Education from './components/Education';
import SoftSkills from './components/SoftSkills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#030712] text-gray-100 selection:bg-blue-600/30 selection:text-white" id="portfolio-app">
      {/* Premium Loader */}
      <Loader />

      {/* Persistent Navigation Header */}
      <Header />

      {/* Main Container */}
      <main className="relative z-10">
        {/* 1. Hero Section */}
        <Hero />

        {/* 2. About Section */}
        <About />

        {/* 3. Skills Progress Section */}
        <Skills />

        {/* 4. Timeline Experience Section */}
        <Experience />

        {/* 5. Featured Projects Section */}
        <Projects />

        {/* 6. Education Background */}
        <Education />

        {/* 7. Soft Skills Cards */}
        <SoftSkills />

        {/* 8. Interactive Form Contact Section */}
        <Contact />
      </main>

      {/* Footers & Scroll Utilities */}
      <Footer />
      <ScrollToTop />
    </div>
  );
}
