import React from 'react';
import Category from './Category';

// Sample products for Beachwear category
const beachwearProducts = [
  { id: 501, image: 'https://via.placeholder.com/300x400/FF6B6B?text=Swimsuit+1', title: 'Bikini Set', price: 29.99, hasXS: true },
  { id: 502, image: 'https://via.placeholder.com/300x400/4ECDC4?text=Coverup+1', title: 'Beach Cover Up Dress', price: 24.50, hasXS: true },
  { id: 503, image: 'https://via.placeholder.com/300x400/1A535C?text=Hat+1', title: 'Wide Brim Sun Hat', price: 15.99, hasXS: true },
  { id: 504, image: 'https://via.placeholder.com/300x400/FFE66D?text=Sarong+1', title: 'Colorful Sarong', price: 18.99, hasXS: true },
  { id: 505, image: 'https://via.placeholder.com/300x400/FF9F1C?text=Kaftan+1', title: 'Boho Kaftan', price: 34.99, hasXS: true },
  { id: 506, image: 'https://via.placeholder.com/300x400/6A0572?text=Swimsuit+2', title: 'One Piece Swimsuit', price: 27.50, hasXS: true },
  { id: 507, image: 'https://via.placeholder.com/300x400/1A936F?text=Beach+Bag+1', title: 'Straw Beach Bag', price: 19.99, hasXS: true },
  { id: 508, image: 'https://via.placeholder.com/300x400/114B5F?text=Coverup+2', title: 'Lace Beach Cover Up', price: 22.99, hasXS: true },
  { id: 509, image: 'https://via.placeholder.com/300x400/F45B69?text=Sunglasses+1', title: 'Designer Sunglasses', price: 25.99, hasXS: true },
  { id: 510, image: 'https://via.placeholder.com/300x400/5C80BC?text=Flip+Flops+1', title: 'Comfortable Flip Flops', price: 12.99, hasXS: true }
];

const Beachwear = () => {
  return <Category categoryName="Beachwear" products={beachwearProducts} />;
};

export default Beachwear;