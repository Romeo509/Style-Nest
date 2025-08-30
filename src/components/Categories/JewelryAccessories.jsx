import React from 'react';
import Category from './Category';

// Sample products for Jewelry & Accessories category
const jewelryAccessoriesProducts = [
  { id: 1201, image: 'https://via.placeholder.com/300x400/FF6B6B?text=Jewelry+1', title: 'Gold Necklace', price: 45.99, hasXS: true },
  { id: 1202, image: 'https://via.placeholder.com/300x400/4ECDC4?text=Accessories+1', title: 'Designer Handbag', price: 59.99, hasXS: true },
  { id: 1203, image: 'https://via.placeholder.com/300x400/1A535C?text=Jewelry+2', title: 'Silver Earrings', price: 29.99, hasXS: true },
  { id: 1204, image: 'https://via.placeholder.com/300x400/FFE66D?text=Accessories+2', title: 'Sunglasses', price: 24.99, hasXS: true },
  { id: 1205, image: 'https://via.placeholder.com/300x400/FF9F1C?text=Jewelry+3', title: 'Bracelet Set', price: 34.99, hasXS: true },
  { id: 1206, image: 'https://via.placeholder.com/300x400/6A0572?text=Accessories+3', title: 'Scarf', price: 19.99, hasXS: true },
  { id: 1207, image: 'https://via.placeholder.com/300x400/1A936F?text=Jewelry+4', title: 'Diamond Ring', price: 69.99, hasXS: true },
  { id: 1208, image: 'https://via.placeholder.com/300x400/114B5F?text=Accessories+4', title: 'Watch', price: 79.99, hasXS: true },
  { id: 1209, image: 'https://via.placeholder.com/300x400/F45B69?text=Jewelry+5', title: 'Anklet', price: 14.99, hasXS: true },
  { id: 1210, image: 'https://via.placeholder.com/300x400/5C80BC?text=Accessories+5', title: 'Belt', price: 22.99, hasXS: true }
];

const JewelryAccessories = () => {
  return <Category categoryName="Jewelry & Accessories" products={jewelryAccessoriesProducts} />;
};

export default JewelryAccessories;