import React from 'react';

function FoodGallery() {
  return (
    <section style={{ padding: '2rem', backgroundColor: '#f4f4f4' }}>
      <h2>Our Specialties</h2>
      <p>Take a look at some of our delicious dishes!</p>
      <div style={{ display: 'flex', gap: '1rem', overflowX: 'auto' }}>
        <div style={{ minWidth: '200px', height: '150px', backgroundColor: '#ddd', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          Food Image 1
        </div>
        <div style={{ minWidth: '200px', height: '150px', backgroundColor: '#ddd', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          Food Image 2
        </div>
        <div style={{ minWidth: '200px', height: '150px', backgroundColor: '#ddd', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          Food Image 3
        </div>
      </div>
    </section>
  );
}

export default FoodGallery;