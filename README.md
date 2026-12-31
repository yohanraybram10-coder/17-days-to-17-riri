# 17 Days to 17 — A Story for Riri

A royal-themed birthday website for 16 January 2027.

## Files
- `index.html` — page content and the hidden birthday finale
- `style.css` — visual design and responsive YouTube player
- `script.js` — countdown, 17 daily notes, finale date lock and music control
- `README.md` — these instructions

## Daily notes and finale
The 17 notes unlock one per India calendar date (Asia/Kolkata), from 31 December 2026 through 16 January 2027. Earlier notes remain available after unlocking. The grand finale is hidden until 00:00 on 16 January 2027 India time, then becomes visible automatically. This is a client-side date reveal for a surprise, not secure access control: the website is public and its code can be inspected or altered.

## Music
Tap the Music control at the top of the page. It opens an official YouTube embedded playlist in the corner of the page, using the four videos selected for the birthday playlist. The player starts only after a visitor's tap because browsers restrict autoplay. YouTube may show ads, require another play tap, or restrict playback in some regions/devices; sequential playback is controlled by YouTube.

## Publish on GitHub Pages
1. Open the repository on GitHub.
2. Choose **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Select branch `main` and folder `/ (root)`, then save.
5. Upload and commit all four files in this ZIP, replacing the existing versions. Wait for Pages to redeploy, then test the live site on both desktop and mobile.

## Privacy note
GitHub Pages serves public static files. The date lock is not a password or secure protection. Do not put real credentials or private information in this public repository.
