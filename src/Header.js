import React from 'react';

function Header() {
  return (
    <header style={{ backgroundColor: '#f4f4f4', padding: '1rem' }}>
      <nav>
        <img src="/logo192.png" alt="Little Lemon Logo" width="50" />
        <ul style={{ listStyle: 'none', display: 'flex', gap: '1rem' }}>
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#menu">Menu</a></li>
          <li><a href="#reservations">Reservations</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;