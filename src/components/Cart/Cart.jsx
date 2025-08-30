import React, { useState, useEffect } from 'react';
import { FiX, FiTrash2 } from 'react-icons/fi';
import './Cart.css';

const Cart = ({ isOpen, onClose, updateCartCount }) => {
  const [cartItems, setCartItems] = useState([]);
  const [showCheckoutForm, setShowCheckoutForm] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phoneNumber: '',
    city: '',
    address: ''
  });

  // Load cart items from localStorage when component mounts
  useEffect(() => {
    if (isOpen) {
      const savedCart = localStorage.getItem('cart');
      if (savedCart) {
        setCartItems(JSON.parse(savedCart));
      } else {
        setCartItems([]);
      }
    }
  }, [isOpen]);

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) {
      removeItem(id);
      return;
    }

    // Update quantity in localStorage
    const savedCart = localStorage.getItem('cart');
    let cartItems = savedCart ? JSON.parse(savedCart) : [];
    
    const updatedCart = cartItems.map(item => 
      item.id === id ? { ...item, quantity: newQuantity } : item
    );
    
    localStorage.setItem('cart', JSON.stringify(updatedCart));
    setCartItems(updatedCart);
    
    // Update cart count in header
    const totalItems = updatedCart.reduce((total, item) => total + item.quantity, 0);
    localStorage.setItem('cartCount', totalItems.toString());
    if (updateCartCount) {
      updateCartCount(totalItems);
    }
  };

  const removeItem = (id) => {
    // Remove item from localStorage
    const savedCart = localStorage.getItem('cart');
    let cartItems = savedCart ? JSON.parse(savedCart) : [];
    
    const updatedCart = cartItems.filter(item => item.id !== id);
    
    localStorage.setItem('cart', JSON.stringify(updatedCart));
    setCartItems(updatedCart);
    
    // Update cart count in header
    const totalItems = updatedCart.reduce((total, item) => total + item.quantity, 0);
    localStorage.setItem('cartCount', totalItems.toString());
    if (updateCartCount) {
      updateCartCount(totalItems);
    }
  };

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const handleCheckoutClick = () => {
    setShowCheckoutForm(true);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    // Validate form data
    if (formData.firstName && formData.lastName && formData.phoneNumber && formData.city && formData.address) {
      // In a real app, you would send this data to a server here
      setShowCheckoutForm(false);
      setShowConfirmation(true);
      
      // Clear cart after successful checkout
      localStorage.setItem('cart', JSON.stringify([]));
      setCartItems([]);
      localStorage.setItem('cartCount', '0');
      if (updateCartCount) {
        updateCartCount(0);
      }
    }
  };

  const closeConfirmation = () => {
    setShowConfirmation(false);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Checkout Form Modal */}
      {showCheckoutForm && (
        <div className="cart-modal-overlay" onClick={() => setShowCheckoutForm(false)}>
          <div className="cart-modal checkout-form-modal" onClick={e => e.stopPropagation()}>
            <div className="cart-header">
              <h2>Checkout Details</h2>
              <button className="close-button" onClick={() => setShowCheckoutForm(false)}>
                <FiX />
              </button>
            </div>
            
            <form className="checkout-form" onSubmit={handleFormSubmit}>
              <div className="form-group">
                <label htmlFor="firstName">First Name</label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleFormChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="lastName">Last Name</label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleFormChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="phoneNumber">Phone Number</label>
                <input
                  type="tel"
                  id="phoneNumber"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleFormChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="city">City</label>
                <input
                  type="text"
                  id="city"
                  name="city"
                  value={formData.city}
                  onChange={handleFormChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="address">Address</label>
                <textarea
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleFormChange}
                  required
                />
              </div>
              
              <div className="form-actions">
                <button type="button" className="cancel-button" onClick={() => setShowCheckoutForm(false)}>
                  Cancel
                </button>
                <button type="submit" className="submit-button">
                  Place Order
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      
      {/* Confirmation Modal */}
      {showConfirmation && (
        <div className="cart-modal-overlay" onClick={closeConfirmation}>
          <div className="cart-modal confirmation-modal" onClick={e => e.stopPropagation()}>
            <div className="confirmation-content">
              <h2>Order Confirmed!</h2>
              <p>Thank you for your purchase, {formData.firstName} {formData.lastName}!</p>
              <p>Your order has been placed successfully.</p>
              <p>We will deliver to {formData.city} at the address: {formData.address}</p>
              <p>Contact: {formData.phoneNumber}</p>
              <button className="close-button" onClick={closeConfirmation}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* Cart Modal */}
      {!showCheckoutForm && !showConfirmation && (
        <div className="cart-modal-overlay" onClick={onClose}>
          <div className="cart-modal" onClick={e => e.stopPropagation()}>
            <div className="cart-header">
              <h2>Your Cart ({cartItems.length})</h2>
              <button className="close-button" onClick={onClose}>
                <FiX />
              </button>
            </div>
            
            <div className="cart-content">
              {cartItems.length === 0 ? (
                <div className="empty-cart">
                  <p>Your cart is empty</p>
                </div>
              ) : (
                <>
                  <div className="cart-items">
                    {cartItems.map(item => (
                      <div key={item.id} className="cart-item">
                        <div className="item-image">
                          <img src={item.image} alt={item.name} />
                        </div>
                        <div className="item-details">
                          <h3>{item.name}</h3>
                          <p className="item-price">${item.price.toFixed(2)}</p>
                          <div className="quantity-controls">
                            <button 
                              className="quantity-btn"
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            >
                              -
                            </button>
                            <span className="quantity">{item.quantity}</span>
                            <button 
                              className="quantity-btn"
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            >
                              +
                            </button>
                          </div>
                        </div>
                        <button 
                          className="remove-item"
                          onClick={() => removeItem(item.id)}
                        >
                          <FiTrash2 />
                        </button>
                      </div>
                    ))}
                  </div>
                  
                  <div className="cart-summary">
                    <div className="summary-row">
                      <span>Subtotal</span>
                      <span>${getTotalPrice().toFixed(2)}</span>
                    </div>
                    <div className="summary-row">
                      <span>Shipping</span>
                      <span>Free</span>
                    </div>
                    <div className="summary-row total">
                      <span>Total</span>
                      <span>${getTotalPrice().toFixed(2)}</span>
                    </div>
                    
                    <button className="checkout-button" onClick={handleCheckoutClick}>
                      Proceed to Checkout
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Cart;