<div align="center">

<img src="assets/logo.svg" width="120" alt="Unfollow Radar logo">

# Unfollow Radar

**See who doesn't follow you back on Instagram. Built by you, run by you, with nothing leaving your browser.**

`0 third-party requests` · `self-built` · `stop button` · `safe pacing` · `MIT`

</div>

---

## ⚡ Quick start (Windows)

You need [Node.js](https://nodejs.org) 18 or newer, installed once.

**Double-click `Start Unfollow Radar.cmd`**, or run this in the project folder:

```powershell
npm start
```

The first time, this installs the exact locked build tools. Every time, it builds the script, prints its **SHA-256** and opens the copy page.

Then:

1. On the copy page, check that the SHA-256 matches the one in your terminal, and press **Copy code**.
2. Open **instagram.com** and log in.
3. Press `Ctrl + Shift + J` to open the console. If Chrome asks, type `allow pasting` first.
4. Paste and press `Enter`.
5. Press **Run Scan**. Review the list, whitelist anyone you want to keep (click their picture), then unfollow the ones you pick.

Prefer a bookmark? Drag **★ Drag to bookmarks bar** from the copy page to your bookmarks bar, then click it on instagram.com.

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

## ✨ Features (same as the original)

- Scan your followers and following and list who doesn't follow back, live as it loads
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
| `npm run build` | Build `dist/dist.js` and embed it in `public/index.html` |
| `npm run build-dev` | The original live-reload dev server |

More detail in [PRIVATE-BUILD.md](PRIVATE-BUILD.md): hosting, updating from the original safely, and checks.

## 📜 Credits & license

Based on [InstagramUnfollowers](https://github.com/davidarroyo1234/InstagramUnfollowers) by David Arroyo, MIT License (see [LICENSE](LICENSE)). Not affiliated with Instagram or Meta.
