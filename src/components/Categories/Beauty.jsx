import React from 'react';
import Category from './Category';

// Sample products for Beauty category
const beautyProducts = [
  { id: 1301, image: 'https://via.placeholder.com/300x400/FF6B6B?text=Beauty+1', title: 'Moisturizing Cream', price: 24.99, hasXS: true },
  { id: 1302, image: 'https://via.placeholder.com/300x400/4ECDC4?text=Beauty+2', title: 'Lipstick Set', price: 19.99, hasXS: true },
  { id: 1303, image: 'https://via.placeholder.com/300x400/1A535C?text=Beauty+3', title: 'Facial Cleanser', price: 16.99, hasXS: true },
  { id: 1304, image: 'https://via.placeholder.com/300x400/FFE66D?text=Beauty+4', title: 'Perfume', price: 39.99, hasXS: true },
  { id: 1305, image: 'https://via.placeholder.com/300x400/FF9F1C?text=Beauty+5', title: 'Eye Shadow Palette', price: 29.99, hasXS: true },
  { id: 1306, image: 'https://via.placeholder.com/300x400/6A0572?text=Beauty+6', title: 'Hair Conditioner', price: 14.99, hasXS: true },
  { id: 1307, image: 'https://via.placeholder.com/300x400/1A936F?text=Beauty+7', title: 'Sunscreen Lotion', price: 22.99, hasXS: true },
  { id: 1308, image: 'https://via.placeholder.com/300x400/114B5F?text=Beauty+8', title: 'Face Mask Set', price: 34.99, hasXS: true },
  { id: 1309, image: 'https://via.placeholder.com/300x400/F45B69?text=Beauty+9', title: 'Nail Polish', price: 9.99, hasXS: true },
  { id: 1310, image: 'https://via.placeholder.com/300x400/5C80BC?text=Beauty+10', title: 'Body Scrub', price: 17.99, hasXS: true }
];

const Beauty = () => {
  return <Category categoryName="Beauty" products={beautyProducts} />;
};

export default Beauty;