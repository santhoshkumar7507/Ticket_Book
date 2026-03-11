import React, { useState } from 'react';
import { Star, MapPin, Calendar, Clock, ChevronRight } from 'lucide-react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const MovieDetail = ({ movies, theaters, selectedCity }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const movie = movies.find(m => m.id === parseInt(id));
  const [selectedDate, setSelectedDate] = useState(0);

  if (!movie) return <div className="container" style={{ padding: '5rem', textAlign: 'center' }}>Movie not found</div>;

  const dates = [
    { day: 'WED', date: '11', month: 'MAR' },
    { day: 'THU', date: '12', month: 'MAR' },
    { day: 'FRI', date: '13', month: 'MAR' },
    { day: 'SAT', date: '14', month: 'MAR' },
  ];

  const showtimes = ["10:30 AM", "01:25 PM", "04:50 PM", "07:30 PM", "10:15 PM"];

  const handleBookTickets = () => {
    navigate(`/book/${id}`);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }}
      className="movie-detail-page"
    >
      {/* Backdrop Section */}
      <div className="detail-hero" style={{ 
        position: 'relative', 
        height: '500px', 
        backgroundImage: `linear-gradient(to right, #0a0a0a 15%, rgba(10, 10, 10, 0.7) 40%, transparent 80%), url(${movie.poster})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center 20%',
        overflow: 'hidden'
      }}>
        <div className="container" style={{ position: 'relative', height: '100%', display: 'flex', alignItems: 'center', z_index: 2 }}>
          <div style={{ display: 'flex', gap: '2.5rem', alignItems: 'flex-start', paddingTop: '4rem' }}>
            <motion.img 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              src={movie.poster} 
              alt={movie.name} 
              style={{ 
                width: '300px', 
                borderRadius: 'var(--radius-lg)', 
                boxShadow: '0 20px 40px rgba(0,0,0,0.8)',
                border: '1px solid rgba(255,255,255,0.1)' 
              }} 
            />
            <div style={{ paddingTop: '2rem' }}>
              <motion.div 
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}
              >
                <span style={{ background: 'var(--accent)', padding: '0.3rem 0.8rem', borderRadius: '40px', fontSize: '0.8rem', fontWeight: '600' }}>TRENDING</span>
                <span style={{ background: 'rgba(255,255,255,0.1)', padding: '0.3rem 0.8rem', borderRadius: '40px', fontSize: '0.8rem', backdropFilter: 'blur(10px)' }}>IMAX 2D</span>
              </motion.div>
              <motion.h1 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                style={{ fontSize: '4rem', fontWeight: '850', marginBottom: '1rem', letterSpacing: '-1px' }}
              >
                {movie.name}
              </motion.h1>
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', color: '#ccc' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', padding: '0.4rem 1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '12px' }}>
                  <Star fill="#f84464" color="#f84464" size={20} />
                  <span style={{ fontSize: '1.3rem', fontWeight: '800', color: '#fff' }}>{movie.rating}</span>
                </div>
                <span style={{ fontSize: '1.1rem' }}>2h 45m • {movie.genre} • UA</span>
              </motion.div>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-book" 
                style={{ marginTop: '3rem', padding: '1.2rem 4rem', fontSize: '1.2rem', borderRadius: '15px' }}
                onClick={() => {
                   document.getElementById('booking-section').scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Book Tickets
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      {/* Booking Section */}
      <div id="booking-section" className="container" style={{ padding: '5rem 0' }}>
        <div style={{ display: 'flex', gap: '4rem' }}>
          <div style={{ flex: 2 }}>
            <h2 style={{ marginBottom: '1.5rem', fontSize: '2.2rem', fontWeight: '750' }}>About the movie</h2>
            <p style={{ color: '#ccc', lineHeight: '1.8', fontSize: '1.15rem', marginBottom: '4rem', maxWidth: '800px' }}>
              {movie.description}
            </p>

            <div className="booking-filters" style={{ marginBottom: '2rem', borderBottom: '1px solid #222', paddingBottom: '1.5rem' }}>
              <div style={{ display: 'flex', gap: '1rem', marginBottom: '2.5rem' }}>
                {dates.map((d, i) => (
                  <div 
                    key={i} 
                    onClick={() => setSelectedDate(i)}
                    style={{
                      padding: '0.8rem 1.2rem',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: selectedDate === i ? 'var(--accent)' : '#1a1a1a',
                      textAlign: 'center',
                      cursor: 'pointer',
                      minWidth: '80px',
                      transition: '0.2s'
                    }}
                  >
                    <div style={{ fontSize: '0.7rem', opacity: 0.8 }}>{d.day}</div>
                    <div style={{ fontSize: '1.2rem', fontWeight: '700' }}>{d.date}</div>
                    <div style={{ fontSize: '0.7rem', opacity: 0.8 }}>{d.month}</div>
                  </div>
                ))}
              </div>

              {theaters.filter(t => t.location === selectedCity).map(theater => (
                <div key={theater.id} className="theatre-card" style={{ background: '#1a1a1a', border: '1px solid #333', borderRadius: 'var(--radius-lg)', padding: '1.5rem', marginBottom: '1.5rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                    <div>
                      <h3 style={{ fontSize: '1.1rem', marginBottom: '0.3rem' }}>{theater.name}: {theater.location}</h3>
                      <div style={{ display: 'flex', gap: '1rem', fontSize: '0.8rem', color: '#777' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><MapPin size={14} /> {theater.type}</span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><Clock size={14} /> M-Ticket Available</span>
                      </div>
                    </div>
                    <div style={{ color: 'var(--accent)', fontSize: '0.9rem', cursor: 'pointer' }}>INFO</div>
                  </div>
                  
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                    {showtimes.map(time => (
                      <button 
                        key={time}
                        onClick={handleBookTickets}
                        style={{
                          padding: '0.6rem 1.2rem',
                          border: '1px solid #444',
                          borderRadius: '4px',
                          color: '#4ade80',
                          fontSize: '0.9rem',
                          transition: '0.2s',
                          cursor: 'pointer'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(74, 222, 128, 0.1)'}
                        onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ flex: 1 }}>
            <div style={{ background: '#1a1a1a', padding: '2rem', borderRadius: 'var(--radius-lg)', position: 'sticky', top: '120px' }}>
              <h3 style={{ marginBottom: '1.5rem', borderBottom: '1px solid #333', paddingBottom: '1rem' }}>Offers for you</h3>
              <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
                <div style={{ width: '40px', height: '40px', background: '#333', borderRadius: '8px', flexShrink: 0 }}></div>
                <div>
                  <div style={{ fontSize: '0.9rem', fontWeight: '600' }}>10% Cashback on Apple Pay</div>
                  <div style={{ fontSize: '0.8rem', color: '#777' }}>Use code APPLE10 to get instant cashback.</div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <div style={{ width: '40px', height: '40px', background: '#333', borderRadius: '8px', flexShrink: 0 }}></div>
                <div>
                  <div style={{ fontSize: '0.9rem', fontWeight: '600' }}>Buy 1 Get 1 Free</div>
                  <div style={{ fontSize: '0.8rem', color: '#777' }}>On all weekend shows with Visa Cards.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default MovieDetail;
