"""Import the generated "Night Route" graphics (2026-11-30 batch).

Moves the owner's raw files from assets/ into design/raw-scenes/ and
design/raw-cutouts/ under the file names from docs/design/GRAPHICS_PROMPTS.md.
It then writes the web versions:
  - scenes  -> assets/scenes/<name>.webp  (<= 1920 px wide, q86)
  - cutouts -> keyed by design/tools/make_cutout.py into assets/cutouts/

Usage: python design/tools/import_graphics.py
"""
import shutil
import subprocess
import sys
from pathlib import Path
from PIL import Image

SCENES = {
    "Mumbai Taxi Welcome.png": "hero-desktop",            # S1
    "Mumbai Night Taxi Mascot.png": "hero-mobile",        # S2
    "Cheerful Taxi on a Misty Mountain Road.png": "trip-outstation",  # S3
    "Mascot Loads Taxi at Airport Curbside.png": "trip-airport",    # S4
    "Rainy Night Taxi Welcome.png": "trip-local",          # S5
    "Temple Journey at Dawn.png": "trip-groups",           # S6
    "Moody Wet Night Taxi Sedan.png": "fleet-sedan",       # S7
    "Golden Taxi Minivan in Rainy Night Studio.png": "fleet-suv",   # S8
    "Golden-lit White Passenger Van.png": "fleet-tempo",   # S9
    "Luxury Sedan and Coach Bus Glow.png": "fleet-luxury", # S10
    "Taxiyaa Mascot with Glowing Phone.png": "step-1",     # S11
    "Punctual Taxi Pickup at Dusk.png": "step-2",          # S12
    "Sunrise Taxi Service by the Coast-2.png": "step-3",       # S13
    "Taxi Fare at Tropical Sunrise-1.png": "step-3-alt",   # S13 variant
    "Protected Ride Under Golden Lights-1.png": "safety",  # S14
    "Golden Shield Taxi Mascot-2.png": "safety-alt",       # S14 variant
    "Midnight Chauffeur Welcome.png": "corporate",         # S17
    "Cheerful Taxi Mascot Maps the Route.png": "faq",          # S18
    "Cheerful Taxi Mascot Waving.png": "cta-yellow",       # S19
    "Rainy Night Taxi by the Historic Gateway.png": "legal",   # S20
    "Taxiyaa Night Dispatch Desk.png": "contact",          # S21
}
CUTOUTS = {
    "Taxi Mascot Hailing Hello.png": "hail",               # C1
    "Taxiyaa Mascot Peeking Over Edge.png": "peek-edge",   # C2
    "Cheerful Taxi Driver Mascot Jumping.png": "celebrate",# C3
    "Taxi Driver Mascot with Smartphone.png": "phone",     # C4
    "Cheerful Waving Taxiyaa Mascot.png": "wave-a",        # C5 (frame B not supplied)
    "Taxiyaa Mascot Polishing with Cloth.png": "polish-a", # C6
    "Taxiyaa Mascot Wiping Pose.png": "polish-b",          # C6
    "Curious Mascot Studying a Map-1.png": "map-a",          # C7
    "Confused Chauffeur with Vertical Map-2.png": "map-b", # C7
    "Puzzled Chauffeur Studying a Map.png": "map-c",         # C7 spare
    "Cheerful White Taxi Mascot Render.png": "runner-a",   # C8
    "Friendly White Taxi Mascot.png": "runner-b",          # C8
}
REFERENCE = {"Mascot Sheet with Raised Right Hand.png": "mascot-sheet-wave"}

root = Path(".")
raw_s, raw_c, ref = Path("design/raw-scenes"), Path("design/raw-cutouts"), Path("design/reference")
for d in (raw_s, raw_c, ref):
    d.mkdir(parents=True, exist_ok=True)

def move(src_name, dest_dir, name):
    src = Path("assets") / src_name
    dest = dest_dir / f"{name}.png"
    if src.exists():
        shutil.move(str(src), dest)
    if not dest.exists():
        sys.exit(f"missing: {src_name}")
    return dest

for src, name in SCENES.items():
    p = move(src, raw_s, name)
    im = Image.open(p).convert("RGB")
    if im.width > 1920:
        im = im.resize((1920, round(im.height * 1920 / im.width)), Image.LANCZOS)
    im.save(f"assets/scenes/{name}.webp", "WEBP", quality=86, method=6)
    print("scene", name, im.size)
for src, name in CUTOUTS.items():
    move(src, raw_c, name)
for src, name in REFERENCE.items():
    move(src, ref, name)
subprocess.run([sys.executable, "design/tools/make_cutout.py", str(raw_c), "--out", "assets/cutouts"], check=True)
