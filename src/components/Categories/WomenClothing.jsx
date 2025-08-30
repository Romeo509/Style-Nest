import React from 'react';
import Category from './Category';

// Sample products for Women Clothing category
const womenClothingProducts = [
  { id: 401, image: 'https://via.placeholder.com/300x400/FF6B6B?text=Dress+1', title: 'Elegant Evening Dress', price: 45.99, hasXS: true },
  { id: 402, image: 'https://via.placeholder.com/300x400/4ECDC4?text=Top+1', title: 'Casual Summer Top', price: 19.99, hasXS: true },
  { id: 403, image: 'https://via.placeholder.com/300x400/1A535C?text=Pants+1', title: 'High Waist Trousers', price: 32.50, hasXS: true },
  { id: 404, image: 'https://via.placeholder.com/300x400/FFE66D?text=Skirt+1', title: 'Floral Midi Skirt', price: 27.99, hasXS: true },
  { id: 405, image: 'https://via.placeholder.com/300x400/FF9F1C?text=Sweater+1', title: 'Cozy Knit Sweater', price: 36.50, hasXS: true },
  { id: 406, image: 'https://via.placeholder.com/300x400/6A0572?text=Blazer+1', title: 'Professional Blazer', price: 52.99, hasXS: true },
  { id: 407, image: 'https://via.placeholder.com/300x400/1A936F?text=Jeans+1', title: 'Skinny Jeans', price: 29.99, hasXS: true },
  { id: 408, image: 'https://via.placeholder.com/300x400/114B5F?text=Blouse+1', title: 'Silk Blouse', price: 24.50, hasXS: true },
  { id: 409, image: 'https://via.placeholder.com/300x400/F45B69?text=Jumpsuit+1', title: 'Chic Jumpsuit', price: 39.99, hasXS: true },
  { id: 410, image: 'https://via.placeholder.com/300x400/5C80BC?text=Cardigan+1', title: 'Long Cardigan', price: 31.50, hasXS: true }
];

const WomenClothing = () => {
  return <Category categoryName="Women Clothing" products={womenClothingProducts} />;
};

export default WomenClothing;