import React from 'react';
import './Footer.css';
import { FiFacebook, FiInstagram, FiTwitter, FiYoutube, FiGlobe, FiCreditCard, FiTruck, FiPackage, FiHeadphones } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="footer">
      {/* Upper Footer Section */}
      <div className="upper-footer">
        <div className="footer-column">
          <h3>CUSTOMER SERVICE</h3>
          <ul>
            <li><a href="#">Help Center</a></li>
            <li><a href="#">How to Order</a></li>
            <li><a href="#">Track Your Order</a></li>
            <li><a href="#">Shipping & Delivery</a></li>
            <li><a href="#">Returns & Refunds</a></li>
            <li><a href="#">Contact Us</a></li>
          </ul>
        </div>
        
        <div className="footer-column">
          <h3>ABOUT STYLE NEST</h3>
          <ul>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Careers</a></li>
            <li><a href="#">News</a></li>
            <li><a href="#">Sustainability</a></li>
            <li><a href="#">Investor Relations</a></li>
            <li><a href="#">Affiliate Program</a></li>
          </ul>
        </div>
        
        <div className="footer-column">
          <h3>LEGAL & PRIVACY</h3>
          <ul>
            <li><a href="#">Terms & Conditions</a></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Cookie Policy</a></li>
            <li><a href="#">Accessibility</a></li>
            <li><a href="#">Intellectual Property</a></li>
            <li><a href="#">Modern Slavery Statement</a></li>
          </ul>
        </div>
        
        <div className="footer-column">
          <h3>CONNECT WITH US</h3>
          <div className="social-icons">
            <a href="#" aria-label="Facebook"><FiFacebook /></a>
            <a href="#" aria-label="Instagram"><FiInstagram /></a>
            <a href="#" aria-label="Twitter"><FiTwitter /></a>
            <a href="#" aria-label="YouTube"><FiYoutube /></a>
          </div>
          <div className="newsletter-signup">
            <h4>SIGN UP FOR STYLE NEST STYLE NEWS</h4>
            <div className="email-signup">
              <input type="email" placeholder="Your email address" />
              <button>SUBSCRIBE</button>
            </div>
          </div>
          <div className="app-download">
            <h4>DOWNLOAD THE APP</h4>
            <div className="app-buttons">
              <a href="#" className="app-button">App Store</a>
              <a href="#" className="app-button">Google Play</a>
            </div>
          </div>
        </div>
      </div>
      
      {/* Middle Footer Section */}
      <div className="middle-footer">
        <div className="service-features">
          <div className="service-feature">
            <FiTruck className="feature-icon" />
            <div className="feature-text">
              <h4>Fast Shipping</h4>
              <p>Quick delivery to your doorstep</p>
            </div>
          </div>
          <div className="service-feature">
            <FiPackage className="feature-icon" />
            <div className="feature-text">
              <h4>Easy Returns</h4>
              <p>30-day postage-paid returns</p>
            </div>
          </div>
          <div className="service-feature">
            <FiCreditCard className="feature-icon" />
            <div className="feature-text">
              <h4>Secure Payment</h4>
              <p>Multiple payment methods</p>
            </div>
          </div>
          <div className="service-feature">
            <FiHeadphones className="feature-icon" />
            <div className="feature-text">
              <h4>24/7 Support</h4>
              <p>Customer service always available</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Lower Footer Section */}
      <div className="lower-footer">
        <div className="payment-methods">
          <h4>PAYMENT METHODS</h4>
          <div className="payment-icons">
            <span className="payment-icon">Visa</span>
            <span className="payment-icon">Mastercard</span>
            <span className="payment-icon">PayPal</span>
            <span className="payment-icon">Apple Pay</span>
            <span className="payment-icon">Google Pay</span>
          </div>
        </div>
        
        <div className="language-selector">
          <FiGlobe />
          <select>
            <option>English</option>
            <option>Español</option>
            <option>Français</option>
            <option>Deutsch</option>
            <option>Italiano</option>
          </select>
        </div>
        
        <div className="copyright">
          <p>&copy; 2025 Style Nest All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;