import urllib.request
import os

images = {
    "viduthalai2.jpg": "https://upload.wikimedia.org/wikipedia/en/f/f0/Viduthalai_Part_2_poster.jpeg", # Might not exist, we'll see
    "viduthalai.jpg": "https://upload.wikimedia.org/wikipedia/en/5/53/Viduthalai_Part_1_poster.jpeg",
    "leo.jpg": "https://upload.wikimedia.org/wikipedia/en/3/30/Leo_film_poster.jpeg",
    "jailer.jpg": "https://upload.wikimedia.org/wikipedia/en/c/cb/Jailer_2023_Tamil_film_poster.jpg",
    "maharaja.jpg": "https://upload.wikimedia.org/wikipedia/en/d/dc/Maharaja_2024_poster.jpg",
    "lubber.jpg": "https://upload.wikimedia.org/wikipedia/en/4/4e/Lubber_Pandhu_poster.jpg"
}

public_dir = r"d:\Ticket_show\public"

for name, url in images.items():
    path = os.path.join(public_dir, name)
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req) as response, open(path, 'wb') as out_file:
            data = response.read()
            out_file.write(data)
            print(f"Downloaded {name}")
    except Exception as e:
        print(f"Failed to download {name} from {url}: {e}")
