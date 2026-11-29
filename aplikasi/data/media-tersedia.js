/* DAFTAR FILE AUDIO/VIDEO YANG SUDAH ADA (dibuat oleh alat/daftar-media.py).
   Aplikasi hanya memutar file yang tercantum di sini.
   audio = audio/<ID>.mp3 · sfx = audio/sfx/<nama>.mp3 · video = video/<kode>.mp4
   File ini juga dibaca service worker (sw.js) untuk menyimpan audio & video offline. */
(typeof window !== "undefined" ? window : self).MEDIA_TERSEDIA = {
  audio: ["GM-UMUM-L01", "P1-S16-L01", "P1-S16-L02", "P1-S16-L03", "P1-S16-L04", "P1-S16-L05", "P1-S16-L06", "P1-S16-L07", "P1-S16-L08", "P1-S16-L09", "P1-S17-L01", "P1-S17-L02", "P1-S17-L03", "P1-S17-L04", "P1-S17-L05", "P1-S17-L06", "P1-S17-L07", "P1-S17-L08", "P1-S17-L09", "P1-S17-L10", "P1-S17-L11", "P1-S17-L12", "P1-S17-L13", "P1-S18-L01", "P1-S18-L02", "P1-S18-L03", "P1-S18-L04", "P1-S18-L05", "P1-S18-L06", "P1-S18-L07", "P1-S18-L08", "P1-S18-L09", "P1-S18-L10", "P1-S18-L11", "P1-S18-L12", "P1-S18-L13", "P1-S18-L14", "P1-S18-L15", "P2-S16-L01", "P2-S16-L02", "P2-S16-L03", "P2-S16-L04", "P2-S16-L05", "P2-S16-L06", "P2-S16-L07", "P2-S16-L08", "P2-S16-L09", "P2-S17-L01", "P2-S17-L02", "P2-S17-L03", "P2-S17-L04", "P2-S17-L05", "P2-S17-L06", "P2-S17-L07", "P2-S17-L08", "P2-S18-L01", "P2-S18-L02", "P2-S18-L03", "P2-S18-L04", "P2-S18-L05", "P2-S18-L06", "P2-S18-L07", "P2-S18-L08", "P2-S18-L09", "P2-S18-L10"],
  sfx: ["sfx-bintang", "sfx-coba-lagi", "sfx-klik", "sfx-letak", "sfx-sorak", "sfx-tepat"],
  video: ["V-01", "V-01-5", "V-01-5-depan", "V-02", "V-02-5", "V-02-5-depan", "V-03", "V-03-1", "V-03-4", "V-04", "V-04-1", "V-04-5", "V-04-5-depan", "V-10-P1-3-1", "V-10-P1-3-2", "V-10-P1-3-3", "V-10-P2-1-1", "V-10-P2-1-2", "V-10-P2-1-3", "V-10-P2-3", "V-11-1", "V-11-2", "V-11-3", "V-11-4", "V-11-5"]
};
