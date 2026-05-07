import { motion } from 'motion/react';
import { GALLERY_ITEMS } from '../constants';

export default function Gallery() {
  return (
    <div id="gallery" className="py-24">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <h2 className="font-serif text-5xl mb-4">Our Services</h2>
          <p className="text-white/60 max-w-md">We offer a complete suite of services including expert draping, makeup, hairstyles, and curated wedding gifts.</p>
        </div>
        <div className="flex flex-wrap gap-4">
          <span className="text-xs uppercase tracking-widest text-brand-gold font-semibold border-b border-brand-gold pb-1 cursor-pointer">All Services</span>
          <span className="text-xs uppercase tracking-widest text-white/40 font-semibold cursor-pointer hover:text-white transition-colors">Draping</span>
          <span className="text-xs uppercase tracking-widest text-white/40 font-semibold cursor-pointer hover:text-white transition-colors">Makeup & Hair</span>
          <span className="text-xs uppercase tracking-widest text-white/40 font-semibold cursor-pointer hover:text-white transition-colors">Gifts</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
        {GALLERY_ITEMS.map((item, index) => (
          <motion.div 
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="group relative overflow-hidden rounded-3xl bg-brand-surface aspect-[4/3] cursor-pointer"
          >
            <img 
              src={item.imageUrl} 
              alt={item.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent opacity-80" />
            <div className="absolute bottom-0 left-0 p-8 w-full">
              <span className="text-[10px] uppercase tracking-[0.3em] text-brand-gold font-bold mb-2 block">
                {item.category}
              </span>
              <h3 className="font-serif text-2xl mb-2 group-hover:text-brand-gold transition-colors">{item.title}</h3>
              <p className="text-sm text-white/60 line-clamp-2 max-w-sm">{item.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
