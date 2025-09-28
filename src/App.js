import React from 'react';
import './App.css';
import Header from './Header';
import Hero from './Hero';
import Features from './Features';
import FoodGallery from './FoodGallery';
import BookingForm from './BookingForm';
import Footer from './Footer';

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <Features />
      <FoodGallery />
      <BookingForm />
      <Footer />
    </div>
  );
}

export default App;