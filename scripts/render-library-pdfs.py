"""Renderiza primeiras páginas e ilustrações da biblioteca em imagens WebP."""

import hashlib
import json
from pathlib import Path
import sys

import pymupdf
from PIL import Image


def render(job):
    source = Path(job["source"]) if "source" in job else None
    destination = Path(job["destination"])
    document = (
        pymupdf.open(source)
        if source
        else pymupdf.open(stream=job["svg"].encode("utf-8"), filetype="svg")
    )
    with document:
        page = document[0]
        scale = job.get("longEdge", 960) / max(page.rect.width, page.rect.height)
        pixmap = page.get_pixmap(
            matrix=pymupdf.Matrix(scale, scale), colorspace=pymupdf.csRGB, alpha=False
        )
        image = Image.frombytes("RGB", (pixmap.width, pixmap.height), pixmap.samples)
        destination.parent.mkdir(parents=True, exist_ok=True)
        image.save(destination, "WEBP", quality=85, method=6)
        result = {
            "id": job["id"],
            "width": image.width,
            "height": image.height,
        }
        if source:
            result["sha256"] = hashlib.sha256(source.read_bytes()).hexdigest()
        return result


if __name__ == "__main__":
    jobs = json.load(sys.stdin)
    json.dump([render(job) for job in jobs], sys.stdout)
