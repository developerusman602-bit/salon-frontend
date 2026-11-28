import { motion } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const location = useLocation();

  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, delay: 2, ease: "easeOut" }} // Delays until after the preloader
      className="fixed top-0 left-0 w-full z-50 px-8 md:px-12 py-6 flex justify-between items-center bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/5 text-white"
    >
      {/* Logo */}
      <Link to="/" className="flex items-center gap-2 cursor-pointer group">
        <div className="w-2 h-2 bg-[#8b0000] rounded-full animate-pulse group-hover:scale-150 transition-transform"></div>
        <span className="text-xl md:text-2xl font-display tracking-widest uppercase">Fade & Blade</span>
      </Link>
      
      {/* Nav Links */}
      <div className="hidden md:flex space-x-10 text-sm font-sans font-medium uppercase tracking-wider">
        
        {/* Services (Scrolls down on Home Page) */}
        <a href="/#services" className="hover:text-[#8b0000] transition-colors relative group">
          Services
          <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#8b0000] transition-all duration-300 group-hover:w-full"></span>
        </a>

        {/* About Page */}
        <Link to="/about" className={`hover:text-[#8b0000] transition-colors relative group ${location.pathname === '/about' ? 'text-[#8b0000]' : ''}`}>
          About
          <span className={`absolute -bottom-1 left-0 h-px bg-[#8b0000] transition-all duration-300 group-hover:w-full ${location.pathname === '/about' ? 'w-full' : 'w-0'}`}></span>
        </Link>

        {/* Contact Page */}
        <Link to="/contact" className={`hover:text-[#8b0000] transition-colors relative group ${location.pathname === '/contact' ? 'text-[#8b0000]' : ''}`}>
          Contact
          <span className={`absolute -bottom-1 left-0 h-px bg-[#8b0000] transition-all duration-300 group-hover:w-full ${location.pathname === '/contact' ? 'w-full' : 'w-0'}`}></span>
        </Link>
      </div>

      {/* HUD Button (Book Now) */}
      <Link 
        to="/contact" 
        className="px-6 py-2 border border-[#8b0000] bg-[#8b0000]/10 rounded-sm text-xs font-sans uppercase tracking-widest hover:bg-[#8b0000] transition-all duration-300 shadow-[0_0_15px_rgba(139,0,0,0.3)]"
      >
        Book Now
      </Link>
    </motion.nav>
  );
}