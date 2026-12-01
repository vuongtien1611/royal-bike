import os
from PIL import Image, ImageFilter
import numpy as np

# Let's inspect Image 2 (Xe đạp trẻ em)
fn = r"images\anh-thumnail\ChatGPT Image Nov 24, 2026, 03_28_39 PM-2.png"
im = Image.open(fn).convert("RGBA")
W_orig, H_orig = im.size # 2172 x 724

# Desired master desktop banner: 1920 x 250
target_w, target_h = 1920, 250

# In the original image:
# Left has text: "ROYAL BIKE", "Xe đạp trẻ em", badge.
# Right has the girl on pink bicycle.
# If we scale the original image so height = 250:
scale = target_h / H_orig # 250 / 724 = 0.3453
scaled_w = int(W_orig * scale) # 750 px
print(f"Scaled image: {scaled_w} x {target_h}")

# What if we scale the background scene to fill the height, or what if we look at the right side:
# The right side (cyclist) is from x=1000 to x=2172 (width 1172)
# If scaled by (250 / 724), width is 404 px.
# But what if the right side is scaled to fill height 250, width ~ 600-800px?
# And what about the background between text and child?
