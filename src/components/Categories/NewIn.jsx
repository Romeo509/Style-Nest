import React from 'react';
import Category from './Category';

// Sample products for New In category
const newInProducts = [
  { id: 201, image: 'https://i.pinimg.com/1200x/8e/91/93/8e9193f0dee1ed911ef3b6920d1f19c6.jpg', title: 'Latest Summer Collection Dress', price: 34.99, hasXS: true, isOnSale: true },
  { id: 202, image: 'https://i.pinimg.com/1200x/d7/48/45/d74845533fbd376bfaa64a46d511e8c7.jpg', title: 'Trendy Crop Top', price: 22.50, hasXS: true },
  { id: 203, image: 'https://i.pinimg.com/736x/be/f4/53/bef453d8698ec334149fdf7062d12e02.jpg', title: 'Modern Wide Leg Pants', price: 39.99, hasXS: true },
  { id: 204, image: 'https://i.pinimg.com/736x/a8/12/66/a812664b3e3e2e084365beb1639000f7.jpg', title: 'Floral Midi Skirt', price: 28.99, hasXS: true },
  { id: 205, image: 'https://i.pinimg.com/1200x/85/c9/17/85c9170a07b60400492176508bcc0bdc.jpg', title: 'Oversized Hoodie', price: 36.50, hasXS: true },
  { id: 206, image: 'https://i.pinimg.com/1200x/0c/07/2d/0c072d5957aa7a86df28bdd4e6416c22.jpg', title: 'Structured Blazer', price: 59.99, hasXS: true },
  { id: 207, image: 'https://i.pinimg.com/1200x/0e/da/f9/0edaf921a665944b02b9be0000cb6fbe.jpg', title: 'High Waist Shorts', price: 24.99, hasXS: true },
  { id: 208, image: 'https://i.pinimg.com/1200x/e1/24/76/e1247634fb5620fa939327251e94b4bc.jpg', title: 'Lace Trim Blouse', price: 29.50, hasXS: true },
  { id: 209, image: 'https://i.pinimg.com/736x/7b/49/81/7b49818db3fa938bf133cba70c26c0cd.jpg', title: 'Wrap Dress', price: 37.99, hasXS: true },
  { id: 210, image: 'https://i.pinimg.com/1200x/8e/91/93/8e9193f0dee1ed911ef3b6920d1f19c6.jpg', title: 'Knit Cardigan', price: 31.99, hasXS: true }
];

const NewIn = () => {
  return <Category categoryName="New In" products={newInProducts} />;
};

export default NewIn;