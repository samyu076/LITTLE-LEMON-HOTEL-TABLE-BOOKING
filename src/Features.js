import React from 'react';

function Features() {
  return (
    <section style={{ padding: '2rem' }}>
      <h2>Why Choose Little Lemon?</h2>
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        <div style={{ flex: '1', minWidth: '200px' }}>
          <h3>Fresh Ingredients</h3>
          <p>We use only the freshest ingredients sourced locally.</p>
        </div>
        <div style={{ flex: '1', minWidth: '200px' }}>
          <h3>Expert Chefs</h3>
          <p>Our chefs bring years of Mediterranean cooking experience.</p>
        </div>
        <div style={{ flex: '1', minWidth: '200px' }}>
          <h3>Cozy Atmosphere</h3>
          <p>Enjoy our warm and inviting restaurant ambiance.</p>
        </div>
      </div>
    </section>
  );
}

export default Features;