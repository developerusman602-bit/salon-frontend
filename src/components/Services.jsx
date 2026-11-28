import { motion } from 'motion/react';

const services = [
  { id: 1, title: "Signature Haircut", price: "$45", desc: "Precision cut, wash, and style." },
  { id: 2, title: "Beard Sculpting", price: "$30", desc: "Hot towel shave and beard shaping." },
  { id: 3, title: "The Full Service", price: "$65", desc: "Haircut, beard, and facial treatment." },
  { id: 4, title: "Kids Cut", price: "$25", desc: "For the young gentlemen." },
];

export default function Services() {
  return (
    <section id="services" className="relative z-10 py-32 border-t border-white/10 overflow-hidden bg-transparent">
      
      {/* 1. Massive Infinite Marquee */}
      <div className="absolute top-0 left-0 w-full overflow-hidden opacity-10 pointer-events-none transform -translate-y-1/2">
        <motion.div 
          animate={{ x: ["0%", "-50%"] }} 
          transition={{ repeat: Infinity, ease: "linear", duration: 15 }}
          className="flex whitespace-nowrap"
        >
          <h1 className="text-[15vw] font-display font-bold uppercase tracking-tighter text-white pr-8">
            Fade & Blade • Fade & Blade • Fade & Blade • Fade & Blade •
          </h1>
        </motion.div>
      </div>

      <div className="max-w-5xl mx-auto px-8 relative z-10 mt-16">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-20 text-center"
        >
          <h2 className="text-xs uppercase tracking-[0.3em] text-[#8b0000] font-bold mb-4">Our Menu</h2>
          <h3 className="text-5xl md:text-7xl font-display uppercase text-white">Services</h3>
        </motion.div>

        {/* Services List */}
        <div className="flex flex-col border-t border-white/10">
          {services.map((service, index) => (
            <motion.div 
              key={service.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative border-b border-white/10 py-8 md:py-12 cursor-pointer overflow-hidden"
            >
              {/* Hover Background Effect (Red Slices Up) */}
              <div className="absolute inset-0 bg-[#8b0000] transform scale-y-0 origin-bottom group-hover:scale-y-100 transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] z-0"></div>

              <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between px-4 md:px-8 transition-transform duration-500 group-hover:translate-x-4">
                
                <div className="flex items-center gap-8 mb-4 md:mb-0">
                  <span className="text-neutral-500 font-sans text-sm group-hover:text-white/70 transition-colors">0{index + 1}</span>
                  <div>
                    <h4 className="text-2xl md:text-4xl font-display uppercase text-white group-hover:text-white transition-colors">
                      {service.title}
                    </h4>
                    <p className="text-neutral-400 font-sans text-sm mt-2 group-hover:text-white/80 transition-colors">
                      {service.desc}
                    </p>
                  </div>
                </div>

                <div className="text-2xl md:text-4xl font-display text-white group-hover:text-white transition-colors">
                  {service.price}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}