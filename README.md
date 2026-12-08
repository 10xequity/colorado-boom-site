# Colorado Boom Volleyball Club — Website

**Version** 2.1 · **Updated** 2026-12-08 · **Status** Live
**Supersedes** README v2.0 (page count, "current content" notes and open-gym details were stale)

Static site — plain HTML/CSS/JS, no build step — served by **GitHub Pages** from this repo
at **coloradoboom.com**, behind Cloudflare.

Change history and the reasoning behind past decisions: **`CHANGELOG.md`**.
How to make a change without breaking something: **`EDITING_GUIDE.md`**.

---

## Read this first (things that have cost real time)

**Always `git pull` first.** Work on `Main` from an up-to-date checkout; an old copy means editing outdated files.

**The live site is this repo — not Wix.** The owner's Wix account holds several older sites
also called "Colorado Boom." They are abandoned drafts. If someone says "update the Colorado
Boom site," it means this repo.

**The branch is `Main` with a capital M.** Not `main`. Pushing to `main` creates a second
branch and deploys nothing.

**Cloudflare sits in front of the site.** Three consequences:
- Pages are cached about 10 minutes. After a push, a hard refresh (Ctrl/Cmd+Shift+R) or a
  short wait is normal before changes appear.
- Cloudflare's managed `robots.txt` blocks AI crawlers, so automated fetchers get **403**.
  To check the live site, use `curl` with a normal browser user-agent, or a headless browser.
- Cloudflare injects its own scripts into pages and can inject analytics the same way — which
  is why Cloudflare Web Analytics needs no code changes here.

**`legal.html` is not built like the other pages.** It has its own hand-rolled header and
announcement bar instead of the shared ones. Any site-wide header or banner edit **misses it**.
Check it by hand every time. (See `CHANGELOG.md` → 2026-08-11 for how this bit us.)

**No images load from Wix any more.** Since v2.51 the Boomtown Fieldhouse photo on the home page
is `assets/img/fieldhouse.webp` (cropped 4:3, about 105 KB), made from the club's own 6.5 MB Wix
original.

**The coaching staff page is generated.** Edit `scripts/gen_v7.js`, then run
`node scripts/build_v251.js` (or the newest `build_v*.js` that rebuilds it). Hand edits to
`coaching-staff.html` are lost on the next rebuild.

---

## Files

**18 public pages** (all in `sitemap.xml`) plus `404.html` — `index.html`, `tryouts.html`, `schedule.html`,
`club.html`, `girls-club.html`, `boys-club.html`, `teams.html`, `ryl-teams.html`, `programs.html`,
`youth-volleyball-training.html`, `volleyball-camps.html`, `fees-schedule.html`, `coaching-staff.html`,
`join-our-staff.html`, `parent-resources.html`, `volleyball-rules.html`, `volleyball-positions.html`,
`legal.html`

| Path | What it is |
|---|---|
| `assets/css/styles.css` | All styling. Brand colors are `:root` variables at the top. |
| `assets/js/main.js` | Nav, scroll reveal, FAQ accordion, back-to-top, analytics hook. |
| `assets/img/` | Image library — see `IMAGES.md`. |
| `robots.txt`, `sitemap.xml` | SEO. Sitemap lists all 18 public pages. |
| `CNAME` | Custom domain (`coloradoboom.com`). |
| `.nojekyll` | Tells GitHub Pages to serve files as-is. **Keep this dotfile.** |

Reference docs: `CHANGELOG.md`, `EDITING_GUIDE.md`, `DEPLOY_GITHUB.md`, `IMAGES.md`,
uniform price list: private repo `10xequity/colorado-boom-hq`, `docs/colorado-boom-site/`.

---

## Update the live site

**Web, no Git:** open a file on github.com, click the pencil (Edit) icon, change it, Commit.
Pages redeploys in about a minute; Cloudflare's cache clears within ten.

**Command line:**
```bash
git add -A && git commit -m "what changed" && git push origin Main
```

**For any change touching more than one or two files**, read `EDITING_GUIDE.md` first. The
shared header, banners, and footer are copy-pasted into every page, so a "small" wording
change is usually an edit to many files (about 18 pages).

---

## Current content state (as of 2026-12-08)

The live build is **v2.66** (2026-12-04); `CHANGELOG.md` is the source for what changed and why.
The dated tryout and open-gym notes that used to be listed here (August 2026) were out of date
and have been removed. For current dates, fees and schedules, read the pages themselves and
`CHANGELOG.md`.

- **Open gym was removed in v2.66** (owner decision 2026-12-04). The only training offering is
  **Advanced Training, Monday–Thursday, 5:00–7:00 PM**.
- **Financial aid**: RMR replaced its Shinkara need-based grant with a work-study program for
  2026–27. Copy reflects that; do not publish the old Shinkara PDF.

---

## Open items

**Blocked on the owner**
- **Analytics — nothing is recording site traffic.** Two independent options, and both can run:
  - *Cloudflare Web Analytics* — no code needed. Add the site under Web Analytics in the
    Cloudflare dashboard and it injects automatically. Cookieless, so no consent banner.
  - *Google Analytics* — `assets/js/main.js` has an inert hook. Paste the Measurement ID
    (`G-…`) into `GA_MEASUREMENT_ID` and it switches on site-wide, because `main.js` already
    loads on every page. Note it sets cookies, so the privacy policy should mention them.
- **Google Search Console** — a verification `<meta>` tag sits commented out in `index.html`
  awaiting a real token. Verifying enables Google's own search reporting and sitemap submission.
- **Three old Wix sites are still published** and publicly reachable, showing outdated or
  placeholder content. Recommend unpublishing (reversible).

**Code / content debt**
- Replace the Wix-hosted fieldhouse photo with a local, resized copy.
- Standardize `legal.html` onto the shared header and banner components.
- `legal.html` legal copy is boilerplate pending counsel review.
- The financial-aid heading says "with Partners." Confirm that Chance Sports and the Colorado
  Athletics Foundation are genuinely partner organizations, or reword.
- Replace any remaining placeholder imagery with real team photos (same filenames — see
  `IMAGES.md`).

---

## Notes

- No `noindex` remains; the site is indexable.
- The home Instagram feed renders from a **Cloudflare Worker** at `coloradoboom.com/api/ig`
  that edge-caches Behold's JSON feed. It is no longer a drop-in `<behold-widget>` element.
  Do not add the `reveal` class to `.ig-embed` — see `EDITING_GUIDE.md`.
- **Montserrat is the intentional brand typeface**, locked in the design tokens. An automated
  design check flags it as an "overused font." That is a known false positive; leave it.
