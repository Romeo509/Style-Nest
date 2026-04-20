import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiSearch, FiUser, FiShoppingBag, FiX } from 'react-icons/fi';
import { RiGlobalLine } from 'react-icons/ri';
import Cart from '../Cart/Cart';
import './Header.css';

const Header = () => {
  const location = useLocation();
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [showCartModal, setShowCartModal] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  
  // Load cart count from localStorage on component mount
  useEffect(() => {
    const savedCartCount = localStorage.getItem('cartCount');
    if (savedCartCount) {
      setCartCount(parseInt(savedCartCount, 10));
    }
    
    // Listen for cart count changes
    const handleStorageChange = (e) => {
      if (e.key === 'cartCount') {
        setCartCount(e.newValue ? parseInt(e.newValue, 10) : 0);
      }
    };
    
    window.addEventListener('storage', handleStorageChange);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);
  
  const toggleSearchModal = () => {
    setShowSearchModal(!showSearchModal);
  };
  
  const toggleCartModal = () => {
    setShowCartModal(!showCartModal);
  };
  
  const updateCartCount = (count) => {
    setCartCount(count);
  };
  
  return (
    <header className="header">
      <div className="header-top">
        <div className="logo">
          <Link to="/"><h1>Style Nest</h1></Link>
        </div>
        
        {/* Desktop Search Bar */}
        <div className="search-bar desktop-search">
          <input type="text" placeholder="Nails" />
          <button className="search-button">
            <FiSearch />
          </button>
        </div>
        
        <div className="header-icons">
          {/* Mobile Search Icon */}
          <div className="icon-item mobile-search-icon" onClick={toggleSearchModal}>
            <FiSearch />
          </div>
          
          <div className="icon-item">
            <FiUser />
          </div>
          <div className="icon-item" onClick={toggleCartModal}>
            <div className="cart-count">{cartCount}</div>
            <FiShoppingBag />
          </div>
          <div className="icon-item">
            <RiGlobalLine />
          </div>
        </div>
      </div>
      
      {/* Search Modal for Mobile */}
      {showSearchModal && (
        <div className="search-modal">
          <div className="search-modal-content">
            <div className="search-modal-header">
              <h3>Search</h3>
              <button className="close-modal" onClick={toggleSearchModal}>
                <FiX />
              </button>
            </div>
            <div className="search-modal-input">
              <input type="text" placeholder="Search for products..." />
              <button className="search-button">
                <FiSearch />
              </button>
            </div>
            <div className="search-suggestions">
              <h4>Popular Searches</h4>
              <div className="suggestion-tags">
                <span className="suggestion-tag">Dresses</span>
                <span className="suggestion-tag">Tops</span>
                <span className="suggestion-tag">Shoes</span>
                <span className="suggestion-tag">Bags</span>
                <span className="suggestion-tag">Accessories</span>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Cart Modal */}
      <Cart isOpen={showCartModal} onClose={toggleCartModal} updateCartCount={updateCartCount} />
      
      <nav className="main-nav">
        <ul>
          <li><Link to="/just-for-you" className={location.pathname === '/just-for-you' ? 'active' : ''}>Just for You</Link></li>
          <li><Link to="/new-in" className={location.pathname === '/new-in' ? 'active' : ''}>New In</Link></li>
          <li><Link to="/sale" className={location.pathname === '/sale' ? 'active' : ''}>Sale</Link></li>
          <li><Link to="/women-clothing" className={location.pathname === '/women-clothing' ? 'active' : ''}>Women Clothing</Link></li>
          <li><Link to="/beachwear" className={location.pathname === '/beachwear' ? 'active' : ''}>Beachwear</Link></li>
          <li><Link to="/kids" className={location.pathname === '/kids' ? 'active' : ''}>Kids</Link></li>
          <li><Link to="/curve" className={location.pathname === '/curve' ? 'active' : ''}>Curve</Link></li>
          <li><Link to="/men-clothing" className={location.pathname === '/men-clothing' ? 'active' : ''}>Men Clothing</Link></li>
          <li><Link to="/underwear-sleepwear" className={location.pathname === '/underwear-sleepwear' ? 'active' : ''}>Underwear & Sleepwear</Link></li>
          <li><Link to="/shoes" className={location.pathname === '/shoes' ? 'active' : ''}>Shoes</Link></li>
          <li><Link to="/home-kitchen" className={location.pathname === '/home-kitchen' ? 'active' : ''}>Home & Kitchen</Link></li>
          <li><Link to="/jewelry-accessories" className={location.pathname === '/jewelry-accessories' ? 'active' : ''}>Jewelry & Accessories</Link></li>
          <li><Link to="/beauty" className={location.pathname === '/beauty' ? 'active' : ''}>Beauty</Link></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;