<p><a href="https://trakteer.id/stivelyr"><img src="https://edge-cdn.trakteer.id/images/embed/trbtn-icon.png?v=14-05-2025" width="20" height="20" alt=""> <strong>Support me on Trakteer</strong></a> &nbsp;·&nbsp; <a href="https://ko-fi.com/stively"><strong>Support me on Ko-fi</strong></a></p>

# TrailReel

TrailReel turns your travel Timeline data into a vertical video (reel) with a map, route trails, distance, and trip statistics — right in your browser, with nothing to install.

## Live

- Cloudflare Pages: https://trailreel.pages.dev/

## How to use

1. Open the live link above.
2. Tap **Import Timeline** and choose a Timeline JSON file (e.g. a Google Maps Timeline export) from your device. You can also drag and drop the file onto the page.
3. Wait for the preview to build, then pick a template.
4. Adjust the time range, layout, map style, colours, route trail, title, duration, and FPS in the editor. Use the play button and scrubber to check the result.
5. Tap **Export** and choose an output format.

## Templates & layouts

TrailReel includes ready-made templates plus mix-and-match layouts, themes/skins, map styles, and colour palettes. The latest version adds **5 new layouts/themes**, alongside existing layouts such as card, minimal, poster, and trip-statistics recap.

## Exporting video

From the **Export** panel you can download the finished result, including a 1080×1920 vertical MP4 video and PNG images (including map / transparent-background variants where your browser supports them). Video export uses your browser's encoding capabilities, so availability depends on the browser you use.

## Privacy

Your Timeline file is processed **locally on your device** — your travel data is not uploaded to a TrailReel server. The page only loads static assets plus map tiles/styles from the map provider to draw the preview.

## Source structure

- `index.html` — page structure
- `assets/style.css` — styling
- `assets/app.js` — application logic

This static site is hosted on Cloudflare Pages.
