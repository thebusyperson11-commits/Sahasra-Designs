import { motion } from 'motion/react';

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      {/* Lady Silhouette SVG Icon (Simplified representation of the logo) */}
      <div className="relative w-12 h-20 flex-shrink-0">
        <svg viewBox="0 0 100 160" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <path 
            d="M50 10C55 10 60 15 60 22C60 29 55 35 50 35C45 35 40 29 40 22C40 15 45 10 50 10Z" 
            fill="url(#goldGrad)" 
          />
          <path 
            d="M50 40C40 40 30 50 25 65C20 80 20 100 25 120C30 140 40 150 50 150C65 150 75 130 75 100C75 70 65 40 50 40Z" 
            fill="none" 
            stroke="url(#goldGrad)" 
            strokeWidth="4" 
          />
          <path 
            d="M25 65C35 70 45 85 45 100C45 120 35 140 30 150" 
            stroke="url(#goldGrad)" 
            strokeWidth="3" 
            strokeLinecap="round" 
          />
          <path 
            d="M75 60C65 65 55 80 55 100C55 125 65 145 70 150" 
            stroke="url(#goldGrad)" 
            strokeWidth="2" 
            strokeLinecap="round" 
          />
          <defs>
            <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#D4AF37" />
              <stop offset="50%" stopColor="#F1D592" />
              <stop offset="100%" stopColor="#C5A028" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      
      <div className="flex flex-col">
        <h1 className="font-serif text-3xl font-bold tracking-tight text-white leading-none">
          Sahasra
        </h1>
        <p className="text-[10px] tracking-[0.2em] font-sans font-medium text-brand-gold uppercase mt-1">
          Pleats & Drapes
        </p>
        <p className="text-[11px] font-serif italic text-brand-gold-muted/80 mt-0.5">
          Elegance in Every Fold
        </p>
      </div>
    </div>
  );
}
