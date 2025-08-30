import React from 'react';
import Category from './Category';

// Sample products for New In category
const newInProducts = [
  { id: 201, image: 'https://via.placeholder.com/300x400/FF6B6B?text=New+Arrival+1', title: 'Latest Summer Collection Dress', price: 34.99, hasXS: true, isOnSale: true },
  { id: 202, image: 'https://via.placeholder.com/300x400/4ECDC4?text=New+Arrival+2', title: 'Trendy Crop Top', price: 22.50, hasXS: true },
  { id: 203, image: 'https://via.placeholder.com/300x400/1A535C?text=New+Arrival+3', title: 'Modern Wide Leg Pants', price: 39.99, hasXS: true },
  { id: 204, image: 'https://via.placeholder.com/300x400/FFE66D?text=New+Arrival+4', title: 'Floral Midi Skirt', price: 28.99, hasXS: true },
  { id: 205, image: 'https://via.placeholder.com/300x400/FF9F1C?text=New+Arrival+5', title: 'Oversized Hoodie', price: 36.50, hasXS: true },
  { id: 206, image: 'https://via.placeholder.com/300x400/6A0572?text=New+Arrival+6', title: 'Structured Blazer', price: 59.99, hasXS: true },
  { id: 207, image: 'https://via.placeholder.com/300x400/1A936F?text=New+Arrival+7', title: 'High Waist Shorts', price: 24.99, hasXS: true },
  { id: 208, image: 'https://via.placeholder.com/300x400/114B5F?text=New+Arrival+8', title: 'Lace Trim Blouse', price: 29.50, hasXS: true },
  { id: 209, image: 'https://via.placeholder.com/300x400/F45B69?text=New+Arrival+9', title: 'Wrap Dress', price: 37.99, hasXS: true },
  { id: 210, image: 'https://via.placeholder.com/300x400/5C80BC?text=New+Arrival+10', title: 'Knit Cardigan', price: 31.99, hasXS: true }
];

const NewIn = () => {
  return <Category categoryName="New In" products={newInProducts} />;
};

export default NewIn;