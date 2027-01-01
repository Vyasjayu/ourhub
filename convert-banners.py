
from PIL import Image, ImageOps
from pathlib import Path

root = Path(__file__).parent

names = [
    "homeservicesbanner",
    "eventsbanner",
    "webdevelopmentbanner"
]

for name in names:
    files = [
        p for p in root.rglob(name + ".png")
        if "node_modules" not in p.parts
        and ".git" not in p.parts
    ]

    if not files:
        print("NOT FOUND:", name)
        continue

    for source in files:
        with Image.open(source) as image:
            image = ImageOps.exif_transpose(image)
            image = image.convert("RGB")

            destination = source.with_suffix(".jpg")
            image.save(
                destination,
                "JPEG",
                quality=90,
                optimize=True,
                progressive=False
            )

        print("Converted:", destination)

print("Conversion complete!")
