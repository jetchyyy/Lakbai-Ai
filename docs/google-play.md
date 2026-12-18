# Google Play app (Trusted Web Activity)

The Play app is a thin Android shell that opens https://lakbai.odysseyph.com in Chrome,
full screen. Every web deploy reaches the app; a new Play release is only needed to change
the shell itself (icon, name, version, package settings).

## Settings for the Android project

| Setting | Value |
|---|---|
| Package ID | `com.odysseyph.lakbai` |
| Host | `lakbai.odysseyph.com` |
| Start URL | `/?app=android` (turns on store mode, see `src/lib/storeApp.ts`) |
| Name / short name | Lakbai AI by ODC / Lakbai AI |
| Theme / background | `#152839` / `#F9F8F3` |
| Icon | `public/icons/icon-512.png` (also used as maskable) |
| Notifications | On (notification delegation, so web push keeps working) |

Generate the project with PWABuilder (pwabuilder.com → enter the site → Android → Google Play)
or Bubblewrap (`npx @bubblewrap/cli init --manifest https://lakbai.odysseyph.com/manifest.json`),
using the values above. Keep the generated signing key and its passwords somewhere safe and
outside this repo.

## Linking the app to the site

1. Upload the first `.aab` to Play Console (internal testing is fine).
2. Play Console → Test and release → App integrity → App signing: copy the **SHA-256** of the
   app signing key.
3. Put it in `public/.well-known/assetlinks.json` in place of `REPLACE_WITH_PLAY_APP_SIGNING_SHA256`
   (add the upload key's SHA-256 too if you test builds installed outside Play), then deploy.
4. Check https://lakbai.odysseyph.com/.well-known/assetlinks.json. Until this matches, the app
   shows a Chrome address bar at the top.

## Store mode (what changes inside the app)

Play requires Play Billing for digital purchases, so inside the app (`IS_STORE_APP`):

- `/plans` shows the account's current plan only (`StorePlansNotice`); no checkout, no prices.
- "Upgrade", "Unlock with Pro", "Buy more Ody messages", the offer banner and the Plans menu
  item are hidden. Refer & earn Pro stays.
- The marketing pages (`/welcome`, `/cpa`, `/nursing`) go to `/login`.
- The "Install app" prompts are hidden.

Pro bought on the website works in the app. Don't add text that tells people to buy on the
website: Play treats that as steering away from Play Billing.

## Play Console checklist

- Data safety form (account, progress, email; payments are not taken in the app).
- Account deletion: in-app (Settings) plus a web link for the listing (the Privacy page).
- Content rating questionnaire, target audience 18+ (license reviewees).
- Listing: 512×512 icon, 1024×500 feature graphic, at least 2 phone screenshots.
