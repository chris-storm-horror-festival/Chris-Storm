# Chris Storm — Personal Filmmaker Website

Static website designed for GitHub Pages.

## Features
- Chris Storm landing page
- Bio / filmmaker profile
- Contact + booking email
- Dedicated "Chris Storm Kino" streaming archive
- Netflix-style horizontal film rail
- YouTube thumbnail cards
- In-page video player/modal
- Responsive desktop + mobile design
- No backend required

## GitHub Pages
1. Create a GitHub repository, e.g. `chris-storm`.
2. Upload all files from this folder.
3. In GitHub: Settings → Pages → Deploy from branch → `main` / root.
4. GitHub will provide the public Pages URL.

## Important
Replace the Instagram placeholder in `index.html` with the actual Chris Storm Instagram URL.

To add another film, add one object to the `films` array in `script.js`:
title, year, type, YouTube video ID and description.

The site is static, so it can also embed Vimeo or other platforms later by extending the player logic.
