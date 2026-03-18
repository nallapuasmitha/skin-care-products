import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Glow Nectar Cleanser',
    category: 'Cleanser',
    price: 32,
    description: 'A gentle, hydrating cleanser that removes impurities while maintaining the skin barrier.',
    ingredients: ['Aloe Vera', 'Green Tea', 'Glycerin'],
    image: 'https://picsum.photos/seed/cleanser/600/800',
    benefits: ['Hydrating', 'Soothing', 'pH Balanced']
  },
  {
    id: '2',
    name: 'Vitamin C Radiance Serum',
    category: 'Serum',
    price: 58,
    description: 'Powerful antioxidant serum to brighten skin tone and reduce the appearance of fine lines.',
    ingredients: ['15% Vitamin C', 'Ferulic Acid', 'Vitamin E'],
    image: 'https://picsum.photos/seed/serum/600/800',
    benefits: ['Brightening', 'Anti-aging', 'UV Protection']
  },
  {
    id: '3',
    name: 'Cloud Dew Moisturizer',
    category: 'Moisturizer',
    price: 45,
    description: 'Lightweight gel-cream that provides 72-hour hydration for a plump, dewy look.',
    ingredients: ['Hyaluronic Acid', 'Squalane', 'Rosewater'],
    image: 'https://picsum.photos/seed/moisturizer/600/800',
    benefits: ['Deep Hydration', 'Plumping', 'Non-greasy']
  },
  {
    id: '4',
    name: 'Mineral Shield SPF 50',
    category: 'Sunscreen',
    price: 38,
    description: 'Broad-spectrum mineral sunscreen that leaves no white cast and protects against blue light.',
    ingredients: ['Zinc Oxide', 'Niacinamide', 'Ceramides'],
    image: 'https://picsum.photos/seed/sunscreen/600/800',
    benefits: ['UV Protection', 'Blue Light Protection', 'Barrier Support']
  },
  {
    id: '5',
    name: 'Midnight Repair Oil',
    category: 'Treatment',
    price: 64,
    description: 'Luxurious overnight treatment to repair and rejuvenate stressed skin.',
    ingredients: ['Retinol', 'Bakuchiol', 'Rosehip Oil'],
    image: 'https://picsum.photos/seed/oil/600/800',
    benefits: ['Repairing', 'Firming', 'Nourishing']
  },
  {
    id: '6',
    name: 'Pore Purifying Mask',
    category: 'Treatment',
    price: 28,
    description: 'Detoxifying clay mask that draws out toxins without drying out the skin.',
    ingredients: ['Kaolin Clay', 'Salicylic Acid', 'Oatmeal'],
    image: 'https://picsum.photos/seed/mask/600/800',
    benefits: ['Detoxifying', 'Exfoliating', 'Calming']
  }
];
