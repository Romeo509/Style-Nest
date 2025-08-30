import React from 'react';
import Category from './Category';

// Sample products for Curve category
const curveProducts = [
  { id: 701, image: 'https://via.placeholder.com/300x400/FF6B6B?text=Curve+Dress+1', title: 'Flattering Maxi Dress', price: 34.99, hasXS: true },
  { id: 702, image: 'https://via.placeholder.com/300x400/4ECDC4?text=Curve+Top+1', title: 'Comfortable Plus Size Top', price: 22.50, hasXS: true },
  { id: 703, image: 'https://via.placeholder.com/300x400/1A535C?text=Curve+Pants+1', title: 'Stretchy Denim Jeans', price: 29.99, hasXS: true },
  { id: 704, image: 'https://via.placeholder.com/300x400/FFE66D?text=Curve+Set+1', title: 'Elegant Two-Piece Set', price: 39.99, hasXS: true },
  { id: 705, image: 'https://via.placeholder.com/300x400/FF9F1C?text=Curve+Sweater+1', title: 'Cozy Knit Sweater', price: 27.50, hasXS: true },
  { id: 706, image: 'https://via.placeholder.com/300x400/6A0572?text=Curve+Blazer+1', title: 'Professional Blazer', price: 45.99, hasXS: true },
  { id: 707, image: 'https://via.placeholder.com/300x400/1A936F?text=Curve+Skirt+1', title: 'A-Line Midi Skirt', price: 24.99, hasXS: true },
  { id: 708, image: 'https://via.placeholder.com/300x400/114B5F?text=Curve+Blouse+1', title: 'Silk Blouse', price: 21.50, hasXS: true },
  { id: 709, image: 'https://via.placeholder.com/300x400/F45B69?text=Curve+Jumpsuit+1', title: 'Chic Jumpsuit', price: 36.99, hasXS: true },
  { id: 710, image: 'https://via.placeholder.com/300x400/5C80BC?text=Curve+Cardigan+1', title: 'Long Cardigan', price: 29.50, hasXS: true }
];

const Curve = () => {
  return <Category categoryName="Curve" products={curveProducts} />;
};

export default Curve;