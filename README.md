<p><a href="https://trakteer.id/stivelyr"><img src="https://edge-cdn.trakteer.id/images/embed/trbtn-icon.png?v=14-05-2025" width="20" height="20" alt=""> <strong>Support me on Trakteer</strong></a> &nbsp;·&nbsp; <a href="https://ko-fi.com/stively"><strong>Support me on Ko-fi</strong></a></p>

# TrailReel

**Your journeys, as a video.**

TrailReel turns your travel Timeline data into a vertical video (reel) with an animated map, route trails, distance, and trip statistics — right in your browser, with nothing to install and no account to create. Import a Timeline JSON file, pick a template, style it, preview it, and export a ready-to-share video or image.

## Live app

- **Cloudflare Pages:** https://trailreel.pages.dev/

## Latest features

- **Region and city labels** on the map in the exported video, so viewers can follow where each part of the journey happened.
- **Zoom motion blur toggle** in the Map editor tab.
- **Timeline uploaded popup** showing details of the imported Timeline file.
- **Templates as the first editor tab**, with no separate template page.
- **Export resolution choices**: 720p, 1080p, 2K, and 4K.

## Preview

A contact sheet of TrailReel layouts and themes, including the five newest layout/theme additions:

![TrailReel layout and theme previews](assets/preview-layouts.jpg)

More TrailReel styles at a glance:

![TrailReel style previews](assets/preview-styles.png)

### Recap / Wrapped preview

A short demo of the Recap / Wrapped style, summarising a journey as a vertical video:

<video controls width="360" src="assets/preview-recap-wrapped.mp4"></video>

[Watch the Recap / Wrapped preview video](assets/preview-recap-wrapped.mp4)


## Contents

- [Features](#features)
- [How to use](#how-to-use)
- [Templates, layouts & themes](#templates-layouts--themes)
- [Customisation](#customisation)
- [Exporting](#exporting)
- [Privacy & your data](#privacy--your-data)
- [Browser support & tips](#browser-support--tips)
- [Code structure](#code-structure)
- [Running locally](#running-locally)
- [FAQ](#faq)
- [Support](#support)

## Features

- **Import your Timeline** — load a Timeline JSON file (for example a Google Maps Timeline export) with the **Import Timeline** button, or simply drag and drop the file onto the page.
- **Animated map playback** — watch your route draw itself across the map as the reel plays, with a scrubber and play/pause controls for checking every moment.
- **Trip statistics** — distance and other journey stats are calculated from your data and can be shown as part of the design, including recap-style layouts.
- **Ready-made templates** — start from a finished look instead of a blank canvas, then tweak it.
- **Layouts & themes** — mix and match layouts, themes/skins, map styles, and colour palettes, including **5 new layouts/themes** (see the preview above).
- **Time-range selection** — focus the reel on a single trip or stretch of days instead of your whole history.
- **Fine-grained styling** — title, colours, route-trail appearance, map style, duration, and frame rate (FPS) are all adjustable in the editor.
- **Video & image export** — download a vertical MP4 at 720p, 1080p, 2K, or 4K, or PNG stills (including map / transparent-background variants where supported).
- **Private by design** — your Timeline file is processed locally on your device; it is never uploaded to a TrailReel server.
- **No installation** — TrailReel is a static web app. Open the live link and start.

## How to use

### 1. Get your Timeline file

TrailReel imports a Google Timeline JSON file. Timeline must have been turned on in Google Maps for history to exist, and each phone keeps its own Timeline, so export from the phone that recorded your trips.

#### Option A - Android phone (recommended)

1. Open your phone's **Settings** app (not Google Maps).
2. Tap **Location**, then **Location services**, then **Timeline**. If you cannot find it, search Settings for "Timeline".
3. Tap **Export Timeline data**, then **Continue**.
4. Choose where to save it (for example **Downloads**) and tap **Save**. Wait for the "Export complete" message.
5. The file is usually named **`Timeline.json`** - this is the file you import into TrailReel.

#### Option B - iPhone or iPad

1. Open the **Google Maps** app and tap your **profile picture** (top right).
2. Tap **Settings**, then **Location & Privacy** (in some versions: **Personal content**).
3. Tap **Export Timeline data**.
4. In the share sheet, tap **Save to Files**, choose a folder (for example iCloud Drive or On My iPhone), and tap **Save**.
5. The file is named **`location-history.json`** - this is the file you import into TrailReel.

#### Option C - Google Takeout (older history)

Use this for older history still held in your Google account; note Timeline now lives on your phone, so Takeout may not contain recent trips.

1. Go to [takeout.google.com](https://takeout.google.com/) and sign in.
2. Click **Deselect all**, then tick only **Location History (Timeline)**.
3. Click **Next step**, keep the defaults (.zip, download link), and click **Create export**. Google emails you a download link when it is ready.
4. Download and **unzip** the archive.
5. Open the **`Semantic Location History`** folder, then the year folder, and pick the monthly JSON file for your trip, for example **`2026_JANUARY.json`**. Import that one file into TrailReel (one month per import).
6. Do **not** import the .zip itself, and do not pick `Records.json` - TrailReel reads the Semantic monthly files, not the raw Records format.

#### Which file do I import?

| Source | File to import |
| --- | --- |
| Android export | `Timeline.json` |
| iPhone/iPad export | `location-history.json` |
| Google Takeout | `Semantic Location History/<year>/<year>_<MONTH>.json`, e.g. `2026_JANUARY.json` |

Then continue to step 2 below: open TrailReel, tap **Import Timeline**, and choose that JSON file (or drag and drop it onto the page). The file is processed locally on your device.

### 2. Open TrailReel and import

1. Open https://trailreel.pages.dev/
2. Tap **Import Timeline** and choose your JSON file — or drag and drop the file onto the page.
3. Wait a moment while TrailReel reads the file and builds the preview on your device. Large histories can take a little longer; a narrower time range (next step) keeps things snappy.

### 3. Choose the trip and a template

1. Set the **time range** so the reel covers the trip you want to share.
2. Pick a **template** as your starting point.
3. Press **play** and use the **scrubber** to check the route animation, framing, and statistics.

### 4. Style it

Open the editor controls and adjust the layout, theme/skin, map style, colours, route trail, title, duration, and FPS until it looks right. See [Customisation](#customisation) below.

### 5. Export and share

Tap **Export**, choose a format (see [Exporting](#exporting)), and save the file. Choose 720p, 1080p, 2K, or 4K; every option is vertical 9:16 for short-video feeds and stories.

## Templates, layouts & themes

TrailReel ships with ready-made templates plus a set of layouts and themes you can combine freely. The latest update adds **5 new layouts/themes** on top of the existing collection, which includes styles such as:

- **Card** — a clean framed presentation of the map and stats.
- **Minimal** — the route and essentials, with as little chrome as possible.
- **Poster** — a bold, print-like composition.
- **Recap** — trip statistics front and centre, summarising the journey.
- **The 5 new layouts/themes** — fresh arrangements and colour treatments shown in the contact sheet at the top of this README.

Layouts control where the map, title, and statistics sit; themes/skins control the colour treatment; map styles control how the underlying map looks. Because they are independent, one trip can be re-styled many ways without re-importing your data.

## Customisation

| Setting | What it does |
| --- | --- |
| Time range | Limits the reel to the dates/trip you choose. |
| Template | Applies a complete starting look in one tap. |
| Layout | Arranges map, title, and statistics on the canvas. |
| Theme / skin | Changes the colour treatment of the design. |
| Map style | Switches the look of the underlying map. |
| Colours & route trail | Tunes accent colours and how the travelled route is drawn. |
| Title | Sets the headline text shown on the reel. |
| Duration & FPS | Controls how long the exported video runs and how smooth it is. |

## Exporting

| Format | Best for |
| --- | --- |
| **MP4 video (720p / 1080p / 2K / 4K)** | Vertical short-video feeds, stories, and messaging apps. |
| **PNG image** | A still frame/poster of your trip to share anywhere. |
| **PNG variants** | Map / transparent-background versions, where your browser supports them, for compositing into your own edits. |

Video export uses your browser's built-in encoding capabilities, so the formats offered can vary between browsers. If an export option is missing or fails, try a current desktop or mobile browser, shorten the duration, or lower the FPS and export again. Exporting happens on your device — keep the tab open until the download finishes.

## Privacy & your data

- Your Timeline JSON is read and processed **locally in your browser**. It is **not uploaded** to a TrailReel server, and TrailReel has no account system.
- The page itself is static: it loads its own HTML/CSS/JS plus map tiles/styles from the map provider so the preview map can be drawn. As with any map, the tile provider necessarily sees which map areas are requested.
- Exported videos and images are generated on your device and saved wherever you choose.
- Think before sharing: a reel can reveal where you live, work, and travel. Check the time range and framing before posting publicly.

## Browser support & tips

- Use a **current browser** for the best import, preview, and export experience; video encoding support differs between browsers.
- Very large Timeline files or very long time ranges can be slow to preview and export — narrow the range to one trip for the smoothest result.
- If the map looks blank, check your connection (map tiles are fetched online) and reload.
- If export stalls, keep the tab in the foreground, reduce duration/FPS, and try again.
- On mobile, exporting a long, high-FPS video is demanding; shorter reels export more reliably.

## Code structure

TrailReel is a dependency-free static site with separated source files:

```text
.
├── index.html                  # Page structure and support buttons
├── README.md                   # This document
└── assets/
    ├── style.css               # All styling
    ├── app.js                  # Application logic (import, preview, export)
    └── preview-layouts.jpg     # Layout/theme contact sheet used above
```

- `index.html` — the page markup; it loads the stylesheet and script below.
- `assets/style.css` — layout, themes, and component styling.
- `assets/app.js` — Timeline parsing, map/route rendering, editor state, and export.
- `assets/preview-layouts.jpg` — the preview contact sheet embedded in this README.
- `assets/preview-styles.png` - additional style previews embedded in this README.
- `assets/preview-recap-wrapped.mp4` - Recap / Wrapped demo video embedded in this README.

The live site is hosted on **Cloudflare Pages**: https://trailreel.pages.dev/

## Running locally

Because TrailReel is static, you can serve the folder with any static file server, for example:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000/` in your browser. (Opening `index.html` directly from disk may work too, but a local server matches how the live site is served.)

## FAQ

**Do I need an account?**
No. Open the live app, import your file, and export.

**Is my location history uploaded anywhere?**
No — your Timeline file is processed locally on your device. See [Privacy & your data](#privacy--your-data).

**What file do I import?**
A Timeline JSON export, such as a Google Maps Timeline export. Use **Import Timeline** or drag and drop the file onto the page.

**Why is the preview slow?**
Large histories and long time ranges mean more points to draw. Narrow the time range to a single trip.

**Why can't I export MP4 in my browser?**
Video encoding depends on browser support. Try a current browser, or export a PNG still instead.

**What size is the exported video?**
720p, 1080p, 2K, or 4K (vertical 9:16), ready for short-video feeds and stories.

**Can I restyle a trip without re-importing?**
Yes — templates, layouts, themes, map styles, colours, title, duration, and FPS can all be changed in the editor after import.

**Where is TrailReel hosted?**
On Cloudflare Pages: https://trailreel.pages.dev/

## Support

TrailReel is free to use. If it turned your journeys into something worth sharing, you can support its development here:

<p><a href="https://trakteer.id/stivelyr"><img src="https://edge-cdn.trakteer.id/images/embed/trbtn-icon.png?v=14-05-2025" width="20" height="20" alt=""> <strong>Support me on Trakteer</strong></a> &nbsp;·&nbsp; <a href="https://ko-fi.com/stively"><strong>Support me on Ko-fi</strong></a></p>

Thank you — and happy travels! 🗺️
