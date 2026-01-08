import React from 'react';
import './WhyBuy.css';

const WhyBuy = () => {
  return (
    <section className="whybuy">
      <div className="whybuy-left">
        <h1>The App</h1>
        <h2>Why buy it?</h2>

        <p>
          <strong>Take photos like a pro.</strong> You should buy this app because
          lorem ipsum consectetur adipiscing elit, sed do eiusmod tempor
          incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam,
          quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
          commodo consequat.
        </p>

        <button className="download-btn">
          ⬇ Download Application
        </button>

        <div className="platforms">
          <span>Available for</span>
          <span className="icons">💻</span>
        </div>
      </div>

      <div className="whybuy-right">
        <div className="tablet">
          <img src="https://www.w3schools.com/w3images/img_app.jpg" alt="App Preview" />
        </div>
      </div>
    </section>
  );
};

export default WhyBuy;
