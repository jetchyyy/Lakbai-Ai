# Moving to lakbai.odysseyph.com (keeping ceepa.odysseyph.com)

The app is served at **lakbai.odysseyph.com**. **ceepa.odysseyph.com** stays attached to the same
Worker and redirects every page to the same path on lakbai, so printed QR codes, shared links and
bookmarks keep working.

Why a redirect and not both sites live: browsers keep logins and on-device progress per domain.
Serving the full app on both would split people into two logged-in copies of the site.

## Order of steps

### 1. Database (before deploying the new code)
Run in the Supabase SQL editor, in order:
1. `supabase/migrations/20261215000000_waitlist.sql`
2. `supabase/migrations/20261215000001_nursing_track.sql`

### 2. Supabase Auth
Authentication > URL Configuration:
- **Site URL:** `https://lakbai.odysseyph.com`
- **Redirect URLs:** keep `https://ceepa.odysseyph.com/**` and add `https://lakbai.odysseyph.com/**`

(Google sign-in itself goes through Supabase's callback, so the Google Cloud OAuth client doesn't
need a change. On the OAuth consent screen, update the app name to "Lakbai AI by ODC", the logo to
`public/brand/lakbai-logo-120.png`, and add `lakbai.odysseyph.com` to authorized domains if listed.)

### 3. Deploy
`npm run deploy`. Cloudflare creates the DNS record and certificate for lakbai.odysseyph.com
(wrangler.jsonc `routes`). Check https://lakbai.odysseyph.com/welcome loads.

### 4. Redirect ceepa → lakbai (Cloudflare dashboard, free, no Worker requests used)
odysseyph.com zone > Rules > Redirect Rules > Create rule:
- **When incoming requests match:** custom filter expression
  `(http.host eq "ceepa.odysseyph.com" and not starts_with(http.request.uri.path, "/api/"))`
- **Then:** Dynamic redirect, expression
  `concat("https://lakbai.odysseyph.com", http.request.uri.path)`,
  status **301**, **preserve query string** on.

`/api/` stays served on ceepa so payment webhooks and old installed apps don't break mid-request.

### 5. Services that call the site by address
- **HitPay:** set the webhook URL to `https://lakbai.odysseyph.com/api/hitpay/webhook`
  (the old ceepa URL still works because /api/ isn't redirected).
- **Cloudflare Turnstile** (if used): add `lakbai.odysseyph.com` to the widget's hostnames.
- **Resend:** no change (mail is sent from the verified odysseyph.com domain).

### 6. What users notice
- Opening any ceepa link lands on the same page on lakbai.
- They log in **once** on lakbai (logins are per domain). Their progress comes back from their
  account. Anything only saved on the device before logging in stays on the old domain.
- Home-screen installs of the old address keep opening, and redirect to lakbai. They can re-install
  from lakbai to get the new name and icon.
- Push notifications already turned on keep arriving; people re-enable them after re-installing.
