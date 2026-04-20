import React, { useState } from 'react';
import './Trend.css';
import { FiShoppingBag } from 'react-icons/fi';
import Notification from '../Notification/Notification';

const trendProducts = [
  { id: 1, image: 'https://i.pinimg.com/736x/a8/12/66/a812664b3e3e2e084365beb1639000f7.jpg', price: 12.80, description: 'Elegant White Backless Dress', rating: 4.8 },
  { id: 2, image: 'https://i.pinimg.com/1200x/85/c9/17/85c9170a07b60400492176508bcc0bdc.jpg', price: 12.35, description: 'Silky Draped Sleeveless Top', rating: 4.6 },
  { id: 3, image: 'https://i.pinimg.com/1200x/0c/07/2d/0c072d5957aa7a86df28bdd4e6416c22.jpg', price: 20.80, description: 'Red Maxi Evening Dress', rating: 4.9 },
  { id: 4, image: 'https://i.pinimg.com/1200x/0e/da/f9/0edaf921a665944b02b9be0000cb6fbe.jpg', price: 11.30, description: 'Navy Contrast Collar Shirt', rating: 4.7 }
];

const Trend = () => {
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
      <div className="trend-container">
        <div className="trend-wrapper">
          <div className="trend-slide">
            <div className="trend-content">
              <div className="trend-info">
                <h2 className="trend-title">Trends</h2>
                <p className="trend-subtitle">#PartyWearGuide</p>
                <p className="trend-description">Discover our curated collection of trending styles perfect for your next event.</p>
                <button className="trend-button">
                  <span className="circle-icon">▶</span>
                  <span>Explore</span>
                </button>
              </div>
              <div className="product-container">
                {trendProducts.map(product => (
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
        </div>
      </div>
    </>
  );
};

export default Trend;