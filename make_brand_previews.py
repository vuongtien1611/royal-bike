import os
from PIL import Image

dir_path = "images/anh-thuong-hieu"
files = [
    'ChatGPT Image Nov 25, 2026, 12_55_16 PM-1.png',
    'ChatGPT Image Nov 25, 2026, 12_55_18 PM-2.png',
    'ChatGPT Image Nov 25, 2026, 12_55_19 PM-3.png',
    'ChatGPT Image Nov 25, 2026, 12_55_20 PM-4.png',
    'ChatGPT Image Nov 25, 2026, 12_55_21 PM-5.png',
    'ChatGPT Image Nov 25, 2026, 12_55_22 PM-6.png',
    'ChatGPT Image Nov 25, 2026, 12_55_23 PM-7.png',
    'ChatGPT Image Nov 25, 2026, 12_55_24 PM-8.png',
    'ChatGPT Image Nov 25, 2026, 12_55_25 PM-9.png',
    'ChatGPT Image Nov 25, 2026, 12_55_26 PM-10.png',
    'Califa Cycling Swoosh Logo-1.png',
    'Califa Mountain Swoosh Logo-2.png',
    'Dynamic Red Shield Hector Logo-4.png',
    'Hector Racing Swoosh Logo-3.png',
    'MIAMOR Cycling Logo-5.png',
    'MIAMOR Sporty Swoosh Logo-6.png',
    'Modern QT Cyclist Logo-8.png',
    'QT Cyclist Swoosh Logo-7.png'
]

out_dir = r"C:\Users\Admin\.gemini\antigravity\brain\816b0e57-1a59-4eea-b47f-6e8aad4223bf\brand_previews"
os.makedirs(out_dir, exist_ok=True)

for i, f in enumerate(files):
    p = os.path.join(dir_path, f)
    im = Image.open(p)
    # Thumbnail to width 400
    thumb = im.resize((400, 133), Image.Resampling.LANCZOS)
    # Create white background version to easily read black/colored text
    bg = Image.new('RGB', (400, 133), (255, 255, 255))
    bg.paste(thumb, (0, 0), thumb)
    out_path = os.path.join(out_dir, f"brand_{i+1}.png")
    bg.save(out_path)
    print(f"{i+1}: {f} -> brand_{i+1}.png")
