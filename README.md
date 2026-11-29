# Moad Elhoussaini · Portfolio

Live: https://zayclom.github.io/Portfolio/

A static portfolio on GitHub Pages with real accounts:

- **Work / About**: finished projects, skills, CV and contact. Content lives in `frontend/public-data.js`.
- **Creative**: my public asset library (game, 3D, 2D art, animation, music, video, writing), in `frontend/assets-data.js` with images in `frontend/img/assets/`.
- **To-do**: a to-do list with sub-tasks, priorities, due dates and lists. Anyone can use it.
- **Health**: the Kitchen & Health Tracker (`frontend/health/`). Anyone can log meals; the pantry only shows for the owner.
- **Theme**: color pickers, fonts, corners and spacing, saved per user. Defaults are the CSS tokens in `frontend/theme.css`.
- **My hub**: the owner's private asset hub (notes, ratings, things to improve). Loaded from the owner's database rows only, never from this repo.

## How saving works
- **Guests**: saved in their browser (`localStorage`).
- **Signed in** (email link, no password): saved in Supabase. One table, `user_data`, with Row Level Security, so each account can only read and write its own rows. Guest data moves into the account on first sign-in.
- All of it goes through `frontend/cloud.js`.

## Files
| File | What it is |
|---|---|
| `frontend/index.html`, `app.js`, `app.css`, `site.css` | the site |
| `frontend/theme.css` | all design tokens (colors, fonts, corners, spacing) |
| `frontend/public-data.js` | about, skills, public projects |
| `frontend/assets-data.js` | Creative page items (no file paths or notes) |
| `frontend/config.js` | Supabase URL + anon key + owner id (public by design) |
| `frontend/cloud.js` | data layer (Supabase or browser) |
| `frontend/health/` | Kitchen & Health Tracker |
| `supabase/schema.sql` | table, RLS policies, private storage bucket |
| `SETUP.md` | click-by-click Supabase setup |

## Run locally
```
npx http-server frontend -p 3000
```

## Deploy
Push to `main`: `.github/workflows/deploy.yml` publishes `frontend/` to GitHub Pages.

## Contact
moadelhoussaini2@gmail.com · [LinkedIn](https://www.linkedin.com/in/moad-elhoussaini) · [GitHub](https://github.com/zayclom)

MIT License
