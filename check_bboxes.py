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
]

for f in files:
    im = Image.open(os.path.join(dir_path, f))
    # getbbox returns the bounding box of non-zero alpha pixels
    bbox = im.getbbox()
    w = bbox[2] - bbox[0]
    h = bbox[3] - bbox[1]
    print(f"{f}: bbox={bbox}, w={w}, h={h}, ratio={w/h:.2f}")
