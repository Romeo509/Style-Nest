import React from 'react';
import Category from './Category';

// Sample products for Beachwear category
const beachwearProducts = [
  { id: 501, image: 'https://i.pinimg.com/1200x/8e/91/93/8e9193f0dee1ed911ef3b6920d1f19c6.jpg', title: 'Bikini Set', price: 29.99, hasXS: true },
  { id: 502, image: 'https://i.pinimg.com/1200x/d7/48/45/d74845533fbd376bfaa64a46d511e8c7.jpg', title: 'Beach Cover Up Dress', price: 24.50, hasXS: true },
  { id: 503, image: 'https://i.pinimg.com/736x/be/f4/53/bef453d8698ec334149fdf7062d12e02.jpg', title: 'Wide Brim Sun Hat', price: 15.99, hasXS: true },
  { id: 504, image: 'https://i.pinimg.com/736x/a8/12/66/a812664b3e3e2e084365beb1639000f7.jpg', title: 'Colorful Sarong', price: 18.99, hasXS: true },
  { id: 505, image: 'https://i.pinimg.com/1200x/85/c9/17/85c9170a07b60400492176508bcc0bdc.jpg', title: 'Boho Kaftan', price: 34.99, hasXS: true },
  { id: 506, image: 'https://i.pinimg.com/1200x/0c/07/2d/0c072d5957aa7a86df28bdd4e6416c22.jpg', title: 'One Piece Swimsuit', price: 27.50, hasXS: true },
  { id: 507, image: 'https://i.pinimg.com/1200x/0e/da/f9/0edaf921a665944b02b9be0000cb6fbe.jpg', title: 'Straw Beach Bag', price: 19.99, hasXS: true },
  { id: 508, image: 'https://i.pinimg.com/1200x/e1/24/76/e1247634fb5620fa939327251e94b4bc.jpg', title: 'Lace Beach Cover Up', price: 22.99, hasXS: true },
  { id: 509, image: 'https://i.pinimg.com/736x/7b/49/81/7b49818db3fa938bf133cba70c26c0cd.jpg', title: 'Designer Sunglasses', price: 25.99, hasXS: true },
  { id: 510, image: 'https://i.pinimg.com/1200x/8e/91/93/8e9193f0dee1ed911ef3b6920d1f19c6.jpg', title: 'Comfortable Flip Flops', price: 12.99, hasXS: true }
];

const Beachwear = () => {
  return <Category categoryName="Beachwear" products={beachwearProducts} />;
};

export default Beachwear;