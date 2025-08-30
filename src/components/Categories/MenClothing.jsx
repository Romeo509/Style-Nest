import React from 'react';
import Category from './Category';

// Sample products for Men Clothing category
const menClothingProducts = [
  { id: 801, image: 'https://via.placeholder.com/300x400/FF6B6B?text=Men+Shirt+1', title: 'Classic Dress Shirt', price: 29.99, hasXS: true },
  { id: 802, image: 'https://via.placeholder.com/300x400/4ECDC4?text=Men+Tee+1', title: 'Casual T-Shirt', price: 19.50, hasXS: true },
  { id: 803, image: 'https://via.placeholder.com/300x400/1A535C?text=Men+Pants+1', title: 'Slim Fit Chinos', price: 34.99, hasXS: true },
  { id: 804, image: 'https://via.placeholder.com/300x400/FFE66D?text=Men+Jacket+1', title: 'Denim Jacket', price: 42.99, hasXS: true },
  { id: 805, image: 'https://via.placeholder.com/300x400/FF9F1C?text=Men+Sweater+1', title: 'Knit Sweater', price: 36.50, hasXS: true },
  { id: 806, image: 'https://via.placeholder.com/300x400/6A0572?text=Men+Blazer+1', title: 'Business Blazer', price: 59.99, hasXS: true },
  { id: 807, image: 'https://via.placeholder.com/300x400/1A936F?text=Men+Shorts+1', title: 'Casual Shorts', price: 24.99, hasXS: true },
  { id: 808, image: 'https://via.placeholder.com/300x400/114B5F?text=Men+Polo+1', title: 'Classic Polo Shirt', price: 22.50, hasXS: true },
  { id: 809, image: 'https://via.placeholder.com/300x400/F45B69?text=Men+Hoodie+1', title: 'Comfortable Hoodie', price: 32.99, hasXS: true },
  { id: 810, image: 'https://via.placeholder.com/300x400/5C80BC?text=Men+Jeans+1', title: 'Classic Jeans', price: 39.99, hasXS: true }
];

const MenClothing = () => {
  return <Category categoryName="Men Clothing" products={menClothingProducts} />;
};

export default MenClothing;