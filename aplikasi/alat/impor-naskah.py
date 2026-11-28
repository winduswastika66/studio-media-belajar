#!/usr/bin/env python3
"""Alat bantu (opsional, bukan langkah build).

1. Membaca tabel naskah 03-materi/...naskah-narasi-movira-p1-p2_v*.md
   lalu menulis ulang aplikasi/data/naskah.js (ID baris, pembicara, teks, emosi, durasi, catatan).
2. Membuat figur penanda video (aplikasi/aset/figur/*.svg) dari kartu langkah:
   hanya gambar orang dewasa, tanpa bingkai/angka/kata, untuk kotak video penanda.

Jalankan dari folder proyek:  python3 aplikasi/alat/impor-naskah.py
File naskah.js boleh juga diedit langsung dengan tangan.
"""
import glob, json, os, re

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
APP = os.path.join(ROOT, 'aplikasi')

# ---------- 1. naskah ----------
src = sorted(glob.glob(os.path.join(ROOT, '03-materi', '*naskah-narasi-movira-p1-p2_v*.md')))[-1]
rows = {}
order = []
for line in open(src, encoding='utf-8'):
    m = re.match(r'^\|\s*(P[12]-S\d\d-[LNR]\d\d)\s*\|(.*)\|\s*$', line)
    if not m:
        continue
    cells = [c.strip() for c in m.group(2).split('|')]
    pid = m.group(1)
    who, text, emo, dur, note = (cells + [''] * 5)[:5]
    d = re.sub(r'[^\d]', '', dur) or '2'
    reuse = None
    r = re.search(r'PAKAI ULANG\]\**\s*(P[12]-S\d\d-[LN]\d\d)', note)
    if r:
        reuse = r.group(1)
    stamp = None
    s = re.match(r'^±?(\d\d:\d\d)', note)
    if s:
        stamp = s.group(1)
    tags = [t for t in ('UPS', 'CABANG', 'DEF') if '[' + t + ']' in note]
    rows[pid] = {
        'siapa': {'MOVIRA': 'movira', 'NARATOR': 'narator'}.get(who, 'siswa'),
        'teks': text,
        'emosi': '' if emo in ('—', '-') else emo,
        'durasi': int(d),
        'catatan': '' if note in ('—', '-') else re.sub(r'\*\*', '', note),
    }
    if reuse:
        rows[pid]['audio'] = reuse
    if stamp:
        rows[pid]['waktu'] = stamp
    if tags:
        rows[pid]['tanda'] = tags
    order.append(pid)

# emosi kosong (baris pakai ulang) mewarisi emosi baris sumber
for pid in order:
    r = rows[pid]
    if not r['emosi'] and r.get('audio') in rows:
        r['emosi'] = rows[r['audio']]['emosi']
    if 'waktu' not in r and r.get('audio') in rows and 'waktu' in rows[r['audio']]:
        r['waktu'] = rows[r['audio']]['waktu']

# baris tambahan di luar dokumen naskah (disetujui pemilik; lihat 05-video-audio/audio-final/README.md)
TAMBAHAN = {
    'GM-UMUM-L01': {'siapa': 'movira', 'teks': 'Ayo kita lihat jawabannya bersama! Lain kali pasti bisa!',
                    'emosi': 'Hangat, ramah; ceria di "Lain kali pasti bisa!"', 'durasi': 5, 'ekspresi': 'senang',
                    'catatan': '[BARU] baris umum semua game: diputar saat tim 2 kali belum tepat lalu jawaban ditunjukkan tanpa bintang'},
}
for pid, r in TAMBAHAN.items():
    if pid not in rows:
        rows[pid] = r
        order.append(pid)

out = ['/* NASKAH (dibuat otomatis oleh alat/impor-naskah.py dari ' + os.path.basename(src) + ').',
       '   Satu ID = satu file audio: audio/<ID>.mp3 (atau audio/<id "audio">.mp3 untuk baris pakai ulang).',
       '   siapa: movira | narator | siswa (siswa tidak direkam; hanya jeda + subtitle).',
       '   teks = subtitle (persis naskah). durasi = detik (dipakai bila file audio belum ada).',
       '   waktu = penanda waktu di video (jeda gerak). Boleh diedit dengan tangan. */',
       'window.NASKAH = {']
for pid in order:
    out.append('  ' + json.dumps(pid) + ': ' + json.dumps(rows[pid], ensure_ascii=False) + ',')
out.append('};')
open(os.path.join(APP, 'data', 'naskah.js'), 'w', encoding='utf-8').write('\n'.join(out) + '\n')
print('naskah.js:', len(order), 'baris dari', os.path.basename(src))

# ---------- 2. figur penanda video ----------
KL = os.path.join(APP, 'aset', 'kartu-langkah')
FIG = os.path.join(APP, 'aset', 'figur')
os.makedirs(FIG, exist_ok=True)
n = 0
for f in sorted(glob.glob(os.path.join(KL, 'KL-*.svg'))):
    k = open(f, encoding='utf-8').read()
    i = k.find('<g id="gambar"')
    j = k.find('<g id="angka-langkah"')
    g = k[i:j]
    g = re.sub(r'<ellipse class="sorot"[^>]*/>', '', g)
    p = g.find('<g class="penanda"')
    if p > 0:
        g = g[:p] + '</g>'
    code = os.path.basename(f)[:-4]
    title = re.search(r'<title[^>]*>(.*?)</title>', k, re.S).group(1)
    svg = ('<?xml version="1.0" encoding="UTF-8"?>\n'
           '<svg xmlns="http://www.w3.org/2000/svg" viewBox="90 70 660 440" width="660" height="440" role="img" lang="id">'
           '<title>Figur dari ' + code + ': ' + title + '</title>' + g + '</svg>\n')
    open(os.path.join(FIG, 'fig-' + code + '.svg'), 'w', encoding='utf-8').write(svg)
    n += 1
print('figur:', n)
