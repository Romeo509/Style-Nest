import React, { useState } from 'react';
import { FiChevronRight, FiShoppingBag } from 'react-icons/fi';
import './TopSeller.css';
import Notification from '../Notification/Notification';

const topSellerProducts = [
  { id: 5, image: 'https://i.pinimg.com/1200x/8e/91/93/8e9193f0dee1ed911ef3b6920d1f19c6.jpg', price: 1.44, description: 'White Insulated Tumbler' },
  { id: 6, image: 'https://i.pinimg.com/1200x/d7/48/45/d74845533fbd376bfaa64a46d511e8c7.jpg', price: 1.50, description: 'LED Vanity Mirror with Lights' },
  { id: 7, image: 'https://i.pinimg.com/736x/be/f4/53/bef453d8698ec334149fdf7062d12e02.jpg', price: 8.88, description: 'Cozy Baby Clothing Set' }
];

const TopSeller = () => {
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
        name: product.description,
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
      message: `${product.description} added to cart!`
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
      <div className="top-seller-slide">
        <div className="top-seller-content">
          <div className="top-seller-info">
            <p className="top-seller-subtitle">500K+ Top Sellers</p>
            <h2 className="top-seller-title">Cozy Season Deals</h2>
            <button className="save-now-button">
              SAVE NOW <FiChevronRight />
            </button>
          </div>
          <div className="product-container">
            {topSellerProducts.map(product => (
              <div className="product-card" key={product.id}>
                <div className="product-image">
                  <img src={product.image} alt={product.description} />
                </div>
                <div className="product-details">
                  <p className="product-description">{product.description}</p>
                  <div className="product-info">
                    <div className="product-price">
                      <span className="currency">$</span>
                      <span className="amount">{Math.floor(product.price)}</span>
                      <span className="decimal">.{(product.price % 1).toFixed(2).substring(2)}</span>
                    </div>
                    <div className="cart-icon-container" onClick={() => handleAddToCart(product)}>
                      <FiShoppingBag />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default TopSeller;