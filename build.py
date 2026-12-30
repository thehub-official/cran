"""Usage: python build.py <game_folder> <version>   (example: python build.py ../CRAN/dist 0.1.0)"""
import json, sys, zipfile
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent

def main():
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    src, version = Path(sys.argv[1]).resolve(), sys.argv[2]
    if not src.is_dir():
        sys.exit(f"Folder not found: {src}")
    out = ROOT / "build" / version
    out.mkdir(parents=True, exist_ok=True)
    archive = out / f"cran_{version}.zip"
    with zipfile.ZipFile(archive, "w", zipfile.ZIP_DEFLATED) as z:
        for f in src.rglob("*"):
            if f.is_file() and f.resolve() != archive:
                z.write(f, f.relative_to(src))
    info = {"version": version, "date": date.today().isoformat()}
    (out / "build.json").write_text(json.dumps(info, indent=2))
    update_index()
    print("Done:", archive)

def update_index():
    builds = []
    for p in (ROOT / "build").glob("*/build.json"):
        info = json.loads(p.read_text())
        z = p.parent / f"cran_{info['version']}.zip"
        if z.is_file():
            info["file"] = z.relative_to(ROOT).as_posix()
            info["size"] = f"{z.stat().st_size / 1048576:.1f} MB"
            builds.append(info)
    builds.sort(key=lambda b: (b["date"], b["version"]), reverse=True)
    screens = sorted(f"screens/{p.name}" for p in (ROOT / "screens").glob("*.png"))
    (ROOT / "build" / "index.json").write_text(json.dumps({"builds": builds, "screens": screens}, indent=2))

if __name__ == "__main__":
    main()
