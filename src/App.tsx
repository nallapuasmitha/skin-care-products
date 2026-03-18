import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Check, Info } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import SkinConsultant from './components/SkinConsultant';
import Cart from './components/Cart';
import Footer from './components/Footer';
import { PRODUCTS } from './constants';
import { Product, CartItem } from './types';

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isConsultantOpen, setIsConsultantOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [notification, setNotification] = useState<string | null>(null);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setNotification(`${product.name} added to bag`);
    setTimeout(() => setNotification(null), 3000);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  return (
    <div className="min-h-screen selection:bg-brand-clay selection:text-white">
      <Navbar 
        cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
        onCartClick={() => setIsCartOpen(true)}
        onConsultantClick={() => setIsConsultantOpen(true)}
      />

      <main>
        <Hero />

        {/* Featured Products */}
        <section id="shop" className="py-32 px-8 bg-white">
          <div className="container mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
              <div className="max-w-xl">
                <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand-olive mb-4 block">
                  Curated Collection
                </span>
                <h2 className="text-5xl md:text-6xl font-serif text-stone-900 leading-tight">
                  Essential Rituals for <br />
                  <span className="italic text-brand-clay">Every</span> Skin Type
                </h2>
              </div>
              <div className="flex gap-4 text-xs font-bold uppercase tracking-widest text-stone-400">
                <button className="text-brand-olive border-b-2 border-brand-olive pb-1">All</button>
                <button className="hover:text-brand-olive transition-colors pb-1">Cleansers</button>
                <button className="hover:text-brand-olive transition-colors pb-1">Serums</button>
                <button className="hover:text-brand-olive transition-colors pb-1">Moisturizers</button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {PRODUCTS.map((product) => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onAddToCart={addToCart}
                  onViewDetails={setSelectedProduct}
                />
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-32 px-8 bg-brand-cream overflow-hidden">
          <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl">
                <img 
                  src="https://picsum.photos/seed/skincare-lab/800/1000" 
                  alt="Our Lab" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <motion.div 
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-10 -right-10 bg-white p-8 rounded-3xl shadow-xl max-w-xs hidden md:block border border-stone-100"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="bg-brand-sage p-3 rounded-full text-brand-olive">
                    <Check size={24} />
                  </div>
                  <h4 className="font-serif text-xl">Clinically Proven</h4>
                </div>
                <p className="text-sm text-stone-500 leading-relaxed">
                  Our formulas are tested by dermatologists and powered by high-performance botanicals.
                </p>
              </motion.div>
            </div>

            <div className="space-y-8">
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-brand-olive block">
                Our Philosophy
              </span>
              <h2 className="text-5xl md:text-6xl font-serif text-stone-900 leading-tight">
                Where Nature Meets <br />
                <span className="italic text-brand-clay">Advanced</span> Science
              </h2>
              <p className="text-lg text-stone-600 leading-relaxed">
                We believe skincare should be a moment of mindfulness. Lumina Skin was born from a desire to simplify beauty without compromising on results. Each product is a blend of ancient botanical wisdom and modern clinical innovation.
              </p>
              <div className="grid grid-cols-2 gap-8 pt-4">
                <div className="space-y-2">
                  <h4 className="text-3xl font-serif text-brand-olive">100%</h4>
                  <p className="text-xs font-bold uppercase tracking-widest text-stone-400">Organic Ingredients</p>
                </div>
                <div className="space-y-2">
                  <h4 className="text-3xl font-serif text-brand-olive">Zero</h4>
                  <p className="text-xs font-bold uppercase tracking-widest text-stone-400">Synthetic Fragrance</p>
                </div>
                <div className="space-y-2">
                  <h4 className="text-3xl font-serif text-brand-olive">Eco</h4>
                  <p className="text-xs font-bold uppercase tracking-widest text-stone-400">Conscious Packaging</p>
                </div>
                <div className="space-y-2">
                  <h4 className="text-3xl font-serif text-brand-olive">AI</h4>
                  <p className="text-xs font-bold uppercase tracking-widest text-stone-400">Personalized Care</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* Modals & Overlays */}
      <Cart 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cart}
        onUpdateQuantity={updateQuantity}
        onRemove={removeFromCart}
      />

      <SkinConsultant 
        isOpen={isConsultantOpen} 
        onClose={() => setIsConsultantOpen(false)} 
      />

      {/* Product Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-md"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-brand-cream w-full max-w-5xl max-h-[90vh] rounded-[3rem] shadow-2xl flex flex-col md:flex-row overflow-hidden border border-white/20"
            >
              <div className="md:w-1/2 relative bg-stone-100">
                <img 
                  src={selectedProduct.image} 
                  alt={selectedProduct.name} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <button 
                  onClick={() => setSelectedProduct(null)}
                  className="absolute top-6 left-6 bg-white/80 p-2 rounded-full text-stone-600 hover:text-brand-olive transition-colors md:hidden"
                >
                  <X size={24} />
                </button>
              </div>
              <div className="md:w-1/2 p-10 md:p-16 overflow-y-auto space-y-10">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-brand-clay mb-2 block">
                      {selectedProduct.category}
                    </span>
                    <h2 className="text-4xl md:text-5xl font-serif text-stone-900">{selectedProduct.name}</h2>
                  </div>
                  <button 
                    onClick={() => setSelectedProduct(null)}
                    className="hidden md:block hover:bg-stone-100 p-2 rounded-full transition-colors"
                  >
                    <X size={24} />
                  </button>
                </div>

                <div className="text-2xl font-medium text-stone-900">${selectedProduct.price}</div>

                <div className="space-y-4">
                  <h4 className="font-serif text-xl border-b border-stone-100 pb-2">Description</h4>
                  <p className="text-stone-600 leading-relaxed">{selectedProduct.description}</p>
                </div>

                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <h4 className="font-serif text-xl border-b border-stone-100 pb-2">Benefits</h4>
                    <ul className="space-y-2">
                      {selectedProduct.benefits.map((benefit, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm text-stone-500">
                          <div className="w-1 h-1 bg-brand-sage rounded-full" />
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="space-y-4">
                    <h4 className="font-serif text-xl border-b border-stone-100 pb-2">Key Ingredients</h4>
                    <ul className="space-y-2">
                      {selectedProduct.ingredients.map((ing, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm text-stone-500">
                          <div className="w-1 h-1 bg-brand-clay rounded-full" />
                          {ing}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-8">
                  <button 
                    onClick={() => {
                      addToCart(selectedProduct);
                      setSelectedProduct(null);
                    }}
                    className="w-full bg-brand-olive text-white py-5 rounded-full font-bold uppercase tracking-widest hover:bg-brand-clay transition-all shadow-xl shadow-brand-olive/20"
                  >
                    Add to Bag
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Notifications */}
      <AnimatePresence>
        {notification && (
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[200] bg-stone-900 text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-3 text-sm font-medium"
          >
            <div className="bg-green-500 p-1 rounded-full">
              <Check size={14} />
            </div>
            {notification}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
