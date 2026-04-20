import React from 'react';
import Category from './Category';

// Sample products for Curve category
const curveProducts = [
  { id: 701, image: 'https://i.pinimg.com/1200x/8e/91/93/8e9193f0dee1ed911ef3b6920d1f19c6.jpg', title: 'Flattering Maxi Dress', price: 34.99, hasXS: true },
  { id: 702, image: 'https://i.pinimg.com/1200x/d7/48/45/d74845533fbd376bfaa64a46d511e8c7.jpg', title: 'Comfortable Plus Size Top', price: 22.50, hasXS: true },
  { id: 703, image: 'https://i.pinimg.com/736x/be/f4/53/bef453d8698ec334149fdf7062d12e02.jpg', title: 'Stretchy Denim Jeans', price: 29.99, hasXS: true },
  { id: 704, image: 'https://i.pinimg.com/736x/a8/12/66/a812664b3e3e2e084365beb1639000f7.jpg', title: 'Elegant Two-Piece Set', price: 39.99, hasXS: true },
  { id: 705, image: 'https://i.pinimg.com/1200x/85/c9/17/85c9170a07b60400492176508bcc0bdc.jpg', title: 'Cozy Knit Sweater', price: 27.50, hasXS: true },
  { id: 706, image: 'https://i.pinimg.com/1200x/0c/07/2d/0c072d5957aa7a86df28bdd4e6416c22.jpg', title: 'Professional Blazer', price: 45.99, hasXS: true },
  { id: 707, image: 'https://i.pinimg.com/1200x/0e/da/f9/0edaf921a665944b02b9be0000cb6fbe.jpg', title: 'A-Line Midi Skirt', price: 24.99, hasXS: true },
  { id: 708, image: 'https://i.pinimg.com/1200x/e1/24/76/e1247634fb5620fa939327251e94b4bc.jpg', title: 'Silk Blouse', price: 21.50, hasXS: true },
  { id: 709, image: 'https://i.pinimg.com/736x/7b/49/81/7b49818db3fa938bf133cba70c26c0cd.jpg', title: 'Chic Jumpsuit', price: 36.99, hasXS: true },
  { id: 710, image: 'https://i.pinimg.com/1200x/8e/91/93/8e9193f0dee1ed911ef3b6920d1f19c6.jpg', title: 'Long Cardigan', price: 29.50, hasXS: true }
];

const Curve = () => {
  return <Category categoryName="Curve" products={curveProducts} />;
};

export default Curve;