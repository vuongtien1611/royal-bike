import os
from PIL import Image

dir_path = "images/anh-thuong-hieu"
files = os.listdir(dir_path)

for f in sorted(files):
    if f.endswith('.png'):
        p = os.path.join(dir_path, f)
        im = Image.open(p)
        print(f"{f}: size={im.size}, mode={im.mode}")
