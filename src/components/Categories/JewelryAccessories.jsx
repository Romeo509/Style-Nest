import React from 'react';
import Category from './Category';

// Sample products for Jewelry & Accessories category
const jewelryAccessoriesProducts = [
  { id: 1201, image: 'https://i.pinimg.com/1200x/8e/91/93/8e9193f0dee1ed911ef3b6920d1f19c6.jpg', title: 'Gold Necklace', price: 45.99, hasXS: true },
  { id: 1202, image: 'https://i.pinimg.com/1200x/d7/48/45/d74845533fbd376bfaa64a46d511e8c7.jpg', title: 'Designer Handbag', price: 59.99, hasXS: true },
  { id: 1203, image: 'https://i.pinimg.com/736x/be/f4/53/bef453d8698ec334149fdf7062d12e02.jpg', title: 'Silver Earrings', price: 29.99, hasXS: true },
  { id: 1204, image: 'https://i.pinimg.com/736x/a8/12/66/a812664b3e3e2e084365beb1639000f7.jpg', title: 'Sunglasses', price: 24.99, hasXS: true },
  { id: 1205, image: 'https://i.pinimg.com/1200x/85/c9/17/85c9170a07b60400492176508bcc0bdc.jpg', title: 'Bracelet Set', price: 34.99, hasXS: true },
  { id: 1206, image: 'https://i.pinimg.com/1200x/0c/07/2d/0c072d5957aa7a86df28bdd4e6416c22.jpg', title: 'Scarf', price: 19.99, hasXS: true },
  { id: 1207, image: 'https://i.pinimg.com/1200x/0e/da/f9/0edaf921a665944b02b9be0000cb6fbe.jpg', title: 'Diamond Ring', price: 69.99, hasXS: true },
  { id: 1208, image: 'https://i.pinimg.com/1200x/e1/24/76/e1247634fb5620fa939327251e94b4bc.jpg', title: 'Watch', price: 79.99, hasXS: true },
  { id: 1209, image: 'https://i.pinimg.com/736x/7b/49/81/7b49818db3fa938bf133cba70c26c0cd.jpg', title: 'Anklet', price: 14.99, hasXS: true },
  { id: 1210, image: 'https://i.pinimg.com/1200x/8e/91/93/8e9193f0dee1ed911ef3b6920d1f19c6.jpg', title: 'Belt', price: 22.99, hasXS: true }
];

const JewelryAccessories = () => {
  return <Category categoryName="Jewelry & Accessories" products={jewelryAccessoriesProducts} />;
};

export default JewelryAccessories;