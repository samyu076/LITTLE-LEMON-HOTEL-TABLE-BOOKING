import React from 'react';

function Footer() {
  return (
    <footer style={{ backgroundColor: '#333', color: 'white', padding: '2rem', textAlign: 'center' }}>
      <div style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap' }}>
        <div>
          <h3>Contact Us</h3>
          <p>123 Lemon Street</p>
          <p>Chicago, IL 60601</p>
          <p>(312) 555-LEMON</p>
        </div>
        <div>
          <h3>Hours</h3>
          <p>Mon-Thu: 11am-9pm</p>
          <p>Fri-Sat: 11am-10pm</p>
          <p>Sunday: 12pm-8pm</p>
        </div>
        <div>
          <h3>Follow Us</h3>
          <p>Facebook</p>
          <p>Instagram</p>
          <p>Twitter</p>
        </div>
      </div>
      <p style={{ marginTop: '2rem' }}>&copy; 2024 Little Lemon. All rights reserved.</p>
    </footer>
  );
}

export default Footer;