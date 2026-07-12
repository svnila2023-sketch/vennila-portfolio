import { Github, Linkedin, Mail, Heart } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

export default function Footer() {
  const handleScrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="bg-gray-950 border-t border-white/5 py-12 relative overflow-hidden" id="main-footer">
      {/* Decorative linear glow */}
      <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
        
        {/* Logo / Title */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <button 
            onClick={() => handleScrollToSection('home')}
            className="text-lg font-display font-extrabold text-white tracking-wide cursor-pointer hover:opacity-80"
          >
            S. Vennila
          </button>
          <span className="text-xs text-gray-400 font-mono mt-1">
            Front-End Developer & Generative AI Enthusiast
          </span>
        </div>

        {/* Dynamic section links */}
        <div className="flex flex-wrap justify-center gap-4 text-xs font-medium text-gray-400">
          <button onClick={() => handleScrollToSection('home')} className="hover:text-white cursor-pointer transition-colors">Home</button>
          <button onClick={() => handleScrollToSection('about')} className="hover:text-white cursor-pointer transition-colors">About</button>
          <button onClick={() => handleScrollToSection('skills')} className="hover:text-white cursor-pointer transition-colors">Skills</button>
          <button onClick={() => handleScrollToSection('experience')} className="hover:text-white cursor-pointer transition-colors">Experience</button>
          <button onClick={() => handleScrollToSection('project')} className="hover:text-white cursor-pointer transition-colors">Project</button>
          <button onClick={() => handleScrollToSection('contact')} className="hover:text-white cursor-pointer transition-colors">Contact</button>
        </div>

        {/* Social Link Badges */}
        <div className="flex items-center space-x-3">
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noreferrer"
            className="p-2 bg-white/5 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white border border-white/5 transition-all"
            aria-label="GitHub Profile"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noreferrer"
            className="p-2 bg-white/5 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white border border-white/5 transition-all"
            aria-label="LinkedIn Profile"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="p-2 bg-white/5 hover:bg-white/10 rounded-lg text-gray-400 hover:text-white border border-white/5 transition-all"
            aria-label="Send Email"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-6 mt-8 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-4">
        <div className="flex items-center space-x-1">
          <span>Built with</span>
          <Heart className="w-3.5 h-3.5 text-rose-500 animate-pulse" />
          <span>React + Vite + Tailwind CSS</span>
        </div>
        <div>
          <span>Copyright © 2026 S. Vennila. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
