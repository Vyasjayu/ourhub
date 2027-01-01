
from PIL import Image, ImageOps
from pathlib import Path
import shutil

project = Path(__file__).parent

files = [
    "homeservicesbanner.png",
    "eventsbanner.png",
    "webdevelopmentbanner.png",
]

backup = project / "png-backup"
backup.mkdir(exist_ok=True)

for filename in files:
    matches = list(project.rglob(filename))

    if not matches:
        print(f"NOT FOUND: {filename}")
        continue

    for path in matches:
        if backup not in path.parents:
            shutil.copy2(path, backup / filename)

        with Image.open(path) as img:
            img = ImageOps.exif_transpose(img)

            if "A" in img.getbands() or "transparency" in img.info:
                img = img.convert("RGBA")
            else:
                img = img.convert("RGB")

            img.save(path, "PNG", optimize=True)

        print(f"FIXED: {path}")

print("Image conversion completed.")
