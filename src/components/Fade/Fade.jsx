import React, { useState, useEffect } from 'react';
import './Fade.css';
import Trend from '../Trend/Trend';
import TopSeller from '../TopSeller/TopSeller';

const Fade = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  
  // Auto transition every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide(prev => (prev + 1) % 2);
    }, 3000);
    
    return () => clearInterval(interval);
  }, []);
  
  // Go to specific slide
  const goToSlide = (index) => {
    setActiveSlide(index);
  };

  return (
    <div className="fade-container">
      <div className="fade-slider">
        {/* First slide - Trend */}
        <div className={`fade-slide ${activeSlide === 0 ? 'active' : ''}`}>
          <Trend />
        </div>
        
        {/* Second slide - TopSeller */}
        <div className={`fade-slide ${activeSlide === 1 ? 'active' : ''}`}>
          <TopSeller />
        </div>
      </div>
      
      {/* Dot Indicators */}
      <div className="fade-dots">
        <button 
          className={`fade-dot ${activeSlide === 0 ? 'active' : ''}`} 
          onClick={() => goToSlide(0)}
        ></button>
        <button 
          className={`fade-dot ${activeSlide === 1 ? 'active' : ''}`} 
          onClick={() => goToSlide(1)}
        ></button>
      </div>
    </div>
  );
};

export default Fade;