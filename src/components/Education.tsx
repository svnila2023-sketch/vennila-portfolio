import { motion } from 'motion/react';
import { GraduationCap, Award, BookOpen, Star } from 'lucide-react';
import { EDUCATION } from '../data';

export default function Education() {
  return (
    <section id="education" className="py-24 relative overflow-hidden bg-[#030712]">
      {/* Background gradients */}
      <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full bg-blue-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-mono font-bold tracking-widest text-blue-400 uppercase mb-2">Qualifications</p>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white">
            Academic <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Background</span>
          </h2>
          <div className="h-[3px] bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mt-4 rounded-full w-20" />
        </div>

        {/* Academic Layout */}
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="p-6 sm:p-8 rounded-3xl glass-card border border-white/5 relative overflow-hidden group"
            id="academic-card"
          >
            {/* Top right decorative background cap */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl pointer-events-none group-hover:bg-blue-500/10 transition-colors" />

            <div className="flex flex-col md:flex-row items-start gap-6 relative z-10">
              
              {/* Icon Frame */}
              <div className="p-4 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-2xl text-white shadow-lg shadow-blue-500/20">
                <GraduationCap className="w-8 h-8" />
              </div>

              {/* Text Fields */}
              <div className="space-y-4 flex-1">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                      {EDUCATION.degree}
                    </h3>
                    <span className="px-2.5 py-0.5 bg-blue-500/10 text-blue-300 border border-blue-500/20 rounded-full text-[10px] font-mono font-bold tracking-wider uppercase">
                      CSE
                    </span>
                  </div>
                  <p className="text-sm sm:text-base font-semibold text-gray-300">
                    {EDUCATION.major}
                  </p>
                </div>

                <div className="space-y-2 pt-2 border-t border-white/5">
                  <div className="flex items-center space-x-2 text-xs sm:text-sm text-gray-400">
                    <BookOpen className="w-4 h-4 text-purple-400" />
                    <span>{EDUCATION.school}</span>
                  </div>

                  <div className="flex items-center space-x-2 text-xs sm:text-sm text-gray-400">
                    <Star className="w-4 h-4 text-yellow-400 animate-pulse" />
                    <span>Current Status: <strong className="text-white font-medium">{EDUCATION.status}</strong></span>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-white/5 border border-white/5 text-xs text-gray-400 leading-relaxed mt-4">
                  Studying comprehensive algorithms, software design patterns, and database management. Deepening knowledge in human-computer interaction (HCI) and full-stack development through practical coursework and modern frameworks.
                </div>
              </div>

            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
