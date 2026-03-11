
import sqlite3
import os

db_path = r'd:\Ticket_show\backend\tickets.db'
if os.path.exists(db_path):
    conn = sqlite3.connect(db_path)
    cursor = conn.cursor()
    
    print("Tables:")
    cursor.execute("SELECT name FROM sqlite_master WHERE type='table';")
    print(cursor.fetchall())
    
    print("\nMovie Columns:")
    cursor.execute("PRAGMA table_info(movies);")
    for col in cursor.fetchall():
        print(col)
        
    print("\nMovies count:")
    cursor.execute("SELECT count(*) FROM movies;")
    print(cursor.fetchone())
    
    conn.close()
else:
    print("Database not found")
