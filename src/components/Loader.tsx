import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

export default function Loader() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 0.5, delay: 1.3, ease: 'easeInOut' }}
      onAnimationComplete={() => {
        // Force scroll-to-top on initial load
        window.scrollTo(0, 0);
      }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#030712]"
      id="global-loader"
    >
      <div className="relative flex flex-col items-center">
        {/* Glowing Background Glows */}
        <div className="absolute -inset-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full blur-3xl opacity-20 animate-pulse" />

        {/* Outer Rotating Ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          className="w-20 h-20 border-4 border-t-blue-500 border-r-purple-500 border-b-transparent border-l-transparent rounded-full shadow-[0_0_20px_rgba(59,130,246,0.2)]"
        />

        {/* Center Logo Icon */}
        <motion.div
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="absolute flex items-center justify-center w-12 h-12 bg-gray-900 rounded-full border border-gray-800"
        >
          <span className="text-xl font-bold font-display bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">SV</span>
        </motion.div>

        {/* Name and Loading Info */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-6 text-center"
        >
          <h2 className="text-xl font-bold font-display tracking-widest text-white uppercase">S. Vennila</h2>
          <p className="text-xs text-gray-400 tracking-wider font-mono mt-1 animate-pulse">Portfolio is loading...</p>
        </motion.div>
      </div>
    </motion.div>
  );
}
