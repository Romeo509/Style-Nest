import React from 'react';
import Category from './Category';

// Sample products for Underwear & Sleepwear category
const underwearSleepwearProducts = [
  { id: 901, image: 'https://via.placeholder.com/300x400/FF6B6B?text=Underwear+1', title: 'Comfortable Bra Set', price: 24.99, hasXS: true },
  { id: 902, image: 'https://via.placeholder.com/300x400/4ECDC4?text=Underwear+2', title: 'Cotton Panties Pack', price: 19.99, hasXS: true },
  { id: 903, image: 'https://via.placeholder.com/300x400/1A535C?text=Sleepwear+1', title: 'Silk Sleep Set', price: 39.99, hasXS: true },
  { id: 904, image: 'https://via.placeholder.com/300x400/FFE66D?text=Sleepwear+2', title: 'Cozy Pajama Set', price: 29.99, hasXS: true },
  { id: 905, image: 'https://via.placeholder.com/300x400/FF9F1C?text=Underwear+3', title: 'Lace Bralette', price: 16.99, hasXS: true },
  { id: 906, image: 'https://via.placeholder.com/300x400/6A0572?text=Underwear+4', title: 'Boyshort Panties', price: 14.99, hasXS: true },
  { id: 907, image: 'https://via.placeholder.com/300x400/1A936F?text=Sleepwear+3', title: 'Flannel Pajamas', price: 34.99, hasXS: true },
  { id: 908, image: 'https://via.placeholder.com/300x400/114B5F?text=Sleepwear+4', title: 'Nightgown', price: 27.99, hasXS: true },
  { id: 909, image: 'https://via.placeholder.com/300x400/F45B69?text=Underwear+5', title: 'Sports Bra', price: 22.99, hasXS: true },
  { id: 910, image: 'https://via.placeholder.com/300x400/5C80BC?text=Underwear+6', title: 'Thermal Underwear Set', price: 29.99, hasXS: true }
];

const UnderwearSleepwear = () => {
  return <Category categoryName="Underwear & Sleepwear" products={underwearSleepwearProducts} />;
};

export default UnderwearSleepwear;