"""Slice the mascot reference sheet into transparent PNG poses."""
from pathlib import Path
from collections import deque
from PIL import Image

SRC = Path(r"C:\Users\rudak\Downloads\photo_2026-12-06_17-12-12.jpg")
OUT = Path(r"C:\Users\rudak\projects\ai-careers\img\mascot")
OUT.mkdir(parents=True, exist_ok=True)

im = Image.open(SRC).convert("RGB")
W, H = im.size
px = im.load()


def is_bg(p):
    r, g, b = p
    return r > 228 and g > 228 and b > 228 and max(r, g, b) - min(r, g, b) < 14


# 1. Flood fill from the border to find the background
bg = [[False] * W for _ in range(H)]
q = deque()
for x in range(W):
    for y in (0, H - 1):
        if is_bg(px[x, y]) and not bg[y][x]:
            bg[y][x] = True
            q.append((x, y))
for y in range(H):
    for x in (0, W - 1):
        if is_bg(px[x, y]) and not bg[y][x]:
            bg[y][x] = True
            q.append((x, y))
while q:
    x, y = q.popleft()
    for nx, ny in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
        if 0 <= nx < W and 0 <= ny < H and not bg[ny][nx] and is_bg(px[nx, ny]):
            bg[ny][nx] = True
            q.append((nx, ny))

# 2. Connected components of the foreground (8-connectivity)
label = [[-1] * W for _ in range(H)]
comps = []
for y in range(H):
    for x in range(W):
        if bg[y][x] or label[y][x] != -1:
            continue
        idx = len(comps)
        label[y][x] = idx
        q = deque([(x, y)])
        minx = maxx = x
        miny = maxy = y
        count = 0
        while q:
            cx, cy = q.popleft()
            count += 1
            minx, maxx = min(minx, cx), max(maxx, cx)
            miny, maxy = min(miny, cy), max(maxy, cy)
            for nx in (cx - 1, cx, cx + 1):
                for ny in (cy - 1, cy, cy + 1):
                    if 0 <= nx < W and 0 <= ny < H and not bg[ny][nx] and label[ny][nx] == -1:
                        label[ny][nx] = idx
                        q.append((nx, ny))
        comps.append({"box": (minx, miny, maxx, maxy), "count": count})

# 3. Keep only large components (the poses), drop swatches and stray specks
big = [c for c in comps if c["count"] > 1200]
print("components:", len(comps), "kept:", len(big))
for c in big:
    b = c["box"]
    print("  box", b, "px", c["count"])

# 4. Reference sheet layout: fixed tiles. Each tile is cut out as one pose.
TILES = [
    ("idle",        (20, 15, 285, 600)),    # стоит, руки вниз — приветствие
    ("thinking",    (292, 15, 500, 600)),   # профиль — подсказка
    ("back",        (508, 25, 730, 600)),   # вид сзади — ожидание
    ("neutral",     (815, 55, 1045, 305)),  # голова — спокойная реакция
    ("sleep",       (1028, 60, 1250, 335)),  # спит — скучает
    ("angry",       (815, 320, 1045, 578)), # злится — шутливое неодобрение
    ("confused",    (1030, 350, 1245, 585)),# недоумение — неверный ответ
    ("shiver",      (28, 618, 255, 1175)),  # дрожит — ошибка
    ("cheer",       (225, 618, 490, 1175)), # прыгает от радости — верный ответ
    ("arms-crossed",(462, 646, 662, 1170)), # руки скрещены — подбадривание
    ("sitting",     (640, 896, 860, 1195)), # сидит — отдых
    ("walking",     (818, 618, 1010, 1085)),# идёт — следующий шаг
    ("lying",       (1020, 912, 1254, 1215)),# лежит — устал
]

rgba = im.convert("RGBA")
data = rgba.load()
for y in range(H):
    for x in range(W):
        if bg[y][x]:
            data[x, y] = (0, 0, 0, 0)

# Trim the near-white halo left by JPEG compression: any mostly-bright pixel
# touching the transparent area becomes transparent too.
halo = deque()
for y in range(H):
    for x in range(W):
        if data[x, y][3] == 0:
            halo.append((x, y))
while halo:
    x, y = halo.popleft()
    for nx, ny in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
        if 0 <= nx < W and 0 <= ny < H:
            r, g, b, a = data[nx, ny]
            if a != 0 and min(r, g, b) > 205:
                data[nx, ny] = (0, 0, 0, 0)
                halo.append((nx, ny))

MAX_SIDE = 720
for name, (x0, y0, x1, y1) in TILES:
    x0, y0 = max(0, x0), max(0, y0)
    x1, y1 = min(W, x1), min(H, y1)
    tw, th = x1 - x0, y1 - y0

    # Re-run connected components inside the tile and drop small specks
    # (pieces of a neighbouring pose that leaked into the tile).
    owned = [[False] * tw for _ in range(th)]
    seen = [[False] * tw for _ in range(th)]
    islands = []
    for ty in range(th):
        for tx in range(tw):
            sx, sy = x0 + tx, y0 + ty
            if bg[sy][sx] or seen[ty][tx]:
                continue
            q = deque([(tx, ty)])
            seen[ty][tx] = True
            cells = []
            while q:
                cx, cy = q.popleft()
                cells.append((cx, cy))
                for nx in (cx - 1, cx, cx + 1):
                    for ny in (cy - 1, cy, cy + 1):
                        if 0 <= nx < tw and 0 <= ny < th and not seen[ny][nx]:
                            sx2, sy2 = x0 + nx, y0 + ny
                            if not bg[sy2][sx2]:
                                seen[ny][nx] = True
                                q.append((nx, ny))
            islands.append(cells)
    if islands:
        largest = max(len(c) for c in islands)
        for cells in islands:
            if len(cells) >= largest * 0.02:
                for cx, cy in cells:
                    owned[cy][cx] = True

    tile = rgba.crop((x0, y0, x1, y1))
    tdata = tile.load()
    for ty in range(th):
        for tx in range(tw):
            if not owned[ty][tx]:
                tdata[tx, ty] = (0, 0, 0, 0)

    bbox = tile.getbbox()
    if bbox:
        tile = tile.crop(bbox)
    scale = min(1.0, MAX_SIDE / max(tile.size))
    if scale < 1.0:
        tile = tile.resize((round(tile.width * scale), round(tile.height * scale)), Image.LANCZOS)
    tile.save(OUT / f"{name}.png", optimize=True)
    print(name, tile.size)
