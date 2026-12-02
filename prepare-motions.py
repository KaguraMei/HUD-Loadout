"""Index local MotionSmith GLB downloads for the loadout preview."""
import argparse
import json
from pathlib import Path
from shutil import copy2
from tempfile import NamedTemporaryFile


def prepare(source):
    assets = Path(__file__).resolve().parent / "assets"
    folder = assets / "motionsmith"
    index = assets / "motionsmith.json"
    files = sorted(source.glob("MotionSmith_*.glb"))
    if not source.is_dir() and index.exists():
        return
    paths = []
    for file in files:
        folder.mkdir(exist_ok=True)
        dest = folder / file.name
        if not dest.exists() or (dest.stat().st_mtime_ns, dest.stat().st_size) != (file.stat().st_mtime_ns, file.stat().st_size):
            with NamedTemporaryFile(dir=folder, delete=False) as tmp:
                temp = Path(tmp.name)
            copy2(file, temp)
            temp.replace(dest)
        paths.append(dest.relative_to(assets).as_posix())
    content = json.dumps(paths, indent=2) + "\n"
    if not index.exists() or index.read_text(encoding="utf-8") != content:
        with NamedTemporaryFile("w", dir=assets, encoding="utf-8", delete=False) as tmp:
            tmp.write(content)
        Path(tmp.name).replace(index)
    print(f"MotionSmith: {len(paths)} local clips")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("source", nargs="?", type=Path, default=Path(r"C:\Models\INH3NU_Blender_v1"))
    prepare(parser.parse_args().source)
