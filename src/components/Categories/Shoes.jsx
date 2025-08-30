import React from 'react';
import Category from './Category';

// Sample products for Shoes category
const shoesProducts = [
  { id: 1001, image: 'https://via.placeholder.com/300x400/FF6B6B?text=Shoes+1', title: 'Elegant Heels', price: 45.99, hasXS: true },
  { id: 1002, image: 'https://via.placeholder.com/300x400/4ECDC4?text=Shoes+2', title: 'Comfortable Sneakers', price: 39.99, hasXS: true },
  { id: 1003, image: 'https://via.placeholder.com/300x400/1A535C?text=Shoes+3', title: 'Casual Sandals', price: 29.99, hasXS: true },
  { id: 1004, image: 'https://via.placeholder.com/300x400/FFE66D?text=Shoes+4', title: 'Boots', price: 52.99, hasXS: true },
  { id: 1005, image: 'https://via.placeholder.com/300x400/FF9F1C?text=Shoes+5', title: 'Flats', price: 24.99, hasXS: true },
  { id: 1006, image: 'https://via.placeholder.com/300x400/6A0572?text=Shoes+6', title: 'Running Shoes', price: 65.99, hasXS: true },
  { id: 1007, image: 'https://via.placeholder.com/300x400/1A936F?text=Shoes+7', title: 'Slip-Ons', price: 34.99, hasXS: true },
  { id: 1008, image: 'https://via.placeholder.com/300x400/114B5F?text=Shoes+8', title: 'Dress Shoes', price: 49.99, hasXS: true },
  { id: 1009, image: 'https://via.placeholder.com/300x400/F45B69?text=Shoes+9', title: 'Espadrilles', price: 27.99, hasXS: true },
  { id: 1010, image: 'https://via.placeholder.com/300x400/5C80BC?text=Shoes+10', title: 'Winter Boots', price: 59.99, hasXS: true }
];

const Shoes = () => {
  return <Category categoryName="Shoes" products={shoesProducts} />;
};

export default Shoes;