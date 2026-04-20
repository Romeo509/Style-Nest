import React, { useState, useEffect } from 'react';
import './MobileView.css';
import { FiChevronRight, FiShoppingBag } from 'react-icons/fi';
import Notification from '../Notification/Notification';

// Sample product data for Trends slide
const trendProducts = [
  { id: 1, image: 'https://i.pinimg.com/736x/a8/12/66/a812664b3e3e2e084365beb1639000f7.jpg', price: 19.50, description: 'Two Piece Set', tag: '#TwoPieceSet' },
  { id: 2, image: 'https://i.pinimg.com/1200x/85/c9/17/85c9170a07b60400492176508bcc0bdc.jpg', price: 12.75, description: 'Pink Lounge Set', tag: '' }
];

// Sample product data for Top Sellers slide
const topSellerProducts = [
  { id: 3, image: 'https://i.pinimg.com/1200x/8e/91/93/8e9193f0dee1ed911ef3b6920d1f19c6.jpg', price: 1.99, description: 'Insulated Tumbler', tag: '' },
  { id: 4, image: 'https://i.pinimg.com/1200x/d7/48/45/d74845533fbd376bfaa64a46d511e8c7.jpg', price: 0.99, description: 'Glass Set', tag: '' }
];

const MobileView = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [notification, setNotification] = useState({ isVisible: false, message: '' });
  
  // Slide data with background and products
  const slides = [
    {
      background: 'linear-gradient(135deg, #9370DB, #B19CD9)',
      title: 'Trends',
      products: trendProducts,
      tagline: '#TwoPieceSet'
    },
    {
      background: 'linear-gradient(135deg, #FF6B6B, #FFAB76)',
      title: '500K+ Top Sellers',
      subtitle: 'Cozy Season Deals',
      products: topSellerProducts,
      buttonText: 'Save Now'
    }
  ];
  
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
  
  // Auto transition every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide(prev => (prev + 1) % slides.length);
    }, 3000);
    
    return () => clearInterval(interval);
  }, []);
  
  return (
    <>
      <Notification 
        message={notification.message} 
        isVisible={notification.isVisible} 
      />
      <div className="mobile-view-container">
        <div className="mobile-slider">
          {slides.map((slide, index) => (
            <div 
              key={index}
              className={`mobile-slide ${index === activeSlide ? 'active' : ''}`}
              style={{ background: slide.background }}
            >
              <div className="mobile-slide-content">
                <div className="mobile-slide-info">
                  <h2 className="mobile-slide-title">{slide.title}</h2>
                  {slide.subtitle && <h3 className="mobile-slide-subtitle">{slide.subtitle}</h3>}
                  {slide.tagline && <div className="mobile-slide-tagline">{slide.tagline}</div>}
                  {slide.buttonText && (
                    <button className="mobile-slide-button">
                      {slide.buttonText} <FiChevronRight />
                    </button>
                  )}
                </div>
                
                <div className="mobile-products">
                  {slide.products.map(product => (
                    <div className="mobile-product-card" key={product.id}>
                      <div className="mobile-product-image">
                        <img src={product.image} alt={product.description} />
                      </div>
                      <div className="mobile-product-details">
                        <p className="mobile-product-description">{product.description}</p>
                        <div className="mobile-product-info">
                          <div className="mobile-product-price">
                            <span className="currency">$</span>
                            <span className="amount">{Math.floor(product.price)}</span>
                            <span className="decimal">.{(product.price % 1).toFixed(2).substring(2)}</span>
                          </div>
                          <div className="mobile-cart-icon-container" onClick={() => handleAddToCart(product)}>
                            <FiShoppingBag />
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Navigation dots */}
        <div className="mobile-slider-dots">
          {slides.map((_, index) => (
            <button 
              key={index}
              className={`mobile-slider-dot ${index === activeSlide ? 'active' : ''}`} 
              onClick={() => setActiveSlide(index)}
            ></button>
          ))}
        </div>
      </div>
    </>
  );
};

export default MobileView;