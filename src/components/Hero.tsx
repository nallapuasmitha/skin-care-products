import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center overflow-hidden pt-20">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/seed/skincare-hero/1920/1080" 
          alt="Skincare Hero" 
          className="w-full h-full object-cover opacity-80"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-cream via-brand-cream/40 to-transparent" />
      </div>

      <div className="container mx-auto px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand-olive mb-4 block">
            The Science of Radiance
          </span>
          <h1 className="text-7xl md:text-8xl font-serif leading-[0.9] text-stone-900 mb-8">
            Nourish Your <br />
            <span className="italic text-brand-clay">Natural</span> Glow
          </h1>
          <p className="text-lg text-stone-600 mb-10 max-w-md leading-relaxed">
            Discover a curated collection of organic skincare powered by nature and refined by science. Your journey to luminous skin starts here.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <a 
              href="#shop" 
              className="bg-brand-olive text-white px-8 py-4 rounded-full font-semibold uppercase tracking-widest hover:bg-brand-clay transition-all flex items-center gap-2 group"
            >
              Shop Collection
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <button className="border border-brand-olive text-brand-olive px-8 py-4 rounded-full font-semibold uppercase tracking-widest hover:bg-brand-olive hover:text-white transition-all">
              Our Story
            </button>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-12 right-12 hidden lg:block">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="relative w-32 h-32 flex items-center justify-center"
        >
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <path
              id="circlePath"
              d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
              fill="none"
            />
            <text className="text-[10px] uppercase tracking-[0.2em] fill-brand-olive font-bold">
              <textPath xlinkHref="#circlePath">
                • 100% Organic • Cruelty Free • Vegan •
              </textPath>
            </text>
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-2 h-2 bg-brand-clay rounded-full" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
