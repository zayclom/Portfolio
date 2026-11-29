# Setting up accounts (Supabase): click by click

The site works without this: visitors' data is then saved in their own browser.
Do these steps once to switch on sign-in, the database, and your private "My hub".
About 15 minutes.

## 1. Make the free Supabase project
1. Go to **https://supabase.com** and click **Start your project**.
2. Sign in with **GitHub** (your zayclom account).
3. Click **New project**.
   - Name: `portfolio`
   - Database password: click **Generate a password** and save it in your password manager (you won't need it day to day).
   - Region: **Canada (Central)**
4. Click **Create new project** and wait about 1–2 minutes.

## 2. Create the table and the rules
1. In the left sidebar click **SQL Editor**, then **+ New query**.
2. Open `supabase/schema.sql` from this repo, copy **everything**, paste it in.
3. Click **Run**. It should say "Success. No rows returned".
4. Do the same with `supabase/social.sql` (public stars and comments).

## 3. Tell Supabase where the site lives
1. Left sidebar: **Authentication** → **URL Configuration**.
2. **Site URL**: `https://zayclom.github.io/Portfolio/`, then click **Save**.
3. **Redirect URLs** → **Add URL**, add both:
   - `https://zayclom.github.io/Portfolio/**`
   - `http://localhost:3000/**` (for testing on your PC)

Email sign-in is on by default (Authentication → Sign In / Providers → Email).

## 4. Put the keys in the site
1. Left sidebar: **Project Settings** (gear) → **API Keys** (or **API**).
2. Copy the **Project URL** and the **anon public** key (newer dashboards call it the **Publishable** key).
3. Open `frontend/config.js` and paste them:
   ```js
   supabaseUrl: "https://xxxxx.supabase.co",
   supabaseAnonKey: "eyJ... or sb_publishable_...",
   ```
   These two are meant to be public. Never paste the **service_role** / **secret** key anywhere in the site.

## 5. Try it on your PC
In a terminal in the repo folder:
```
npx http-server frontend -p 3000
```
Open http://localhost:3000, click **Guest** (top right), type your email, click **Email me a sign-in link**, then click the link in the email.

## 6. Make yourself the owner
1. Click the account button (top right). It shows **your user id** with a **Copy** button.
2. Paste it into `frontend/config.js` as `ownerId: "..."`.
3. In Supabase **SQL Editor**, run this one line with your id:
   ```sql
   insert into public.site_owner (user_id) values ('PASTE-YOUR-USER-ID-HERE');
   ```
4. Reload the site. A **My hub** tab appears (only for you).

## 7. Import your hub
1. Click **My hub**.
2. Pick `hub-import.json` from the local `Portfolio` folder in your user folder. It holds your 78 assets, 40 preview images, 25 starter to-dos and your pantry.
3. Optional: in the local hub (`Portfolio\index.html`), go to **Theme → Export backup** and pick that file too, to bring your notes over.
4. Click **Import**. Your to-dos show up on the To-do page, and your pantry and roommate tab appears in the Health tracker, only for you.

`hub-import.json` stays on your PC. Don't put it in the repo.

## 8. Publish
Commit and push to `main`. The GitHub Action deploys `frontend/` to GitHub Pages in about a minute.

## Good to know
- **Free tier pause:** Supabase pauses free projects after about a week with no visits. If the site says saves fail, open the Supabase dashboard and click **Restore project**.
- **Sign-in emails:** the built-in email sender only allows a few emails per hour. That's fine for a portfolio. For more, add your own SMTP under Authentication → Emails.
- **Privacy:** every row is locked to its owner by Row Level Security (`schema.sql`). Visitors can't see each other's data or yours, even though the keys are public.
