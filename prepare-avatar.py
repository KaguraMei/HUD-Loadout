"""Make a local display copy of INH3NU. The source GLB is opened read-only."""
import argparse
import io
import json
import struct
from pathlib import Path
from tempfile import NamedTemporaryFile

ORIGINAL = Path(r"C:\Models\INH3NU_Blender_v1\INH3NU_Blender_v1.glb")
FIXED = ORIGINAL.parent / "_threejs_export" / (ORIGINAL.stem + "_materialfix.glb")
DEFAULT = FIXED if FIXED.is_file() else ORIGINAL
DEST = Path(__file__).resolve().parent / "assets" / "inh3nu-material-preview.glb"

def read_glb(path):
    raw = path.read_bytes()
    size = struct.unpack_from("<I", raw, 12)[0]
    return json.loads(raw[20:20 + size]), memoryview(raw)[28 + size:]

def run(source):
    data, binary = read_glb(source)
    try:
        from PIL import Image
    except ImportError:
        Image = None
    def preview_png(chunk):
        if Image is None:
            return chunk
        with Image.open(io.BytesIO(chunk)) as im:
            im.thumbnail((1024,1024), Image.Resampling.LANCZOS, reducing_gap=None)
            output = io.BytesIO()
            im.save(output, format="PNG", compress_level=2)
            return output.getvalue()

    # Keep every original accessor and node index, including morph targets
    # and animation channels. Only image payloads are optimized for display.
    image_views = {im["bufferView"] for im in data["images"] if "bufferView" in im}
    out = bytearray()
    def append(chunk):
        out.extend(b"\0" * (-len(out) % 4))
        start = len(out)
        out.extend(chunk)
        return start
    for i, view in enumerate(data["bufferViews"]):
        start = view.get("byteOffset", 0)
        chunk = binary[start:start + view["byteLength"]]
        if i in image_views:
            chunk = preview_png(chunk)
        view.update(byteOffset=append(chunk), byteLength=len(chunk))
    out.extend(b"\0" * (-len(out) % 4))
    data["buffers"] = [{"byteLength":len(out)}]
    header=json.dumps(data,separators=(",",":")).encode();header+=b" "*(-len(header)%4)
    with NamedTemporaryFile(dir=DEST.parent,delete=False) as f:
        f.write(struct.pack("<4sIIII",b"glTF",2,28+len(header)+len(out),len(header),0x4E4F534A));f.write(header)
        f.write(struct.pack("<II",len(out),0x004E4942));f.write(out)
    Path(f.name).replace(DEST)
    print(f"{source.name} -> {DEST.name}: {DEST.stat().st_size:,} bytes")
if __name__=="__main__":
    parser=argparse.ArgumentParser()
    parser.add_argument("source",nargs="?",type=Path,default=DEFAULT)
    run(parser.parse_args().source)
