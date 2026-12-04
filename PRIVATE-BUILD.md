# My private build of InstagramUnfollowers

This is my own copy of [davidarroyo1234/InstagramUnfollowers](https://github.com/davidarroyo1234/InstagramUnfollowers) (MIT license, see `LICENSE`), based on commit `cf9aeb4`. It works exactly like the original and the steps in `README.md` are unchanged. The difference is that **I build the code myself, and nothing in it talks to any server except instagram.com.**

## What is different from the original

| Original | This copy |
|---|---|
| Avatars for pasted whitelist usernames and preview users came from `api.dicebear.com`, which sent those usernames and my IP address to a third party | Avatars are drawn locally (`src/utils/avatar.ts`), so no request is made |
| Two console messages printed raw data: a whole export entry and Instagram's full reply to a follow/unfollow | They print only a short message |
| The copy page loaded Google Fonts and the Prism highlighter from cdnjs | No outside files. A Content-Security-Policy stops the page from loading or sending anything |
| You copied code that someone else built on GitHub | I build it myself. The page shows the code's SHA-256 so I can check it matches my build |
| CI ran `npm install` (newer package versions could slip in) and published on every push | CI runs `npm ci --ignore-scripts` (exact locked versions, no install scripts) and only runs when I press **Run workflow** |
| "Protect index.html" PR check | Removed; there are no outside contributors |

I checked after building: the only web addresses in `dist/dist.js` are `https://www.instagram.com` (the API calls) and `http://www.w3.org` (SVG namespace text, never fetched). The copy page makes no request except loading itself.

## Use it: no hosting needed (simplest, most private)

Needs [Node.js](https://nodejs.org) 18 or newer, once.

```powershell
npm ci --ignore-scripts
```

```powershell
npm run build
```

The build prints `Built script SHA-256: …`. Then:

1. Open `public/index.html` in your browser by double-clicking it. It works straight from disk.
2. Check that the SHA-256 under the code box matches the one the build printed.
3. Press **Copy code**, then follow the steps in `README.md` from step 3: log in on instagram.com, open the console (`Ctrl + Shift + J`), paste, press Enter.

The bookmarklet button on that page works the same way.

## Put it in my own private GitHub repo

A fork of a public repo can't be private, so this is a separate repo with its own history.

1. Create an **empty private** repository on GitHub (New repository → Private, with no README, license or .gitignore).
2. In this folder:

```powershell
git remote add origin https://github.com/<your-username>/<repo-name>.git
```

```powershell
git push -u origin main
```

Or, with the GitHub CLI: `gh repo create <repo-name> --private --source . --push`.

## Hosting it as a web page (optional)

You don't need hosting; the local file above is enough. If you want a URL:

- **GitHub Pages on a private repo needs a paid GitHub plan** (Pro, Team or Enterprise). On those plans, the Pages site itself is **public**: anyone with the URL can see the page. That's harmless, because the page holds only the tool's code, none of your data.
- Turn it on with **Settings → Pages → Source: GitHub Actions**. Then go to **Actions → "Build and publish my private copy" → Run workflow**.
- The page has no login, no analytics and no outside files. Check that the SHA-256 on the hosted page equals your local build. If it doesn't, the hosted copy is not your code.

## Updating from the original later

```powershell
git remote add upstream https://github.com/davidarroyo1234/InstagramUnfollowers.git
```

```powershell
git fetch upstream
```

```powershell
git diff HEAD upstream/master -- src
```

Read the changes before merging. After building, check the outside addresses again:

```powershell
Select-String -Path dist/dist.js -Pattern 'https?://[a-zA-Z0-9.-]+' -AllMatches | ForEach-Object { $_.Matches.Value } | Sort-Object -Unique
```

Anything other than `www.instagram.com` and `www.w3.org` means new code is contacting another server.

## What still carries risk (same as the original)

- **The console has full access.** Code pasted into the console runs as you on instagram.com. That's why you build it yourself and check the hash.
- **Terms of Use.** It uses Instagram's private web API. That breaks Instagram's Terms of Use and can get you temporarily action-blocked, especially when unfollowing many accounts. Keep the default timings.
- **Stored in your browser.** Your whitelist, settings and cached scan are saved in **instagram.com's localStorage** in your own browser (keys starting with `iu_` / `iucr_`). Nothing is sent anywhere, but Instagram's own page scripts can read them. To remove them, open DevTools → Application → Local Storage → `https://www.instagram.com`.
- **Profile pictures** load from Instagram's own image servers. That's Instagram itself, not a third party.
