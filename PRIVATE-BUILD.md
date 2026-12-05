# Build details

Unfollow Radar is my own copy of [davidarroyo1234/InstagramUnfollowers](https://github.com/davidarroyo1234/InstagramUnfollowers) (MIT, see `LICENSE`), based on commit `cf9aeb4`. The README covers everyday use. This page covers what changed, where, and how to keep it that way.

## Changes, file by file

**Privacy**
- `src/utils/avatar.ts`: local initials avatars. They replace `api.dicebear.com` in `main.tsx` and `WhitelistManager.tsx`.
- `src/utils/cancel-requests.ts`: two console messages no longer print raw export entries or Instagram replies.
- `public/index.html`: new copy page with no outside files, a strict CSP and a SHA-256 of the script.
- `scripts/update-index.js`: prints that SHA-256 when building.
- `.github/workflows/build_and_deploy_pages.yaml`: `npm ci --ignore-scripts`, manual runs only, no stored credentials. The PR-protection workflow was removed.

**Scan** (`src/main.tsx`, `src/utils/utils.ts`)
- Following-first deep scan replaces the original's full followers index. Each followed account is checked with `searchViewerFollowers` (a search of your followers list), then `viewerOnTheirFollowing` (the first page of its own following list) if the search misses. The original downloaded every follower first, which takes very long on big accounts.
- `scripts/update-index.js` also writes `unfollow-radar.console.js`, the ready-to-paste code, so running the tool needs no npm.

**Safety** (`src/utils/safety.ts`, used from `main.tsx`, `Searching.tsx`, `Unfollowing.tsx`, `utils.ts`, `whitelist-manager.ts`, `cancel-requests.ts`)
- `clampTimings`: pause floors, applied on load, on every settings change and inside the unfollow loop.
- `MAX_UNFOLLOWS_PER_RUN = 100`, with a confirm prompt that shows the count and an estimated time.
- Stop button, and a check that the logged-in account hasn't changed, before every unfollow.
- `whitelistMatcher`: whitelist matched by id or username. Whitelisted accounts are removed from the queue.
- `profileHref`: profile links can only point to instagram.com profiles.
- `sanitizeImportedUsers`: imported whitelist entries must have valid usernames; outside picture URLs are replaced with local avatars.
- `safeCsvCell`: CSV cells can't run as spreadsheet formulas.

**Look**
- `src/styles/_theme_radar.scss`, `src/components/icons/Logo.tsx`, the toolbar name, `assets/logo.svg`, `README.md`.

**Running**
- `npm start` (`scripts/start.js`) and `Start Unfollow Radar.cmd`.

## The hosted page

Live at **https://azizulabedinazmi.github.io/unfollow-radar/**, served by GitHub Pages from the `gh-pages` branch. That branch holds only the built `index.html`.

To publish a new version after changing the tool:

```powershell
npm run publish-page
```

It refuses to publish uncommitted changes, rebuilds, checks the build matches the committed files, then pushes the page to `gh-pages`. It is live about a minute later.

- The page shows the SHA-256 of the code it copies. It matches what `npm run build` prints for the same commit, so you can check that the site serves exactly this source.
- The page holds only the tool's code. It loads nothing from outside (strict CSP) and never sees your Instagram data.
- `.github/workflows/build_and_deploy_pages.yaml` is an optional, manual alternative that builds on GitHub's servers. It needs working GitHub Actions billing and Pages source set to "GitHub Actions".

## Pull in updates from the original safely

```powershell
git remote add upstream https://github.com/davidarroyo1234/InstagramUnfollowers.git
```

```powershell
git fetch upstream
```

```powershell
git diff HEAD upstream/master -- src package.json package-lock.json
```

Read the changes before merging. After `npm run build`, list the addresses in the script again. Anything other than `www.instagram.com` and `www.w3.org` means some code is contacting another server:

```powershell
Select-String -Path dist/dist.js -Pattern 'https?://[a-zA-Z0-9.-]+' -AllMatches | ForEach-Object { $_.Matches.Value } | Sort-Object -Unique
```
