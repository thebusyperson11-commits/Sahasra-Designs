import { motion } from 'motion/react';
import { ArrowRight, Instagram, Phone } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

export default function Hero() {
  return (
    <div className="relative pt-32 pb-20 overflow-hidden">
      {/* Decorative ornaments */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
        <svg viewBox="0 0 400 800" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <path d="M400 0C400 0 200 100 150 400C100 700 400 800 400 800" stroke="#D4AF37" strokeWidth="2" strokeDasharray="10 10" />
          <circle cx="150" cy="400" r="100" stroke="#D4AF37" strokeWidth="0.5" />
        </svg>
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8 }}
        >
          <span className="inline-block text-xs uppercase tracking-[0.5em] text-brand-gold font-bold mb-6 px-4 py-1 border border-brand-gold/30 rounded-full">
            Draping • Makeup • Hairstyling • Wedding Gifts
          </span>
          <h2 className="font-serif text-6xl md:text-8xl mb-8 leading-tight">
            Elegance in <span className="italic gold-gradient">Every Fold</span>
          </h2>
          <p className="text-lg md:text-xl text-white/70 mb-12 max-w-2xl mx-auto leading-relaxed font-light">
            We don't just drape; we craft your complete look. From professional saree draping where we make you wear the saree perfectly, to exquisite makeup, hairstyles, and curated marriage gifts.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <motion.a 
              href="#booking"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-brand-gold text-brand-black px-10 py-4 rounded-full font-bold flex items-center gap-2 group hover:bg-white transition-colors"
            >
              Book an Appointment
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </motion.a>
            
            <a 
              href={`tel:${CONTACT_INFO.phone}`}
              className="flex items-center gap-2 text-white/80 hover:text-brand-gold transition-colors font-medium border-b border-transparent hover:border-brand-gold pb-1"
            >
              <Phone className="w-4 h-4" />
              Direct Call: {CONTACT_INFO.phone}
            </a>
          </div>
        </motion.div>
      </div>

      {/* Floating features */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-32 border-t border-white/10 pt-16">
        <div className="flex flex-col items-center text-center">
            <span className="text-3xl font-serif text-brand-gold mb-2 italic">1000+</span>
            <span className="text-xs uppercase tracking-widest text-white/40">Happy Clients</span>
        </div>
        <div className="flex flex-col items-center text-center border-x border-white/5">
            <span className="text-3xl font-serif text-brand-gold mb-2 italic">15+</span>
            <span className="text-xs uppercase tracking-widest text-white/40">Draping Styles</span>
        </div>
        <div className="flex flex-col items-center text-center">
            <span className="text-3xl font-serif text-brand-gold mb-2 italic">4.9/5</span>
            <span className="text-xs uppercase tracking-widest text-white/40">Average Rating</span>
        </div>
      </div>
    </div>
  );
}
