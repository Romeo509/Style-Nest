import React from 'react';
import Category from './Category';

// Sample products for Home & Kitchen category
const homeKitchenProducts = [
  { id: 1101, image: 'https://via.placeholder.com/300x400/FF6B6B?text=Home+1', title: 'Decorative Throw Pillow', price: 24.99, hasXS: true },
  { id: 1102, image: 'https://via.placeholder.com/300x400/4ECDC4?text=Home+2', title: 'Ceramic Dinner Set', price: 39.99, hasXS: true },
  { id: 1103, image: 'https://via.placeholder.com/300x400/1A535C?text=Kitchen+1', title: 'Non-Stick Cookware Set', price: 59.99, hasXS: true },
  { id: 1104, image: 'https://via.placeholder.com/300x400/FFE66D?text=Home+3', title: 'Cozy Blanket', price: 34.99, hasXS: true },
  { id: 1105, image: 'https://via.placeholder.com/300x400/FF9F1C?text=Kitchen+2', title: 'Coffee Maker', price: 49.99, hasXS: true },
  { id: 1106, image: 'https://via.placeholder.com/300x400/6A0572?text=Home+4', title: 'Scented Candle Set', price: 19.99, hasXS: true },
  { id: 1107, image: 'https://via.placeholder.com/300x400/1A936F?text=Kitchen+3', title: 'Cutting Board Set', price: 29.99, hasXS: true },
  { id: 1108, image: 'https://via.placeholder.com/300x400/114B5F?text=Home+5', title: 'Wall Art', price: 42.99, hasXS: true },
  { id: 1109, image: 'https://via.placeholder.com/300x400/F45B69?text=Kitchen+4', title: 'Blender', price: 37.99, hasXS: true },
  { id: 1110, image: 'https://via.placeholder.com/300x400/5C80BC?text=Home+6', title: 'Bed Sheet Set', price: 27.99, hasXS: true }
];

const HomeKitchen = () => {
  return <Category categoryName="Home & Kitchen" products={homeKitchenProducts} />;
};

export default HomeKitchen;