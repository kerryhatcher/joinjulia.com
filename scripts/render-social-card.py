"""Export the edited SVG to a 1200 × 630 PNG. Requires Pillow and Inkscape."""
from pathlib import Path
import os
import shutil
import subprocess
import tempfile
from PIL import Image

root = Path(__file__).resolve().parents[1]
svg = root / 'public/images/social-card.svg'
png = root / 'public/images/social-card.png'
appimage = Path.home() / 'Downloads/Inkscape-1.4.4.AppImage'
inkscape = shutil.which('inkscape') or (str(appimage) if appimage.is_file() else None)
if not inkscape:
    raise SystemExit('Install Inkscape or put its AppImage in Downloads to export the social card.')

# Inkscape does not load SVG-embedded fonts. Provide the campaign font locally
# without depending on the fonts installed on the machine.
with tempfile.TemporaryDirectory() as temp:
    tmp = Path(temp)
    fonts = tmp / 'fonts'
    fonts.mkdir()
    shutil.copy(root / 'public/fonts/julia-playbook.otf', fonts)
    config = tmp / 'fonts.conf'
    config.write_text(f'<?xml version="1.0"?><!DOCTYPE fontconfig SYSTEM "urn:fontconfig:fonts.dtd"><fontconfig><dir>{fonts}</dir><cachedir>{tmp / "cache"}</cachedir></fontconfig>')
    env = os.environ.copy()
    env['FONTCONFIG_FILE'] = str(config)
    subprocess.run([inkscape, str(svg), f'--export-filename={png}', '--export-width=1200', '--export-height=630'], env=env, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
with Image.open(png) as result:
    if result.size != (1200, 630):
        raise SystemExit('Unexpected social card dimensions.')
