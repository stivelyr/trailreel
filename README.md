[![Support me on Trakteer](https://edge-cdn.trakteer.id/images/embed/trbtn-icon.png?v=14-05-2025) **Support me on Trakteer**](https://trakteer.id/stivelyr) · [**Support me on Ko-fi**](https://ko-fi.com/stively)

# TrailReel

TrailReel mengubah data Timeline perjalanan menjadi video vertikal (reel) dengan peta, jejak rute, jarak, dan statistik perjalanan — langsung di browser, tanpa instalasi.

## Live

- Cloudflare Pages: https://trailreel.pages.dev/
- GitHub Pages: https://stivelyr.github.io/trailreel/

## Cara pakai

1. Buka salah satu link live di atas.
2. Ketuk **Import Timeline** lalu pilih file JSON Timeline (mis. ekspor Google Maps Timeline) dari perangkatmu. File juga bisa diseret dan dilepas ke halaman.
3. Tunggu pratinjau selesai dibangun, lalu pilih template.
4. Atur rentang waktu, layout, gaya peta, warna, jejak rute, judul, durasi, dan FPS di editor. Gunakan tombol putar dan penggeser untuk memeriksa hasil.
5. Ketuk **Export** dan pilih format keluaran.

## Template & layout

TrailReel menyediakan beragam template siap pakai serta pilihan layout, tema/skin, gaya peta, dan palet warna yang bisa dikombinasikan. Versi terbaru menambahkan **5 layout/tema baru**, di samping layout yang sudah ada seperti card, minimal, poster, dan recap statistik perjalanan.

## Ekspor video

Dari panel **Export** kamu bisa mengunduh hasil akhir, antara lain sebagai video MP4 vertikal 1080×1920, serta gambar PNG (termasuk varian dengan peta / latar transparan bila tersedia di browsermu). Ekspor video memakai kemampuan encoding browser, jadi ketersediaannya bergantung pada browser yang digunakan.

## Privasi

File Timeline diproses **secara lokal di perangkatmu** — data perjalananmu tidak diunggah ke server TrailReel. Halaman hanya memuat aset statis serta ubin/gaya peta dari penyedia peta untuk menggambar pratinjau.

## Struktur sumber

- `index.html` — struktur halaman
- `assets/style.css` — gaya tampilan
- `assets/app.js` — logika aplikasi

Situs statis ini dapat di-host apa adanya, mis. di GitHub Pages (branch `main`, folder root) atau Cloudflare Pages.
