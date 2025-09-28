import React, { useState } from 'react';

function BookingForm() {
  const [date, setDate] = useState('');
  const [time, setTime] = useState('17:00');
  const [guests, setGuests] = useState(2);
  const [occasion, setOccasion] = useState('Birthday');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Booking submitted for ${date} at ${time} for ${guests} guests!`);
  };

  return (
    <section style={{ padding: '2rem' }}>
      <h2>Make a Reservation</h2>
      <form onSubmit={handleSubmit} style={{ maxWidth: '400px', margin: '0 auto' }}>
        <div style={{ marginBottom: '1rem' }}>
          <label>Date: </label>
          <input 
            type="date" 
            value={date} 
            onChange={(e) => setDate(e.target.value)}
            required
            style={{ width: '100%', padding: '0.5rem' }}
          />
        </div>
        <div style={{ marginBottom: '1rem' }}>
          <label>Time: </label>
          <select 
            value={time} 
            onChange={(e) => setTime(e.target.value)}
            style={{ width: '100%', padding: '0.5rem' }}
          >
            <option>17:00</option>
            <option>18:00</option>
            <option>19:00</option>
            <option>20:00</option>
            <option>21:00</option>
          </select>
        </div>
        <div style={{ marginBottom: '1rem' }}>
          <label>Number of Guests: </label>
          <input 
            type="number" 
            min="1" 
            max="10" 
            value={guests} 
            onChange={(e) => setGuests(e.target.value)}
            style={{ width: '100%', padding: '0.5rem' }}
          />
        </div>
        <div style={{ marginBottom: '1rem' }}>
          <label>Occasion: </label>
          <select 
            value={occasion} 
            onChange={(e) => setOccasion(e.target.value)}
            style={{ width: '100%', padding: '0.5rem' }}
          >
            <option>Birthday</option>
            <option>Anniversary</option>
            <option>Business Dinner</option>
            <option>Casual</option>
          </select>
        </div>
        <button 
          type="submit" 
          style={{ width: '100%', padding: '0.75rem', backgroundColor: '#495e57', color: 'white', border: 'none' }}
        >
          Reserve Table
        </button>
      </form>
    </section>
  );
}

export default BookingForm;