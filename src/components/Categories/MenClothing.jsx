import React from 'react';
import Category from './Category';

// Sample products for Men Clothing category
const menClothingProducts = [
  { id: 801, image: 'https://i.pinimg.com/1200x/8e/91/93/8e9193f0dee1ed911ef3b6920d1f19c6.jpg', title: 'Classic Dress Shirt', price: 29.99, hasXS: true },
  { id: 802, image: 'https://i.pinimg.com/1200x/d7/48/45/d74845533fbd376bfaa64a46d511e8c7.jpg', title: 'Casual T-Shirt', price: 19.50, hasXS: true },
  { id: 803, image: 'https://i.pinimg.com/736x/be/f4/53/bef453d8698ec334149fdf7062d12e02.jpg', title: 'Slim Fit Chinos', price: 34.99, hasXS: true },
  { id: 804, image: 'https://i.pinimg.com/736x/a8/12/66/a812664b3e3e2e084365beb1639000f7.jpg', title: 'Denim Jacket', price: 42.99, hasXS: true },
  { id: 805, image: 'https://i.pinimg.com/1200x/85/c9/17/85c9170a07b60400492176508bcc0bdc.jpg', title: 'Knit Sweater', price: 36.50, hasXS: true },
  { id: 806, image: 'https://i.pinimg.com/1200x/0c/07/2d/0c072d5957aa7a86df28bdd4e6416c22.jpg', title: 'Business Blazer', price: 59.99, hasXS: true },
  { id: 807, image: 'https://i.pinimg.com/1200x/0e/da/f9/0edaf921a665944b02b9be0000cb6fbe.jpg', title: 'Casual Shorts', price: 24.99, hasXS: true },
  { id: 808, image: 'https://i.pinimg.com/1200x/e1/24/76/e1247634fb5620fa939327251e94b4bc.jpg', title: 'Classic Polo Shirt', price: 22.50, hasXS: true },
  { id: 809, image: 'https://i.pinimg.com/736x/7b/49/81/7b49818db3fa938bf133cba70c26c0cd.jpg', title: 'Comfortable Hoodie', price: 32.99, hasXS: true },
  { id: 810, image: 'https://i.pinimg.com/1200x/8e/91/93/8e9193f0dee1ed911ef3b6920d1f19c6.jpg', title: 'Classic Jeans', price: 39.99, hasXS: true }
];

const MenClothing = () => {
  return <Category categoryName="Men Clothing" products={menClothingProducts} />;
};

export default MenClothing;