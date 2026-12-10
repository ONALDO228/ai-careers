"""Build a contact sheet of the sliced mascot poses for visual review."""
import os
from PIL import Image, ImageDraw

D = r"C:\Users\rudak\projects\ai-careers\img\mascot"
files = sorted(f for f in os.listdir(D) if f.endswith(".png"))
ims = [Image.open(os.path.join(D, f)).convert("RGBA") for f in files]

MAXH = 300
ims = [im.resize((round(im.width * MAXH / im.height), MAXH), Image.LANCZOS) if im.height > MAXH else im for im in ims]

pad = 14
cols = 7
rows = (len(files) + cols - 1) // cols
cell_w = max(im.width for im in ims) + pad
cell_h = MAXH + 26
sheet = Image.new("RGBA", (cols * cell_w + pad, rows * cell_h + pad), (30, 33, 60, 255))
draw = ImageDraw.Draw(sheet)

for i, (f, im) in enumerate(zip(files, ims)):
    cx = (i % cols) * cell_w + pad // 2 + 6
    cy = (i // cols) * cell_h + pad // 2 + 6
    sheet.paste(im, (cx, cy), im)
    draw.text((cx, cy + MAXH + 4), f[:-4], fill=(220, 220, 240))

out = r"C:\Users\rudak\Downloads\mascot_contact_sheet.png"
sheet.save(out)
print(out, sheet.size)
