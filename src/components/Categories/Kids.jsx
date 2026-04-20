import React from 'react';
import Category from './Category';

// Sample products for Kids category
const kidsProducts = [
  { id: 601, image: 'https://i.pinimg.com/1200x/8e/91/93/8e9193f0dee1ed911ef3b6920d1f19c6.jpg', title: 'Cute Princess Dress', price: 19.99, hasXS: true },
  { id: 602, image: 'https://i.pinimg.com/1200x/d7/48/45/d74845533fbd376bfaa64a46d511e8c7.jpg', title: 'Fun Graphic T-Shirt', price: 12.50, hasXS: true },
  { id: 603, image: 'https://i.pinimg.com/736x/be/f4/53/bef453d8698ec334149fdf7062d12e02.jpg', title: 'Comfortable Jeans', price: 16.99, hasXS: true },
  { id: 604, image: 'https://i.pinimg.com/736x/a8/12/66/a812664b3e3e2e084365beb1639000f7.jpg', title: 'Matching Outfit Set', price: 24.99, hasXS: true },
  { id: 605, image: 'https://i.pinimg.com/1200x/85/c9/17/85c9170a07b60400492176508bcc0bdc.jpg', title: 'Warm Knit Sweater', price: 18.50, hasXS: true },
  { id: 606, image: 'https://i.pinimg.com/1200x/0c/07/2d/0c072d5957aa7a86df28bdd4e6416c22.jpg', title: 'Waterproof Rain Jacket', price: 22.99, hasXS: true },
  { id: 607, image: 'https://i.pinimg.com/1200x/0e/da/f9/0edaf921a665944b02b9be0000cb6fbe.jpg', title: 'Playful Shorts', price: 14.99, hasXS: true },
  { id: 608, image: 'https://i.pinimg.com/1200x/e1/24/76/e1247634fb5620fa939327251e94b4bc.jpg', title: 'Comfortable Sneakers', price: 19.99, hasXS: true },
  { id: 609, image: 'https://i.pinimg.com/736x/7b/49/81/7b49818db3fa938bf133cba70c26c0cd.jpg', title: 'Sun Protection Hat', price: 9.99, hasXS: true },
  { id: 610, image: 'https://i.pinimg.com/1200x/8e/91/93/8e9193f0dee1ed911ef3b6920d1f19c6.jpg', title: 'Kids Swimsuit Set', price: 16.99, hasXS: true }
];

const Kids = () => {
  return <Category categoryName="Kids" products={kidsProducts} />;
};

export default Kids;