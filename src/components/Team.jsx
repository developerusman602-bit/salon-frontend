import { motion } from 'motion/react';

const team = [
  { 
    name: "Marcus", 
    role: "Master Barber", 
    img: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=800&auto=format&fit=crop" 
  },
  { 
    name: "David", 
    role: "Style Specialist", 
    img: "https://images.unsplash.com/photo-1618077360395-f3068be8e001?q=80&w=800&auto=format&fit=crop" 
  },
  { 
    name: "Elias", 
    role: "Beard Expert", 
    img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=800&auto=format&fit=crop" 
  },
];

export default function Team() {
  return (
    <section id="team" className="relative z-10 py-32 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-8">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-16 text-center"
        >
          <h2 className="text-xs uppercase tracking-[0.3em] text-[#8b0000] font-bold mb-4">The Crew</h2>
          <h3 className="text-5xl md:text-7xl font-display uppercase text-white">Master Barbers</h3>
        </motion.div>

        {/* Barbers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {team.map((member, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group relative h-[500px] overflow-hidden rounded-sm cursor-pointer border border-white/10"
            >
              {/* Image */}
              <img 
                src={member.img} 
                alt={member.name}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700 ease-[cubic-bezier(0.19,1,0.22,1)]" 
              />
              
              {/* Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>

              {/* Text Content */}
              <div className="absolute bottom-8 left-8 right-8">
                <h4 className="text-3xl font-display uppercase text-white mb-1">{member.name}</h4>
                <p className="text-[#8b0000] font-sans text-sm uppercase tracking-widest font-bold">{member.role}</p>
                
                {/* Sliding Button */}
                <div className="overflow-hidden mt-4 h-0 group-hover:h-12 transition-all duration-500 ease-out">
                  <button className="w-full py-3 bg-[#8b0000] text-white text-xs font-bold uppercase tracking-widest hover:bg-red-700 transition-colors">
                    Book with {member.name}
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}