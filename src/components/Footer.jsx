import React from 'react';
import { Ticket, Twitter, Facebook, Instagram, Youtube } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--accent)' }}>
          <Ticket size={32} />
          TicketShow
        </div>
        
        <div className="footer-content">
          <div className="footer-column">
            <h4>Profile</h4>
            <div className="footer-links">
              <a href="#">Ticketing</a>
              <a href="#">Purchases</a>
              <a href="#">QuikPay</a>
            </div>
          </div>
          
          <div className="footer-column">
            <h4>Entertain</h4>
            <div className="footer-links">
              <a href="#">Movies Now Showing</a>
              <a href="#">Upcoming Movies</a>
              <a href="#">Cinemas</a>
            </div>
          </div>
          
          <div className="footer-column">
            <h4>Events & Plays</h4>
            <div className="footer-links">
              <a href="#">Comedy Shows</a>
              <a href="#">Music Concerts</a>
              <a href="#">Theatre</a>
              <a href="#">Adventure</a>
            </div>
          </div>

          <div className="footer-column">
            <h4>Help</h4>
            <div className="footer-links">
              <a href="#">Contact Us</a>
              <a href="#">FAQs</a>
              <a href="#">Terms and Conditions</a>
              <a href="#">Privacy Policy</a>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', marginTop: '3rem' }}>
          <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: '0.3s' }}>
            <Facebook size={20} color="var(--text-secondary)" />
          </div>
          <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: '0.3s' }}>
            <Twitter size={20} color="var(--text-secondary)" />
          </div>
          <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: '0.3s' }}>
            <Instagram size={20} color="var(--text-secondary)" />
          </div>
          <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: '0.3s' }}>
            <Youtube size={20} color="var(--text-secondary)" />
          </div>
        </div>
        
        <div className="footer-bottom">
          &copy; {new Date().getFullYear()} TicketShow. All rights reserved. Designed for final year project.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
