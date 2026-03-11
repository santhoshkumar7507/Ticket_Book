from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import List
import database

app = FastAPI()

# Enable CORS for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_db():
    db = database.SessionLocal()
    try:
        yield db
    finally:
        db.close()

class BookingCreate(BaseModel):
    user_phone: str
    movie_id: int
    theater_id: int
    seats: List[str]
    total_price: float

@app.get("/movies")
def read_movies(db: Session = Depends(get_db)):
    return db.query(database.Movie).all()

@app.get("/theaters")
def read_theaters(db: Session = Depends(get_db)):
    return db.query(database.Theater).all()

@app.post("/book")
def create_booking(booking: BookingCreate, db: Session = Depends(get_db)):
    db_booking = database.Booking(
        user_phone=booking.user_phone,
        movie_id=booking.movie_id,
        theater_id=booking.theater_id,
        seats=", ".join(booking.seats),
        total_price=booking.total_price
    )
    db.add(db_booking)
    db.commit()
    db.refresh(db_booking)
    return {"message": "Booking successful", "booking_id": db_booking.id}

@app.get("/seed")
def seed_data(db: Session = Depends(get_db)):
    # Clear existing data
    db.query(database.Movie).delete()
    db.query(database.Theater).delete()
    
    movies = [
        database.Movie(
            name="Viduthalai Part 2", 
            poster="/viduthalai.jpg", 
            rating="9.2/10", 
            genre="Action / Drama / Crime", 
            description="The sequel delves into the backstory of revolutionary leader Perumal Vaathiyaar, exploring his ideological battle against systemic injustice and the state's oppression."
        ),
        database.Movie(
            name="Leo", 
            poster="/leo.jpg", 
            rating="8.7/10", 
            genre="Action / Crime / Thriller", 
            description="Parthiban, a tranquil coffee shop owner in Himachal Pradesh, finds his life upended when notorious gangsters claim he is Leo Das, the son of a brutal crime lord."
        ),
        database.Movie(
            name="Jailer", 
            poster="/jailer.jpg", 
            rating="8.9/10", 
            genre="Action / Comedy / Crime", 
            description="Muthuvel Pandian, a strictly retired jailer, sets out on a relentless mission to dismantle a massive smuggling cartel after his son, a police officer, goes missing."
        ),
        database.Movie(
            name="Maharaja", 
            poster="/maharaja.jpg", 
            rating="9.4/10", 
            genre="Action / Thriller / Mystery", 
            description="A humble barber named Maharaja files a bizarre complaint about a missing 'Lakshmi', leading to a quest for justice that uncovers a deep-seated conspiracy."
        ),
        database.Movie(
            name="Lubber Pandhu", 
            poster="/lubber.jpg", 
            rating="9.1/10", 
            genre="Sports / Drama / Comedy", 
            description="An intensely emotional and realistic sports drama set against the backdrop of gully cricket in rural Tamil Nadu, exploring ego, rivalry, and talent."
        )
    ]
    
    theaters = [
        database.Theater(name="Rohini Silver Screens", location="Chennai", type="Main Screen (Dolby Atmos)"),
        database.Theater(name="Sathyam Cinemas", location="Chennai", type="EPIQ"),
        database.Theater(name="Luxe Cinemas", location="Chennai", type="IMAX"),
        database.Theater(name="Kasi Talkies", location="Chennai", type="Dolby 7.1"),
        database.Theater(name="PVR VR Mall", location="Chennai", type="P[XL]"),
        database.Theater(name="AGS Cinemas", location="Chennai", type="Main"),
        database.Theater(name="Albert Theatre", location="Chennai", type="Retro"),
        database.Theater(name="The Cinema", location="Coimbatore", type="Main Screen"),
        database.Theater(name="KG Cinemas", location="Coimbatore", type="Dolby Atmos"),
        database.Theater(name="Vetrivel Theatre", location="Madurai", type="4K Laser"),
        database.Theater(name="Anna Theatre", location="Trichy", type="Main")
    ]
    
    db.add_all(movies)
    db.add_all(theaters)
    db.commit()
    return {"message": "Database updated with local posters and correct movie details."}
