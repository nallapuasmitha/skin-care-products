import { motion, AnimatePresence } from 'motion/react';
import { X, ShoppingBag, Trash2, Plus, Minus, ArrowRight } from 'lucide-react';
import { CartItem } from '../types';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
}

export default function Cart({ isOpen, onClose, items, onUpdateQuantity, onRemove }: CartProps) {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[100] bg-stone-900/40 backdrop-blur-sm"
          />
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 z-[101] w-full max-w-md bg-brand-cream shadow-2xl flex flex-col"
          >
            <div className="p-8 flex items-center justify-between border-b border-stone-100">
              <div className="flex items-center gap-3">
                <ShoppingBag className="text-brand-olive" size={24} />
                <h2 className="text-2xl font-serif">Your Bag</h2>
                <span className="text-xs font-bold bg-brand-clay text-white px-2 py-1 rounded-full">
                  {items.length}
                </span>
              </div>
              <button 
                onClick={onClose}
                className="hover:bg-stone-100 p-2 rounded-full transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 space-y-8">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-20 h-20 bg-stone-100 rounded-full flex items-center justify-center text-stone-300">
                    <ShoppingBag size={40} />
                  </div>
                  <h3 className="text-xl font-serif text-stone-900">Your bag is empty</h3>
                  <p className="text-sm text-stone-500 max-w-[200px]">
                    Looks like you haven't added any radiance to your bag yet.
                  </p>
                  <button 
                    onClick={onClose}
                    className="text-brand-olive font-bold uppercase tracking-widest text-xs hover:text-brand-clay transition-colors"
                  >
                    Start Shopping
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.id} className="flex gap-4 group">
                    <div className="w-24 h-32 rounded-2xl overflow-hidden shrink-0 bg-stone-100">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div>
                        <div className="flex justify-between items-start">
                          <h4 className="font-serif text-lg text-stone-900">{item.name}</h4>
                          <button 
                            onClick={() => onRemove(item.id)}
                            className="text-stone-300 hover:text-red-400 transition-colors"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                        <p className="text-xs text-stone-400 uppercase tracking-widest">{item.category}</p>
                      </div>
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-3 bg-white border border-stone-100 rounded-full px-3 py-1">
                          <button 
                            onClick={() => onUpdateQuantity(item.id, -1)}
                            className="text-stone-400 hover:text-brand-olive transition-colors"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="text-sm font-medium w-4 text-center">{item.quantity}</span>
                          <button 
                            onClick={() => onUpdateQuantity(item.id, 1)}
                            className="text-stone-400 hover:text-brand-olive transition-colors"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                        <span className="font-medium text-brand-clay">${item.price * item.quantity}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="p-8 bg-white border-t border-stone-100 space-y-6">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm text-stone-500">
                    <span>Subtotal</span>
                    <span>${total}</span>
                  </div>
                  <div className="flex justify-between text-sm text-stone-500">
                    <span>Shipping</span>
                    <span className="text-green-600 font-medium uppercase text-[10px] tracking-widest">Free</span>
                  </div>
                  <div className="flex justify-between text-xl font-serif text-stone-900 pt-2 border-t border-stone-50">
                    <span>Total</span>
                    <span>${total}</span>
                  </div>
                </div>
                <button className="w-full bg-brand-olive text-white py-4 rounded-full font-bold uppercase tracking-widest hover:bg-brand-clay transition-all flex items-center justify-center gap-3 group">
                  Checkout
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
                <p className="text-[10px] text-center text-stone-400 uppercase tracking-widest">
                  Secure Checkout • Free Returns • 100% Satisfaction
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
