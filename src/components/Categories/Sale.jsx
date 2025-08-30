import React from 'react';
import Category from './Category';

// Sample products for Sale category
const saleProducts = [
  { id: 301, image: 'https://via.placeholder.com/300x400/FF6B6B?text=Sale+Item+1', title: 'Designer Dress - 50% Off', price: 25.00, hasXS: true, isOnSale: true },
  { id: 302, image: 'https://via.placeholder.com/300x400/4ECDC4?text=Sale+Item+2', title: 'Summer Top - 30% Off', price: 14.00, hasXS: true, isOnSale: true },
  { id: 303, image: 'https://via.placeholder.com/300x400/1A535C?text=Sale+Item+3', title: 'Jeans - 40% Off', price: 29.99, hasXS: true, isOnSale: true },
  { id: 304, image: 'https://via.placeholder.com/300x400/FFE66D?text=Sale+Item+4', title: 'Skirt - 35% Off', price: 19.50, hasXS: true, isOnSale: true },
  { id: 305, image: 'https://via.placeholder.com/300x400/FF9F1C?text=Sale+Item+5', title: 'Sweater - 25% Off', price: 26.25, hasXS: true, isOnSale: true },
  { id: 306, image: 'https://via.placeholder.com/300x400/6A0572?text=Sale+Item+6', title: 'Blazer - 45% Off', price: 38.50, hasXS: true, isOnSale: true },
  { id: 307, image: 'https://via.placeholder.com/300x400/1A936F?text=Sale+Item+7', title: 'Pants - 30% Off', price: 21.00, hasXS: true, isOnSale: true },
  { id: 308, image: 'https://via.placeholder.com/300x400/114B5F?text=Sale+Item+8', title: 'Blouse - 20% Off', price: 15.60, hasXS: true, isOnSale: true },
  { id: 309, image: 'https://via.placeholder.com/300x400/F45B69?text=Sale+Item+9', title: 'Jumpsuit - 40% Off', price: 28.20, hasXS: true, isOnSale: true },
  { id: 310, image: 'https://via.placeholder.com/300x400/5C80BC?text=Sale+Item+10', title: 'Cardigan - 35% Off', price: 19.50, hasXS: true, isOnSale: true }
];

const Sale = () => {
  return <Category categoryName="Sale" products={saleProducts} />;
};

export default Sale;