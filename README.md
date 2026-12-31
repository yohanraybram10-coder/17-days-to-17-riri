# 17 Days to 17 — A Story for Riri

A romantic, royal-themed birthday website for 16 January 2027.

## Files
- `index.html` — page content
- `style.css` — visual design
- `script.js` — countdown and interactions

## Daily surprise notes
The 17 notes unlock by India calendar date (Asia/Kolkata), one per day from 31 December 2026 through 16 January 2027. Earlier notes remain openable after they unlock. This is a date-based reveal for fun, not secure protection: because this is a public static GitHub Pages site, the note text is present in `script.js` and a technically curious visitor can inspect it or change their device clock.

## Important privacy note
GitHub Pages serves public static files. A password prompt made only with HTML/JavaScript is not secure: visitors can inspect the source and bypass it. Do not put private messages, secrets, or passwords in this public repository.

For genuine password protection, add an access-control layer in front of the published site (for example, Cloudflare Access) before sharing the URL. Keep any real credentials outside this repository.

## Music
The music control is included, but no copyrighted song is bundled. Add an audio file you have permission to use named `music.mp3` in the project folder, then change the audio element in `index.html` to:

```html
<audio id="backgroundMusic" loop preload="none" src="music.mp3"></audio>
```

## Publish with GitHub Pages
1. Open the repository on GitHub.
2. Choose **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Select branch `main` and folder `/ (root)`.
5. Save. GitHub will show the Pages URL after deployment.

Do not share the public Pages URL as private until an access-control layer is configured.
