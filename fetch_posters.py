import urllib.request
import re

urls = {
    'leo': 'https://www.imdb.com/title/tt26315570/',
    'jailer': 'https://www.imdb.com/title/tt11301946/',
    'maharaja': 'https://www.imdb.com/title/tt26694850/',
    'lubber': 'https://www.imdb.com/title/tt26932785/',
    'viduthalai': 'https://www.imdb.com/title/tt14526226/'
}

for name, url in urls.items():
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'})
        html = urllib.request.urlopen(req).read().decode('utf-8')
        match = re.search(r'<meta property=\"og:image\" content=\"([^\"]+)\"', html)
        if match:
            print(f'{name} | {match.group(1)}')
        else:
            print(f'{name} | No image found')
    except Exception as e:
        print(f'{name} | Error: {e}')
