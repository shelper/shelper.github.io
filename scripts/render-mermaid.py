#!/usr/bin/env python3
"""Render Hugo Mermaid code blocks to static, theme-aware SVGs before publishing."""
import hashlib
import html
import json
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

root = Path(sys.argv[1] if len(sys.argv) > 1 else "public").resolve()
pattern = re.compile(r'<pre\b(?=[^>]*\bdata-mermaid(?:\s|=|>))[^>]*>(.*?)</pre>', re.S)
pages = {}
definitions = {}
for page in root.rglob("*.html"):
    markup = page.read_text(encoding="utf-8")
    for match in pattern.finditer(markup):
        definition = html.unescape(match.group(1)).strip()
        key = hashlib.sha256(definition.encode()).hexdigest()[:24]
        definitions[key] = definition
        pages[page] = markup

if not definitions:
    print("No Mermaid diagrams to render.")
    sys.exit(0)

assets = root / "mermaid"
assets.mkdir(exist_ok=True)
with tempfile.TemporaryDirectory() as temp:
    work = Path(temp)
    source = work / "diagrams.md"
    source.write_text("\n\n".join("```mermaid\n" + d + "\n```" for d in definitions.values()) + "\n", encoding="utf-8")
    config = work / "mermaid.json"
    config.write_text(json.dumps({
        "securityLevel": "strict",
        "flowchart": {"htmlLabels": False, "useMaxWidth": True},
    }))
    puppeteer = work / "puppeteer.json"
    puppeteer.write_text(json.dumps({"args": ["--no-sandbox", "--disable-setuid-sandbox"]}))
    for variant, theme in (("light", "default"), ("dark", "dark")):
        subprocess.run([
            "mmdc", "-i", str(source), "-o", str(work / (variant + ".md")),
            "-t", theme, "-b", "transparent", "-c", str(config),
            "-p", str(puppeteer),
        ], check=True)
        for i, key in enumerate(definitions, 1):
            svg = work / f"{variant}-{i}.svg"
            if not svg.is_file() or "<svg" not in svg.read_text(encoding="utf-8")[:2048]:
                raise RuntimeError(f"Missing or invalid SVG: {svg}")
            shutil.copyfile(svg, assets / f"{key}-{variant}.svg")

style = """<style>
.prose .mermaid-figure{margin:1.5rem 0;overflow-x:auto;text-align:center}
.prose .mermaid-figure img{display:block;max-width:100%;height:auto;margin:0 auto}
.prose .mermaid-figure .mermaid-dark{display:none}
body.dark .prose .mermaid-figure .mermaid-light{display:none}
body.dark .prose .mermaid-figure .mermaid-dark{display:block}
.prose .mermaid-figure details{text-align:left;font-size:.8em;color:var(--muted);margin-top:.5rem}
</style>"""

def replace(match):
    definition = html.unescape(match.group(1)).strip()
    key = hashlib.sha256(definition.encode()).hexdigest()[:24]
    return (
        f'<figure class="mermaid-figure">'
        f'<img class="mermaid-light" src="/mermaid/{key}-light.svg" alt="Mermaid diagram" loading="lazy">'
        f'<img class="mermaid-dark" src="/mermaid/{key}-dark.svg" alt="Mermaid diagram" loading="lazy">'
        f'<details><summary>Diagram source</summary><pre><code>{html.escape(definition)}</code></pre></details>'
        f'</figure>'
    )

for page, markup in pages.items():
    rendered = pattern.sub(replace, markup)
    rendered = rendered.replace("</head>", style + "</head>", 1)
    page.write_text(rendered, encoding="utf-8")
print(f"Rendered {len(definitions)} unique Mermaid diagrams in {len(pages)} pages (light and dark SVGs).")
