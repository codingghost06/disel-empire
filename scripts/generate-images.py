"""Generates the site's SVG illustrations into public/images.
Run: python3 scripts/generate-images.py
These are drawn illustrations (not photos). Replace with real photos any time."""
import pathlib, html

OUT = pathlib.Path(__file__).resolve().parent.parent / "public" / "images"
OUT.mkdir(parents=True, exist_ok=True)
(OUT / "brands").mkdir(exist_ok=True)

NAVY, CHAR, AMBER, OFF = "#14213d", "#1f2328", "#f5a623", "#f6f3ec"

def wrap(w, h, body, label=""):
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" role="img" aria-label="{html.escape(label)}">
<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{NAVY}"/><stop offset="1" stop-color="{CHAR}"/></linearGradient></defs>
<rect width="{w}" height="{h}" fill="url(#sky)"/>
<rect y="{int(h*0.84)}" width="{w}" height="{h - int(h*0.84)}" fill="#374151"/>
{body}
</svg>
'''

def generator(panel="#2c3e5f", stripe=AMBER, accent="#f5a623", text=None, tx=0, ty=0, s=1.0):
    label = text or ""
    tag = (f'<text x="400" y="110" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" '
           f'font-size="64" font-weight="900" fill="#ffffff" letter-spacing="4">{html.escape(text)}</text>') if text else ""
    return f'''<g transform="translate({tx},{ty}) scale({s})">
  <rect x="180" y="455" width="420" height="22" rx="3" fill="{CHAR}"/>
  <rect x="200" y="262" width="380" height="195" rx="10" fill="{panel}"/>
  <rect x="200" y="430" width="380" height="27" rx="4" fill="{stripe}"/>
  <g stroke="{NAVY}" stroke-width="7" stroke-linecap="round">
    <line x1="230" y1="300" x2="390" y2="300"/><line x1="230" y1="325" x2="390" y2="325"/>
    <line x1="230" y1="350" x2="390" y2="350"/><line x1="230" y1="375" x2="390" y2="375"/>
    <line x1="230" y1="400" x2="390" y2="400"/>
  </g>
  <rect x="420" y="290" width="150" height="110" rx="6" fill="#e5e7eb"/>
  <rect x="438" y="312" width="60" height="16" rx="3" fill="{CHAR}"/>
  <circle cx="450" cy="355" r="9" fill="{accent}"/><circle cx="480" cy="355" r="9" fill="#34d399"/><circle cx="510" cy="355" r="9" fill="#ef4444"/>
  <rect x="540" y="160" width="20" height="110" fill="#6b7280"/>
  <rect x="534" y="152" width="32" height="12" rx="3" fill="#374151"/>
  <rect x="150" y="380" width="30" height="75" rx="3" fill="#374151"/>
  <rect x="580" y="380" width="30" height="75" rx="3" fill="#374151"/>
  {tag}
</g>'''

def truck(cargo=OFF, cab=NAVY, stripe=AMBER, text=None, tx=0, ty=0, s=1.0):
    tag = (f'<text x="275" y="305" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" '
           f'font-size="52" font-weight="900" fill="{CHAR}" letter-spacing="3">{html.escape(text)}</text>') if text else ""
    return f'''<g transform="translate({tx},{ty}) scale({s})">
  <rect x="60" y="190" width="430" height="230" rx="6" fill="{cargo}" stroke="{CHAR}" stroke-width="4"/>
  <rect x="60" y="380" width="430" height="14" fill="{stripe}"/>
  <path d="M490 300 L600 300 L660 370 L722 380 L722 422 L490 422 Z" fill="{cab}"/>
  <path d="M520 315 L593 315 L633 365 L520 365 Z" fill="#9fb3c8"/>
  <rect x="50" y="420" width="690" height="16" rx="3" fill="{CHAR}"/>
  <g fill="{CHAR}"><circle cx="150" cy="452" r="42"/><circle cx="330" cy="452" r="42"/><circle cx="600" cy="452" r="42"/></g>
  <g fill="#9ca3af"><circle cx="150" cy="452" r="16"/><circle cx="330" cy="452" r="16"/><circle cx="600" cy="452" r="16"/></g>
  {tag}
</g>'''

def write(path, svg):
    (OUT / path).write_text(svg)

# Category + hero art
write("generator.svg", wrap(800, 600, generator(), "Diesel generator illustration"))
write("truck.svg", wrap(800, 600, truck(), "Commercial truck illustration"))
write("hero.svg", wrap(1600, 900,
    f'<g transform="translate(60,150)">{truck()}</g>'
    f'<g transform="translate(800,170) scale(0.95)">{generator()}</g>',
    "Diesel generator and commercial truck illustration"))

# Brand art: each brand gets its own colour accent and name label.
GEN_BRANDS = {
    "cat": "#f5b400", "yanmar": "#3b82f6", "kubota": "#22c55e", "cummins": "#ef4444",
    "deutz": "#a855f7", "john-deere": "#65a30d", "perkins": "#06b6d4",
}
TRUCK_BRANDS = {
    "foton": "#3b82f6", "shacman": "#f97316", "howo": "#ef4444", "king-long": "#22c55e", "jac": "#a855f7",
}
for slug, accent in GEN_BRANDS.items():
    name = slug.replace("-", " ").upper()
    write(f"brands/{slug}.svg", wrap(800, 600, generator(stripe=accent, accent=accent, panel="#2c3e5f", text=name, ty=-40), f"{name} generator illustration"))
for slug, accent in TRUCK_BRANDS.items():
    name = slug.replace("-", " ").upper()
    write(f"brands/{slug}.svg", wrap(800, 600, truck(stripe=accent, cab=CHAR, text=name, ty=40), f"{name} truck illustration"))
print("wrote", len(list(OUT.rglob('*.svg'))), "svg files")
