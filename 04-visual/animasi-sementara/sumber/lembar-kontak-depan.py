#!/usr/bin/env python3
"""Lembar kontak sinkron: bingkai yang SAMA (nomor bingkai) dari versi samping & depan, berdampingan.
Baris = klip (V-01-5, V-02-5, V-04-5); kolom = bingkai 0, 8 (fase kaki berpita terangkat), 45, 90, 450, 480 (V-02-5 bingkai 450/480 = detik 15/16 = jeda patung).
Tiap sel: kiri = samping, kanan = depan. Juga memeriksa jumlah bingkai, fps, ukuran, durasi identik.
Jalankan:  python3 04-visual/animasi-sementara/sumber/lembar-kontak-depan.py  (butuh ffmpeg + Pillow)"""
import json, os, subprocess, tempfile
from PIL import Image, ImageDraw, ImageFont
AKAR = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..'))
VID = os.path.join(AKAR, 'aplikasi', 'video')
KLIP = ['V-01-5', 'V-02-5', 'V-04-5']
BINGKAI = [0, 8, 45, 90, 450, 480]
W, H, CROP = 200, 300, (390, 120, 890, 720)  # potong area figur (500×600) lalu kecilkan
LBL, GAP = 30, 14
try:
    font = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 15)
    fbig = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 18)
except OSError:
    font = fbig = ImageFont.load_default()

def probe(fn):
    r = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-count_frames', '-show_entries',
                        'stream=width,height,r_frame_rate,nb_read_frames,pix_fmt,codec_name:format=duration',
                        '-of', 'json', fn], capture_output=True, text=True, check=True)
    j = json.loads(r.stdout); s = j['streams'][0]
    return (s['codec_name'], s['pix_fmt'], s['width'], s['height'], s['r_frame_rate'], s['nb_read_frames'], round(float(j['format']['duration']), 2))

KOLW = 2 * W + 6
lembar = Image.new('RGB', (130 + len(BINGKAI) * (KOLW + GAP), 40 + len(KLIP) * (H + LBL + GAP)), '#f3eefb')
d = ImageDraw.Draw(lembar)
d.text((12, 10), 'Sinkron samping (kiri) vs depan (kanan) — nomor bingkai sama', fill='#1d2433', font=fbig)
with tempfile.TemporaryDirectory() as tmp:
    for r, k in enumerate(KLIP):
        a, b = os.path.join(VID, k + '.mp4'), os.path.join(VID, k + '-depan.mp4')
        pa, pb = probe(a), probe(b)
        print(k, 'samping', pa, '| depan', pb, '| SAMA' if pa == pb else '| BEDA')
        y = 40 + r * (H + LBL + GAP)
        d.text((12, y + LBL + H // 2 - 10), k, fill='#1d2433', font=fbig)
        for c, n in enumerate(BINGKAI):
            x = 130 + c * (KOLW + GAP)
            d.text((x + 2, y + 6), f'bingkai {n} ({n / 30:.1f} dtk)', fill='#1d2433', font=font)
            for j, src in enumerate((a, b)):
                png = os.path.join(tmp, f'{k}_{n}_{j}.png')
                subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-vf', f'select=eq(n\\,{n})', '-frames:v', '1', png], check=True)
                im = Image.open(png).crop(CROP).resize((W, H))
                lembar.paste(im, (x + j * (W + 6), y + LBL))
out = os.path.join(AKAR, '04-visual', 'animasi-sementara', 'lembar-kontak-depan-samping.png')
lembar.save(out, optimize=True); print(out)
