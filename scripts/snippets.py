"""Adds to each demo in demos.json the gallery function that draws it, so code and preview match."""

import json
import pathlib
import re
import sys

glint, manifest = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2])
sources = [p.read_text(encoding="utf-8") for p in (glint / "crates/gallery/src/pages").glob("*.rs")]


def body(source, name):
    """The text of `fn name`, up to the closing brace at the start of a line."""
    found = re.search(rf"^(?:pub )?fn {name}\b.*?^\}}", source, re.M | re.S)
    return found.group(0) if found else ""


code = {}
for source in sources:
    for demo, function in re.findall(r'demo\(\s*"([^"]+)",\s*"[^"]*",\s*(\w+),?\s*\)', source):
        code[demo] = body(source, function)

demos = json.loads(manifest.read_text(encoding="utf-8"))
for entry in demos:
    entry["code"] = code.get(entry["name"], "")
manifest.write_text(json.dumps(demos, indent=1), encoding="utf-8")
print(f"{len(demos)} demos, {sum(1 for d in demos if d['code'])} with code")
