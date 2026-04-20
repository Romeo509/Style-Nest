import React from 'react';
import Category from './Category';

// Sample products for Beauty category
const beautyProducts = [
  { id: 1301, image: 'https://i.pinimg.com/1200x/8e/91/93/8e9193f0dee1ed911ef3b6920d1f19c6.jpg', title: 'Moisturizing Cream', price: 24.99, hasXS: true },
  { id: 1302, image: 'https://i.pinimg.com/1200x/d7/48/45/d74845533fbd376bfaa64a46d511e8c7.jpg', title: 'Lipstick Set', price: 19.99, hasXS: true },
  { id: 1303, image: 'https://i.pinimg.com/736x/be/f4/53/bef453d8698ec334149fdf7062d12e02.jpg', title: 'Facial Cleanser', price: 16.99, hasXS: true },
  { id: 1304, image: 'https://i.pinimg.com/736x/a8/12/66/a812664b3e3e2e084365beb1639000f7.jpg', title: 'Perfume', price: 39.99, hasXS: true },
  { id: 1305, image: 'https://i.pinimg.com/1200x/85/c9/17/85c9170a07b60400492176508bcc0bdc.jpg', title: 'Eye Shadow Palette', price: 29.99, hasXS: true },
  { id: 1306, image: 'https://i.pinimg.com/1200x/0c/07/2d/0c072d5957aa7a86df28bdd4e6416c22.jpg', title: 'Hair Conditioner', price: 14.99, hasXS: true },
  { id: 1307, image: 'https://i.pinimg.com/1200x/0e/da/f9/0edaf921a665944b02b9be0000cb6fbe.jpg', title: 'Sunscreen Lotion', price: 22.99, hasXS: true },
  { id: 1308, image: 'https://i.pinimg.com/1200x/e1/24/76/e1247634fb5620fa939327251e94b4bc.jpg', title: 'Face Mask Set', price: 34.99, hasXS: true },
  { id: 1309, image: 'https://i.pinimg.com/736x/7b/49/81/7b49818db3fa938bf133cba70c26c0cd.jpg', title: 'Nail Polish', price: 9.99, hasXS: true },
  { id: 1310, image: 'https://i.pinimg.com/1200x/8e/91/93/8e9193f0dee1ed911ef3b6920d1f19c6.jpg', title: 'Body Scrub', price: 17.99, hasXS: true }
];

const Beauty = () => {
  return <Category categoryName="Beauty" products={beautyProducts} />;
};

export default Beauty;