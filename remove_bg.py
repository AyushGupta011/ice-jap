from rembg import remove
from PIL import Image
import os

input_path = 'public/images/hero_ice_cream.png'
output_path = 'public/images/hero_ice_cream_nobg.png'

if os.path.exists(input_path):
    input_image = Image.open(input_path)
    output_image = remove(input_image)
    output_image.save(output_path)
    print(f"Saved to {output_path}")
