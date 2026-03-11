import urllib.request
import json
import os
import time

movies = {
    'leo': 'Leo',
    'jailer': 'Jailer',
    'maharaja': 'Maharaja',
    'lubber': 'Lubber Pandhu',
    'viduthalai': 'Viduthalai'
}

omdb_api = "http://www.omdbapi.com/?apikey=ba1f4581&t="
public_dir = r"d:\Ticket_show\public"

for name, title in movies.items():
    try:
        url = omdb_api + urllib.parse.quote(title)
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        response = urllib.request.urlopen(req).read().decode('utf-8')
        data = json.loads(response)
        
        if 'Poster' in data and data['Poster'] != 'N/A':
            poster_url = data['Poster']
            print(f"{title}: Found -> {poster_url}")
            path = os.path.join(public_dir, name + ".jpg")
            
            # Download it so it works 100% locally
            req_img = urllib.request.Request(poster_url, headers={'User-Agent': 'Mozilla/5.0'})
            with urllib.request.urlopen(req_img) as img_resp, open(path, 'wb') as out_file:
                out_file.write(img_resp.read())
            print(f"Downloaded {name}.jpg")
        else:
            print(f"{title}: No poster found")
            
    except Exception as e:
        print(f"{title}: Error: {e}")
    time.sleep(1)
