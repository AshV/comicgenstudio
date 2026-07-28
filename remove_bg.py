import os
import sys
import subprocess

try:
    from PIL import Image, ImageDraw
except ImportError:
    subprocess.check_call([sys.executable, "-m", "pip", "install", "Pillow"])
    from PIL import Image, ImageDraw

def remove_background(image_path):
    print(f"Processing {image_path}")
    img = Image.open(image_path).convert("RGBA")
    
    # Flood fill from (0,0) with magenta
    unique_color = (255, 0, 255, 255)
    
    # Thresh defines how similar pixels can be
    ImageDraw.floodfill(img, (0,0), unique_color, thresh=20)
    
    # Make magenta transparent
    data = img.getdata()
    new_data = []
    for item in data:
        if item == unique_color:
            new_data.append((255, 255, 255, 0))
        else:
            new_data.append(item)
            
    img.putdata(new_data)
    img.save(image_path, "PNG")

directory = "public/avatars"
for filename in os.listdir(directory):
    if filename.endswith(".png"):
        remove_background(os.path.join(directory, filename))

print("Done")
