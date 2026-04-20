import React from 'react';
import Category from './Category';

// Sample products for Just for You category
const justForYouProducts = [
  { id: 101, image: 'https://i.pinimg.com/1200x/8e/91/93/8e9193f0dee1ed911ef3b6920d1f19c6.jpg', title: 'Summer Floral Dress', price: 29.99, hasXS: true },
  { id: 102, image: 'https://i.pinimg.com/1200x/d7/48/45/d74845533fbd376bfaa64a46d511e8c7.jpg', title: 'Casual Striped Top', price: 19.50, hasXS: true },
  { id: 103, image: 'https://i.pinimg.com/736x/be/f4/53/bef453d8698ec334149fdf7062d12e02.jpg', title: 'Classic Denim Jacket', price: 45.00, hasXS: true },
  { id: 104, image: 'https://i.pinimg.com/736x/a8/12/66/a812664b3e3e2e084365beb1639000f7.jpg', title: 'Flowy Maxi Skirt', price: 32.99, hasXS: true },
  { id: 105, image: 'https://i.pinimg.com/1200x/85/c9/17/85c9170a07b60400492176508bcc0bdc.jpg', title: 'Cozy Knit Sweater', price: 38.50, hasXS: true },
  { id: 106, image: 'https://i.pinimg.com/1200x/0c/07/2d/0c072d5957aa7a86df28bdd4e6416c22.jpg', title: 'Elegant Blazer', price: 55.00, hasXS: true },
  { id: 107, image: 'https://i.pinimg.com/1200x/0e/da/f9/0edaf921a665944b02b9be0000cb6fbe.jpg', title: 'High Waist Jeans', price: 35.99, hasXS: true },
  { id: 108, image: 'https://i.pinimg.com/1200x/e1/24/76/e1247634fb5620fa939327251e94b4bc.jpg', title: 'Silk Blouse', price: 27.50, hasXS: true },
  { id: 109, image: 'https://i.pinimg.com/736x/7b/49/81/7b49818db3fa938bf133cba70c26c0cd.jpg', title: 'Chic Jumpsuit', price: 42.00, hasXS: true },
  { id: 110, image: 'https://i.pinimg.com/1200x/8e/91/93/8e9193f0dee1ed911ef3b6920d1f19c6.jpg', title: 'Long Cardigan', price: 33.99, hasXS: true }
];

const JustForYou = () => {
  return <Category categoryName="Just for You" products={justForYouProducts} />;
};

export default JustForYou;