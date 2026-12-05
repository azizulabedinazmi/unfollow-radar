<div align="center">

<img src="assets/logo.svg" width="120" alt="Unfollow Radar logo">

# Unfollow Radar

**See who doesn't follow you back on Instagram. Built by you, run by you, with nothing leaving your browser.**

`0 third-party requests` · `following-first scan` · `stop button` · `safe pacing` · `MIT`

### [▶ Open Unfollow Radar](https://azizulabedinazmi.github.io/unfollow-radar/)

</div>

---

## ⚡ Quick start: open the page

**👉 [https://azizulabedinazmi.github.io/unfollow-radar/](https://azizulabedinazmi.github.io/unfollow-radar/)**

Nothing to install. The page is built from this repo's source; the SHA-256 it shows matches `npm run build`.

1. Open the page and press **Copy code**.
2. Open **instagram.com** and log in.
3. Press `Ctrl + Shift + J` to open the console. If Chrome asks, type `allow pasting` first.
4. Paste and press `Enter`.
5. Press **Run Scan**. Review the list, whitelist anyone you want to keep (click their picture), then unfollow the ones you pick.

## ★ Save it as a bookmark (run in one click)

Save it once, and from then on: open instagram.com and click the bookmark. No console, no pasting.

**Option A: drag (computer)**
1. Show your bookmarks bar: `Ctrl + Shift + B` (Mac: `⌘ + Shift + B`).
2. On [the page](https://azizulabedinazmi.github.io/unfollow-radar/#save-bookmark), drag **★ Unfollow Radar** onto the bookmarks bar.

**Option B: copy and paste**
1. On [the page](https://azizulabedinazmi.github.io/unfollow-radar/#save-bookmark), press **Copy bookmark code**.
2. Bookmark any page (`Ctrl + D`), then edit that bookmark (**More…** or **Edit**).
3. Name it **Unfollow Radar**, paste into the **URL** field, and save.

**To use it:** open instagram.com, log in, click **Unfollow Radar** in your bookmarks.

Works in Chrome, Edge, Brave and Opera. Firefox limits how long a bookmark can be, so in Firefox use **Copy code** and the console. After the tool is updated, save the bookmark again to get the new version.

## 🗂️ Offline: no website, no npm

The ready-built code is also in this repo:
- Open **`public/index.html`** from your clone (double-click it). It is the same page.
- Or open **`unfollow-radar.console.js`**, copy all of it, and paste it into the console.

### Rebuild it yourself (optional)

Only needed after you edit `src/`, or if you want to prove the committed code matches the source. You need [Node.js](https://nodejs.org) 18 or newer. Double-click **`Start Unfollow Radar.cmd`**, or run:

```powershell
npm start
```

It builds the script, prints its **SHA-256**, refreshes both files above and opens the copy page. A SHA-256 that matches the one on the page means the code you paste is exactly the code built from this source.

## 🎯 How the scan works: following first

The scan walks **only the accounts you follow** and checks each one on its own. It never downloads your whole followers list, so the time depends on how many accounts you follow, not on how many followers you have.

For each account you follow:
1. It searches your followers list for that account (one small request).
2. If it isn't found, it double-checks the account's own following list, where Instagram lists you first if it follows you.

An account is listed as a non-follower only when both checks say no. Results appear live while the scan runs. Expect about 2 to 3 seconds per account you follow, plus a safety pause every 15 requests. Rate limits (HTTP 429) pause and retry automatically.

## 🛡️ Safety rails (added in this build)

| Rail | What it does |
|---|---|
| **Stop button** | Halts the unfollow queue right after the current request, even during a long pause |
| **Per-run cap** | At most **100 unfollows per run**; the rest wait for another day |
| **Enforced pacing** | At least 4 s between unfollows and a 2 min pause every 5. Settings and stored values can't go lower |
| **Account guard** | If the logged-in Instagram account changes mid-run, it stops at once |
| **Whitelist that works** | Accounts are matched by id **or** username, so pasted usernames are really protected. Whitelisted accounts are never queued |
| **Clear confirm** | Shows how many accounts will be unfollowed and about how long it takes |
| **Safe files** | CSV exports can't run spreadsheet formulas. Imported whitelists are checked: real usernames only, no outside images |
| **Original guards kept** | Action-block detection, 429 backoff, and the partial-scan unfollow lock |

## 🔒 Privacy (what changed from the original)

| Original | Unfollow Radar |
|---|---|
| Whitelist avatars from `api.dicebear.com` (usernames sent to a third party) | Drawn locally |
| Raw Instagram replies printed to the console | Short messages only |
| Copy page loaded Google Fonts and cdnjs | No outside files. A strict Content-Security-Policy blocks all requests |
| You pasted code someone else built | You build it. The page shows a SHA-256 to compare |
| CI: `npm install`, auto-publish on push | CI: `npm ci --ignore-scripts`, publishes only when you press Run workflow |

After each build you can confirm it yourself. The only web address the script talks to is `www.instagram.com`. (`www.w3.org` also appears, but only as an SVG label; it is never contacted.)

```powershell
Select-String -Path dist/dist.js -Pattern 'https?://[a-zA-Z0-9.-]+' -AllMatches | ForEach-Object { $_.Matches.Value } | Sort-Object -Unique
```

## ✨ Features

- Following-first deep scan: checks each account you follow, live as it goes
- Filters: verified, private, no profile picture; search; pages
- Whitelist with export, import, paste and clear
- Instant reload of your last scan from a local cache
- Pending follow requests manager (from your Instagram data export)
- English, Spanish and Turkish
- Copy, JSON and CSV export

## ⚠️ Know the risks

- Unfollow Radar uses Instagram's private web API. **That breaks Instagram's Terms of Use** and can lead to temporary action blocks. Unfollow in small batches, on different days.
- Code pasted into the console runs as you on instagram.com. Only paste code you built yourself, and check the SHA-256.
- Your whitelist, settings and last scan are stored in instagram.com's local storage in your own browser (`iu_*` keys). Nothing is sent anywhere, but Instagram's page can read them. To clear them: DevTools → Application → Local Storage.

## 🧰 Project commands

| Command | What it does |
|---|---|
| `npm start` | Install (first time), build, open the copy page |
| `npm run publish-page` | Build and publish the page to GitHub Pages |
| *(none)* | Just open `public/index.html` or `unfollow-radar.console.js` |
| `npm run build` | Build `dist/dist.js` and embed it in `public/index.html` |
| `npm run build-dev` | The original live-reload dev server |

More detail in [PRIVATE-BUILD.md](PRIVATE-BUILD.md): what changed from the original, publishing, and checks.

## 📜 Credits & license

Based on [InstagramUnfollowers](https://github.com/davidarroyo1234/InstagramUnfollowers) by David Arroyo, MIT License (see [LICENSE](LICENSE)). Not affiliated with Instagram or Meta.
