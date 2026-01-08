import React from 'react';
import './Footer.css';

export default function Footer() {
  const facebookIcon = 'https://cdn-icons-png.flaticon.com/512/124/124010.png';
  const linkedinIcon = 'https://cdn-icons-png.flaticon.com/512/174/174857.png';

  return (
    <section className="footer">
      <div className="social-icons">
        <a
          href="https://www.facebook.com/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Facebook"
        >
          <img
            src={facebookIcon}
            alt="Facebook"
            style={{ width: 32, height: 32, display: 'inline-block', marginRight: 8 }}
          />
        </a>

        <a
          href="https://www.linkedin.com/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
        >
          <img
            src={linkedinIcon}
            alt="LinkedIn"
            style={{ width: 32, height: 32, display: 'inline-block' }}
          />
        </a>
      </div>
      <p>
        Powered by{' '}
        <a
          href="https://www.w3schools.com/w3css/"
          target="_blank"
          rel="noopener noreferrer"
        >
          W3css
        </a>
      </p>
    </section>
  );
}
