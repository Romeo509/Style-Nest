import React from 'react';
import Category from './Category';

// Sample products for Women Clothing category
const womenClothingProducts = [
  { id: 401, image: 'https://i.pinimg.com/1200x/8e/91/93/8e9193f0dee1ed911ef3b6920d1f19c6.jpg', title: 'Elegant Evening Dress', price: 45.99, hasXS: true },
  { id: 402, image: 'https://i.pinimg.com/1200x/d7/48/45/d74845533fbd376bfaa64a46d511e8c7.jpg', title: 'Casual Summer Top', price: 19.99, hasXS: true },
  { id: 403, image: 'https://i.pinimg.com/736x/be/f4/53/bef453d8698ec334149fdf7062d12e02.jpg', title: 'High Waist Trousers', price: 32.50, hasXS: true },
  { id: 404, image: 'https://i.pinimg.com/736x/a8/12/66/a812664b3e3e2e084365beb1639000f7.jpg', title: 'Floral Midi Skirt', price: 27.99, hasXS: true },
  { id: 405, image: 'https://i.pinimg.com/1200x/85/c9/17/85c9170a07b60400492176508bcc0bdc.jpg', title: 'Cozy Knit Sweater', price: 36.50, hasXS: true },
  { id: 406, image: 'https://i.pinimg.com/1200x/0c/07/2d/0c072d5957aa7a86df28bdd4e6416c22.jpg', title: 'Professional Blazer', price: 52.99, hasXS: true },
  { id: 407, image: 'https://i.pinimg.com/1200x/0e/da/f9/0edaf921a665944b02b9be0000cb6fbe.jpg', title: 'Skinny Jeans', price: 29.99, hasXS: true },
  { id: 408, image: 'https://i.pinimg.com/1200x/e1/24/76/e1247634fb5620fa939327251e94b4bc.jpg', title: 'Silk Blouse', price: 24.50, hasXS: true },
  { id: 409, image: 'https://i.pinimg.com/736x/7b/49/81/7b49818db3fa938bf133cba70c26c0cd.jpg', title: 'Chic Jumpsuit', price: 39.99, hasXS: true },
  { id: 410, image: 'https://i.pinimg.com/1200x/8e/91/93/8e9193f0dee1ed911ef3b6920d1f19c6.jpg', title: 'Long Cardigan', price: 31.50, hasXS: true }
];

const WomenClothing = () => {
  return <Category categoryName="Women Clothing" products={womenClothingProducts} />;
};

export default WomenClothing;