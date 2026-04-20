import React, { useState } from 'react';
import './Recommended.css';
import { FiShoppingBag } from 'react-icons/fi';
import Notification from '../Notification/Notification';

const recommendedProducts = [
  { id: 1, image: 'https://i.pinimg.com/1200x/8e/91/93/8e9193f0dee1ed911ef3b6920d1f19c6.jpg', title: 'BARENY ROSE Plus Size Women Ombre Blue', price: 9.70, hasXS: true },
  { id: 2, image: 'https://i.pinimg.com/1200x/d7/48/45/d74845533fbd376bfaa64a46d511e8c7.jpg', title: 'Sockets Vintage Elegant Jacquard Pants', price: 16.50, hasXS: true },
  { id: 3, image: 'https://i.pinimg.com/736x/be/f4/53/bef453d8698ec334149fdf7062d12e02.jpg', title: 'Sunrino Casual Mermaid Letter & Number 23', price: 9.50, hasXS: true },
  { id: 4, image: 'https://i.pinimg.com/736x/a8/12/66/a812664b3e3e2e084365beb1639000f7.jpg', title: 'AGYLV Vintage Casual Loose Shirt', price: 21.84, hasXS: true },
  { id: 5, image: 'https://i.pinimg.com/1200x/85/c9/17/85c9170a07b60400492176508bcc0bdc.jpg', title: 'Sanheng Plus Shirt Solid Color', price: 12.70, hasXS: true },
  { id: 6, image: 'https://i.pinimg.com/1200x/0c/07/2d/0c072d5957aa7a86df28bdd4e6416c22.jpg', title: 'Glamous Plus Size Elegant Luxurious Dress', price: 85.10, hasXS: true },
  { id: 7, image: 'https://i.pinimg.com/1200x/0e/da/f9/0edaf921a665944b02b9be0000cb6fbe.jpg', title: 'Style Nest Lady Plus Size Denim Slip Dress', price: 14.50, hasXS: true, isOnSale: true },
  { id: 8, image: 'https://i.pinimg.com/1200x/e1/24/76/e1247634fb5620fa939327251e94b4bc.jpg', title: 'ROMWE Casual Print Sports Jersey Style', price: 9.30, hasXS: true },
  { id: 9, image: 'https://i.pinimg.com/736x/7b/49/81/7b49818db3fa938bf133cba70c26c0cd.jpg', title: 'GloryStar Women\'s Crop Tank Top Sets', price: 12.00, hasXS: true },
  { id: 10, image: 'https://i.pinimg.com/1200x/8e/91/93/8e9193f0dee1ed911ef3b6920d1f19c6.jpg', title: 'Casual Turndown Collar Long Sleeve Shirt', price: 14.25, hasXS: true, isOnSale: true },
  { id: 11, image: 'https://i.pinimg.com/1200x/d7/48/45/d74845533fbd376bfaa64a46d511e8c7.jpg', title: 'Vintage Floral Print Summer Dress', price: 18.90, hasXS: true },
  { id: 12, image: 'https://i.pinimg.com/736x/be/f4/53/bef453d8698ec334149fdf7062d12e02.jpg', title: 'Casual Oversized Graphic Tee', price: 11.20, hasXS: true },
  { id: 13, image: 'https://i.pinimg.com/736x/a8/12/66/a812664b3e3e2e084365beb1639000f7.jpg', title: 'Elegant Office Blazer Set', price: 32.50, hasXS: true, isOnSale: true },
  { id: 14, image: 'https://i.pinimg.com/1200x/85/c9/17/85c9170a07b60400492176508bcc0bdc.jpg', title: 'Bohemian Maxi Skirt', price: 15.80, hasXS: true },
  { id: 15, image: 'https://i.pinimg.com/1200x/0c/07/2d/0c072d5957aa7a86df28bdd4e6416c22.jpg', title: 'Classic Denim Jacket', price: 24.99, hasXS: true }
];

const Recommended = () => {
  const [notification, setNotification] = useState({ isVisible: false, message: '' });

  const handleAddToCart = (product) => {
    // Get existing cart items from localStorage
    const savedCart = localStorage.getItem('cart');
    let cartItems = savedCart ? JSON.parse(savedCart) : [];
    
    // Check if product already exists in cart
    const existingItemIndex = cartItems.findIndex(item => item.id === product.id);
    
    if (existingItemIndex >= 0) {
      // If product exists, increase quantity
      cartItems[existingItemIndex].quantity += 1;
    } else {
      // If product doesn't exist, add new item
      cartItems.push({
        id: product.id,
        name: product.title,
        price: product.price,
        image: product.image,
        quantity: 1
      });
    }
    
    // Save updated cart to localStorage
    localStorage.setItem('cart', JSON.stringify(cartItems));
    
    // Update cart count
    const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);
    localStorage.setItem('cartCount', totalItems.toString());
    
    // Dispatch storage event to update header cart count
    window.dispatchEvent(new StorageEvent('storage', {
      key: 'cartCount',
      newValue: totalItems.toString()
    }));
    
    // Show notification
    setNotification({
      isVisible: true,
      message: `${product.title} added to cart!`
    });
    
    // Hide notification after 3 seconds
    setTimeout(() => {
      setNotification({ ...notification, isVisible: false });
    }, 3000);
  };

  return (
    <>
      <Notification 
        message={notification.message} 
        isVisible={notification.isVisible} 
      />
      <div className="recommended-container">
        <div className="recommended-header">
          <h2>Recommend</h2>
          <button className="view-all-button">View All</button>
        </div>
        
        <div className="recommended-grid">
          {recommendedProducts.map(product => (
            <div className="product-item" key={product.id}>
              <div className="product-image-container">
                <img src={product.image} alt={product.title} />
                {product.hasXS && <span className="size-badge">XS</span>}
              </div>
              <div className="product-details">
                <h3 className="product-title">{product.title}</h3>
                <div className="product-info">
                  <div className="product-price">
                    <span className="currency">$</span>
                    <span className="amount">{Math.floor(product.price)}</span>
                    <span className="decimal">.{(product.price % 1).toFixed(2).substring(2)}</span>
                    {product.isOnSale && <span className="sale-tag">SALE</span>}
                  </div>
                  <div className="cart-icon-container" onClick={() => handleAddToCart(product)}>
                    <FiShoppingBag />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="view-more-container">
          <button className="view-more-button">
            View More <span className="arrow-down">▼</span>
          </button>
        </div>
      </div>
    </>
  );
};

export default Recommended;