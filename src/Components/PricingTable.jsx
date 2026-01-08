// PricingTable.jsx

import React from 'react';
import './PricingTable.css';

const plans = [
  {
    name: 'Basic',
    features: ['250 Photos', '10 Features', 'No Ads', 'Office hours Support'],
    price: '$25',
  },
  {
    name: 'Premium',
    features: ['1000 Photos', '50 Features', 'No Ads', 'Endless Support'],
    price: '$99',
  },
];

export default function PricingTable() {
  return (
    <section>
    <div className="pricing-container">
      <h1>Pricing</h1>
      <p>Choose a pricing plan that fits your needs.</p>
      <div className="plans">
        {plans.map((plan, index) => (
          <div key={index} className="plan-card">
            <h2>{plan.name} Plan</h2>
            <ul>
              {plan.features.map((feature, i) => (
                <li key={i}>{feature}</li>
              ))}
            </ul>
            <div className="price">{plan.price}</div>
            <button className="download-btn">Download</button>
          </div>
        ))}
      </div>
    </div>
    </section>
  );
}
