import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../constants';

export default function Testimonials() {
  return (
    <div id="testimonials" className="py-24 bg-brand-surface/30 -mx-4 px-4 sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <Quote className="mx-auto text-brand-gold/20 w-12 h-12 mb-6" />
          <h2 className="font-serif text-4xl mb-4">Client Stories</h2>
          <p className="text-white/60">Trust from our wonderful clients across Bellary.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial, index) => (
            <motion.div 
              key={testimonial.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-brand-surface p-8 rounded-2xl border border-white/5 flex flex-col justify-between"
            >
              <div>
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-3 h-3 ${i < testimonial.rating ? 'text-brand-gold fill-brand-gold' : 'text-white/20'}`} />
                  ))}
                </div>
                <p className="text-white/80 italic leading-relaxed text-sm mb-6">
                  "{testimonial.text}"
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-brand-gold/10 flex items-center justify-center text-xs font-bold text-brand-gold">
                  {testimonial.name[0]}
                </div>
                <span className="text-sm font-medium">{testimonial.name}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
