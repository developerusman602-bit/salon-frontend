import { useState } from 'react';
import { motion } from 'motion/react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', service: 'Signature Haircut' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setTimeout(() => setIsSubmitted(true), 1000);
  };

  return (
    // The gradient background will show through automatically
    <div className="relative w-full min-h-screen flex items-center justify-center py-32 px-8">
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-16">
        
        {/* Left Side: Info */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col justify-center"
        >
          <h1 className="text-6xl md:text-8xl font-display font-bold uppercase tracking-tighter leading-none mb-8">
            Book <br />
            <span className="text-[#8b0000]">Your Chair.</span>
          </h1>
          <p className="text-neutral-400 text-lg max-w-md mb-12 font-sans">
            Walk-ins are welcome, but appointments guarantee your spot. Reserve your time and experience the Fade & Blade standard.
          </p>

          <div className="space-y-6 text-neutral-300 font-sans">
            <div>
              <p className="text-[#8b0000] text-xs uppercase tracking-widest mb-1">Location</p>
              <p className="text-lg">123 Barber Street, Downtown District</p>
            </div>
            <div>
              <p className="text-[#8b0000] text-xs uppercase tracking-widest mb-1">Hours</p>
              <p className="text-lg">Mon - Sat: 9:00 AM - 8:00 PM</p>
            </div>
            <div>
              <p className="text-[#8b0000] text-xs uppercase tracking-widest mb-1">Direct Line</p>
              <p className="text-lg">+1 (555) 123-4567</p>
            </div>
          </div>
        </motion.div>

        {/* Right Side: Form (Glassmorphism) */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-white/5 border border-white/10 p-8 md:p-12 rounded-sm shadow-2xl backdrop-blur-md"
        >
          {isSubmitted ? (
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="h-full flex flex-col items-center justify-center text-center py-20"
            >
              <div className="w-20 h-20 bg-[#8b0000]/20 text-[#8b0000] rounded-full flex items-center justify-center mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
              </div>
              <h3 className="text-3xl font-display uppercase mb-4 text-white">Chair Reserved</h3>
              <p className="text-neutral-400 font-sans">We'll see you soon. Check your email for confirmation.</p>
              <button onClick={() => setIsSubmitted(false)} className="mt-8 text-sm uppercase tracking-widest text-[#8b0000] hover:text-white transition-colors font-bold">
                Book another
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6 font-sans">
              <div>
                <label className="block text-xs uppercase tracking-widest text-neutral-400 mb-2">Name</label>
                <input 
                  type="text" required
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:outline-none focus:border-[#8b0000] transition-colors"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-neutral-400 mb-2">Email</label>
                <input 
                  type="email" required
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:outline-none focus:border-[#8b0000] transition-colors"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-neutral-400 mb-2">Service</label>
                <select 
                  onChange={(e) => setFormData({...formData, service: e.target.value})}
                  className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:outline-none focus:border-[#8b0000] transition-colors appearance-none"
                >
                  <option className="bg-[#050505]">Signature Haircut</option>
                  <option className="bg-[#050505]">Beard Sculpting</option>
                  <option className="bg-[#050505]">The Full Service</option>
                </select>
              </div>
              <button 
                type="submit" 
                className="w-full py-4 bg-[#8b0000] text-white font-bold uppercase tracking-widest hover:bg-red-700 transition-colors duration-300 mt-4"
              >
                Confirm Booking
              </button>
            </form>
          )}
        </motion.div>

      </div>
    </div>
  );
}