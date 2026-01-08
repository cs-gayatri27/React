import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="overlay">
        <div className="hero-content">
          <h1>Take photos with our app</h1>
          <p>Super simple installment: free of charge</p>

          <button className="download-btn">
            Download
            <span className="icons">  🤖 </span>
          </button>
        </div>

        <button className="tour-btn">Take Tour →</button>
      </div>
    </section>
  );
};

export default Hero;
