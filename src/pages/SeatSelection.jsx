import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, CreditCard, Laptop, Smartphone, Search } from 'lucide-react';

const SeatSelection = ({ movies, userPhone, theaters, selectedCity }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const movie = movies.find(m => m.id === parseInt(id));
  
  const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
  const seatsPerRow = 12;
  
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [step, setStep] = useState('seats'); // 'seats' -> 'payment' -> 'confirmed'
  const [paymentMethod, setPaymentMethod] = useState('upi');

  const occupiedSeats = ['B4', 'B5', 'C8', 'C9', 'E2', 'F10', 'H5', 'H6'];

  const toggleSeat = (seatId) => {
    if (occupiedSeats.includes(seatId)) return;
    if (selectedSeats.includes(seatId)) {
      setSelectedSeats(selectedSeats.filter(s => s !== seatId));
    } else {
      setSelectedSeats([...selectedSeats, seatId]);
    }
  };

  const totalPrice = selectedSeats.length * 190.00; // Rs. 190 average Tamil Nadu price

  const handlePayment = async () => {
    if (!userPhone) {
        alert("Please login first to book tickets");
        return;
    }

    try {
        const response = await fetch('http://localhost:8000/book', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                user_phone: userPhone,
                movie_id: parseInt(id),
                theater_id: 1, // Mocking a theater ID
                seats: selectedSeats,
                total_price: totalPrice
            }),
        });
        
        if (response.ok) {
            setStep('confirmed');
        } else {
            console.error("Booking failed");
        }
    } catch (err) {
        console.error("Error booking:", err);
    }
  };

  if (!movie) return <div className="container" style={{ padding: '5rem', textAlign: 'center' }}>Movie not found</div>;

  return (
    <div className="seat-selection-container" style={{ padding: '2rem 0', background: '#0a0a0a', minHeight: 'calc(100vh - 80px)' }}>
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
          <div>
            <h2 style={{ fontSize: '1.8rem' }}>{movie.name}</h2>
            <div style={{ color: '#777', fontSize: '0.9rem' }}>{theaters.find(t => t.location === selectedCity)?.name || 'Rohini Silver Screens'}: {selectedCity} | Today, 07:30 PM</div>
          </div>
          <button onClick={() => navigate(`/movie/${id}`)} style={{ color: '#777', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <X size={20} /> Close
          </button>
        </div>

        {step === 'seats' && (
          <>
            {/* Cinema Screen */}
            <div style={{ perspective: '400px', marginBottom: '4rem' }}>
              <div style={{ height: '8px', width: '80%', margin: '0 auto', background: '#333', boxShadow: '0 10px 40px rgba(248,68,100,0.3)', borderRadius: '50% 50% 0 0' }}></div>
              <div style={{ textAlign: 'center', marginTop: '1rem', color: '#333', fontSize: '0.7rem', letterSpacing: '8px' }}>SCREEN</div>
            </div>

            {/* Seat Grid */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.8rem', marginBottom: '4rem' }}>
              {rows.map(row => (
                <div key={row} style={{ display: 'flex', gap: '0.8rem' }}>
                  <div style={{ width: '20px', color: '#444', fontSize: '0.8rem', display: 'flex', alignItems: 'center' }}>{row}</div>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    {Array.from({ length: seatsPerRow }).map((_, i) => {
                      const seatId = `${row}${i + 1}`;
                      const isSelected = selectedSeats.includes(seatId);
                      const isOccupied = occupiedSeats.includes(seatId);
                      return (
                        <div 
                          key={seatId}
                          onClick={() => toggleSeat(seatId)}
                          style={{
                            width: '28px', height: '28px', borderRadius: '4px',
                            border: isSelected ? '1px solid var(--accent)' : '1px solid #222',
                            backgroundColor: isOccupied ? '#1a1a1a' : (isSelected ? 'var(--accent)' : 'transparent'),
                            cursor: isOccupied ? 'not-allowed' : 'pointer',
                            transition: '0.2s'
                          }}
                        />
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Legend */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', color: '#777', fontSize: '0.8rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><div style={{ width: '15px', height: '15px', border: '1px solid #333' }}></div>Available</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><div style={{ width: '15px', height: '15px', background: '#1a1a1a' }}></div>Occupied</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><div style={{ width: '15px', height: '15px', background: 'var(--accent)' }}></div>Selected</div>
            </div>

            {selectedSeats.length > 0 && (
              <motion.div initial={{ y: 100 }} animate={{ y: 0 }} style={{ position: 'fixed', bottom: 0, left: 0, right: 0, background: '#1a1a1a', padding: '1.5rem', borderTop: '1px solid #333', zIndex: 100 }}>
                <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ color: '#777' }}>{selectedSeats.length} Seats | {selectedSeats.join(', ')}</div>
                    <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>₹{totalPrice}</div>
                  </div>
                  <button onClick={() => setStep('payment')} className="btn-book" style={{ padding: '0.8rem 4rem' }}>Proceed to Payment</button>
                </div>
              </motion.div>
            )}
          </>
        )}

        {step === 'payment' && (
          <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} style={{ maxWidth: '600px', margin: '0 auto' }}>
            <h2 style={{ marginBottom: '2.5rem' }}>Payment Options</h2>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div onClick={() => setPaymentMethod('upi')} style={{ padding: '1.5rem', background: paymentMethod === 'upi' ? 'rgba(248,68,100,0.1)' : '#111', border: paymentMethod === 'upi' ? '1px solid var(--accent)' : '1px solid #222', borderRadius: '12px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                <Smartphone color={paymentMethod === 'upi' ? 'var(--accent)' : '#777'} />
                <div>
                  <div style={{ fontWeight: 'bold' }}>UPI (GPay / PhonePe)</div>
                  <div style={{ fontSize: '0.8rem', color: '#777' }}>Flash Checkout with your UPI ID</div>
                </div>
              </div>

              <div onClick={() => setPaymentMethod('card')} style={{ padding: '1.5rem', background: paymentMethod === 'card' ? 'rgba(248,68,100,0.1)' : '#111', border: paymentMethod === 'card' ? '1px solid var(--accent)' : '1px solid #222', borderRadius: '12px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                <CreditCard color={paymentMethod === 'card' ? 'var(--accent)' : '#777'} />
                <div>
                  <div style={{ fontWeight: 'bold' }}>Credit / Debit Card</div>
                  <div style={{ fontSize: '0.8rem', color: '#777' }}>Visa, Mastercard, RuPay, Maestro</div>
                </div>
              </div>

              <div onClick={() => setPaymentMethod('netbanking')} style={{ padding: '1.5rem', background: paymentMethod === 'netbanking' ? 'rgba(248,68,100,0.1)' : '#111', border: paymentMethod === 'netbanking' ? '1px solid var(--accent)' : '1px solid #222', borderRadius: '12px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                <Laptop color={paymentMethod === 'netbanking' ? 'var(--accent)' : '#777'} />
                <div>
                  <div style={{ fontWeight: 'bold' }}>Net Banking</div>
                  <div style={{ fontSize: '0.8rem', color: '#777' }}>All major Indian banks</div>
                </div>
              </div>
            </div>

            <div style={{ marginTop: '3rem', borderTop: '1px solid #222', paddingTop: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <button onClick={() => setStep('seats')} style={{ color: '#777' }}>Back to Seats</button>
                <button onClick={handlePayment} className="btn-book" style={{ padding: '1rem 5rem' }}>Pay ₹{totalPrice}</button>
            </div>
          </motion.div>
        )}

        {step === 'confirmed' && (
           <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} style={{ maxWidth: '500px', margin: '4rem auto', textAlign: 'center', background: '#111', padding: '4rem', borderRadius: '2rem', border: '1px solid #222' }}>
             <div style={{ width: '80px', height: '80px', background: 'rgba(74, 222, 128, 0.1)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 2rem' }}>
               <CheckCircle size={48} color="#4ade80" />
             </div>
             <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Booking Success!</h2>
             <p style={{ color: '#777', marginBottom: '2rem' }}>Enjoy **{movie.name}** at {theaters.find(t => t.location === selectedCity)?.name || 'Rohini Silver Screens'}.</p>
             <div style={{ background: '#000', padding: '1.5rem', borderRadius: '1rem', textAlign: 'left', marginBottom: '2rem' }}>
               <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.8rem' }}><span style={{ color: '#555' }}>Seats</span><span>{selectedSeats.join(', ')}</span></div>
               <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.8rem' }}><span style={{ color: '#555' }}>Booking ID</span><span style={{ fontFamily: 'monospace' }}>TN-TS-{Math.random().toString(36).substr(2, 6).toUpperCase()}</span></div>
               <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: '#555' }}>Phone</span><span>{userPhone}</span></div>
             </div>
             <button onClick={() => navigate('/')} className="btn-book" style={{ width: '100%', padding: '1rem' }}>Done</button>
           </motion.div>
        )}
      </div>
    </div>
  );
};

export default SeatSelection;
