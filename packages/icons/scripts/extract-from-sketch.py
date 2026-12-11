import zipfile
import json
import os
import re
import sys
import subprocess
from pathlib import Path

PKG_ROOT = Path(__file__).resolve().parent.parent
SKETCH_FILE = sys.argv[1] if len(sys.argv) > 1 else os.environ.get("EXORA_ICON_SKETCH", "icon_library.sketch")
SKETCHTOOL = "/Applications/Sketch.app/Contents/MacOS/sketchtool"
OUT_RAW = str(PKG_ROOT / "raw-svg")
MANIFEST_PATH = str(PKG_ROOT / "raw-svg" / "manifest.json")

ALLOWED_CATEGORIES = {
    "system", "navigation", "document", "finance", "business",
    "media", "user", "device", "chat", "nature", "toggle",
    "alert", "building", "action", "content", "others"
}

def slugify(name: str) -> str:
    # Remove Chinese characters or backup suffixes
    s = re.sub(r"备份.*", "", name)
    s = s.strip().lower()
    s = re.sub(r"[^a-z0-9]+", "-", s)
    s = s.strip("-")
    return s

def main():
    os.makedirs(OUT_RAW, exist_ok=True)
    items = []
    seen_slugs = set()

    with zipfile.ZipFile(SKETCH_FILE) as z:
        for pf in z.namelist():
            if not (pf.startswith("pages/") and pf.endswith(".json")):
                continue
            page = json.loads(z.read(pf))
            if page.get("name") != "component":
                continue
            for layer in page.get("layers", []):
                if layer.get("_class") != "symbolMaster":
                    continue
                raw_name = layer.get("name", "").strip()
                parts = [p.strip() for p in raw_name.split("/") if p.strip()]
                if len(parts) < 3 or parts[0].lower() != "icon":
                    continue
                cat = parts[1].lower()
                if cat not in ALLOWED_CATEGORIES:
                    continue
                base = slugify("-".join(parts[2:]))
                if not base:
                    continue
                # Deduplicate cleanly
                slug = base
                if slug in seen_slugs:
                    slug = f"{cat}-{base}"
                if slug in seen_slugs:
                    idx = 2
                    while f"{slug}-{idx}" in seen_slugs:
                        idx += 1
                    slug = f"{slug}-{idx}"
                seen_slugs.add(slug)
                items.append({
                    "id": layer["do_objectID"],
                    "rawName": raw_name,
                    "category": cat,
                    "name": slug,
                })

    print(f"Found {len(items)} clean icons across categories.")
    with open(MANIFEST_PATH, "w", encoding="utf-8") as f:
        json.dump(items, f, ensure_ascii=False, indent=2)

    # Export in batches of 80 so command line stays short and fast
    batch_size = 80
    for i in range(0, len(items), batch_size):
        batch = items[i:i + batch_size]
        ids = ",".join(it["id"] for it in batch)
        cmd = [
            SKETCHTOOL, "export", "artboards", SKETCH_FILE,
            f"--output={OUT_RAW}",
            "--formats=svg",
            "--include-symbols=YES",
            "--use-id-for-name=YES",
            "--overwriting=YES",
            f"--items={ids}",
        ]
        res = subprocess.run(cmd, capture_output=True, text=True)
        if res.returncode != 0:
            print("Error in batch", i, res.stderr)
            raise SystemExit(1)
        print(f"Exported batch {i // batch_size + 1} ({len(batch)} icons)")

    print("Done exporting raw SVGs!")

if __name__ == "__main__":
    main()
