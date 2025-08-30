import React, { useState } from 'react';
import './Recommended.css';
import { FiShoppingBag } from 'react-icons/fi';
import Notification from '../Notification/Notification';

const recommendedProducts = [
  { id: 1, image: 'https://via.placeholder.com/300x400/87CEEB?text=Ombre+Blue+Top', title: 'BARENY ROSE Plus Size Women Ombre Blue', price: 9.70, hasXS: true },
  { id: 2, image: 'https://via.placeholder.com/300x400/D3D3D3?text=Elegant+Pants', title: 'Sockets Vintage Elegant Jacquard Pants', price: 16.50, hasXS: true },
  { id: 3, image: 'https://via.placeholder.com/300x400/000000?text=Black+Tee', title: 'Sunrino Casual Mermaid Letter & Number 23', price: 9.50, hasXS: true },
  { id: 4, image: 'https://via.placeholder.com/300x400/FFFFFF?text=White+Dress', title: 'AGYLV Vintage Casual Loose Shirt', price: 21.84, hasXS: true },
  { id: 5, image: 'https://via.placeholder.com/300x400/FFFFFF?text=White+Shirt', title: 'Sanheng Plus Shirt Solid Color', price: 12.70, hasXS: true },
  { id: 6, image: 'https://via.placeholder.com/300x400/FFC0CB?text=Elegant+Dress', title: 'Glamous Plus Size Elegant Luxurious Dress', price: 85.10, hasXS: true },
  { id: 7, image: 'https://via.placeholder.com/300x400/87CEEB?text=Denim+Dress', title: 'Style Nest Lady Plus Size Denim Slip Dress', price: 14.50, hasXS: true, isOnSale: true },
  { id: 8, image: 'https://via.placeholder.com/300x400/FFB6C1?text=Sport+Tee', title: 'ROMWE Casual Print Sports Jersey Style', price: 9.30, hasXS: true },
  { id: 9, image: 'https://via.placeholder.com/300x400/D3D3D3?text=Tank+Top+Set', title: 'GloryStar Women\'s Crop Tank Top Sets', price: 12.00, hasXS: true },
  { id: 10, image: 'https://via.placeholder.com/300x400/FFFFFF?text=White+Shirt', title: 'Casual Turndown Collar Long Sleeve Shirt', price: 14.25, hasXS: true, isOnSale: true }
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