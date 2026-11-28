#!/usr/bin/env python3
"""Lembar kontak: bingkai tengah setiap klip di aplikasi/video/ → 04-visual/animasi-sementara/lembar-kontak.png
Jalankan:  python3 04-visual/animasi-sementara/sumber/lembar-kontak.py  (butuh ffmpeg + Pillow)"""
import json, os, subprocess, tempfile
from PIL import Image, ImageDraw, ImageFont
AKAR = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
VID = os.path.join(AKAR, 'aplikasi', 'video')
HASIL = json.load(open(os.path.join(os.path.dirname(__file__), 'hasil-render.json')))
W, H, KOL, LBL = 480, 270, 4, 34
try:
    font = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 17)
except OSError:
    font = ImageFont.load_default()
baris = (len(HASIL) + KOL - 1) // KOL
lembar = Image.new('RGB', (KOL * (W + 12) + 12, baris * (H + LBL + 12) + 12), '#f3eefb')
d = ImageDraw.Draw(lembar)
with tempfile.TemporaryDirectory() as tmp:
    for i, h in enumerate(HASIL):
        src = os.path.join(VID, h['kode'] + '.mp4'); png = os.path.join(tmp, h['kode'] + '.png')
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(h['dur'] / 2), '-i', src, '-frames:v', '1', '-s', f'{W}x{H}', png], check=True)
        x = 12 + (i % KOL) * (W + 12); y = 12 + (i // KOL) * (H + LBL + 12)
        lembar.paste(Image.open(png), (x, y + LBL))
        d.text((x + 2, y + 8), f"{h['kode']}  ·  {h['dur']} dtk  ·  {h['kb']} KB", fill='#1d2433', font=font)
out = os.path.join(AKAR, '04-visual', 'animasi-sementara', 'lembar-kontak.png')
lembar.save(out, optimize=True); print(out)
