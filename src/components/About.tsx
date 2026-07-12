import { motion } from 'motion/react';
import { GraduationCap, Award, Brain, Code2 } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  };

  const CARDS = [
    {
      icon: GraduationCap,
      title: 'Education Focus',
      color: 'text-blue-400 border-blue-500/20',
      desc: 'Final-year Computer Science and Engineering student at Sardar Raja College of Engineering.',
    },
    {
      icon: Code2,
      title: 'Front-End Passion',
      color: 'text-purple-400 border-purple-500/20',
      desc: 'Committed to translating elegant graphic designs into responsive, optimized React interfaces.',
    },
    {
      icon: Award,
      title: 'Dual Internship Roles',
      color: 'text-indigo-400 border-indigo-500/20',
      desc: 'Completed internships specializing in Front-End Development and Generative AI integrations.',
    },
    {
      icon: Brain,
      title: 'Core Ambition',
      color: 'text-pink-400 border-pink-500/20',
      desc: 'Keen on developing intelligent, AI-powered applications using React, Vite, FastAPI, and PostgreSQL.',
    },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-[#030712]">
      {/* Background Orbs */}
      <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full bg-blue-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-72 h-72 rounded-full bg-purple-500/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-mono font-bold tracking-widest text-blue-400 uppercase mb-2"
          >
            Get to Know Me
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl font-display font-extrabold text-white"
          >
            About <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Myself</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="h-[3px] bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Narrative & Visual Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Narrative Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-6"
            id="about-narrative"
          >
            <h3 className="text-2xl font-display font-bold text-white tracking-tight">
              Bridging Elegant Design with Modern Intelligence
            </h3>
            
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
              {PERSONAL_INFO.about}
            </p>

            <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-500/5 to-purple-500/5 border border-white/5 flex items-start space-x-4">
              <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400">
                <Brain className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white">Why AI + Frontend?</h4>
                <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                  Static portfolios are in the past. Creating dynamic interfaces that utilize generative intelligence represents the future of web design, and I am actively studying this convergence.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Cards Grid */}
          <div className="lg:col-span-7">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-6"
              id="about-grid"
            >
              {CARDS.map((card, idx) => {
                const Icon = card.icon;
                return (
                  <motion.div
                    key={idx}
                    variants={itemVariants}
                    className="p-6 rounded-2xl glass-card glass-card-hover border border-white/5 flex flex-col items-start relative overflow-hidden group"
                  >
                    {/* Glowing effect behind icon on hover */}
                    <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-b from-blue-500/5 to-transparent rounded-bl-full pointer-events-none group-hover:from-blue-500/10 transition-colors" />

                    <div className={`p-3 rounded-xl bg-white/5 border ${card.color} mb-4`}>
                      <Icon className="w-5 h-5" />
                    </div>

                    <h4 className="text-base font-semibold text-white mb-2 group-hover:text-blue-400 transition-colors">
                      {card.title}
                    </h4>

                    <p className="text-xs text-gray-400 leading-relaxed">
                      {card.desc}
                    </p>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
