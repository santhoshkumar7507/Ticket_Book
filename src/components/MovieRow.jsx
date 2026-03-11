import React from 'react';
import { Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const MovieRow = ({ title, movies }) => {
  const navigate = useNavigate();

  return (
    <section className="section-wrapper">
      <div className="section-header">
        <h2 className="section-title">{title}</h2>
        <a href="#" className="see-all-btn">See All &rsaquo;</a>
      </div>
      
      <div className="movie-grid">
        {movies.map((movie, index) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -10 }}
            key={movie.id} 
            className="movie-card"
            onClick={() => navigate(`/movie/${movie.id}`)}
          >
            <div style={{ position: 'relative', overflow: 'hidden' }}>
              <motion.img 
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.4 }}
                src={movie.poster} 
                alt={movie.name} 
                className="movie-poster" 
              />
              <div className="rating-badge">
                <Star size={14} fill="currentColor" />
                {movie.rating}
              </div>
              <div className="movie-overlay-simple">
                 <div className="btn-book-mini">Book Now</div>
              </div>
            </div>
            <div className="movie-info">
              <h3 className="movie-name">{movie.name}</h3>
              <div className="movie-meta">
                <span>{movie.genre}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default MovieRow;
