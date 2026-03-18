import { Instagram, Twitter, Facebook, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-400 py-20 px-8">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div className="space-y-6">
          <h2 className="text-2xl font-serif font-bold tracking-tighter text-white">LUMINA SKIN</h2>
          <p className="text-sm leading-relaxed max-w-xs">
            Crafting the future of skincare with organic ingredients and AI-driven personalization. Your skin, our science.
          </p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-brand-clay transition-colors"><Instagram size={20} /></a>
            <a href="#" className="hover:text-brand-clay transition-colors"><Twitter size={20} /></a>
            <a href="#" className="hover:text-brand-clay transition-colors"><Facebook size={20} /></a>
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-white font-serif text-lg">Shop</h3>
          <ul className="space-y-3 text-sm">
            <li><a href="#" className="hover:text-white transition-colors">Cleansers</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Serums</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Moisturizers</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Sunscreen</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Treatments</a></li>
          </ul>
        </div>

        <div className="space-y-6">
          <h3 className="text-white font-serif text-lg">Support</h3>
          <ul className="space-y-3 text-sm">
            <li><a href="#" className="hover:text-white transition-colors">Shipping & Returns</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
            <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
          </ul>
        </div>

        <div className="space-y-6">
          <h3 className="text-white font-serif text-lg">Newsletter</h3>
          <p className="text-sm">Join our community for exclusive updates and skincare tips.</p>
          <div className="relative">
            <input 
              type="email" 
              placeholder="Your email address"
              className="w-full bg-stone-800 border-none rounded-full py-3 px-6 text-sm focus:ring-1 focus:ring-brand-clay transition-all"
            />
            <button className="absolute right-2 top-1.5 bg-brand-clay text-white p-1.5 rounded-full hover:bg-white hover:text-brand-clay transition-all">
              <Mail size={16} />
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto mt-20 pt-8 border-t border-stone-800 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-widest font-bold">
        <p>© 2026 Lumina Skin. All rights reserved.</p>
        <div className="flex gap-8">
          <div className="flex items-center gap-2"><MapPin size={12} /> New York, NY</div>
          <div className="flex items-center gap-2"><Phone size={12} /> +1 (800) LUMINA</div>
        </div>
      </div>
    </footer>
  );
}
