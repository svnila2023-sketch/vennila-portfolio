import { motion } from 'motion/react';
import { Briefcase, Calendar, CheckCircle2, Building2 } from 'lucide-react';
import { EXPERIENCES } from '../data';

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-[#030712]">
      {/* Background radial effects */}
      <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full bg-purple-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute top-10 right-0 w-96 h-96 rounded-full bg-blue-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-mono font-bold tracking-widest text-blue-400 uppercase mb-2">Professional Journey</p>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white">
            Practical <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Experience</span>
          </h2>
          <div className="h-[3px] bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mt-4 rounded-full w-20" />
        </div>

        {/* Timeline Layout */}
        <div className="max-w-4xl mx-auto relative pl-6 sm:pl-8 border-l-2 border-white/5 space-y-12" id="experience-timeline">
          
          {EXPERIENCES.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="relative"
            >
              {/* Timeline Bullet Node with Glow */}
              <div className="absolute -left-[35px] sm:-left-[43px] top-1.5 w-6 h-6 rounded-full bg-gray-900 border-2 border-blue-500 flex items-center justify-center shadow-[0_0_10px_rgba(59,130,246,0.6)]">
                <Briefcase className="w-3 h-3 text-blue-400" />
              </div>

              {/* Experience Card */}
              <div className="p-6 sm:p-8 rounded-3xl glass-card border border-white/5 relative overflow-hidden group">
                {/* Glowing subtle top border gradient */}
                <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-blue-500/0 via-blue-500/50 to-purple-500/0 opacity-50 group-hover:via-blue-500 transition-all duration-500" />

                {/* Grid Header Info */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                      {exp.role}
                    </h3>
                    <div className="flex items-center space-x-2 mt-1.5 text-sm text-gray-300 font-medium">
                      <Building2 className="w-4 h-4 text-blue-400" />
                      <span>{exp.company}</span>
                    </div>
                  </div>

                  {/* Duration Tag */}
                  <div className="flex items-center space-x-2 px-3 py-1 bg-white/5 border border-white/5 rounded-full w-fit">
                    <Calendar className="w-3.5 h-3.5 text-purple-400" />
                    <span className="text-xs font-mono text-purple-300 font-medium">{exp.duration}</span>
                  </div>
                </div>

                <p className="text-sm text-gray-400 mb-6 leading-relaxed">
                  {exp.description}
                </p>

                {/* Achievements Bullet Points */}
                <ul className="space-y-3.5">
                  {exp.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start space-x-3 text-xs sm:text-sm text-gray-300 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}
