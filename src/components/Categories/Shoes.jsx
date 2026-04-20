import React from 'react';
import Category from './Category';

// Sample products for Shoes category
const shoesProducts = [
  { id: 1001, image: 'https://i.pinimg.com/1200x/8e/91/93/8e9193f0dee1ed911ef3b6920d1f19c6.jpg', title: 'Elegant Heels', price: 45.99, hasXS: true },
  { id: 1002, image: 'https://i.pinimg.com/1200x/d7/48/45/d74845533fbd376bfaa64a46d511e8c7.jpg', title: 'Comfortable Sneakers', price: 39.99, hasXS: true },
  { id: 1003, image: 'https://i.pinimg.com/736x/be/f4/53/bef453d8698ec334149fdf7062d12e02.jpg', title: 'Casual Sandals', price: 29.99, hasXS: true },
  { id: 1004, image: 'https://i.pinimg.com/736x/a8/12/66/a812664b3e3e2e084365beb1639000f7.jpg', title: 'Boots', price: 52.99, hasXS: true },
  { id: 1005, image: 'https://i.pinimg.com/1200x/85/c9/17/85c9170a07b60400492176508bcc0bdc.jpg', title: 'Flats', price: 24.99, hasXS: true },
  { id: 1006, image: 'https://i.pinimg.com/1200x/0c/07/2d/0c072d5957aa7a86df28bdd4e6416c22.jpg', title: 'Running Shoes', price: 65.99, hasXS: true },
  { id: 1007, image: 'https://i.pinimg.com/1200x/0e/da/f9/0edaf921a665944b02b9be0000cb6fbe.jpg', title: 'Slip-Ons', price: 34.99, hasXS: true },
  { id: 1008, image: 'https://i.pinimg.com/1200x/e1/24/76/e1247634fb5620fa939327251e94b4bc.jpg', title: 'Dress Shoes', price: 49.99, hasXS: true },
  { id: 1009, image: 'https://i.pinimg.com/736x/7b/49/81/7b49818db3fa938bf133cba70c26c0cd.jpg', title: 'Espadrilles', price: 27.99, hasXS: true },
  { id: 1010, image: 'https://i.pinimg.com/1200x/8e/91/93/8e9193f0dee1ed911ef3b6920d1f19c6.jpg', title: 'Winter Boots', price: 59.99, hasXS: true }
];

const Shoes = () => {
  return <Category categoryName="Shoes" products={shoesProducts} />;
};

export default Shoes;