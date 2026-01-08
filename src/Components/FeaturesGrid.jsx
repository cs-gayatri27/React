// FeaturesGrid.jsx
import React from 'react';
import './FeaturesGrid.css';

const features = [
  { icon: '⚡', label: 'Fast', color: '#FFD700' },
  { icon: '❤️', label: 'Loved', color: '#FF4500' },
  { icon: '📷', label: 'Clarity', color: '#FFD700' },
  { icon: '🔋', label: 'Power', color: '#32CD32' },
  { icon: '💎', label: 'Sharp', color: '#FFFFFF' },
  { icon: '☁️', label: 'Cloud', color: '#1E90FF' },
  { icon: '🌐', label: 'Global', color: '#FFD700' },
  { icon: '💾', label: 'Storage', color: '#00FFFF' },
  { icon: '🔒', label: 'Secure', color: '#FF4500' },
];

export default function FeaturesGrid() {
  return (
    <section className="features-section">
    <div className="features-container">
      <h1>Features</h1>
      <p>This app is just so lorem ipsum.</p>
      <div className="grid">
        {features.map((feature, index) => (
          <div key={index} className="feature-item">
            <span className="icon" style={{ color: feature.color }}>{feature.icon}</span>
            <span className="label">{feature.label}</span>
          </div>
        ))}
      </div>
    </div>
    </section>
  );
}
