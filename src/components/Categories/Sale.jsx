import React from 'react';
import Category from './Category';

// Sample products for Sale category
const saleProducts = [
  { id: 301, image: 'https://i.pinimg.com/1200x/8e/91/93/8e9193f0dee1ed911ef3b6920d1f19c6.jpg', title: 'Designer Dress - 50% Off', price: 25.00, hasXS: true, isOnSale: true },
  { id: 302, image: 'https://i.pinimg.com/1200x/d7/48/45/d74845533fbd376bfaa64a46d511e8c7.jpg', title: 'Summer Top - 30% Off', price: 14.00, hasXS: true, isOnSale: true },
  { id: 303, image: 'https://i.pinimg.com/736x/be/f4/53/bef453d8698ec334149fdf7062d12e02.jpg', title: 'Jeans - 40% Off', price: 29.99, hasXS: true, isOnSale: true },
  { id: 304, image: 'https://i.pinimg.com/736x/a8/12/66/a812664b3e3e2e084365beb1639000f7.jpg', title: 'Skirt - 35% Off', price: 19.50, hasXS: true, isOnSale: true },
  { id: 305, image: 'https://i.pinimg.com/1200x/85/c9/17/85c9170a07b60400492176508bcc0bdc.jpg', title: 'Sweater - 25% Off', price: 26.25, hasXS: true, isOnSale: true },
  { id: 306, image: 'https://i.pinimg.com/1200x/0c/07/2d/0c072d5957aa7a86df28bdd4e6416c22.jpg', title: 'Blazer - 45% Off', price: 38.50, hasXS: true, isOnSale: true },
  { id: 307, image: 'https://i.pinimg.com/1200x/0e/da/f9/0edaf921a665944b02b9be0000cb6fbe.jpg', title: 'Pants - 30% Off', price: 21.00, hasXS: true, isOnSale: true },
  { id: 308, image: 'https://i.pinimg.com/1200x/e1/24/76/e1247634fb5620fa939327251e94b4bc.jpg', title: 'Blouse - 20% Off', price: 15.60, hasXS: true, isOnSale: true },
  { id: 309, image: 'https://i.pinimg.com/736x/7b/49/81/7b49818db3fa938bf133cba70c26c0cd.jpg', title: 'Jumpsuit - 40% Off', price: 28.20, hasXS: true, isOnSale: true },
  { id: 310, image: 'https://i.pinimg.com/1200x/8e/91/93/8e9193f0dee1ed911ef3b6920d1f19c6.jpg', title: 'Cardigan - 35% Off', price: 19.50, hasXS: true, isOnSale: true }
];

const Sale = () => {
  return <Category categoryName="Sale" products={saleProducts} />;
};

export default Sale;