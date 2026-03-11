import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Header from './components/Header';
import HeroCarousel from './components/HeroCarousel';
import MovieRow from './components/MovieRow';
import Footer from './components/Footer';
import MovieDetail from './pages/MovieDetail';
import SeatSelection from './pages/SeatSelection';

function App() {
  const [movies, setMovies] = useState([]);
  const [theaters, setTheaters] = useState([]);
  const [userPhone, setUserPhone] = useState(localStorage.getItem('userPhone') || '');
  const [selectedCity, setSelectedCity] = useState('Chennai');

  useEffect(() => {
    fetch('http://localhost:8000/movies')
      .then(res => res.json())
      .then(data => setMovies(data))
      .catch(err => console.error("Error fetching movies:", err));

    fetch('http://localhost:8000/theaters')
      .then(res => res.json())
      .then(data => setTheaters(data))
      .catch(err => console.error("Error fetching theaters:", err));
  }, []);

  const RECOMMENDED_MOVIES = movies.length > 0 ? movies.slice(0, 5) : [];
  const EVENTS = movies.length > 0 ? movies.slice(2, 6) : [];

  const HomePage = () => (
    <>
      <HeroCarousel />
      <div className="container" style={{ marginTop: '3rem' }}>
        <img 
          src="https://assets-in.bmscdn.com/discovery-catalog/collections/tr:w-1440,h-120/stream-le-collection-202210241242.png" 
          alt="Ad Banner" 
          style={{ width: '100%', borderRadius: '12px' }} 
        />
      </div>
      <MovieRow title="Recommended Movies" movies={RECOMMENDED_MOVIES} />
      <div className="container" style={{ margin: '4rem auto' }}>
          <div className="section-header">
            <h2 className="section-title">Top Theaters in {selectedCity}</h2>
            <div className="see-all-btn">View All</div>
          </div>
          <div style={{ 
            display: 'flex', 
            gap: '1.5rem', 
            overflowX: 'auto', 
            paddingBottom: '2rem',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none' 
          }} className="theater-scroll">
              {theaters.filter(t => t.location === selectedCity).map(t => (
                  <motion.div 
                    whileHover={{ y: -5, scale: 1.02 }}
                    key={t.id} 
                    style={{ 
                      minWidth: '240px', 
                      padding: '2rem', 
                      background: 'linear-gradient(135deg, #1f1f1f 0%, #151515 100%)', 
                      borderRadius: 'var(--radius-lg)', 
                      border: '1px solid var(--border-color)',
                      boxShadow: '0 10px 20px rgba(0,0,0,0.3)',
                      cursor: 'pointer',
                      transition: 'border-color 0.3s'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--accent)'}
                    onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--border-color)'}
                  >
                      <div style={{ color: 'var(--accent)', fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', marginBottom: '0.8rem', letterSpacing: '1px' }}>{t.type}</div>
                      <div style={{ fontWeight: '700', fontSize: '1.2rem', marginBottom: '0.5rem' }}>{t.name}</div>
                      <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                        <span style={{ width: '6px', height: '6px', background: '#4ade80', borderRadius: '50%' }}></span>
                        Active • {t.location}
                      </div>
                  </motion.div>
              ))}
          </div>
      </div>
      <div className="container">
        <div className="events-banner" style={{ backgroundImage: `url('https://assets-in.bmscdn.com/discovery-catalog/collections/tr:w-1440,h-120/premiere-banner-web-collection-202208191200.png')`, margin: '2rem 0', height: '120px' }}>
          <div className="event-content" style={{ display: 'none' }}>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: '#fff' }}>Exclusive Live Events in {selectedCity}</h2>
          </div>
        </div>
      </div>
      <MovieRow title="The Best of Live Events" movies={EVENTS} />
    </>
  );

  return (
    <Router>
      <div className="app-container">
        <Header 
          movies={movies} 
          userPhone={userPhone} 
          setUserPhone={setUserPhone}
          selectedCity={selectedCity}
          setSelectedCity={setSelectedCity}
        />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/movie/:id" element={<MovieDetail movies={movies} theaters={theaters} selectedCity={selectedCity} />} />
            <Route path="/book/:id" element={<SeatSelection movies={movies} userPhone={userPhone} theaters={theaters} selectedCity={selectedCity} />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
