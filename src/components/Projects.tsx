import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Github, ExternalLink, Sparkles, Check, ChevronRight, Layers, Award } from 'lucide-react';
import { PROJECTS, PERSONAL_INFO } from '../data';

export default function Projects() {
  const [activeTab, setActiveTab] = useState<'overview' | 'features'>('overview');
  const project = PROJECTS[0]; // Featured Project

  // Fallback state for dashboard image
  const [imgError, setImgError] = useState(false);

  // Triggering the Live Demo click handler with a clean premium Toast or modal since it's a showcase
  const [showDemoModal, setShowDemoModal] = useState(false);

  const handleLiveDemoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setShowDemoModal(true);
  };

  return (
    <section id="project" className="py-24 relative overflow-hidden bg-[#030712] bg-grid">
      {/* Decorative glows */}
      <div className="absolute top-1/4 right-0 w-80 h-80 rounded-full bg-blue-500/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 rounded-full bg-purple-500/10 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-mono font-bold tracking-widest text-blue-400 uppercase mb-2">My Masterpiece</p>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white">
            Featured <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Project</span>
          </h2>
          <div className="h-[3px] bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mt-4 rounded-full w-20" />
        </div>

        {/* Featured Project Premium Grid Card */}
        <div className="max-w-6xl mx-auto rounded-3xl glass-card border border-white/5 overflow-hidden shadow-2xl relative" id="featured-project-container">
          
          {/* Subtle background glow highlights */}
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px] pointer-events-none animate-pulse" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* Left Column: Visual Dashboard Mockup */}
            <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-center bg-gray-950/40 border-b lg:border-b-0 lg:border-r border-white/5 relative group">
              <div className="absolute top-4 left-4 z-10 flex items-center space-x-2 px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full">
                <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                <span className="text-[10px] font-mono font-bold text-blue-300 uppercase tracking-wider">AI Integrated</span>
              </div>

              {/* Mockup Frame wrapper */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#070b14] p-2 shadow-2xl mt-4"
              >
                {/* Browser top-bar decoration */}
                <div className="flex items-center space-x-1.5 pb-2 px-2 border-b border-white/5">
                  <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                  <div className="h-4 bg-white/5 rounded px-3 text-[8px] text-gray-500 font-mono flex items-center w-40 truncate">
                    ai-proposal-engine.netlify.app
                  </div>
                </div>

                <div className="relative aspect-[16/10] bg-gray-900 rounded-lg overflow-hidden flex items-center justify-center">
                  {!imgError ? (
                    <img
                      src="/project_dashboard.jpg"
                      alt="AI Proposal & Quotation Generator Mockup"
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    /* High-fidelity CSS/SVG mockup if image not found */
                    <div className="absolute inset-0 bg-gradient-to-tr from-[#0a0f1d] to-[#1e1b4b] flex flex-col justify-between p-6">
                      <div className="flex justify-between items-center">
                        <div className="space-y-1">
                          <div className="w-16 h-2 bg-blue-500/30 rounded" />
                          <div className="w-24 h-3 bg-white/10 rounded" />
                        </div>
                        <div className="w-10 h-10 bg-white/5 rounded-full border border-white/10 flex items-center justify-center">
                          <Layers className="w-4 h-4 text-blue-400" />
                        </div>
                      </div>

                      {/* Mockup graph simulation */}
                      <div className="h-20 flex items-end gap-2 px-4 border-b border-white/5">
                        <div className="w-full bg-blue-500/20 h-10 rounded-t border-t border-blue-400" />
                        <div className="w-full bg-purple-500/20 h-16 rounded-t border-t border-purple-400" />
                        <div className="w-full bg-blue-500/20 h-12 rounded-t border-t border-blue-400" />
                        <div className="w-full bg-pink-500/20 h-14 rounded-t border-t border-pink-400" />
                      </div>

                      <div className="flex justify-between text-[10px] font-mono text-gray-400">
                        <span>Database: PostgreSQL</span>
                        <span className="text-emerald-400">● Live Connected</span>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>

              <div className="mt-6 flex justify-between items-center text-xs font-mono text-gray-400 px-2">
                <span className="flex items-center space-x-1">
                  <Layers className="w-3.5 h-3.5 text-blue-400" />
                  <span>Interactive Glassmorphism Card</span>
                </span>
                <span className="text-blue-400">Dribbble Aesthetic</span>
              </div>
            </div>

            {/* Right Column: Descriptions, Features, Actions */}
            <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
              
              <div>
                {/* Title */}
                <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-white tracking-tight mb-2">
                  {project.title}
                </h3>

                {/* Subheading */}
                <div className="flex items-center space-x-1.5 text-xs text-blue-400 font-mono font-semibold uppercase tracking-wider mb-6">
                  <Award className="w-3.5 h-3.5" />
                  <span>Capstone Internship Showcase</span>
                </div>

                {/* Tab selector */}
                <div className="flex border-b border-white/5 mb-6">
                  <button
                    onClick={() => setActiveTab('overview')}
                    className={`pb-2.5 px-4 text-xs font-semibold uppercase tracking-wider transition-all border-b-2 cursor-pointer ${
                      activeTab === 'overview'
                        ? 'border-blue-500 text-white'
                        : 'border-transparent text-gray-400 hover:text-white'
                    }`}
                  >
                    Overview
                  </button>
                  <button
                    onClick={() => setActiveTab('features')}
                    className={`pb-2.5 px-4 text-xs font-semibold uppercase tracking-wider transition-all border-b-2 cursor-pointer ${
                      activeTab === 'features'
                        ? 'border-blue-500 text-white'
                        : 'border-transparent text-gray-400 hover:text-white'
                    }`}
                  >
                    Core Features ({project.features.length})
                  </button>
                </div>

                {/* Animated content swap */}
                <div className="min-h-[160px]">
                  <AnimatePresence mode="wait">
                    {activeTab === 'overview' ? (
                      <motion.div
                        key="overview"
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        transition={{ duration: 0.2 }}
                      >
                        <p className="text-gray-400 text-sm leading-relaxed mb-6">
                          {project.description}
                        </p>

                        {/* Tech Stack Pills */}
                        <div className="flex flex-wrap gap-2">
                          {project.tech.map((tag) => (
                            <span
                              key={tag}
                              className="px-2.5 py-1 text-[10px] font-mono font-medium tracking-wide bg-white/5 border border-white/5 hover:border-blue-500/25 rounded-full text-gray-300 hover:text-white transition-colors"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="features"
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        transition={{ duration: 0.2 }}
                        className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                      >
                        {project.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center space-x-2.5 text-xs text-gray-300 leading-relaxed">
                            <div className="p-1 rounded bg-blue-500/10 text-blue-400">
                              <Check className="w-3.5 h-3.5" />
                            </div>
                            <span>{feature}</span>
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Footer Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 mt-8">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-3 text-xs font-semibold text-gray-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-full flex items-center justify-center space-x-2 transition-all duration-300 cursor-pointer"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub Repository</span>
                </a>
                <button
                  onClick={handleLiveDemoClick}
                  className="px-5 py-3 text-xs font-semibold text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 rounded-full flex items-center justify-center space-x-2 transition-all duration-300 shadow-[0_4px_12px_rgba(59,130,246,0.25)] hover:shadow-[0_4px_20px_rgba(59,130,246,0.4)] cursor-pointer"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Launch Live Demo</span>
                </button>
              </div>

            </div>

          </div>
        </div>

      </div>

      {/* Interactive Modal Toast for Demo Alert */}
      <AnimatePresence>
        {showDemoModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowDemoModal(false)}
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            />
            
            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative max-w-md w-full bg-gray-950 border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl text-center z-10"
            >
              <div className="w-12 h-12 bg-blue-500/10 text-blue-400 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-blue-500/20">
                <Sparkles className="w-6 h-6 animate-pulse" />
              </div>

              <h4 className="text-lg font-bold text-white mb-2 font-display">
                Demo Deployment Notice
              </h4>

              <p className="text-xs text-gray-400 leading-relaxed mb-6">
                Thank you for your interest! The <strong className="text-white">AI Proposal and Quotation Generator</strong> demo has private APIs linked with active cloud Gemini and PostgreSQL resources. Access can be provided directly upon scheduling a screening interview.
              </p>

              <div className="flex flex-col gap-2">
                <button
                  onClick={() => {
                    setShowDemoModal(false);
                    const el = document.getElementById('contact');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="w-full py-2.5 text-xs font-semibold text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 rounded-xl shadow-lg transition-all"
                >
                  Contact S. Vennila
                </button>
                <button
                  onClick={() => setShowDemoModal(false)}
                  className="w-full py-2.5 text-xs font-semibold text-gray-400 hover:text-white bg-white/5 rounded-xl border border-white/5"
                >
                  Close Window
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
