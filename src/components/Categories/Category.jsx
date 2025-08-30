import React, { useState } from 'react';
import './Categories.css';
import { FiShoppingBag } from 'react-icons/fi';
import Notification from '../Notification/Notification';

const Category = ({ categoryName, products }) => {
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
        name: product.title || product.description,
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
      message: `${product.title || product.description} added to cart!`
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
      <div className="categories-container">
        <div className="categories-header">
          <h2>{categoryName}</h2>
          <button className="view-all-button">View All</button>
        </div>
        
        <div className="categories-grid">
          {products.map(product => (
            <div className="product-item" key={product.id}>
              <div className="product-image-container">
                <img src={product.image} alt={product.title || product.description} />
                {product.hasXS && <span className="size-badge">XS</span>}
              </div>
              <div className="product-details">
                <h3 className="product-title">{product.title || product.description}</h3>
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

export default Category;