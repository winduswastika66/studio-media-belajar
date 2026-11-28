#!/usr/bin/env python3
"""Alat bantu (opsional): menulis ulang data/media-tersedia.js dari isi folder audio/ dan video/.
Jalankan dari folder aplikasi:  python3 alat/daftar-media.py
"""
import json, os

APP = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))


def daftar(folder, ext):
    p = os.path.join(APP, folder)
    if not os.path.isdir(p):
        return []
    return sorted(f[:-len(ext)] for f in os.listdir(p) if f.lower().endswith(ext))


audio = daftar('audio', '.mp3')
sfx = daftar(os.path.join('audio', 'sfx'), '.mp3')
video = daftar('video', '.mp4')
teks = ('/* DAFTAR FILE AUDIO/VIDEO YANG SUDAH ADA (dibuat oleh alat/daftar-media.py).\n'
        '   Aplikasi hanya memutar file yang tercantum di sini.\n'
        '   audio = audio/<ID>.mp3 · sfx = audio/sfx/<nama>.mp3 · video = video/<kode>.mp4\n'
        '   File ini juga dibaca service worker (sw.js) untuk menyimpan audio & video offline. */\n'
        '(typeof window !== "undefined" ? window : self).MEDIA_TERSEDIA = {\n'
        '  audio: ' + json.dumps(audio) + ',\n'
        '  sfx: ' + json.dumps(sfx) + ',\n'
        '  video: ' + json.dumps(video) + '\n};\n')
open(os.path.join(APP, 'data', 'media-tersedia.js'), 'w', encoding='utf-8').write(teks)
print('audio:', len(audio), 'sfx:', len(sfx), 'video:', len(video))
