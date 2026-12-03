"""Prepare the original Eno3D equipment swatches from the local Unity exports."""
import argparse
import json
import re
from pathlib import Path
from PIL import Image

# Map source prefab slots to the material names in the assembled web GLB.
SLOTS = {
    "WolfCutVerKaLong": ["WolfcutVerKa"],
    "GSR_rifle": ["GACVerKa"],
    "Skyframe": ["SkyframeAlpha", "gearsetB2025.001"],
    "BackpanelA": ["DPCV.003", "gearsetB2025.004"],
    "G19Xverka": ["G19X", "acrop2", "lense"],
    "LPVOverka": ["LPVOVerKa"],
    "DynamicKitA-F": ["gearsetB2025.005", "gloves.002", "gearsetE.003"],
    "ENOA": ["DPCV", "gearsetB2025", "gearsetE"],
}
OUT = Path(__file__).resolve().parent / "assets" / "eno-colors"

def prepare(models):
    scenes = json.loads((models/"Eno3D_export/variant_materials.json").read_text(encoding="utf-8"))
    catalog = {}
    OUT.mkdir(parents=True, exist_ok=True)
    for scene in ["ALTGEARA", "ALTGEARB", "lowres_RPready"]:
        palette = catalog[scene] = {}
        for item in scenes[scene][0]["instances"]:
            slots = SLOTS.get(item["instance"], [])
            for slot, material in item["material_overrides"].items():
                if int(slot) >= len(slots):
                    continue
                mat = (models/"Eno3D_unpacked"/material).read_text(encoding="utf-8-sig")
                main = re.search(r"- _MainTex:\s+m_Texture: \{[^}\n]*guid: ([a-f0-9]+)", mat)
                if not main:
                    continue
                guid = main[1]
                filename = guid + ".webp"
                if not (OUT/filename).exists():
                    with Image.open(models/"_Eno3D_up"/guid/"asset") as source:
                        source.thumbnail((1024,1024), Image.Resampling.LANCZOS)
                        source.save(OUT/filename, "WEBP", quality=90)
                color = re.search(r"- _Color: \{r: ([\d.eE+-]+), g: ([\d.eE+-]+), b: ([\d.eE+-]+)",mat)
                palette[slots[int(slot)]] = {"map":filename,"color":list(map(float,color.groups())) if color else [1,1,1]}
    (OUT/"palettes.json").write_text(json.dumps(catalog,indent=2),encoding="utf-8")
    print({k:len(v) for k,v in catalog.items()})

if __name__ == "__main__":
    parser=argparse.ArgumentParser()
    parser.add_argument("models",nargs="?",type=Path,default=Path("C:/Models"))
    prepare(parser.parse_args().models)
