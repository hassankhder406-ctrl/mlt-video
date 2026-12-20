# MLT video page (Galala University)

Live site: https://hassankhder406-ctrl.github.io/mlt-video/
QR code maker: https://hassankhder406-ctrl.github.io/mlt-video/qr.html
Official QR files: `qr/mlt-video-qr.png` (4K) and `qr/mlt-video-qr.svg`

Plain HTML/CSS/JS hosted free on GitHub Pages. No build step, no framework.

## Files
- `config.json` – the ONLY file you edit to change the video, title or description.
- `index.html`, `style.css`, `js/app.js` – the video page.
- `qr.html`, `js/qrcode.js` – QR code maker (any link, MLT logo in the center).
- `assets/` – official logos (MLT and Galala University).

## Change the video (QR code stays the same)
1. On github.com open this repo → `config.json` → pencil icon (Edit).
2. Replace `"url"` with the new link (and `"title"` / `"description"` if you like).
3. Click **Commit changes**. The site updates by itself in about a minute.
The QR code points at the site, not the video, so printed QR codes keep working.

Supported links: YouTube (watch, youtu.be, shorts), Google Drive (share as "Anyone with the link"),
TikTok (use the full link `tiktok.com/@user/video/123…`, not the short `vt.tiktok.com` one), Vimeo,
or a direct .mp4 file.

## Add more videos, each with its own QR
1. Add another entry to `"videos"` in `config.json`, with a new short `"id"` (letters, numbers, dashes):
   ```json
   { "id": "lab-safety", "title": "Lab safety", "description": "…", "url": "https://youtu.be/…" }
   ```
2. Commit. The video is at `https://hassankhder406-ctrl.github.io/mlt-video/?v=lab-safety`.
3. Open the QR code maker, paste that link, and download the PNG/SVG.
The first video in the list is the one on the home page.

## Regenerate the official QR files (optional)
`python3 makeqr.py https://hassankhder406-ctrl.github.io/mlt-video/ assets/mlt-mark.png qr/mlt-video-qr`
(needs `pip install segno pillow`). Error correction level H, logo covers the center 30%.
