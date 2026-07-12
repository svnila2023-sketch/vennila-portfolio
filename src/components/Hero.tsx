import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, FileText, Sparkles, Terminal, Code2, Database, Shield } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

export default function Hero() {
  const [imgError, setImgError] = useState(false);

  // Smooth scroll handler
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // Helper to handle Resume trigger
  const handleDownloadResume = () => {
    // Generate a simple professional text resume download
    const resumeText = `
=========================================
S. VENNILA - FRONT-END DEVELOPER RESUME
=========================================
Email: ${PERSONAL_INFO.email}
Phone: ${PERSONAL_INFO.phone}
LinkedIn: ${PERSONAL_INFO.linkedin}
GitHub: ${PERSONAL_INFO.github}

SUMMARY:
Final-year Computer Science and Engineering student at Sardar Raja College of Engineering.
Passionate about Front-End Development, building clean, highly responsive, and user-friendly user interfaces.
Interested in building AI-powered web applications using React, Vite, FastAPI, PostgreSQL, and Generative AI.

EDUCATION:
- Bachelor of Engineering (B.E.), Computer Science and Engineering
  Sardar Raja College of Engineering | Final Year

EXPERIENCE:
- Generative AI Intern (15 Days)
  Developed an AI-powered Proposal and Quotation Generator using Generative AI concepts,
  integrating the Gemini API with a React/FastAPI stack.
- Frontend Development Intern (15 Days)
  Qbatsclay | Worked on responsive UI layouts using React, Vite, Tailwind CSS, and frontend best practices.

TECHNICAL SKILLS:
- Frontend: React.js, Vite, HTML5, CSS3, JavaScript, Tailwind CSS, Bootstrap, Responsive Design
- Backend & Databases: Python, FastAPI, PostgreSQL, REST APIs, Axios
- Artificial Intelligence: Generative AI, Gemini API Integration
- Version Control: Git, GitHub

SOFT SKILLS:
Communication, Leadership, Quick Learner, Teamwork, Problem Solving, Time Management, Critical Thinking, Adaptability

=========================================
Generated via Portfolio | Copyright © 2026 S. Vennila
=========================================
    `;
    const blob = new Blob([resumeText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'SVennila_Frontend_Developer_Resume.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-20 overflow-hidden bg-[#030712] bg-grid"
    >
      {/* Decorative Blur Spheres */}
      <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-blue-600/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-purple-600/10 blur-[100px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/3 w-80 h-80 rounded-full bg-indigo-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
        
        {/* Left Side: Content */}
        <div className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left order-2 lg:order-1">
          {/* Tagline Pill */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 px-3.5 py-1.5 rounded-full w-fit mx-auto lg:mx-0 mb-6"
          >
            <Sparkles className="w-4 h-4 text-blue-400 animate-pulse" />
            <span className="text-[11px] font-mono font-medium tracking-wider text-blue-300 uppercase">
              Available for Internships & Junior Roles
            </span>
          </motion.div>

          {/* Intro Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-gray-400 font-mono text-xs md:text-sm tracking-widest uppercase mb-2"
          >
            Hello, I am
          </motion.h2>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold tracking-tight text-white mb-4"
          >
            <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500 bg-clip-text text-transparent">
              {PERSONAL_INFO.name}
            </span>
          </motion.h1>

          {/* Role */}
          <motion.h3
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-xl sm:text-2xl font-semibold text-gray-200 mb-6 flex items-center justify-center lg:justify-start"
          >
            <span className="relative inline-block">
              {PERSONAL_INFO.role}
              <span className="absolute left-0 bottom-1 w-full h-[3px] bg-blue-500/30 -z-10 rounded-sm" />
            </span>
          </motion.h3>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-gray-400 text-sm sm:text-base max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed"
          >
            {PERSONAL_INFO.tagline} Focused on crafting high-performance, beautiful glassmorphism interfaces and exploring generative artificial intelligence.
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            id="hero-actions"
          >
            <button
              onClick={scrollToContact}
              className="w-full sm:w-auto px-6 py-3 text-xs font-semibold text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 rounded-full transition-all duration-300 shadow-[0_4px_15px_rgba(59,130,246,0.3)] hover:shadow-[0_4px_25px_rgba(59,130,246,0.5)] flex items-center justify-center space-x-2 cursor-pointer group"
            >
              <span>Contact Me</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={handleDownloadResume}
              className="w-full sm:w-auto px-6 py-3 text-xs font-semibold text-gray-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-full transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              <span>Download Resume</span>
            </button>
          </motion.div>
        </div>

        {/* Right Side: Profile Photo & Animated Dev Elements */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center order-1 lg:order-2 relative">
          
          {/* Animated Glow Background behind Photo */}
          <div className="absolute w-64 h-64 sm:w-72 sm:h-72 bg-gradient-to-tr from-blue-600/35 to-purple-600/35 rounded-full blur-[35px] animate-pulse pointer-events-none" />

          {/* Glassmorphism Profile Frame & Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 100, damping: 20, delay: 0.3 }}
            className="relative w-60 h-60 sm:w-68 sm:h-68 rounded-full p-2.5 bg-white/5 backdrop-blur-md border border-white/10 shadow-2xl group cursor-pointer overflow-hidden flex items-center justify-center"
            id="profile-frame"
          >
            <motion.div 
              className="w-full h-full rounded-full overflow-hidden border-2 border-blue-500/20 relative"
              whileHover={{ scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 300, damping: 15 }}
            >
              {!imgError ? (
                <img
                  src="/vennila.jpeg"
                  alt="S. Vennila Profile"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover transition-all duration-500 group-hover:brightness-110"
                />
              ) : (
                /* Sleek Custom Avatar Placeholder if image fails to load */
                <div className="w-full h-full bg-gradient-to-b from-blue-950 to-purple-950 flex flex-col items-center justify-center text-white p-4">
                  <div className="relative">
                    <div className="absolute -inset-1.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-md opacity-75 animate-pulse" />
                    <div className="relative w-16 h-16 bg-gray-900 rounded-full flex items-center justify-center border border-white/10">
                      <span className="text-2xl font-extrabold font-display bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                        SV
                      </span>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-blue-400 mt-4 tracking-wider uppercase font-semibold">
                    Front-End Developer
                  </span>
                </div>
              )}
            </motion.div>
          </motion.div>

          {/* Floating Technology Orbits & Code Nodes (Animated Developer Illustration) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="absolute inset-0 pointer-events-none"
            id="developer-illustration"
          >
            {/* Float 1: Terminal Glass Node */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-4 left-6 md:left-2 p-2.5 rounded-xl glass-card border border-white/10 shadow-lg flex items-center space-x-2 text-[10px] font-mono text-blue-300"
            >
              <Terminal className="w-3.5 h-3.5 text-blue-400" />
              <span>const dev = 'Vennila'</span>
            </motion.div>

            {/* Float 2: Code block glass Node */}
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              className="absolute bottom-6 right-6 md:right-2 p-2.5 rounded-xl glass-card border border-white/10 shadow-lg flex items-center space-x-2 text-[10px] font-mono text-purple-300"
            >
              <Code2 className="w-3.5 h-3.5 text-purple-400" />
              <span>{"<React.Component />"}</span>
            </motion.div>

            {/* Float 3: Database badge */}
            <motion.div
              animate={{ x: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute bottom-2 left-10 p-2 rounded-xl glass-card border border-white/5 shadow-md flex items-center space-x-1.5 text-[9px] font-mono text-gray-400"
            >
              <Database className="w-3 h-3 text-indigo-400" />
              <span>PostgreSQL</span>
            </motion.div>

            {/* Float 4: AI sparkles */}
            <motion.div
              animate={{ scale: [0.9, 1.1, 0.9] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-10 right-10 p-2 rounded-xl glass-card border border-white/5 shadow-md flex items-center space-x-1.5 text-[9px] font-mono text-yellow-300"
            >
              <Sparkles className="w-3 h-3 text-yellow-400" />
              <span>Generative AI</span>
            </motion.div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
