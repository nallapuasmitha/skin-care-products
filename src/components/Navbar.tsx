import { ShoppingBag, Search, User, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface NavbarProps {
  cartCount: number;
  onCartClick: () => void;
  onConsultantClick: () => void;
}

export default function Navbar({ cartCount, onCartClick, onConsultantClick }: NavbarProps) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex items-center justify-between glass">
      <div className="flex items-center gap-8">
        <a href="/" className="text-2xl font-serif font-bold tracking-tighter text-brand-olive">
          LUMINA SKIN
        </a>
        <div className="hidden md:flex items-center gap-6 text-sm font-medium uppercase tracking-widest text-stone-600">
          <a href="#shop" className="hover:text-brand-olive transition-colors">Shop</a>
          <a href="#about" className="hover:text-brand-olive transition-colors">About</a>
          <a href="#contact" className="hover:text-brand-olive transition-colors">Contact</a>
        </div>
      </div>

      <div className="flex items-center gap-5">
        <button 
          onClick={onConsultantClick}
          className="flex items-center gap-2 bg-brand-olive text-white px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-widest hover:bg-brand-clay transition-all shadow-lg shadow-brand-olive/20"
        >
          <Sparkles size={14} />
          AI Consultant
        </button>
        
        <div className="flex items-center gap-4 text-stone-600">
          <button className="hover:text-brand-olive transition-colors">
            <Search size={20} />
          </button>
          <button className="hover:text-brand-olive transition-colors">
            <User size={20} />
          </button>
          <button 
            onClick={onCartClick}
            className="relative hover:text-brand-olive transition-colors"
          >
            <ShoppingBag size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-brand-clay text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
}
