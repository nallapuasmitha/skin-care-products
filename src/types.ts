export interface Product {
  id: string;
  name: string;
  category: 'Cleanser' | 'Serum' | 'Moisturizer' | 'Sunscreen' | 'Treatment';
  price: number;
  description: string;
  ingredients: string[];
  image: string;
  benefits: string[];
}

export interface CartItem extends Product {
  quantity: number;
}

export type SkinType = 'Oily' | 'Dry' | 'Combination' | 'Sensitive' | 'Normal';
export type SkinConcern = 'Acne' | 'Aging' | 'Hyperpigmentation' | 'Dryness' | 'Redness';
