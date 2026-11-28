import { motion } from 'motion/react';
import BarberScene from '../components/BarberScene';
import { useMousePosition } from '../hooks/useMousePosition';
import Services from '../components/Services';
import Team from '../components/Team';
import Footer from '../components/Footer';

export default function Home() {
  const mouse = useMousePosition();

  return (
    <div className="w-full">
      
      {/* 1. HERO SECTION */}
      <section className="hero-section">
        <div className="hero-3d">
          <BarberScene key="barber-scene" mouse={mouse} />
        </div>

        <div className="hero-content flex flex-col justify-center h-full">
          <div className="overflow-hidden">
            <motion.h1 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1, delay: 2, ease: [0.33, 1, 0.68, 1] }}
              className="text-7xl md:text-9xl font-display uppercase tracking-wider leading-none text-white drop-shadow-[0_0_30px_rgba(139,0,0,0.4)]"
            >
              Fade & <br /> Blade
            </motion.h1>
          </div>
          
          <div className="overflow-hidden mt-6">
            <motion.p 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              transition={{ duration: 1, delay: 2.2, ease: [0.33, 1, 0.68, 1] }}
              className="text-lg md:text-2xl text-neutral-400 max-w-md font-sans"
            >
              The ultimate grooming experience for the modern gentleman. Book your chair today.
            </motion.p>
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.5, duration: 1 }}
            className="mt-10"
          >
            <button className="px-10 py-4 bg-[#8b0000] text-white font-bold uppercase tracking-widest rounded-sm hover:bg-red-700 transition-colors shadow-[0_0_20px_rgba(139,0,0,0.5)]">
              Book an Appointment
            </button>
          </motion.div>
        </div>
      </section>

      {/* 2. SERVICES SECTION */}
      <Services />

      {/* 3. TEAM SECTION */}
      <Team />

      {/* 4. FOOTER */}
      <Footer />
      
    </div>
  );
}