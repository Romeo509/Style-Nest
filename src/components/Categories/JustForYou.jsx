import React from 'react';
import Category from './Category';

// Sample products for Just for You category
const justForYouProducts = [
  { id: 101, image: 'https://via.placeholder.com/300x400/FF6B6B?text=Summer+Dress', title: 'Summer Floral Dress', price: 29.99, hasXS: true },
  { id: 102, image: 'https://via.placeholder.com/300x400/4ECDC4?text=Casual+Top', title: 'Casual Striped Top', price: 19.50, hasXS: true },
  { id: 103, image: 'https://via.placeholder.com/300x400/1A535C?text=Denim+Jacket', title: 'Classic Denim Jacket', price: 45.00, hasXS: true },
  { id: 104, image: 'https://via.placeholder.com/300x400/FFE66D?text=Maxi+Skirt', title: 'Flowy Maxi Skirt', price: 32.99, hasXS: true },
  { id: 105, image: 'https://via.placeholder.com/300x400/FF9F1C?text=Sweater', title: 'Cozy Knit Sweater', price: 38.50, hasXS: true },
  { id: 106, image: 'https://via.placeholder.com/300x400/6A0572?text=Blazer', title: 'Elegant Blazer', price: 55.00, hasXS: true },
  { id: 107, image: 'https://via.placeholder.com/300x400/1A936F?text=Jeans', title: 'High Waist Jeans', price: 35.99, hasXS: true },
  { id: 108, image: 'https://via.placeholder.com/300x400/114B5F?text=Blouse', title: 'Silk Blouse', price: 27.50, hasXS: true },
  { id: 109, image: 'https://via.placeholder.com/300x400/F45B69?text=Jumpsuit', title: 'Chic Jumpsuit', price: 42.00, hasXS: true },
  { id: 110, image: 'https://via.placeholder.com/300x400/5C80BC?text=Cardigan', title: 'Long Cardigan', price: 33.99, hasXS: true }
];

const JustForYou = () => {
  return <Category categoryName="Just for You" products={justForYouProducts} />;
};

export default JustForYou;