import React from 'react';

function Hero() {
  return (
    <section style={{ padding: '2rem', textAlign: 'center', backgroundColor: '#495e57', color: 'white' }}>
      <h1>Little Lemon</h1>
      <h2>Chicago</h2>
      <p>We are a family owned Mediterranean restaurant, focused on traditional recipes served with a modern twist.</p>
      <button style={{ padding: '0.5rem 1rem', backgroundColor: '#f4ce14', border: 'none', borderRadius: '4px' }}>
        Reserve a Table
      </button>
    </section>
  );
}

export default Hero;