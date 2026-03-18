import { motion } from 'motion/react';
import { Plus, Heart, ShoppingBag } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onViewDetails: (product: Product) => void;
}

export default function ProductCard({ product, onAddToCart, onViewDetails }: ProductCardProps) {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-stone-100"
    >
      <div className="relative aspect-[3/4] overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button className="bg-white/90 p-2 rounded-full text-stone-600 hover:text-brand-clay transition-colors">
            <Heart size={18} />
          </button>
          <button 
            onClick={() => onAddToCart(product)}
            className="bg-brand-olive text-white p-2 rounded-full hover:bg-brand-clay transition-colors"
          >
            <Plus size={18} />
          </button>
        </div>
        <div className="absolute bottom-4 left-4">
          <span className="bg-brand-cream/90 text-brand-olive text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
            {product.category}
          </span>
        </div>
      </div>

      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-serif text-stone-900 group-hover:text-brand-olive transition-colors">
            {product.name}
          </h3>
          <span className="text-lg font-medium text-brand-clay">${product.price}</span>
        </div>
        <p className="text-sm text-stone-500 line-clamp-2 mb-6 leading-relaxed">
          {product.description}
        </p>
        <button 
          onClick={() => onViewDetails(product)}
          className="w-full py-3 border border-stone-200 rounded-full text-xs font-bold uppercase tracking-widest text-stone-600 hover:bg-stone-50 transition-colors flex items-center justify-center gap-2"
        >
          View Details
        </button>
      </div>
    </motion.div>
  );
}
