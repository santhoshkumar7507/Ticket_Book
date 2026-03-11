import os
from sqlalchemy import create_engine, Column, Integer, String, Float, DateTime, ForeignKey, func
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker, relationship
import datetime

# Use absolute path for the database file
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
db_path = os.path.join(BASE_DIR, "tickets.db")
SQLALCHEMY_DATABASE_URL = f"sqlite:///{db_path}"

engine = create_engine(
    SQLALCHEMY_DATABASE_URL, 
    connect_args={"check_same_thread": False}
)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()

class Movie(Base):
    __tablename__ = "movies"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    poster = Column(String)
    rating = Column(String)
    genre = Column(String)
    description = Column(String)
    
    bookings = relationship("Booking", back_populates="movie")

class Theater(Base):
    __tablename__ = "theaters"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    location = Column(String)
    type = Column(String)
    
    bookings = relationship("Booking", back_populates="theater")

class Booking(Base):
    __tablename__ = "bookings"
    id = Column(Integer, primary_key=True, index=True)
    user_phone = Column(String)
    movie_id = Column(Integer, ForeignKey("movies.id"))
    theater_id = Column(Integer, ForeignKey("theaters.id"))
    seats = Column(String) 
    total_price = Column(Float)
    timestamp = Column(DateTime, server_default=func.now())
    
    movie = relationship("Movie", back_populates="bookings")
    theater = relationship("Theater", back_populates="bookings")

# Create tables
Base.metadata.create_all(bind=engine)
