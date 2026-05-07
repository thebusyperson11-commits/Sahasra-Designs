import { CONTACT_INFO } from '../constants';
import Logo from './Logo';
import { Instagram, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-20 border-t border-white/10 mt-24">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8">
        <div className="space-y-6">
          <Logo />
          <p className="text-white/60 text-sm max-w-xs leading-relaxed">
            Professional saree draping and pleating services in Bellary. We believe that a perfectly draped saree is a work of art.
          </p>
        </div>

        <div className="space-y-6">
          <h4 className="text-xs uppercase tracking-[0.2em] text-brand-gold font-bold">Contact Info</h4>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
              <span className="text-sm text-white/80">{CONTACT_INFO.address}</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-brand-gold shrink-0" />
              <a href={`tel:${CONTACT_INFO.phone}`} className="text-sm text-white/80 hover:text-brand-gold transition-colors">
                {CONTACT_INFO.phone}
              </a>
            </li>
          </ul>
        </div>

        <div className="space-y-6">
          <h4 className="text-xs uppercase tracking-[0.2em] text-brand-gold font-bold">Follow Us</h4>
          <div className="flex gap-4">
            <a 
              href={CONTACT_INFO.instagram} 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10 hover:bg-brand-gold hover:border-brand-gold hover:text-brand-black transition-all"
            >
              <Instagram className="w-5 h-5" />
            </a>
          </div>
          <div className="pt-4 border-t border-white/5">
             <h4 className="text-xs uppercase tracking-[0.2em] text-brand-gold font-bold mb-3">Payments</h4>
             <p className="text-[10px] text-white/40 italic">
               * Please contact us directly for payment details and confirmations.
             </p>
          </div>
        </div>
      </div>

      <div className="mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-xs text-white/30">
          © {new Date().getFullYear()} Sahasra Pleats & Drapes. All rights reserved.
        </p>
        <p className="text-[10px] text-white/20 uppercase tracking-widest">
          Elegance • Tradition • Perfection
        </p>
      </div>
    </footer>
  );
}
