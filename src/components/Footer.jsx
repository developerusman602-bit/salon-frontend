import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export default function Footer() {
  // Split the text for a staggered animation
  const text = "LOOK SHARP".split("");

  return (
    <footer className="relative z-10 bg-[#020202] pt-32 pb-12 px-8 md:px-24 border-t border-white/10 overflow-hidden">
      
      <div className="max-w-7xl mx-auto flex flex-col items-center justify-center text-center">
        
        {/* Massive Animated Text */}
        <div className="flex flex-wrap justify-center overflow-hidden mb-12">
          {text.map((char, index) => (
            <motion.span
              key={index}
              initial={{ y: "100%", opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.05, ease: [0.33, 1, 0.68, 1] }}
              className="text-[15vw] font-display font-bold uppercase tracking-tighter leading-none text-white inline-block"
            >
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}
        </div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <Link 
            to="/contact"
            className="group relative inline-flex items-center justify-center px-12 py-6 bg-[#8b0000] text-white font-bold uppercase tracking-widest text-lg rounded-sm overflow-hidden"
          >
            <span className="relative z-10 group-hover:text-black transition-colors duration-300">Book Your Chair</span>
            {/* Hover Effect */}
            <div className="absolute inset-0 bg-white transform scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 ease-out z-0"></div>
          </Link>
        </motion.div>

        {/* Bottom Links */}
        <div className="mt-32 w-full flex flex-col md:flex-row justify-between items-center text-xs text-neutral-500 uppercase tracking-widest border-t border-white/10 pt-8 font-sans">
          <p>© {new Date().getFullYear()} Fade & Blade. All rights reserved.</p>
          
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-[#8b0000] transition-colors">Instagram</a>
            <a href="#" className="hover:text-[#8b0000] transition-colors">TikTok</a>
            <a href="#" className="hover:text-[#8b0000] transition-colors">Twitter</a>
          </div>
        </div>

      </div>
    </footer>
  );
}