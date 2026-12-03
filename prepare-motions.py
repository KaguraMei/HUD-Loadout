"""Index local MotionSmith GLB downloads for the loadout preview."""
import argparse
import json
from pathlib import Path
from shutil import copy2
from tempfile import NamedTemporaryFile


def prepare(sources, include_bundled=False):
    assets = Path(__file__).resolve().parent / "assets"
    folder = assets / "motionsmith"
    index = assets / "motionsmith.json"
    if not any(source.is_dir() for source in sources) and index.exists():
        return
    files = {f.name: f for source in sources for f in source.glob("MotionSmith_*.glb")}
    for file in files.values():
        folder.mkdir(exist_ok=True)
        dest = folder / file.name
        if not dest.exists() or (dest.stat().st_mtime_ns, dest.stat().st_size) != (file.stat().st_mtime_ns, file.stat().st_size):
            with NamedTemporaryFile(dir=folder, delete=False) as tmp:
                temp = Path(tmp.name)
            copy2(file, temp)
            temp.replace(dest)
    indexed = folder.glob("MotionSmith_*.glb") if include_bundled else (folder / name for name in files)
    paths = [file.relative_to(assets).as_posix() for file in sorted(indexed)]
    content = json.dumps(paths, indent=2) + "\n"
    if not index.exists() or index.read_text(encoding="utf-8") != content:
        with NamedTemporaryFile("w", dir=assets, encoding="utf-8", delete=False) as tmp:
            tmp.write(content)
        Path(tmp.name).replace(index)
    print(f"MotionSmith: {len(paths)} local clips")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("sources", nargs="*", type=Path)
    sources = parser.parse_args().sources
    prepare(sources or [Path(r"C:\Models\INH3NU_Blender_v1"), Path(r"C:\Models\motions")], include_bundled=not sources)
