import React from 'react';
import Category from './Category';

// Sample products for Kids category
const kidsProducts = [
  { id: 601, image: 'https://via.placeholder.com/300x400/FF6B6B?text=Kids+Dress+1', title: 'Cute Princess Dress', price: 19.99, hasXS: true },
  { id: 602, image: 'https://via.placeholder.com/300x400/4ECDC4?text=Kids+Top+1', title: 'Fun Graphic T-Shirt', price: 12.50, hasXS: true },
  { id: 603, image: 'https://via.placeholder.com/300x400/1A535C?text=Kids+Pants+1', title: 'Comfortable Jeans', price: 16.99, hasXS: true },
  { id: 604, image: 'https://via.placeholder.com/300x400/FFE66D?text=Kids+Set+1', title: 'Matching Outfit Set', price: 24.99, hasXS: true },
  { id: 605, image: 'https://via.placeholder.com/300x400/FF9F1C?text=Kids+Sweater+1', title: 'Warm Knit Sweater', price: 18.50, hasXS: true },
  { id: 606, image: 'https://via.placeholder.com/300x400/6A0572?text=Kids+Jacket+1', title: 'Waterproof Rain Jacket', price: 22.99, hasXS: true },
  { id: 607, image: 'https://via.placeholder.com/300x400/1A936F?text=Kids+Shorts+1', title: 'Playful Shorts', price: 14.99, hasXS: true },
  { id: 608, image: 'https://via.placeholder.com/300x400/114B5F?text=Kids+Shoes+1', title: 'Comfortable Sneakers', price: 19.99, hasXS: true },
  { id: 609, image: 'https://via.placeholder.com/300x400/F45B69?text=Kids+Hat+1', title: 'Sun Protection Hat', price: 9.99, hasXS: true },
  { id: 610, image: 'https://via.placeholder.com/300x400/5C80BC?text=Kids+Swimsuit+1', title: 'Kids Swimsuit Set', price: 16.99, hasXS: true }
];

const Kids = () => {
  return <Category categoryName="Kids" products={kidsProducts} />;
};

export default Kids;