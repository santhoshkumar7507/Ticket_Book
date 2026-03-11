import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const slides = [
  {
    id: 1,
    image: 'https://images.indianexpress.com/2023/10/Leo-1.jpg',
    title: 'LEO: Bloody Sweet',
    genre: 'Action • Thriller • LCU',
    description: 'The highly anticipated action spectacle starring Vijay. Explore the transformation of Parthiban in this Lokesh Cinematic Universe entry.'
  },
  {
    id: 2,
    image: 'https://images.indianexpress.com/2023/08/Rajinikanth-Jailer-1200.jpg',
    title: 'JAILER: The Hukum',
    genre: 'Action • Crime • Comedy',
    description: 'Experience the massive comeback of Superstar Rajinikanth as Muthuvel Pandian. A retired jailer out for justice against a smuggling cartel.'
  },
  {
    id: 3,
    image: 'https://images.moneycontrol.com/static-mcnews/2023/03/Viduthalai-Part-1.jpg',
    title: 'Viduthalai Part 2',
    genre: 'Revolution • Drama • Crime',
    description: 'The conclusion to the epic saga of Perumal Vaathiyaar. A powerful ideological battle between a ghost-like leader and the state.'
  },
  {
    id: 4,
    image: 'https://m.media-amazon.com/images/M/MV5BMmMxYjYxMTYtY2VlNS00Y2UzLTg2MTctNzMwYTNmZTIxNzcyXkEyXkFqcGc@._V1_QL75_UX500_CR0,0,500,281_.jpg',
    title: 'Maharaja',
    genre: 'Action • Mystery • Thriller',
    description: 'Vijay Sethupathi stars as a simple barber seeking justice for his missing "Lakshmi". A gripping tale of vengeance and revelation.'
  },
  {
    id: 5,
    image: 'https://m.media-amazon.com/images/M/MV5BNTAyNjY2NDgtNjFiNy00ZTVlLTgxNjktMTE5M2IyZDk4OGI0XkEyXkFqcGc@._V1_QL75_UX500_CR0,0,500,281_.jpg',
    title: 'Lubber Pandhu',
    genre: 'Sports • Drama • Comedy',
    description: 'A realistic and heart-touching sports drama set in the world of gully cricket. Explores the ego and talent of two rival players.'
  }
];

const HeroCarousel = () => {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent(current === slides.length - 1 ? 0 : current + 1);
  };

  const prevSlide = () => {
    setCurrent(current === 0 ? slides.length - 1 : current - 1);
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 8000);
    return () => clearInterval(timer);
  }, [current]);

  return (
    <div className="hero-wrapper">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="hero-slide active"
          style={{ backgroundImage: `url(${slides[current].image})` }}
        />
      </AnimatePresence>
      
      <div className="hero-overlay">
        <motion.div 
          key={`content-${current}`}
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="hero-content"
        >
          <div className="hero-genre">{slides[current].genre}</div>
          <h1 className="hero-title">{slides[current].title}</h1>
          <p style={{ maxWidth: '600px', marginBottom: '2rem', fontSize: '1.1rem', color: '#ccc', textShadow: '1px 1px 2px rgba(0,0,0,0.8)' }}>
            {slides[current].description}
          </p>
          <button className="btn-book">
            <Play size={20} fill="currentColor" />
            Book Tickets Now
          </button>
        </motion.div>
      </div>

      <div className="carousel-controls">
        <button className="control-btn" onClick={prevSlide}>
          <ChevronLeft size={24} />
        </button>
        <button className="control-btn" onClick={nextSlide}>
          <ChevronRight size={24} />
        </button>
      </div>
    </div>
  );
};

export default HeroCarousel;
