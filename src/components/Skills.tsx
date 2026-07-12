import { useState } from 'react';
import { motion } from 'motion/react';
import { Code2, Database, BrainCircuit, Wrench, Sparkles } from 'lucide-react';
import { SKILLS } from '../data';

export default function Skills() {
  const [activeTab, setActiveTab] = useState<'all' | 'frontend' | 'backend' | 'ai' | 'tools'>('all');

  const categories = [
    { id: 'all', label: 'All Skills', icon: Sparkles },
    { id: 'frontend', label: 'Frontend', icon: Code2 },
    { id: 'backend', label: 'Backend & DB', icon: Database },
    { id: 'ai', label: 'AI Innovation', icon: BrainCircuit },
    { id: 'tools', label: 'Tools', icon: Wrench },
  ];

  const filteredSkills = activeTab === 'all' 
    ? SKILLS 
    : SKILLS.filter(s => s.category === activeTab);

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-[#030712] bg-grid">
      {/* Background radial soft light */}
      <div className="absolute top-1/4 right-10 w-96 h-96 rounded-full bg-blue-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-10 w-96 h-96 rounded-full bg-purple-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-mono font-bold tracking-widest text-blue-400 uppercase mb-2">My Toolkit</p>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white">
            Technical <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Capabilities</span>
          </h2>
          <div className="h-[3px] bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mt-4 rounded-full w-20" />
        </div>

        {/* Tab Selection */}
        <div className="flex flex-wrap justify-center gap-2 mb-12" id="skills-tabs">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id as any)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-full text-xs font-medium border transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white border-transparent shadow-[0_4px_12px_rgba(59,130,246,0.25)] scale-105'
                    : 'bg-white/5 text-gray-400 border-white/5 hover:text-white hover:bg-white/10 hover:border-white/10'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Skills Display Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          id="skills-display-grid"
        >
          {filteredSkills.map((skill) => (
            <motion.div
              layout
              key={skill.name}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="p-5 rounded-2xl glass-card border border-white/5 flex flex-col justify-between group relative overflow-hidden"
            >
              {/* Top Row: Info */}
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold text-white tracking-wide group-hover:text-blue-400 transition-colors">
                  {skill.name}
                </span>
                <span className="text-xs font-mono font-medium text-gray-400">
                  {skill.level}%
                </span>
              </div>

              {/* Progress Track */}
              <div className="w-full h-2.5 bg-gray-950/80 rounded-full overflow-hidden border border-white/5 p-[1px]">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: 'easeOut' }}
                  className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]"
                />
              </div>

              {/* Small Category tag */}
              <div className="absolute right-3 top-3 opacity-0 group-hover:opacity-20 transition-opacity pointer-events-none">
                <span className="text-[9px] font-mono uppercase tracking-wider text-white">
                  {skill.category}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Quick Highlights Info Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 p-6 rounded-2xl bg-gradient-to-r from-blue-900/10 to-purple-900/10 border border-blue-500/10 flex flex-col md:flex-row items-center justify-between gap-6"
          id="skills-footer"
        >
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-blue-500/10 rounded-xl text-blue-400">
              <Sparkles className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">Continuous Innovation Study</h4>
              <p className="text-xs text-gray-400 mt-0.5 max-w-xl">
                Actively experimenting with Gemini API prompts and structuring dynamic database schemas for prompt response workflows.
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              const el = document.getElementById('project');
              if (el) {
                el.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="px-5 py-2 rounded-full text-xs font-semibold text-white bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 transition-all duration-300"
          >
            See AI Project
          </button>
        </motion.div>

      </div>
    </section>
  );
}
