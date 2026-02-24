import os
import requests
from duckduckgo_search import DDGS

queries = [
  {"keyword": "mumbai taj mahal palace hotel exterior high resolution", "name": "hero-mumbai"},
  {"keyword": "mumbai luxury hotel reception elegant", "name": "lobby-elegant"},
  {"keyword": "luxury hotel interior abstract detail texture gold", "name": "lobby-detail"},
  {"keyword": "mumbai luxury hotel presidential suite bedroom", "name": "suite-presidential"},
  {"keyword": "mumbai 5 star hotel room sea view", "name": "suite-signature"},
  {"keyword": "mumbai heritage hotel room traditional", "name": "suite-heritage"},
  {"keyword": "mumbai luxury hotel rooftop infinity pool", "name": "infinity-pool"},
  {"keyword": "mumbai luxury hotel fine dining restaurant interior", "name": "dining-saffron"},
  {"keyword": "mumbai luxury hotel japanese restaurant sushi", "name": "dining-umi"},
  {"keyword": "luxury hotel jazz bar whiskey cigar lounge", "name": "dining-goldbar"},
  {"keyword": "professional business woman portrait luxury hotel", "name": "testimonial-user"},
  {"keyword": "mumbai marine drive night map dark mode", "name": "map-mumbai"},
  {"keyword": "mumbai luxury hotel spa treatment room massage", "name": "wellness-spa"},
  {"keyword": "mumbai luxury hotel gym fitness modern equipment", "name": "wellness-fitness"},
  {"keyword": "mumbai luxury hotel romantic private dinner", "name": "experiences-dining"},
  {"keyword": "mumbai local heritage tour experience", "name": "experiences-heritage"}
]

dest_dir = os.path.join(os.path.dirname(__file__), 'src', 'assets', 'images')
os.makedirs(dest_dir, exist_ok=True)

def download_image(url, dest):
    try:
        response = requests.get(url, timeout=10, stream=True)
        response.raise_for_status()
        with open(dest, 'wb') as f:
            for chunk in response.iter_content(chunk_size=8192):
                f.write(chunk)
        return True
    except Exception as e:
        if os.path.exists(dest):
            os.remove(dest)
        raise e

with DDGS() as ddgs:
    for q in queries:
        print(f"Searching for: {q['keyword']}")
        try:
            results = list(ddgs.images(q['keyword'], max_results=10))
            downloaded = False
            for res in results:
                url = res.get('image')
                if not url or not url.startswith('http'):
                    continue
                ext = url.split('.')[-1].split('?')[0].lower()
                if ext not in ['jpg', 'jpeg', 'png', 'webp']:
                    ext = 'jpg'
                dest_path = os.path.join(dest_dir, f"{q['name']}.{ext}")
                
                try:
                    print(f"  Trying to download: {url}")
                    download_image(url, dest_path)
                    print(f"=> Successfully downloaded {q['name']}.{ext}")
                    downloaded = True
                    break
                except Exception as e:
                    print(f"  Failed downloading {url}: {e}")
            if not downloaded:
                print(f"=> Failed to find any working image for {q['name']}")
        except Exception as err:
            print(f"Error scraping {q['keyword']}: {err}")

print("All images processed!")
