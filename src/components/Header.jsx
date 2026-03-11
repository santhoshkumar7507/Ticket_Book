import React, { useState } from 'react';
import { Search, ChevronDown, Menu, Ticket, X, MapPin, User } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

const Header = ({ movies, userPhone, setUserPhone, selectedCity, setSelectedCity }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showResults, setShowResults] = useState(false);
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [tempPhone, setTempPhone] = useState('');
  const navigate = useNavigate();

  const cities = ['Chennai', 'Coimbatore', 'Madurai', 'Trichy', 'Salem', 'Tirunelveli', 'Erode'];

  const filteredMovies = movies.filter(movie => 
    movie.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    setShowResults(e.target.value.length > 0);
  };

  const handleMovieClick = (id) => {
    setSearchQuery('');
    setShowResults(false);
    navigate(`/movie/${id}`);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (tempPhone.length === 10) {
      setUserPhone(tempPhone);
      setShowAuthModal(false);
      localStorage.setItem('userPhone', tempPhone);
    } else {
      alert("Please enter a valid 10-digit mobile number");
    }
  };

  return (
    <header className="header-wrapper">
      <div className="header-top">
        <Link to="/" className="logo-container">
          <Ticket size={32} color="var(--accent)" />
          <span>TicketShow</span>
        </Link>
        
        <div className="search-container" style={{ position: 'relative', flex: 1, margin: '0 2rem', maxWidth: '600px' }}>
          <div className="search-bar" style={{ margin: 0, width: '100%' }}>
            <Search size={20} />
            <input 
              type="text" 
              placeholder="Search for Movies, Events, Plays, Sports and Activities" 
              value={searchQuery}
              onChange={handleSearchChange}
              onFocus={() => searchQuery.length > 0 && setShowResults(true)}
            />
            {searchQuery && (
              <X 
                size={18} 
                style={{ cursor: 'pointer', color: 'var(--text-secondary)' }} 
                onClick={() => { setSearchQuery(''); setShowResults(false); }}
              />
            )}
          </div>

          {showResults && (
            <div className="search-dropdown" style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              right: 0,
              backgroundColor: 'var(--card-bg)',
              borderRadius: '0 0 var(--radius-md) var(--radius-md)',
              border: '1px solid var(--border-color)',
              borderTop: 'none',
              zIndex: 1000,
              maxHeight: '400px',
              overflowY: 'auto',
              boxShadow: '0 10px 25px rgba(0,0,0,0.5)'
            }}>
              {filteredMovies.length > 0 ? (
                filteredMovies.map(movie => (
                  <div 
                    key={movie.id} 
                    className="search-item"
                    onClick={() => handleMovieClick(movie.id)}
                    style={{
                      display: 'flex',
                      padding: '0.8rem 1rem',
                      gap: '1rem',
                      cursor: 'pointer',
                      borderBottom: '1px solid var(--border-color)',
                      transition: 'background 0.2s'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.05)'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                  >
                    <img src={movie.poster} alt={movie.name} style={{ width: '40px', height: '60px', objectFit: 'cover', borderRadius: '4px' }} />
                    <div>
                      <div style={{ fontWeight: '600', color: 'var(--text-primary)' }}>{movie.name}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{movie.genre} • {movie.rating}</div>
                    </div>
                  </div>
                ))
              ) : (
                <div style={{ padding: '1rem', textAlign: 'center', color: 'var(--text-secondary)' }}>No matches found</div>
              )}
            </div>
          )}
        </div>
        
        <div className="header-actions">
          <div className="location-selector" onClick={() => setShowLocationModal(true)}>
            <MapPin size={18} color="var(--accent)" />
            <span>{selectedCity}</span>
            <ChevronDown size={14} />
          </div>
          
          {userPhone ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              <User size={18} />
              <span>Hi, {userPhone}</span>
            </div>
          ) : (
            <button className="btn-signin" onClick={() => setShowAuthModal(true)}>Sign in</button>
          )}
          
          <button className="menu-trigger">
            <Menu size={24} />
          </button>
        </div>
      </div>
      
      <div className="header-bottom">
        <div className="nav-container">
          <div className="nav-links">
            <Link to="/">Movies</Link>
            <a href="#">Stream</a>
            <a href="#">Events</a>
            <a href="#">Plays</a>
            <a href="#">Sports</a>
            <a href="#">Activities</a>
          </div>
          <div className="nav-links">
            <a href="#">ListYourShow</a>
            <a href="#">Corporates</a>
            <a href="#">Offers</a>
            <a href="#">Gift Cards</a>
          </div>
        </div>
      </div>

      {/* Location Modal */}
      {showLocationModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.8)', zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ background: 'var(--card-bg)', padding: '2rem', borderRadius: '1.5rem', width: '90%', maxWidth: '500px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
              <h3>Select City</h3>
              <X style={{ cursor: 'pointer' }} onClick={() => setShowLocationModal(false)} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
              {cities.map(city => (
                <div 
                  key={city} 
                  onClick={() => { setSelectedCity(city); setShowLocationModal(false); }}
                  style={{ 
                    padding: '0.8rem', 
                    textAlign: 'center', 
                    border: city === selectedCity ? '1px solid var(--accent)' : '1px solid #333',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    background: city === selectedCity ? 'rgba(248, 64, 100, 0.1)' : 'transparent'
                  }}
                >
                  {city}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Auth Modal */}
      {showAuthModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.8)', zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ background: 'var(--card-bg)', padding: '3rem', borderRadius: '2rem', width: '90%', maxWidth: '400px', textAlign: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '-1.5rem', marginBottom: '1rem' }}>
              <X style={{ cursor: 'pointer' }} onClick={() => setShowAuthModal(false)} />
            </div>
            <h2 style={{ marginBottom: '0.5rem' }}>Get Started</h2>
            <p style={{ color: '#777', marginBottom: '2rem' }}>Please enter your mobile number to proceed</p>
            <form onSubmit={handleLogin}>
              <div style={{ background: '#111', border: '1px solid #333', borderRadius: '8px', display: 'flex', alignItems: 'center', padding: '0 1rem', marginBottom: '1.5rem' }}>
                <span style={{ color: '#777', fontSize: '1.1rem', marginRight: '0.5rem' }}>+91</span>
                <input 
                  type="tel" 
                  placeholder="Continue with mobile number"
                  maxLength="10"
                  value={tempPhone}
                  onChange={(e) => setTempPhone(e.target.value.replace(/\D/g, ''))}
                  style={{ background: 'transparent', border: 'none', color: '#fff', padding: '1rem 0', width: '100%', outline: 'none', fontSize: '1.1rem' }}
                />
              </div>
              <button 
                type="submit"
                style={{ width: '100%', background: 'var(--accent)', color: '#fff', padding: '1rem', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 'bold' }}
              >
                Continue
              </button>
            </form>
            <p style={{ marginTop: '1.5rem', color: '#555', fontSize: '0.8rem' }}>I agree to the Terms & Conditions & Privacy Policy</p>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
