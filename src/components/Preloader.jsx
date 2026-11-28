import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function Preloader() {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Simulate loading progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsLoading(false), 500); // Small delay after 100%
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 5; // Random jumps in progress
      });
    }, 200);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="preloader"
          exit={{ y: "-100%", transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }} // Slides up like a garage door
          className="fixed inset-0 z-[200] bg-[#050505] flex flex-col justify-center items-center pointer-events-none"
        >
          {/* Scissors Animation */}
          <motion.div 
            animate={{ rotate: [0, -20, 0, -20, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="mb-8 text-[#8b0000]"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="6" cy="6" r="3"></circle>
              <circle cx="6" cy="18" r="3"></circle>
              <line x1="20" y1="4" x2="8.12" y2="15.88"></line>
              <line x1="14.47" y1="14.48" x2="20" y2="20"></line>
              <line x1="8.12" y1="8.12" x2="12" y2="12"></line>
            </svg>
          </motion.div>

          {/* Text */}
          <div className="overflow-hidden mb-4">
            <motion.h2 
              initial={{ y: 50 }}
              animate={{ y: 0 }}
              className="text-2xl font-display uppercase tracking-[0.3em] text-white"
            >
              Initializing Experience
            </motion.h2>
          </div>

          {/* Progress Bar */}
          <div className="w-64 h-1 bg-white/10 mt-4 relative overflow-hidden">
            <motion.div 
              className="absolute top-0 left-0 h-full bg-[#8b0000]"
              style={{ width: `${Math.min(progress, 100)}%` }}
            />
          </div>

          <div className="mt-4 text-xs font-sans text-neutral-500 tracking-widest">
            {Math.min(progress, 100)}%
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}