import { motion } from 'motion/react';
import { MessageSquare, Shield, Zap, Users, Puzzle, Clock, Lightbulb, RefreshCw } from 'lucide-react';
import { SOFT_SKILLS } from '../data';

const SOFT_SKILLS_WITH_ICONS = [
  { name: 'Communication', icon: MessageSquare, desc: 'Articulating ideas clearly and listening to client goals.', color: 'from-blue-500/20 to-cyan-500/10 text-cyan-400' },
  { name: 'Leadership', icon: Shield, desc: 'Initiating projects, coordinating teams, and driving deliverables.', color: 'from-purple-500/20 to-pink-500/10 text-pink-400' },
  { name: 'Quick Learner', icon: Zap, desc: 'Rapidly absorbing new technologies, models, and libraries.', color: 'from-yellow-500/20 to-amber-500/10 text-amber-400' },
  { name: 'Teamwork', icon: Users, desc: 'Collaborating in agile sprints and supporting code peers.', color: 'from-emerald-500/20 to-teal-500/10 text-teal-400' },
  { name: 'Problem Solving', icon: Puzzle, desc: 'Deconstructing code blocks and tracing optimal solutions.', color: 'from-blue-600/20 to-indigo-600/10 text-indigo-400' },
  { name: 'Time Management', icon: Clock, desc: 'Planning timeline constraints for client milestones.', color: 'from-rose-500/20 to-red-500/10 text-rose-400' },
  { name: 'Critical Thinking', icon: Lightbulb, desc: 'Analyzing architecture tradeoffs and code refactoring.', color: 'from-orange-500/20 to-yellow-600/10 text-orange-400' },
  { name: 'Adaptability', icon: RefreshCw, desc: 'Pivoting fast to new specifications and framework updates.', color: 'from-violet-500/20 to-purple-600/10 text-violet-400' }
];

export default function SoftSkills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: 'easeOut' },
    },
  };

  return (
    <section id="soft-skills" className="py-24 relative overflow-hidden bg-[#030712] bg-grid">
      {/* Background gradients */}
      <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-purple-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-mono font-bold tracking-widest text-blue-400 uppercase mb-2">Interpersonal Strengths</p>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white">
            Soft <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Skills</span>
          </h2>
          <div className="h-[3px] bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mt-4 rounded-full w-20" />
        </div>

        {/* Soft Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          id="soft-skills-grid"
        >
          {SOFT_SKILLS_WITH_ICONS.map((skill) => {
            const Icon = skill.icon;
            return (
              <motion.div
                key={skill.name}
                variants={itemVariants}
                className="p-6 rounded-2xl glass-card glass-card-hover border border-white/5 flex flex-col items-start relative overflow-hidden group"
              >
                {/* Background glow node on hover */}
                <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${skill.color} opacity-0 group-hover:opacity-100 transition-opacity blur-2xl pointer-events-none`} />

                {/* Icon Box */}
                <div className={`p-3 rounded-xl bg-white/5 border border-white/5 ${skill.color} mb-4`}>
                  <Icon className="w-5 h-5" />
                </div>

                <h3 className="text-base font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                  {skill.name}
                </h3>

                <p className="text-xs text-gray-400 leading-relaxed">
                  {skill.desc}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
