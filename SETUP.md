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

## 9. Morning reminder emails (optional)
Anyone with an account can tick **Email me a morning reminder** in their account menu. At 8 AM their time they get one email about their own data: to-dos due within 3 days or overdue, open high-priority to-dos, a health line from their tracker, and (for you only) your NPower deadlines. About 20 minutes, once.

### 9a. The email sender (Brevo, free: 300 emails a day)
1. Go to **https://www.brevo.com** and click **Sign up free**. Use your Gmail. You set the password and confirm the email yourself.
2. Top right: your name → **Senders, Domains & Dedicated IPs** → **Senders** → **Add a sender**.
   - From name: `zayc reminders`
   - From email: your Gmail address
   - Click **Save**, then open the confirmation email Brevo sends you and click the link.
3. Top right: your name → **SMTP & API** → **API Keys** tab → **Generate a new API key**. Name it `portfolio-reminders`, click **Generate**, and copy the key (it starts with `xkeysib-`). Keep it secret.

### 9b. The function on Supabase
1. Supabase dashboard → left sidebar **Edge Functions** → **Deploy a new function** → **Via Editor**.
2. Name it exactly `daily-reminders`.
3. Delete the sample code, then open `supabase/functions/daily-reminders/index.ts` from this repo, copy **everything**, paste it in.
4. Click **Deploy function**.
5. Open the function → **Details** (or Settings) → turn **Enforce JWT verification** (Verify JWT) **off** → **Save**. The function protects itself with its own secret instead.
6. Left sidebar **Edge Functions** → **Secrets** → add these three (**Add another**, then **Save**):
   - `CRON_SECRET`: a long random text. Use the one in `Desktop\Important docs\portfolio-reminders-secret.txt`.
   - `BREVO_API_KEY`: the `xkeysib-…` key from 9a.
   - `MAIL_FROM`: the Gmail address you verified as a sender in 9a.

### 9c. The hourly timer
1. Left sidebar **SQL Editor** → **+ New query**.
2. Open `supabase/reminders.sql`, copy everything, paste it in.
3. Replace `PASTE-YOUR-CRON-SECRET-HERE` with the same `CRON_SECRET` text (keep the quotes). Only in the editor: never commit the real secret.
4. Click **Run**.

### 9d. Try it
1. On the site, click your account button (top right) → tick **Email me a morning reminder**.
2. To get one right now instead of waiting for 8 AM, run this in the SQL Editor (put your secret in):
   ```sql
   select net.http_post(
     url := 'https://rkxaukaolfrrporuzvwd.supabase.co/functions/v1/daily-reminders?force=1&user=073a43a6-f3e6-4def-a65d-f89cb1194b39',
     headers := jsonb_build_object('x-cron-secret', 'PASTE-YOUR-CRON-SECRET-HERE'));
   ```
   Then check your inbox (and the spam folder the first time: mark it "Not spam").
3. If nothing arrives: `select status_code, content from net._http_response order by created desc limit 3;` shows the function's answer.

## 10. Phone app (Add to Home Screen)
The site installs as an app (`manifest.webmanifest`, `sw.js`, `icons/`). On a phone the sign-in **link** opens in the browser, not in the app, so the app signs in with the **code** from the same email. For the code to show up in the email:
1. Supabase dashboard → **Authentication** → **Emails** (Email Templates) → **Magic Link**.
2. Add this line to the message body, under the link: `<p>Or type this code in the app: <b>{{ .Token }}</b></p>`
3. Click **Save**.

Install: iPhone → open the site in **Safari** → Share → **Add to Home Screen**. Android → open in **Chrome** → ⋮ → **Install app**. Long-press the icon (Android) for shortcuts: Pantry, To-do, Events, Deadlines.

## Good to know
- **Free tier pause:** Supabase pauses free projects after about a week with no visits. If the site says saves fail, open the Supabase dashboard and click **Restore project**.
- **Sign-in emails:** the built-in email sender only allows a few emails per hour. That's fine for a portfolio. For more, add your own SMTP under Authentication → Emails.
- **Privacy:** every row is locked to its owner by Row Level Security (`schema.sql`). Visitors can't see each other's data or yours, even though the keys are public.
