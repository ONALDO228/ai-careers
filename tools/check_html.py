"""Quick sanity checks for index.html after adding the mascot."""
import re
from collections import Counter

s = open(r"C:\Users\rudak\projects\ai-careers\index.html", encoding="utf-8").read()
ids = re.findall(r'id="([^"]+)"', s)
dups = [k for k, v in Counter(ids).items() if v > 1]
print("dup ids:", dups)
for key in ("mascotHero", "mascotHeroImg", "mascotHeroText", "mascotHeroClose", "trackCompanion", "trackCompanionImg", "trackCompanionText"):
    print(f"{key}: {'OK' if key in ids else 'MISSING'}")
print("div balance:", s.count("<div") - s.count("</div>"))
print("aside balance:", s.count("<aside") - s.count("</aside>"))
print("section balance:", s.count("<section") - s.count("</section>"))
