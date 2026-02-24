import os
import shutil
from bing_image_downloader import downloader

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
tmp_dir = os.path.join(os.path.dirname(__file__), 'tmp_images')

if __name__ == "__main__":
    for q in queries:
        keyword = q["keyword"]
        print(f"Downloading images for: {keyword}")
        try:
            downloader.download(keyword, limit=3,  output_dir=tmp_dir, adult_filter_off=True, force_replace=False, timeout=10)
            downloaded_dir = os.path.join(tmp_dir, keyword)
            if os.path.exists(downloaded_dir):
                files = os.listdir(downloaded_dir)
                if files:
                    ext = files[0].split('.')[-1]
                    src_file = os.path.join(downloaded_dir, files[0])
                    dest_file = os.path.join(dest_dir, f"{q['name']}.{ext}")
                    shutil.copy(src_file, dest_file)
                    print(f"=> Successfully copied to {dest_file}")
                else:
                    print(f"=> No files downloaded for {keyword}")
        except Exception as e:
            print(f"Error downloading {keyword}: {e}")
    
    # cleanup tmp
    if os.path.exists(tmp_dir):
        shutil.rmtree(tmp_dir)
    print("All done!")
