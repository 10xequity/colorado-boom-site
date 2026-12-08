# Changelog — Colorado Boom Website

**Version** 1.0 · **Created** 2026-08-17 · **Status** Active

Newest first. Each page carries one `<!-- BUILD vX.XX -->` stamp at the top so you can tell how
current it is; since v2.51 the per-change history lives only here, not in the pages.

Entries record **why**, not just what — the reasoning is the part that is expensive to
reconstruct later.

---

## v2.69 — 2026-12-08 · Roster updates, jersey numbers, "Holiday Break"

teams.html, plus the break banner on every page.

- Added players: 14 Colorado Janci (Mackenzie Babcock, Madelyn Albrecht), 15 Colorado Jae (Kaliyah Datuin), 16 Colorado Brian (Grace Runingen, Oromia Furi), 17 Colorado Will (Aaliyah Trevizo). Removed: Sara Zwald (14 Colorado Rob), Layla Rodriguez (15 Regional Adam). Player counts updated.
- Jersey numbers now show as the gold corner badge on each tile. Teams where every player has a number no longer show "Jersey numbers will be posted once assigned."; teams with gaps keep that line.
- Left unnumbered because the last name was ambiguous or spelled differently from the site: see the hand-over report (James x2 on 12 Makayla, Johnson x2 on 15 Tara, Leibl/Liebl, Flynn, Aviles on 15 Jae, Wolff/Wolf, Okunade/Okunande, Crilly/Crily, Hutchens/Hutches, Montanaro/Montanero, Treviso/Trevizo).
- "Christmas Break" renamed "Holiday Break" in the rolling banner and the index.html schedule row (17 pages). chat.js keyword list left as is so "christmas" searches still work.
- ryl-teams.html still lists Sara Zwald on its own 14 Colorado team; not changed (separate RYL roster).

## v2.66 — 2026-12-04 · Open Gym removed; Advanced Training Mon–Thu 5–7 PM
every page (nav + footer), tryouts.html, youth-volleyball-training.html, programs.html, fees-schedule.html, schedule.html, index.html, club.html, girls-club.html, boys-club.html, legal.html, assets/js/chat.js, llms.txt, EDITING_GUIDE.md, scripts/gen_v7.js (mock header text only)

- Owner decision (2026-12-04): no more Open Gym. The only offering is Advanced Training, Monday–Thursday, 5:00–7:00 PM.
- Nav: "Open Gyms & Tryouts" is now "Tryouts & Training"; its dropdown is Advanced Training + Tryouts. The Club dropdown's "Advanced Skills & Club Training" link now reads "Advanced Training". Footer links updated to match.
- tryouts.html: Open Gym section and the black "Open Gym Is Still Open to All" band removed; one Advanced Training section replaces them. Old #open-gyms, #open-gym-tryouts and #advanced-skills anchors still land on it. Tryouts stay private evaluations by email.
- youth-volleyball-training.html: PG-05 is now Advanced Training (old #open-gym anchor kept). Advanced Skills & Mechanics 14+ and Advanced Club Training times changed from Tue/Thu to Mon–Thu 5–7 PM. Wednesday club-girls-only session dropped (it is now inside Mon–Thu).
- fees-schedule.html / schedule.html: open-gym rows and the $20/session price removed; advanced rows now Mon–Thu 5–7.
- Advanced Training price (owner 2026-12-04): $150/month for club girls. Non-club price not given, so none is shown. Owner also confirmed: retire the Open Gym form (already unlinked), Littles/Developmental/lessons/camps/leagues stay, owner handles the GymDesk calendar.
- chat.js: "Open gym" answer replaced by an Advanced Training answer (people who type "open gym" are told it is no longer offered). Cache-bust ?v=2.66.
- Not changed: Littles and Developmental (Tue/Thu 5–6:30), lessons, camps, leagues. The live GymDesk calendar on schedule.html is external; check it for leftover open-gym events.

## v2.65 — 2026-12-03 · Programs split into topic pages
programs.html (now a hub), new youth-volleyball-training.html, volleyball-camps.html, fees-schedule.html; links on all pages, chat.js, llms.txt, sitemap.xml

- Owner approved the preview. Programs is now a short hub with 4 boxes: Club Tryouts (existing tryouts.html), Youth Training, Camps & Clinics, Fees & Schedule.
- Why: one page per search topic ranks better than one page for everything. Text and prices were moved unchanged; Fees & Schedule collects the existing days/times/prices into two tables.
- Old programs.html#section links were repointed to the new pages.

## v2.64 — 2026-12-03 · New Family FAQ live; chat answers synced
parent-resources.html, assets/js/chat.js, all pages (chat.js cache-bust + stamp)

- New Family FAQ (owner approved the preview): 7 questions (ages, cost, location, first week free, MYSPARK, joining, what to bring) on Parent Resources, on the black (bg-dark) section style, plus FAQPage schema.
- FAQ chat: new answers for ages we serve, first week free, MYSPARK. Fixed to match the site: boys answer now says boys 13-17 train with the girls (was "boys club 13U-18U"); youth training lists Wednesday Advanced Mechanics as club girls only; expired Fall Break camp line removed; contact answer gives the club phone (720) 773-0069.
- chat.js link version bumped to ?v=2.64 so browsers load the new answers (v2.60's court-count fix was hidden behind the old cache).

## v2.63 — 2026-12-03 · Wednesday is club girls only
programs.html

- Owner: Group & Advanced classes (non-club) run Tue/Thu 5-7 PM; the Wednesday session is Advanced Mechanics for club girls only. Callout now says exactly that.

## v2.62 — 2026-12-03 · Wednesday restored; boys train with girls
programs.html, index.html, club.html, llms.txt

- Correction (owner 2026-12-03): Advanced training does run Wednesdays. programs.html Group & Advanced restored to "Tues / Wed / Thurs" as before v2.59 (comment too). The v2.59 entry below was wrong on this point.
- Boys 13-17 train in the same sessions as the girls, same days and times; no separate boys schedule. Said plainly wherever boys training is mentioned.

## v2.61 — 2026-12-03 · Phone number
index.html, llms.txt

- Club phone is (720) 773-0069 (owner 2026-12-03); was 773-0067 in home contact text, tel: link, schema and llms.txt. Only index.html changed, so only its build stamp moved.

## v2.60 — 2026-12-03 · Facility facts, boys = training, clearer buttons, Denver-first copy
All nav pages (footer line, buttons, stamp), index.html, club.html, parent-resources.html, llms.txt, assets/js/chat.js

- Facility (owner 2026-12-03): 15 volleyball courts, 93,000 sq ft. Was 13 courts / 96K.
- Boys (owner): boys ages 13-17 are skills training, not club teams. Home band, home club card, club.html intro and FAQ, llms.txt updated. boys-club.html body still describes a boys club season: left for the owner (needs training days/price).
- Buttons: same destination, same words. Winter camp links "Register for Winter Camp"; open gym "Register for Open Gym"; youth training form and Gymdesk link "Sign Up for Youth Training"; free week "Try a Free Week". Gymdesk and Google Forms both kept (owner).
- Visible copy leads with Denver metro / Colorado; Aurora stays as the address. FieldhouseUSA Aurora -> Boomtown Fieldhouse on parent resources.

## v2.59 — 2026-12-03 · Denver-metro targeting; Wednesday removed
All nav pages (meta + stamp), programs.html

- Owner rule: target the Denver metro and Colorado, not Aurora. Titles now read "Denver, Colorado"; descriptions lead with Denver metro / Colorado; Aurora stays only as the address (Boomtown Fieldhouse, Aurora, CO) and in geo tags.
- programs.html Group & Advanced classes: "Tues / Wed / Thurs" -> "Tues / Thurs". Owner confirmed Wednesday Advanced does not run.

## v2.58 — 2026-12-03 · SEO pass: local-intent titles, expired items removed
index.html, programs.html, tryouts.html (titles/meta); all nav pages (stale markup + stamp)

- Removed markup that had already auto-hidden but was still in the page source for search engines: "Practice Cancelled Fri, Nov 13" ribbon/popup lines, Fall Break Camp (Nov 23–25) rows and flyer, Oct 11 tryout lines. Tryout sentences now state "by appointment" outright.
- New titles aimed at local searches: Home "Youth Volleyball Club & Training in Aurora, CO", Programs "Youth Volleyball Training, Camps & Clinics in Aurora, CO", Tryouts "Club Volleyball Tryouts & Private Evaluations in Aurora, CO". Matching meta/OG descriptions; dropped "2026 tryouts" wording that read as dated.
- Why: owner SEO update 2026-12-03. Layout, schedule conflicts (Wednesday Advanced) and facility facts left for the owner.

## v2.57 — 2026-11-29 · Popup every visit, Thanksgiving off, party moved
The 14 nav pages, legal.html, 404.html (stamp only), assets/js/chat.js

- Homepage popup now opens on every page load. Per owner: families closed it, refreshed, and never saw it again (it used to show once per browser session).
- Thanksgiving Break removed from the ticker on every page and from the popup (break is over).
- Holiday party moved per owner: now "Practice & Holiday Party", Fri Dec 11, 5:15–8 PM, all teams (was Dec 18, 5 PM). Popup row and chat bot answer updated; both auto-hide Dec 12. chat.js ?v bumped to 2.57.

## v2.56 — 2026-11-29 · Recruiting needs refresh
The 14 nav pages, legal.html, 404.html (stamp only), assets/js/chat.js

- Per owner: open spots are now 12s any position (2–3 players), 15 Colorado middle, 16 Colorado pin & setter (2 players). 14s and 17s dropped; those rosters are treated as filled.
- Updated the recruiting banner on every page, the homepage popup "Open Spots" line, the schedule page note, and the chat bot fallback answer (the bot normally reads the banner live). chat.js ?v bumped to 2.56 so Cloudflare serves the new file.

## v2.55 — 2026-11-25 · FAQ chat on every page
assets/js/chat.js (new), assets/css/styles.css, the 14 nav pages, legal.html, 404.html (stylesheet version only)

- "Questions?" button opens a chat that answers ~45 FAQs from site content. Owner wants fewer repeat emails.
- Open roster spots and breaks are read live from each page's banner/ticker, so the chat never drifts from them.
- Anything it can't answer points to admin@coloradoboom.com with the question prefilled. Unanswered questions log to a Google Form once LOG_URL/LOG_FIELD in chat.js are filled in (off until then).
- Public info only: no phone, no personal staff emails, no player names. Privacy policy notes the logging.
- To add an answer: add an entry to the FAQ list at the top of chat.js and bump its ?v= on every page.

## v2.54 — 2026-11-19

Bing flagged short meta descriptions and a 73-character title. Lengthened five descriptions (boys club, parent resources, programs, RYL teams, tryouts) to 100–160 characters using facts already on each page, and shortened the club page title so it no longer truncates in results.

## v2.53 — 2026-11-19

Footer on every page links Shoot 360 Denver ("Basketball next door"). Owner wants all the fieldhouse sites to link the Denver site so it gains links from sister businesses.

## v2.52 — 2026-11-19 · 14+ Advanced Skills times, pre-season listing retired
tryouts.html, schedule.html, programs.html

- Owner decision (2026-11-19): 14+ Advanced Skills & Mechanics is Tuesday & Thursday 5:00-7:00 PM everywhere.
  Tryouts and schedule said Tue/Thu 4-6 PM; programs said Tue/Wed/Thu 5-7 PM. All three now agree.
- The season has started, so the Pre-season Practice & Training listing (Tues-Fri 5-7 PM) is removed: the tryouts
  section and its jump-nav link, and the schedule table row.
- Unchanged by decision: 14 National Monday 6:30-8:45 PM, 15 National Mon/Tue/Fri, team practices 5:15-7:30 PM.

## v2.51 — 2026-11-19 · Audit fixes: practice times, open gym, privacy, speed
every page, assets/css/styles.css, scripts/gen_v7.js, scripts/build_v251.js, llms.txt, sitemap.xml, 404.html, favicon.ico

- Owner facts (2026-11-19): team practices are 5:15-7:30 PM; open gym dates are posted on the club calendar.
  General practice claims now say 5:15-7:30 (club, girls/boys club, home, club FAQs, hiring page meta,
  JobPosting data and FAQ, llms.txt). The club FAQ that said only 11U-14U start at 5:15 now says every team does.
  Every fixed open-gym day/time or "on pause" line (home, programs, tryouts, schedule, club FAQ, girls/boys
  season tables) now points to schedule.html#calendar.
- Not changed, waiting on the owner: per-team blocks on teams.html (14 National - Tara: Mon 6:30-8:45 PM plus
  Wed & Fri 5:15-7:30; 15 National - Tara: Mon, Tue & Fri, which fits neither M/W/F nor T/Th/F) and 14+ Advanced Skills (Tue/Thu 4-6 PM on tryouts and schedule vs Tue/Wed/Thu 5-7 PM
  on programs). The "no late nights / wraps by 7:30" lines stay because they match the owner's 5:15-7:30, but the
  Mon 6:30-8:45 block contradicts them.
- Privacy: the per-change BUILD comments at the top of every page are gone (they carried roster and player notes
  into public HTML). One stamp line remains per page.
- schedule.html: the open-gym Event JSON-LD ended 2026-10-30 and is removed so search results stop showing it.
- Home meta/og/twitter descriptions drop "tryouts August 2026" for the private-evaluation wording.
- Speed: home hero is hero.webp (97 KB, was a 290 KB JPEG) with a high-priority preload; logo, uniform, hiring and
  teams heroes are WebP at their displayed sizes (PNG/JPG kept for the favicon, social cards and JSON-LD). The
  fieldhouse photo is local (fieldhouse.webp) instead of the 6.5 MB Wix file. The coaching staff page script now
  starts on the first scroll, tap, key or mouse move, or when the arena nears the screen.
- Coaching staff generator caught up with the hand edits made since v2.33 (Matthew Jeung, Kimberlyn Krise,
  Jamison's 480x540 photo), so regenerating no longer reverts them. Flip cards are role="button" with aria-pressed.
- No gray text: translucent white text (footer, subtitles, card text) is solid white; legal.html body text was #555
  and its footer #aaa, now black and white. legal.html is not linked to styles.css: its hand-rolled header, footer and
  layout share selectors with styles.css (footer, section, the * reset) and would restyle.
- .reveal only hides content when JavaScript runs (club, home and hiring pages add class "js" to html), so a failed
  script no longer leaves sections invisible.
- New 404.html (noindex, root-relative links) and favicon.ico. sitemap.xml has lastmod from git dates.
  styles.css link bumped to ?v=2.51. c.der (a stray certificate file) deleted.
- Still public: CHANGELOG.md, HANDOFF.md, HIRING_FORM.md, README.md, scripts/ and the other .md files. The site has
  .nojekyll, so a Jekyll exclude list does nothing; moving them needs a separate decision.

## v2.50 — 2026-11-16

- ryl-teams.html: "Maddison Woodman" -> "Madison Woodman" to match teams.html.

## v2.49 — 2026-11-16

- teams.html: "Maddison Johnson" -> "Madison Johnson" on 16 Colorado - Zhu (parent correction forwarded by Tara).

## v2.48 — 2026-11-12 · Bug and link check
programs.html, volleyball-rules.html, tryouts.html, volleyball-positions.html

- Full check of 15 pages: internal links, #anchors, image/CSS/script files, duplicate ids, tag nesting, 58 external links, sitemap, and live-page console errors.
- Fixed: USA Volleyball rules link 404 (volleyball-rules.html) -> usavolleyball.org/play/rules-of-volleyball/.
- Fixed: two "USAV Junior" links that now redirect to unrelated junior-high lesson plans. Tryouts age chart -> RMR 26-27 age definitions PDF; positions net-height note -> USA Volleyball rules + RMR membership page.
- Fixed: stray extra </div> in the Programs camps section.
- Not fixed here: www.coloradoaf.org (Financial Aid button, parent-resources.html) serves GitHub's *.github.io certificate, so browsers warn "not secure". GitHub Pages for repo 10xequity/COAF reports certificate state "dns_changed"; it needs re-provisioning there.
- Left as is: Facebook link returns 400 to scripts (Facebook blocks bots); fonts.googleapis/gstatic 404 on the bare host are preconnect hints, not links; join-our-staff about:blank is the hidden form placeholder.

## v2.47 — 2026-11-11 · Friday practice cancelled
index.html popup, every page's events ticker, legal.html

- Per owner: practice is cancelled Fri Nov 13 and resumes Mon Nov 16. Shown first in the ticker and at the top of the popup body.
- Expires on its own: data-show-until="2026-11-13" hides it from midnight Sat Nov 14, Denver time. Popup key bumped to v247 so returning visitors see it.
- Fix: legal.html never loaded main.js, so its dated ticker items never retired. It now carries the same date-hiding rule inline.

## v2.46 — 2026-11-10 · Holiday breaks in popup and ticker
index.html popup, every page's events ticker

- Per owner: Thanksgiving break Nov 20–29, Christmas break Dec 19–28, New Year's break Dec 31–Jan 3 (no practice).
- Teams playing the Jan 3 Friendship Tournament 2 practice Tue & Wed Dec 29–30, 5:15–7 PM. Team list comes from each team's schedule on teams.html: 12 Colorado, 13 Colorado, all four 14s, 15 Colorado, 15 Regional, 16 Colorado - Brian, 16 Regional, 17 Colorado. Teams not playing are off Dec 19–Jan 3.
- Removed expired items: Oct 26–30 training, Oct 28 meet & greet, Oct 30 dance, "First Practice week of Nov 2", the popup Uniform Fitting row, and the popup's duplicate "Rosters on Our Club Teams" bullet (the top button already links there) to keep it short.
- Every new item carries data-show-until so it retires itself; the ticker also lists the Winter Break Camp. Popup key bumped to v246.

## v2.43 — 2026-11-05 · Recruiting refresh
every page's announcement bar, index.html popup, schedule.html open-spots note

- Per Tara ("COBO Adds", 11/05/26, plus her correction "14's Lib, Setter and Middle, not pin"): open spots are 12s Any Position, 14s Libero, Setter & Middle, 15s Middle, 17s Middle. 16 Colorado Outside & Setter is dropped.
- Listed by age group (12s/14s/15s/17s) because Tara named ages, not teams. The 12s "(1)" count is dropped since she gave no number.
- Popup key bumped to v243 so returning visitors see the new spots.

## v2.42 — 2026-11-05 · Denver Albarran spelling

- teams.html: 16 Colorado - Zhu roster shows "Denver Albarran" (was the typo "Denver Albarrab"). Tara forwarded the parent's request on 11/04/26. Applied by hand: her subject read "COBO website update", which Veronika's "COBO Site Update -" trigger does not match.

## v2.41 — 2026-11-03 · Programs page: Open Gym paused, readability pass
programs.html

- Owner: Open Gym is on pause until the end of the club season. The section keeps its heading (people look for it) and
  now says so, with the replacement in the callout: **Group & Advanced Volleyball Classes, every week Tues/Wed/Thurs,
  5–7 PM** at Boomtown Fieldhouse. Non-club players email zhu@coloradoboom.com (link + gold button). The old
  "See Tryouts & Open Gyms" button is gone from this section. Other pages were deliberately left alone, so tryouts.html
  still lists Wed/Fri open gym until the owner asks.
- Background rhythm: Littles was `bg-teal-d`, whose gradient fades to near-black at the edges and ran straight into the
  black footer. It is now solid teal (`bg-teal`) with page-scoped white text rules, so light/dark alternates all the way
  down: white, teal, white, teal, cream, teal, white, teal, footer.
- No floating words: day/time/price strings ("Tues / Thurs", "5:00–6:30 PM", "$80 for 8 weeks"...) are wrapped in a
  `.nw` no-wrap span; links inside the membership list, the sched note, Open Gym and the Littles list never split across
  lines (the two membership links broke at phone width); short lists and notes get `text-wrap:pretty` plus a few
  non-breaking spaces where a single word still fell to its own line.
- Copy: membership list in Title Case to match the session headings; "Email us" cells now "Email Us"; hero line reworded
  from "Pathways... first touches" to plain language.
- Holiday closures from Tara (Nov 20–29, Dec 19–28, Dec 31–Jan 2) are on file, not on the site: owner wants them added
  after the first few weeks of practice.

## v2.40 — 2026-11-03 · Jamison Crowley photo
coaching-staff.html, assets/img/coaches/cut/coach-jamison-crowley.webp, scripts/gen_v7.js, scripts/photo-palette.json

- Vincent supplied a portrait for Jamison Crowley (Strength & Conditioning). Background removed, cropped to head and
  shoulders and saved 480 wide like the other cut-outs; his card shows the photo instead of the pixel-sprite placeholder,
  and the 16-bit view reads the photo too (`photo` set in the card data). The generator's REAL list and palette file carry
  the same entry so a rerun keeps him.

## v2.39 — 2026-11-02 · Break camps and youth training flyers
programs.html, index.html, assets/img/flyer-*.webp

- Zhu sent two "COBO Site Update - 11/2/2026" emails with flyers; Vincent approved both directly. The flyers are the newest
  source, so where they disagree with the site they win: Fall Break camp is **Nov 23–25, 9 AM–3 PM** (site said Nov 23–24, 9–4),
  Winter Break adds **Session 1, Dec 21–23**, both winter sessions run 9–3, and break camps are **ages 8–16, $240 full / $120 half**.
  Break camps now register through the forms.gle links in the emails instead of emailing admin@. Summer rows are unchanged.
- New `#youth-training` block under the membership box: Little Spikers 6–9 and Youth 10–14, **$295/month 2x a week, $150/month
  1x a week**, MYSPARK accepted, first week free, one GymDesk sign-up link for both. The membership box above still says
  "$150 club members / $295 open enrollment"; Vincent to confirm whether the flyer pricing replaces it.
- The training and winter flyers arrived as 3-second MP4s. The site shows each one's final frame as a WebP image (all text is in
  that frame), which avoids adding video files to the repo.
- Home popup gets a "Camps & Youth Training" table; key v235 → v239. The site-wide [RB] ticker was not touched (12 files).

## v2.38 — 2026-11-02 · Getsi Palomino

- teams.html: 16 Colorado - Brian roster shows "Getsi Palomino" (was "Getsemana Palomino"). Tara asked for "Getsi" by email on 11/01/26; she wrote "Getsemani", same player. Applied by hand because the email automation is not live yet.

## v2.37 — 2026-10-29 · Kimberlyn Krise, Aniah Henry
teams.html, coaching-staff.html

- Tara (reply in "COBO site update - 10/29/26", with screenshot): the 14 Colorado head coach is **Kimberlyn** Krise. The team
  name follows the coach, so it is now **14 Colorado - Kimberlyn**. Changed everywhere visitors see it (team heading, coach
  link, game picker, staff card, card pickers and data). Ids `t14-colorado-krise` and `coach-kimberly-krise` are unchanged
  so links, sprites and the photo file still resolve. `scripts/gen_v7.js` (old generator) still says Kimberly; fix it if it is ever rerun.
- Tara: **Aniah Henry** added to 17 National - Jawn; roster now 11. Her Tabitha Adams request (14 Colorado - Janci) was already live since v2.34.

## v2.36 — 2026-10-29 · Matthew Jeung spelling
teams.html, coaching-staff.html

- Tara's request (email "COBO Site Update - 10/29/26"): the 16 Colorado - Zhu assistant is **Matthew Jeung**, not "Matt Jueng".
  Fixed on the Teams roster line and everywhere the coaching-staff card shows the name (card title, screen-reader label,
  matchup pickers, card data). The card id `coach-matt-jueng` is unchanged on purpose: links, sprite sheets and saved
  matchups key off it, and visitors never see it.

## v2.35 — 2026-10-23 · 17 Colorado Middle back + site sweep
every page's announcement bar, index.html, girls-club.html, boys-club.html, club.html, programs.html,
parent-resources.html, schedule.html, scripts/ (build_v235.js, build_v235_sweep.js)

- 17 Colorado Middle is back on the recruiting lines (the owner has no confirmation it is filled, so it stays listed).
  "(1)" is tied to its label so it never wraps onto a line by itself on phones.
- The popup's "Littles Skills Development" is in Title Case like every other program name on the site.
- Sweep: since v2.15 the Tryouts page has said 2026–27 spots are by appointment and open gym is not a tryout, but
  five other places still said "try out at any Wed / Fri open gym" (Girls Club calendar, homepage club card,
  Programs RYL paragraph, Parent Resources FAQ and its search data, Schedule tryout table, and two Club FAQ answers).
  They now say private evaluation by appointment through admin@. The Schedule page's open-spot note listed
  August-era needs (17s/18s middles and pins, Regional 15s/16s); it now matches the banner.
- Broken links: Girls/Boys schedule buttons pointed at #GC-05/#BC-05, which had no id (they now do);
  the Club page's #add-on-training now points to #dev-training; Parent Resources' Facility Info button went to a
  404 (boomtownathletics.com/fieldhouseusa) and now opens the Facility Rules page.
- Checked and clean: 990 internal links and images, no browser errors or broken images on any of the 15 pages
  (the checker was confirmed to catch a planted error first). Known outside issue: www.coloradoaf.org (Parent
  Resources, financial aid) has an HTTPS certificate fault on its own end.

## v2.34 — 2026-10-23 · Roster adds + recruiting refresh
teams.html, index.html, every page's announcement bar, scripts/build_v234.js

- 12 Colorado - Makayla: Vivien Liebl joins (8 players); Darian Xiong is the assistant coach (no staff card yet, so unlinked).
- 14 Colorado - Janci: Tabitha Adams joins (8 players).
- Recruiting per owner: 13s are full and 17 Colorado Middle is dropped; open spots are now 12 Colorado (1, any position)
  and 16 Colorado Outside & Setter. The homepage popup adds that every other team has only practice player and
  developmental league spots, and that ages 6–11 can join Littles Skills developmental classes. Popup key bumped to
  v234 so returning visitors see the new spots.
- Nav and footer still say "Littles (Ages 6–9)"; the owner's note says 6–11. Left as is pending confirmation.

## v2.33 — 2026-10-23 · Battle Arena round 22
coaching-staff.html, assets/img/coaches/sprites32/guest-*.webp, scripts/ (gen_v7.js, balance-tune.json, guest-sheet-cut.py, build_v233.js)

- Frame cuts: a piece belongs to a frame only when its centre sits inside that row, so the feet of the row above and the
  heads of the row below no longer ride along; grey label text that does not touch the body is dropped.
- Special characters stand about a head taller than the coaches (68 px to the coaches' 58).
- Call-outs show the move name only (CHARGE!, SUPER DIG!, HARD SPIKE!), the defender's answer is DIG! or BLOCK!, and a
  critical says CRITICAL!; the box is smaller. Numbers stay in the log.
- K.O. pace: the killing blow skips the end-of-turn waits, the HP bar drains straight to zero, the K.O. splash holds
  0.9 s (was 1.3 s).
- Guest card portraits fill the frame (cover, centred on the head); the portrait crop is centred on the head blob
  (Akuma's no longer shows hair and shoulders).
- Claire Kwok and Kyn Van hit harder (tune picked from a candidate sweep) so both sit inside the band.

## v2.32 — 2026-10-23 · Battle Arena round 21
coaching-staff.html, assets/img/coaches/sprites32/guest-*.webp, scripts/ (gen_v7.js, battle-core.js, balance-tune.json, guest-sheet-cut.py, build_v232.js)

- Tsukishima uses the owner's high-detail sheet in 32-bit (and for his portrait and faces); the Canva sheet stays for 16-bit.
- Frame cuts: each frame is now the set of connected blobs that belong to it (touching its body, or centred in its half
  of the gap to a neighbour); anything else inside the rectangle is transparent. No more neighbour fragments, and effects
  attached to the body come through whole.
- Walking, running and dashing exits face the direction of travel (Saitama no longer walks out backwards).
- Energy: the opening cost cap from v2.31 is removed. Energy is reset to zero at the start of every fight; no carry-over
  between matches was found in the code.
- Lightning type (weak to Rock, resists Wind) for Goku, Goku Black, Gojo, Akuma, Scorpion, Yuji, Saitama and Tanjiro.
- Kits: middles' 2-cost shield is Attack Block (stops 30, hits back 10 when it stops a hit); trainers' big move is a
  4-cost 50 finisher. The field was retuned by the simulator.
- Kula visits once per device (after the third win), then the other specials take over the 3-5 fight cadence.
- Banners: a styled frame per character (ki, rosé, void, demon, hellfire, curse, hero, water, crow, king, moon, dragon)
  with its own accent, ground and overlay pattern; Kula gets a banner after his landing.
- Call-outs: positioned under the HUD, carry the numbers (CHARGE · +3, SUPER DIG · STOPS 35, DIG · STOPPED 35, BLOCK ·
  HITS BACK 10), pixel-font boxes in 16-bit and smooth display boxes in 32-bit; the duplicate canvas texts are gone.
- Sounds: one swing per element (fist, flame, chime, rumble, swish, whistle, splash, sparkle, zap, roar).
- Hero: "Choose your coach to battle in the Arena!" under the intro paragraph. Cards share one proportion at every width.

## v2.31 — 2026-10-23 · Battle Arena round 20
coaching-staff.html, assets/img/coaches/sprites32/ (guest-hinata / guest-kageyama 32-bit sheets, guest-*-faces.webp), scripts/ (gen_v7.js, battle-core.js, balance-tune.json, guest-sheet-cut.py, build_v231.js)

- Opening turns: a card's first turn allows 1-cost moves only, its second up to 2-cost, from the third anything. The
  first mover no longer lands a 2-cost swing before the other side can set a block. Fights run a little longer.
- Defence: Dig, Cover, Pancake, Setter Block, Platform Dig and the guests' minor shields stop 15 (was 10); Super Dig
  stops 35 (was 25); Big Block, Stuff Block, Roof and Wall Up stop 30 (was 25). Kula's scales leave at least 5 of every
  hit. The whole field was retuned by the simulator afterwards.
- Hinata and Kageyama: the owner's high-detail sheets drive 32-bit (and the cards' portraits); the Canva pixel sheets
  stay for 16-bit. The cutter now also lifts the four expression heads from every sheet (guest-<name>-faces.webp).
- Intro banner: after a special character's entrance a skewed black band a third of the ring tall slides in with one of
  their expressions at random, their name and their card line, then slides out. When a guest wins, the same band comes
  back with the happy face and WINS before they leave.
- Call-outs: every move is announced in a comic tag on the mover's side when it activates (HARD SPIKE!, SUPER DIG!,
  CHARGE!), and the defender's side answers on impact (DIG! -35, BLOCKED!, CRITICAL!, SCALES!).

## v2.30 — 2026-10-23 · Battle Arena round 19
coaching-staff.html, assets/img/coaches/sprites32/guest-*.webp, scripts/ (gen_v7.js, guest-sheet-cut.py, build_v230.js)

- Guest sheets: 26 cells of 300x260 (was 15 of 200x240). Each frame is cropped out to the midpoint of the gap to its
  neighbours and a little above and below the row, so slashes, beams and auras come through whole. New cells: two walk
  frames, three punch frames, the five frames of the special row, and a second run frame so running alternates two
  run poses instead of run / stand.
- Entrances and exits by character: Goku flashes in and out (Instant Transmission); Goku Black floats down on his aura
  and rises away; Gojo strolls in with his hands in his pockets and blinks out; Akuma drops from the sky and cracks the
  floor, then dashes off; Scorpion arrives and leaves in a burst of fire; Yuji and Tanjiro sprint in and skid; Hinata
  sprints in and jumps; Kageyama and Tsukishima walk. A guest who wins leaves before the Next Opponent screen.
- Saitama: walks in, throws practice punches, repeats them on his first two turns; on the third he winds up through the
  three wind-up frames with auras that animate and grow around him under flashes and wind; the screen becomes his
  portrait from the sheet; black; then the punch dashes in, the opponent flies off the court, a crater stays, and he
  walks out.

## v2.29 — 2026-10-23 · Battle Arena round 18
coaching-staff.html, assets/img/coaches/sprites32/guest-*.webp (new), scripts/ (gen_v7.js, guest-sheet-cut.py, build_v229.js)

- Guest sheets: the owner's character sheets for Akuma, Scorpion, Tanjiro, Goku, Yuji, Goku Black, Saitama (pixel + high
  detail) and Gojo (pixel + high detail) are cut by scripts/guest-sheet-cut.py into the game's 15-cell format (idle,
  run, crouch, air, strike, stance, hurt x3, jump x3, charge x3) plus a card portrait from the sheet's top-right head.
  Guests use the sheet in both 16-bit and 32-bit; the pixel-figure fallback remains only for a guest with no sheet
  (Hinata, Kageyama, Tsukishima until theirs arrive).
- Roster: Tanaka, Nishinoya, Daichi, Sugawara and Asahi removed; Tanjiro added (Water Breathing: Tenth Form 40,
  Hinokami Kagura 25, Total Concentration shield 15).
- Cadence: a special comes every 3-5 fights, counted on the device, and only after Kula's first visit; Saitama takes
  one of those slots about every 15 fights. Kula's own cadence is unchanged (third win, then every 5-7 wins).

## v2.28 — 2026-10-23 · Battle Arena round 17
coaching-staff.html, scripts/

- 32-bit loads a guest's drawn sheet by file name (assets/img/coaches/sprites32/guest-<name>-32.webp, 15 cells of
  200x240: ready, run, dig, set, spike, block, faint x3, dance x3, charge x3) the moment the file exists; until then the
  pixel figure stands in. No guest sheets have been supplied yet.
- 32-bit: the toddler rides in on Kula's back, is hidden once the fight starts, and comes back for the ending (runs off
  when Kula goes down, hops off to tap the body when Kula wins). 16-bit keeps him on the dragon throughout.

## v2.27 — 2026-10-23 · Battle Arena round 16
coaching-staff.html, assets/img/coaches/stages32/arena.webp, scripts/ (gen_v7.js, battle-core.js, balance-sim.js, balance-tune.json, build_v227.js)

- Guests: Goku, Goku Black (holo card), Gojo, Akuma, Scorpion, Yuji and the Karasuno eight (Hinata, Kageyama, Tsukishima,
  Tanaka, Nishinoya, Daichi, Sugawara, Asahi) are hidden cards that appear as the Away card about one fight in five
  (Random Matchup and Next Fight). Each carries three signature moves mapped onto the game's kit (Kamehameha 40,
  Hollow Purple 45 behind Infinity 30, Scorpion's spear drains energy, Hinata's quicks, Nishinoya's Rolling Thunder) and
  is balanced by the simulator alongside the staff. They use 16-bit figures in their own colours; 32-bit falls back to
  the same figure until drawn sheets arrive (file names sprites32/guest-<name>-32.webp).
- Saitama (about one fight in twenty): walks in, ignores the player's hits, stares for two turns, then the Serious
  Punch: screen flashes and wind streaks while he winds up, the whole screen becomes his face, then the punch sends the
  other fighter off the court and leaves a crater. He walks out and the next opponent comes; that fight does not count
  for the streak or the wins.
- Kula's chat box appears at once with his card line, in an RPG text box, and goes after a moment.
- Volleyballs: 18-panel balls (nine curved wedges each split by an arc). Liveries after the real balls: Molten Super
  Touch (white / red / green strips), Molten Flistatec (red and green fields split by white, flat dimpled surface),
  Flistatec NCAA (red / white / blue) and Boom Teal as a custom-colour Flistatec.
- Championship Arena: the logo runs as a ribbon of badges along the wall band instead of two black boxes.

## v2.26 — 2026-10-23 · Battle Arena round 15
coaching-staff.html, assets/img/coaches/stages32/, assets/img/coaches/sprites32/coach-janci-ige-32.webp, scripts/

- Net: the near post now stands on the near (right) edge of the net face, where the mesh ends. 32-bit draws shaded
  cylindrical posts, a finer mesh and a shadow under the top tape; 16-bit keeps the pixel version.
- Volleyball: a real three-panel swirl ball, 15 px pixel art in 16-bit and a smooth shaded ball in 32-bit, with a Ball
  picker beside Gym: Classic White, Molten Super Touch (red / white / green), Molten Flistatec Red, Molten Flistatec
  Blue (blue / yellow / white) and Boom Teal (teal / black / gold). The Card View ball gets proper seams.
- Stage logos: the floor decal sits centred on each drawing's own court (just above the players), not on the screen.
- Beach Night: the fence-cloth logos are gone (the sand decal stays); the drawing is scaled 1.13x from the top so the
  near sideline meets the game court and the sprites stand on the sand inside the lines.
- Janci Ige is derived from the Asian-variant curly-hair body with dark hair.
- 32-bit Kula already uses the owner's two drawn dragons (flying, standing); no change.

## v2.25 — 2026-10-23 · Battle Arena round 14
coaching-staff.html, scripts/ (gen_v7.js, build_v225.js)

- Net: one drawing shared by 16-bit and 32-bit, in perspective. The plane stands on the centre line and runs away from
  the viewer: a tall near post, a short far post, a slanted top tape, mesh lines that converge, a floor shadow and
  red-and-white antennas.
- Ball: the light trail is gone. After a hit lands, or after a dig / block sends it back, the ball bounces away from the
  defender in three shrinking hops, drifting up or down the court, then rolls off.
- Defence: the blue box is replaced by the card's element aura. 32-bit shows the drawn aura tinted to the element at
  lower alpha; 16-bit shows the pixel flicker in the element colour; Card View glows the card in its element tint.
- Sprites option removed from the 16-bit controls: photo sprites are gone from the court, photos stay on the cards.
- 16-bit Boomtown Fieldhouse: lower wall is plain black (no teal seams, no gold pinstripe), the baseboard trim is black,
  court lines are black, and the two logo banners are larger.

## v2.24 — 2026-10-22 · Battle Arena round 13
coaching-staff.html, assets/img/coaches/sprites32/ (8 template sheets, 27 coach sheets, 15 poses each), assets/img/coaches/fx32/ (aura, burst, spark, beam), assets/img/coaches/stages32/, scripts/

- 32-bit poses: faint (lose balance, kneel, collapse), victory dance (fist pump, jump, land) and charge-up (crouch, tense,
  shout) from the owner's wide sheets, for the four drawn coaches and their Asian-variant bodies; Hanfei Li, Zhu, Kyn Van,
  Brian Xu, Jawn Suzuki and Claire Kwok now derive from the variant bodies. K.O. plays the faint sequence; the winner
  loops the dance until the next matchup.
- 32-bit Charge: one drawn power-up aura (three frames, 70 ms apart) tinted to the card's element behind the crouch /
  tense / shout frames, about 1.7x the fighter's height, with the charge sound. The code-drawn flame is gone.
- 32-bit hits: an impact burst at the landing spot (bigger on a critical), a spark burst on a block or dig, and a light
  beam trailing the ball along its path.
- Kula: first visit at the third win, then again 5-7 wins later each time (random), remembered on the device.
- Stage logos stamped bigger and stronger (floor decal across the centre line, wall banners / fence cloths).
- Card flip is a 2-D squash instead of a 3-D rotation and the holo animation pauses while a card turns, so flipping no
  longer stutters on a page with 28 cards.

## v2.23 — 2026-10-22 · Battle Arena round 12
coaching-staff.html, assets/img/coaches/sprites32/ (27 sheets), assets/img/coaches/stages32/ (beach new; logos on all four), scripts/ (gen_v7.js, sheets32.json, balance-tune.json, build_v223.js)

- 32-Bit View now has a sheet for every coach. The four drawn bodies (Tara, Damon, Will, Sidney) are the templates; each
  other coach is a palette swap of the closest body (hair, skin and jersey recoloured to the photo or card palette, card
  number on the chest). They match the style but are not newly drawn figures.
- Beach Night 32-bit stage from the owner's drawing. All four stages carry the club logo as a floor decal across the
  centre line and on the wall banners / fence cloths, pixelated to match the render.
- 32-bit: the toddler stays off the dragon (16-bit keeps him); Charge shows a Dragon Ball style flame aura.
- Balance nudges: Kyn Van, Alicia Hall, Matt Jueng and Damon Sichler (director) moved toward 50% by single steps picked
  from a per-card candidate sweep.
- Sprites RPG / Photo: works on the live site; it silently falls back to RPG when the page is opened from a local file
  (the browser blocks reading photo pixels off a file:// canvas). No code change.

## v2.22 — 2026-10-22 · Battle Arena round 11
coaching-staff.html, assets/img/coaches/sprites32/ (new), assets/img/coaches/stages32/ (new), scripts/ (gen_v7.js, battle-core.js, balance-tune.json, build_v222.js)

- Games-played counter under the arena: "Thank you for playing!" with the global total from a public hit counter
  (abacus.jasoncameron.dev, key coloradoboom/battle-arena-games). If that service cannot be reached the line shows this
  device's own count and says so.
- Kula now arrives after every third win on the device (counted across visits), not three in a row. Losing to him moves
  straight on to a regular opponent.
- The dragon is 50% bigger and the toddler rides on his back. When Kula goes down the toddler runs off the court; when
  Kula wins he hops off and taps the body, as before.
- Energy is the "rally" model: +2 every turn, nobody opens with a bank, a block that stops a hit refunds its cost, Charge
  banks +3. The v2.21 model (+1 then +2, second mover opens on 2) stays in battle-core.js as MODELS.owner. Cards were
  retuned by balance-sim.js for the new model. The 10-turn mark is a soft average target now (cap 24 moves).
- 32-Bit View beside 16-Bit View: the hand-drawn stages (Championship Arena, Boomtown Fieldhouse, Retro Gym; Beach Night
  falls back to the pixel court scaled up) and the drawn sprite sheets for Tara, Damon, Will and Sidney (ready, run, dig,
  set, spike, block; the dig pose lies down for a K.O.). Other photographed coaches use their photo at double resolution;
  the rest keep their pixel figure. Kula uses the two drawn dragons (flying and standing). The engine keeps its 320x200
  logic and draws at 4x, so every effect, the HUD and the pad work unchanged. The simpler 16-bit-style sheets from the
  same batch are saved beside them (*-16.webp) but not wired up.

## v2.21 — 2026-10-22 · Battle Arena round 10
coaching-staff.html, assets/img/coaches/cut/ (coach-kyn-van.webp, coach-makayla-clemons.webp new; coach-jae-spain.webp re-cut), scripts/ (gen_v7.js, battle-core.js, balance-sim.js, balance-tune.json, photo-palette.json)

- Photos: Kyn Van and Makayla Clemons join the 11 real-photo cards (Makayla's grey CU tee is recoloured to a black
  Colorado Boom tee with the club logo); Jae's cut no longer shows a stranger's arm.
- Card backs: the club logo (gold ball, teal shards) on a teal field inside the gold frame with corner brackets.
- Energy (owner's model): +1 on a card's first turn, +2 every turn after; the second mover opens with 2 banked;
  Charge banks +2; cap 6. Fights end in 10 moves on average and never run past 10 turns each (HP left decides).
- Kits by position so each plays differently: outsides swing 35/20 plus a tip that goes over a block; right sides hit
  40/25 on 65-75 HP; setters drain an energy with the 2-cost and carry a cheap block; middles wall up (stops 25) and
  hit 40; liberos tank 90-100 HP behind Super Dig; DS never need to charge (25 / tip 15 / dig 10); trainers heal 15;
  directors drain with Yellow Card (Tara, was Lineup Card) and Benched (Damon, was Gym Booking).
- Balance: scripts/balance-sim.js round-robins every card with the in-game AI (shared scripts/battle-core.js) and
  nudges HP / top-move power into balance-tune.json until every card wins 48.5-51.5% and the directors 52%.
- Kula: after three wins in a row the lights go out, lightning flashes, a dragon flies in and lands ("YOU FACE ME
  NOW MORTAL!"). Scales take 10 off every hit, GigaSpike 35, Headbutt drains all energy, Kong Block stops a whole
  turn, each with its own sound. Beat him: he flies up, drops, cracks the court and twitches under YOU WIN!. Lose:
  he dances and a toddler hops off his back to tap your body.
- Controls: You Play in 16-Bit RPG view is the default; Auto / You Play can be switched mid-fight (takes effect at
  the next move); the pad shows your energy; FIGHT! sits in the middle of the ring; Home / Away replace Left / Right
  corner; Boomdex (Directory) button beside Battle Now; short win and lose melodies.
- 16-bit: sprites take hair and skin from the photo where there is one; spikes travel downward and land up or down
  the court away from the defender; a dig is taken from the floor at the landing spot (a block still goes up at the
  net); Charge flares a Dragon Ball aura (court and card); damage text clamps inside the canvas.
- Mobile: cards sit side by side in Card View so the whole fight is on screen; pops, bursts and labels shrink to fit.

## v2.20 — 2026-10-22 · Battle Arena round 9
coaching-staff.html

- Outsides, right sides and setters trade their 2-cost swing for a minor 1-cost shield (Dig / Block / Setter Block
  and variants, stops 10), so every position can defend.
- Fight end: a Street-Fighter style K.O. splash over the ring, then the winner's name, the win streak and a centred
  Next Opponent button in both Auto Play and You Play. The streak counts the champion's run (your card's run in
  You Play) and resets when it loses or you pick a different card.
- 16-bit: a scoring ball lands on the floor in front of the defender instead of hitting them (a blocked ball still
  meets the hands at the net). The control pad has bigger move labels, smaller Y/X/A/B buttons, a solid backdrop
  and an Auto button that hands the rest of the fight to the AI.
- Fit fixes: the HUD HP bar is shorter so 120/120 never overlaps it; card names shrink to fit the header; the
  weakness line wraps instead of truncating; the K.O. card drops and shrinks instead of rotating (Chrome clipped
  the rotated card's edge in the left corner).
- Card backs: every card has a RYL "COLORADO BOOM!" back on black pinstripe with a gold frame. Tap or click a card
  (or press Enter on it) to flip it; arena cards flip in from the back when a matchup is set.

## v2.19 — 2026-10-22 · Battle Arena round 8
coaching-staff.html

- Hero: eyebrow reads "Colorado Boom" and the intro is standard coaching-staff copy (the element explainer is gone).
- Moves: each position draws its three move names from a pool, so no two cards share a set; Tara and Damon's
  director cards have different moves and flavor lines. Every 1-cost attack is now 10 (directors 15) so fights
  move faster. Middles hit 35 and carry 70-80 HP; liberos and DS carry 110-120 HP; outsides, right sides,
  setters and trainers sit at 90-100; directors 120-140. Super Dig (liberos, DS) and Big Block (middles) are
  2-cost shields that stop 25.
- Energy: the per-turn gain is 1, 2, then 3 a round; the hold button is now Charge and banks +3.
- You Play: pick a move by tapping it on your own card (Charge sits bottom-left in the portrait); in 16-Bit View a
  four-button pad (Y / X / A / B) with the move names sits beside the court, under it on phones.
- Sprites: black eyes, a winning dance after a K.O., and the right-side sprite keeps its orientation (only the
  side-facing run and spike frames mirror). Type icons get a white ring; energy dots and the BLOCKS label are
  brighter.

## v2.18 — 2026-10-22 · Battle Arena round 7
coaching-staff.html, assets/img/coaches/ryl-logo.webp (boom-logo.png removed)

- Blocks now trigger when the opponent attacks: Block / Dig / Timeout is armed on your turn, and when the next
  ball comes over the defender goes up at the net and the hit is negated up to the block value (a clean block
  stops it entirely; a bigger swing gets the remainder through).
- Every attack and block value is a multiple of 5 (1-cost 5/10, directors 10/15; 2-cost 15-25; 3-cost 25-35;
  blocks 10/15/20); damage after type and weakness multipliers rounds to the nearest 5, minimum 5.
- HP normalised: coaches 80-100 (+10 for head coaches), directors 120-140.
- The RYL comic-burst "COLORADO BOOM!" logo (from the black-shirt artwork) sits faded behind the card ring and
  hangs as two banners on the Boomtown Fieldhouse back wall, which is redesigned (teal upper wall, windows,
  black padded mats, gold pinstripe). The 16-bit court is now 320x200 so the banners clear the HP panels.
- Hit effects: starburst on the struck card, pixel sparks and a shock ring on the court, stronger flash and shake
  on a critical; new sounds for whistle, critical, thud, block, clean block, crowd.
- You Play mode next to Auto Play: you pick the left card's move each turn (or hold energy) and the AI plays the
  right; Next Fight keeps your card in against a new opponent. On phones the move bar is fixed to the bottom.
- Battle Now button in the hero jumps to the arena and draws a random matchup; the title is white on black.

## v2.17 — 2026-10-22 · Coaching Staff as trading cards + Battle Arena
coaching-staff.html

- The staff page is now the trading-card design the owner chose (demo 7): every coach is a card whose frame is
  their position's element, with HP, three moves, a weakness line and a set number; director cards are holo.
- Real photos (background removed, upscaled) for 11 coaches; the other 16 show a generated pixel sprite in a
  COBO jersey (black / teal / white) carrying the card number until their photo arrives.
- Boomdex finder (by team, by name, jump to the arena) floats bottom-left; the site's back-to-top stays right.
- Battle Arena: pick two cards or draw at random, Fight, Next Fight keeps the champion in. Card View shows a
  volleyball flying between the cards; 16-Bit View swaps the cards for a pixel court (photo or RPG sprites,
  four gyms) and keeps the HP / energy screen. Energy: 1 in round 1, 2 in round 2, 3 in round 3; 1-cost moves
  top out at 10 (directors 15), 2-cost ~20, 3-cost ~30; Block / Dig / Timeout are 1-cost shields.
- Fonts Bebas Neue (display) and Press Start 2P (pixel UI) added to this page only. Page CSS is scoped to #tc.
- Source of truth is scratchpad gen_v7.js + build_v217.js (session e5324c8c); edit there and rebuild.

## v2.16 — 2026-10-22 · Tryouts wording
tryouts.html

- "2027–28 Season Tryouts Will Be Announced April 2027" (was "Announced", which read as past tense).

## v2.15 — 2026-10-22 · Littles live, Colorado Boom Camps, tryouts by appointment
All 15 pages

- **Littles** (Little Spikers, ages 6–9, Tues/Thurs 5:00–6:30 PM) is now a session inside the Skills Training
  Membership on Programs: new #s-littles write-up, a "Membership by Age Group" block at #littles, and nav/footer
  links renamed from "Littles (Coming Soon)" to "Littles (Ages 6–9)".
- **Colorado Boom Camps** replace the Nike camp block on Programs: Nov 23–24 and Dec 28–30, 2026; Jun 14–17,
  Jul 5–8 and Jul 19–22, 2027; 9 AM–4 PM, two groups (13 & under, 14–18), register by email. Rows self-retire.
  No Nike branding on this site (owner: Nike is advertised through Boomtown).
- **Tryouts page**: 2027–28 tryouts will be announced April 2027; 2026–27 roster spots are by private evaluation,
  email admin@ for an appointment. Expired Oct 11 table and event schema removed; open gym no longer "doubles as a
  tryout". Every "Try Out" button site-wide now emails admin@ (was tt@).
- **Parent Meeting** row in the ticker and popup renamed "Parent Meeting, Team Meet & Greet & Team Bonding".
- **Photo library**: 6 Instagram poster frames saved under assets/img/library/ with an index.

## v2.14 — 2026-10-21 · Ticker matches the popup; gold bar recruits; Kula removed
All 15 pages

- **Black ticker** (both lists on all 14 pages) now carries the same events as the popup: Pre-Season Club
  Training (Oct 26–30), Parent Meeting (Oct 28), Club Halloween Dance Party & Drop-In (Oct 30,
  7:30–11 PM), First Practice, Picture Day & Team Bonding (Jan 15). Expired Fall Break / CCU rows gone.
- **Gold bar** on all 15 pages (legal.html by hand) switched from "Practice Begins Nov 2" (now in the
  ticker) to recruitment: "Now Recruiting: 17 Colorado Middle • 16 Colorado Pin • 12s & 13s Any
  Position" with an **Email to Try Out** button (mailto admin@). Owner: "the gold keep that for the
  recruitment for now".
- **Kula Tanuvasa** card removed from Coaching Staff (owner).

## v2.13 — 2026-10-21 · Popup: open spots strip + new events
`index.html`

- **Open spots** moved from a table to one compact cream strip under the header: 17 Colorado Middle,
  16 Colorado Pin, 12s Any (2), 13s Any (1), email admin@.
- **Events:** Optional Pre-Season Club Training **Mon–Fri Oct 26–30, 5–7 PM** (owner wrote "M-F Oct 28 –
  Nov 1"; Oct 28 is a Wednesday and Nov 1 a Sunday, so the Mon–Fri week before practice is used);
  Parent Meeting Wed Oct 28 5:30–8:30 PM (was "Meet and Greet"); Club Halloween Dance Party & Drop-In
  Fri Oct 30 7:30–11 PM; Picture Day & Team Bonding Fri Jan 15 5:15 PM (retires Jan 16). Expired Fall
  Break and CCU rows deleted. Popup key v205 → v213.
- Not touched: the site-wide black ticker still shows the older event wording.

## v2.12 — 2026-10-21 · Elleni Clinton

- **16 Colorado - Brian:** Elleni Clinton added (owner); 9 players. Not on either roster sheet yet.

## v2.11 — 2026-10-20 · Mariella Nuno confirmed

- **16 Colorado - Brian:** Mariella Nuno added (owner); 8 players. She had been held back as "P" (pending).

## v2.10 — 2026-10-20 · 16 Colorado - Brian practice days

- **16 Colorado - Brian** practices **Tue, Thu & Fri, 5:15–7:30 PM** (owner). It was listed as Mon, Wed & Fri.

## v2.09 — 2026-10-20 · Coach updates from Tara; 14 Colorado - Janci
`teams.html`, `coaching-staff.html`

- **14 Colorado - Kula → 14 Colorado - Janci**: Head Coach **Janci Ige**, Assistant **Dax Martin**.
  **Alana Evans** added (7 players). Tournament schedule copied from 14 Colorado - Rob (Tara: same
  schedule); practice days already matched (Tue, Thu & Fri). Anchor `#t14-kula` → `#t14-colorado-janci`.
- **Assistants:** 15 Regional - Adam: Loratia removed. 16 Colorado - Zhu: **Matt Jueng** (was Ryan).
  13 Colorado - Zhu: **Megan Daugherty** (was Makayla Clemons). 15 National - Sidney: **Hanfei Li**
  (was misspelled "Haifen"). 17 National - Jawn: **Brian Xu** (was Matt).
- **Coaching Staff:** Kula Tanuvasa's card stays but no longer lists a team (role line "Coach").
  Makayla Clemons is Head Coach of 12 Colorado only. New coaches have no staff cards yet, so their
  names are unlinked.

## v2.08 — 2026-10-18 · Pippa Flyr confirmed

- **15 National - Sidney:** Pippa Flyr confirmed (owner) and added; 10 players. She had been held back as
  "P" (pending). Spelled Flyr per both roster sheets and the family emails.

## v2.07 — 2026-10-16 · Dax removed

- **14 Colorado - Rob:** assistant Dax removed for now (owner). The coach line is Rob Oschner only.

## v2.06 — 2026-10-15 · Ashlyn Whelchel

- **Ashlynn Welcher → Ashlyn Whelchel** (owner), 15 Colorado - Jae. Both sheets had "Ashlynn Welcher";
  the family's contact matched Whelchel.

## v2.05 — 2026-10-15 · Harley Ray; 13s and 14s spots filled

- **Harley Rey → Harley Ray** (owner), 16 Colorado - Zhu.
- Popup **Open Roster Spots**: 13 Colorado and 14 Colorado rows removed (owner). 12, 16 and 17
  Colorado remain. Popup key v203 → v205.

## v2.04 — 2026-10-15 · "Try Out" buttons; gold-bar button centered; roster fixes

- Every tryout button (header on all pages + 10 in-page) now reads **Try Out**; it still emails Tara
  (owner: no registration form, but the label should say Try Out).
- Gold bar: **See Team Rosters** moved onto its own line under the headline and note, centered
  (`.ann-cta`, margin-top 12px).
- **Makenna Terry released** (owner): removed from 16 Colorado - Brian, now 7 players.
- **Becket → Beckett Hudson** (owner; both sheets spell it Becket).

## v2.03 — 2026-10-15 · Meet and Greet location

- Parent & Player Meet and Greet is at **Boomtown Fieldhouse** (owner). Ticker (both lists) + popup row; popup key v202 → v203.

## v2.02 — 2026-10-15 · Parent & Player Meet and Greet added
All pages with the events ticker + `index.html` popup

- **Parent & Player Meet and Greet, Wed Oct 28, 5:30–8:30 PM** (Tara's Oct 1 parent email; owner confirmed
  it is still on) added to the black ticker (both lists) and the popup. Retires itself after Oct 28.
  No location is published because the email doesn't give one. Popup key v201 → v202.

## v2.01 — 2026-10-15 · Team Bonding game corrected; tryout registration buttons become "Email Tara"
All 15 pages

- **Team Bonding is CCU vs. MSU Denver (Metro State) volleyball, Fri Oct 16, 6:00 PM, arrive by
  5:30, $10**, per Tara's Oct 1 parent email; the CCU athletics schedule places it at the CCU Event
  Center, Lakewood. It was posted as "Regis vs. CCU": no CCU-Regis match exists that weekend in
  volleyball, soccer or basketball (checked both schools' 2026 schedules). Ticker item and popup row
  now retire themselves after Oct 16. Tara's Venmo/Zelle details are NOT published; families email her.
- **No more tryout registration** (owner): the header "Tryout Now!" button on every page is now a
  plain **Email Tara** button (shine effect removed), and every "Register for Tryouts" button,
  including the three that opened the Google Form on tryouts.html/schedule.html, is now
  **Email Tara to Join** (mailto tt@, subject "Joining Colorado Boom"). The home "3 ways" copy says
  "email Tara about joining a team". The form itself is untouched. Popup key v200 → v201.

## v2.00 — 2026-10-15 · Banners repurposed site-wide; coaches per the Colorado Boom Schedule sheet; popup refresh
All 15 pages + `assets/css/styles.css`

- **Coach source of truth is now Tara's "Colorado Boom Schedule" sheet, Roster tab** (owner: the
  "Team roster" sheet's coach rows are wrong). Applied: 14 Colorado - Rob = **Rob Oschner**, asst
  **Dax**; 15 National - Sidney + asst **Haifen**; 15 Regional - Adam = **Adam Ray**, asst
  **Loratia**; 16 Colorado - Zhu asst **Ryan** (was Makayla); 17 National asst **Matt** (was Randy
  Vang). Staff cards updated to match (Makayla: 12 Colorado head, 13 Colorado assistant; Randy: 16
  National only). New names have no staff cards yet, so they are unlinked. The sheet lists the third
  14 Colorado team as OPEN; the owner assigned it to Kula, so 14 Colorado - Kula stays.
- **Site-wide banners** (owner: remove the old ones, keep the templates):
  - **Gold [ANN]:** "All Teams: Practice Begins the Week of November 2" + See Team Rosters.
    `legal.html`'s own one-line gold bar says the same.
  - **Black [RB]:** now a **scrolling club-events ticker**: Fall Break Skills Camp (retires after
    Oct 16), Team Bonding: Regis vs. CCU (no date given, so no gate), Halloween Party (retires
    after Oct 30), First Practice. Two identical lists slide left for a seamless loop; the copy is
    `aria-hidden` with `tabindex=-1` links. Hover/focus pauses it; reduced-motion users get a
    static, wrapped list. CSS lives in styles.css and is duplicated into `legal.html` (it has its
    own `<style>`). **To edit: change both lists the same way.**
  - **Cream [OCSR]:** hidden with the `hidden` attribute; the markup stays as the template.
- **Popup** (key v199 → v200): Instagram follow line at the top (replaces the venue line); Fall
  Break Skills Camp Wed–Fri Oct 14–16, 5–7 PM, RSVP in the member portal; open spots by team and
  position (12 & 13 Colorado any position, 14 Colorado hitter or setter, 16 Colorado outside hitter,
  17 Colorado middle); RMR OCS "add player" link for tryout sign-up; Title Case on every row label.
- Checked in phone emulation (390px): popup 11–379px, no sideways scroll, ticker animating, OCS
  bar `display:none`.

## v1.99 — 2026-10-15 · Coach changes, Mel out, RYL positions removed, popup becomes a club update
`teams.html`, `coaching-staff.html`, `ryl-teams.html`, `index.html`

- **Coaches** (owner, using Tara's roster sheet titles): **12 Colorado - Makayla** (Makayla Clemons,
  was Kula). The new 14s team is **14 Colorado - Kula** with a Colorado level tile (was "14 Kula
  Tanuvasa", no level). **Mel Erly is no longer coaching**, so her club team is now **14 Colorado - Rob**
  (per the sheet; the coach line stays unlinked until Rob has a last name and a staff card, the same
  as 15 Regional - Adam). Anchor `#t14-colorado-erly` is now `#t14-colorado-rob`.
  The sheet's "Team Management" rows were **not** used: most tabs carry the template's Damon/Tara
  placeholder rows with `email@email.com`, and the two real-looking ones contradict the site
  (13C lists Makayla as head and Zhu as assistant; 14 C1 lists Rudy Garcia as head and "Kimberly Kirk"
  as assistant). Both are flagged to the owner rather than flipped.
- **Coaching Staff:** Mel's card removed (the photo file `coach-mel-erly.jpg` is still in assets,
  unused). Makayla moves from Assistant Coaches to Coaches: "Head Coach · 12 Colorado / Assistant
  Coach · 13 Colorado · 16 Colorado". Kula's card lists 14 Colorado only.
- **RYL Teams:** positions removed from all 39 roster tiles (owner: same rule as club rosters).
  RYL 14 Colorado had Mel as coach; with no replacement named, the coach line is removed and the
  team shows as "14 Colorado" (anchor unchanged).
- **Aubrey Pintoric → Pintaric** (owner). "Addison Clemts" confirmed correct.
- **Popup** rewritten as a club update (key `cobo-popup-v194` → `v199`): tryouts are over;
  private evaluations by email to admin@. **For Club Members:** Fall Break Skills Training Wed–Fri
  5–7 PM, free for members (`data-show-until="2026-10-16"`); Regis vs. CCU team-bonding game,
  $10, email Tara (no date given, so no gate; remove by hand once it has happened); Halloween
  Party Fri Oct 30, RSVP in the member portal (gated to Oct 30); first practice the week of Nov 2;
  uniform fitting by email. **Open Roster Spots:** 12s ×2, 13s ×1, 14s ×1, 16 Colorado ×1 outside
  hitter, 17 Colorado ×1 middle. The tryout table, OCS steps and Register buttons are gone.
  Checked in phone emulation at 390px: the popup fits, and the page doesn't scroll sideways.
- **History:** the two v1.98 commits were squashed into one (59c5dc5) and force-pushed, because the
  first commit's CHANGELOG quoted parts of parent email addresses in this public repo.

## v1.98 — 2026-10-14 · All 16 rosters live, names only; new team 14 Kula Tanuvasa
`teams.html`, `coaching-staff.html`

- **Source:** Tara Tucker's "Team roster" sheet (2026-10-14, also sent as a PDF) for players; the
  website for coaches (owner: "I have the most up to date coach list there"). The sheet's
  Schedule tab is an empty template, so no coach changed. The sheet's tab titles disagree with
  the site on two teams — "12 Colorado Makayla" (site: 12 Colorado - Kula) and "14 Colorado Rob"
  (site: 14 Colorado - Mel); the site names were kept and the rosters mapped by tab (12C, 14C2).
- **Positions removed from every club roster tile** (Tara: "please don't put player positions,
  just player names"). The `.ppos` CSS stays so restoring is a data change. `ryl-teams.html` still
  shows positions — not touched; owner to say whether the rule covers RYL too.
- **NEW team 14 Kula Tanuvasa** (Tara's name for it, verbatim), head coach Kula Tanuvasa, Tue, Thu
  & Fri 5:15–7:30 PM, schedule "posted soon". Roster: Brooke Hazen, Essomanda Djafalo, Lillian
  Casey, Madison Thomas, Rebecca Tesfanew, plus **Charlotte Lovejoy moved from 14 Colorado - Mel**
  (Tara, 10:12 PM). No level tile: Tara gave no level; an empty grid cell keeps the columns aligned.
  Jump nav is now 8 + 8 (15 Colorado - Jae moved to row 2); ItemList 16 teams; Kula's staff card
  links both teams.
- **Pending ("P") players are held back** from the public page until they accept (3 players, one
  each on 15 National - Sidney, 16 Colorado - Brian, 17 National - Jawn). They are in the parent
  contacts sheet with status P. Adding one is a single tile.
- **Spellings:** the sheet's own spellings are used, except two earlier owner decisions kept —
  **Elliana Foster** (sheet: Ellian, v1.83) and **Jola Okunande** (sheet: Okunado, v1.95; the parent contact
  details suggest Okunado may be right). Lowercase fixed: Anaiah Quarcoo, Nico
  Moores. Left as given but worth a check: Juliet *Montanero* (same family contact as Maisie
  Montanaro), Addison *Clemts*, Aubrey *Pintoric* (contact suggests Pintaric), Ashlynn *Welcher*
  (contact suggests Whelchel), Denver *Albarrab*.
- **Removed:** Alexandra Lee from 14 Colorado - Mel (not on the new sheet). A sheet row on 12C with
  contact details and no player name is not published.

## v1.97 — 2026-10-06 · Club page restructure; Advanced Club Training Tues/Thurs 5–7 PM
`club.html`, `programs.html`, `schedule.html`, `tryouts.html`

- **Section order on `club.html`** (owner): Season Schedules now sits directly above Advanced Club
  Training; the RYL section now sits between the 11U–14U and 15U–18U fee sections. Backgrounds still
  alternate (teal → cream → white → dark → cream → teal → white → cream → white).
- **15U–18U is now "Team Levels & Fees"**, matching the 11U–14U section: every card carries a
  **Total Fee** line (Regional $4,500 · Colorado $5,500 · National $6,000) and the fee table sits
  directly under the cards. The table was *moved* from the old "2026–27 Club Fees: 15U–18U" section
  rather than copied, so there is still one source per number. That lower section is now
  **"Deposits, Payments & Conditional Fees"** (`id="fees"` kept; nothing links to it today).
- **Both fee tables:** header "Component" → **"Features"**. A 28px gap now separates each level grid
  from its table (`.level-grid + .tbl-wrap`). The 14U cards' inline-styled Total Fee `<p>`s became a
  shared `.level-body .total` class so both sections render identically.
- **Advanced Club Training: Tues / Thurs · 5:00–7:00 PM**, no coach named ("remove Damon's name for
  now"), "open gyms included" removed from both lines. The Nov-1 pause gates (`data-show-until` /
  `data-show-from`) and `[KEEP]` comments are gone on all four pages that carried the block; the
  "Try a Free Week" CTA shows now. *Assumption:* the new time matches the training already running,
  so the listing is live rather than "returns in November" — the owner did not say either way.
  `programs.html` anchor `#s-damon` → `#s-club`.
- **SEO (`club.html`):** title "Club Information | …" → "Club Fees, Team Levels & Schedule 2026–27 |
  Colorado Boom Volleyball Club"; meta/og/twitter description now names the fee range, the three
  levels, practice schedule, RYL and Aurora; h1 → "Club Information: Team Levels, Fees & Schedule".
  Canonical, breadcrumbs, alt text and geo tags were already in order. No FAQPage schema added:
  Google stopped showing FAQ rich results for non-government/health sites in Aug 2023.
- Script: `scripts/v197_edit.py`.

---

## v1.96 — 2026-10-06 · 16 Zhu Friendship 1; 15 Regional now Adam's team
`teams.html`, `coaching-staff.html`

- **16 Colorado - Zhu:** "Jan 3 · Friendship Tournament 2" → "Dec 13 · Friendship Tournament 1",
  moved to the top row so the table stays in date order.
- **15 Regional - Brian → 15 Regional - Adam** (team title, jump nav, coach line); practice days
  Tue/Thu/Fri → **Mon, Wed & Fri**, same 5:15–7:30 PM window. Adam has no staff card yet and his last
  name is unknown, so the coach line reads "Head Coach: Adam" without a link. Brian Peterson's card
  now lists 16 Colorado only.
- Owner: leave 14 Colorado - Mel as is (Michon Robinson question closed; 11 players stays).
- Script: `scripts/v196_edit.py`.

---

## v1.95 — 2026-10-06 · 12 Colorado schedule; roster edits
`teams.html`

- **12 Colorado - Kula schedule posted** (was "posted soon"), 11 events Jan 3 – May 2, names spelled
  out like the other teams ("Classsic" typo → RMR Classic; EOYR → RMR End of Year Regionals;
  Hype Nation Rumble gets "(Casper WY)").
- **14 Colorado - Kimberly** + Sivan Goldstein; the owner gave no position, so her tile shows the
  name only until one is supplied. *Follow-up (v1.95.1): owner confirmed Setter; tile now sits
  beside Carol Ndifor, the other setter.* **14 Colorado - Mel** + Averly Salem, Right Side (the position
  she already carries on `ryl-teams.html`). Both cards now read 11 players.
- **16 National - Damon:** Jola Okunado → Okunande; Autum → Autumn Caldwell.
- Owner also asked to remove **Michon Robinson** from 14 Mel. That name appears nowhere on the site,
  so nothing was removed; asked the owner which player was meant.
- Script: `scripts/v195_edit.py`.

---

## v1.94 — 2026-09-26 · Uniform fitting: email tt@coloradoboom.com to schedule
14 shared-header pages (`legal.html` never mentioned the fitting)

- Owner: "Update uniform fitting, please send email to tt@coloradoboom.com to schedule fitting."
  Every "postponed — date TBA" reference now tells families to email **tt@coloradoboom.com** to
  book a fitting: the `[ANN]` note on 14 pages, the home popup table row + bullet, the tryouts
  sched-note, `schedule.html`'s 2026 Tryouts table, `girls-club.html`'s season timeline.
- The banner note is **plain text**, not a link: `.announcement a` styles every link in the banner
  as a black button, so a mailto there would read as a second CTA beside "Register Now!". The
  popup and page tables carry real `mailto:` links.
- Popup key bumped `cobo-popup-v193` → `cobo-popup-v194` (v1.88 precedent: fitting info changed,
  returning visitors who dismissed the popup should see how to book).
- Script: `scripts/v194_edit.py` (anchored swaps, refuses a second run).

---

## v1.93 — 2026-09-21 · Tryouts moved to Sun Oct 11, 2:00–3:00 PM
15 pages (all 14 shared-header pages + `legal.html`)

- Owner: "remove tryout dates, add Oct 11, 2–3 PM." Sept 20 had passed (its gates hid it on Sept 21),
  so its spans and rows are reused for the new date rather than left as dead markup:
  `data-show-until` → `2026-10-11` (38 places), the open-gym twins `data-show-from` → `2026-10-12`
  (4 places), and the text Sept 20 → Oct 11, 1:00–2:00 → 2:00–3:00 PM everywhere the tryout appears:
  the `[ANN]` banner + note on 14 pages, the home popup table and bullet, the home Club card, the
  tryouts callout / table / cross-reference, `club.html`'s practice note, `girls-club.html`'s season
  timeline, `programs.html`'s RYL paragraph, `schedule.html`'s 2026 Tryouts table, `legal.html`'s
  banner. The page copy says only the date and time; no court number, per the standing rule.
- The popup title and the tryouts callout said "September"; now "October". **Popup key bumped**
  `cobo-popup-v187` → `cobo-popup-v193` so returning visitors see the new date (v1.91 deliberately
  did not bump because no date was added; this release adds one).
- `tryouts.html` SportsEvent JSON-LD → 2026-10-11 14:00–15:00 `-06:00` (still MDT; DST ends Nov 1).
- **Not touched:** the five "Sun, Sept 20 · RYL #1" rows on `ryl-teams.html` are RMR tournament
  dates, not tryouts. The tryout Google Form (`forms.gle/2fEhY72d9GdU5Q8H7`) is outside the repo;
  Oct 11 has to be added to its date options by whoever owns the form (HANDOFF §5 item 6).
- `legal.html` has no date engine: hand-edit again after Oct 11 (HANDOFF §5).
- Method: `scripts/v193_edit.py` — every anchor asserted to match exactly once, a file with any miss
  left untouched, post-conditions reject any surviving `2026-09-20` / `2026-09-21` / `1:00–2:00 PM`
  / "September" heading; then an untruncated sweep for `Sept 20` outside BUILD comments (expected
  and found: only the five RYL rows). A second run of the script refuses on every file.

---

## v1.92 — 2026-09-16 · Search Console triage: `/api/` blocked from crawlers
`robots.txt` only — no page changed, so no BUILD stamp moved

- Owner forwarded three Search Console "not indexed" reasons. Two are the site working as designed
  and need nothing. **Page with redirect** lists `http://coloradoboom.com/`, `http://www.…` and
  `https://www.…`; all three 301 to `https://coloradoboom.com/`, which is the indexed page, so the
  variants are correctly *not* indexed (Google files every redirecting URL here). **Alternate page
  with proper canonical tag** is the same story for `/index.html`: it serves 200 with canonical → `/`,
  so Google keeps `/` and lists `/index.html` as its alternate. Every page's canonical is
  self-referencing and matches `sitemap.xml` — checked in the tree and against the live site.
- The one hygiene item: **Crawled – currently not indexed** for `coloradoboom.com/api/ig`. Google
  found the URL inside the home page's inline `fetch()` and crawled 20 KB of Behold JSON. Harmless
  (Google declined to index it), but an API endpoint should never be a search candidate.
  `robots.txt` now carries `Disallow: /api/`. Browser fetches are unaffected — robots rules bind
  crawlers only — so the Instagram grid still renders. Expect the report to move to "Blocked by
  robots.txt", which is the right bucket. Side effect accepted: Google's own render of the home
  page will show the `[HM-06]` fallback line instead of the six thumbnails; the thumbnails are
  Instagram-hosted and were never indexable content of this site.
- The cleaner signal — `X-Robots-Tag: noindex` on the Worker's response — needs the Cloudflare
  dashboard. The Cloudflare token in the dev environment is scoped to the Boomtown platform Worker
  and can neither list this account's Workers nor see the `coloradoboom.com` zone. Listed in
  HANDOFF §5 as an open dashboard item.
- Method: `curl` of each variant's status and redirect target; `grep` of every `rel="canonical"`
  in the tree against `sitemap.xml`; the live `/api/ig` headers (200, `application/json`,
  `Server: cloudflare`, no `X-Robots-Tag`).

---

## v1.91 — 2026-09-15 · Sept 13 tryout retired; Sept 20 self-retires; expired Aug 31 membership clause
15 pages (all 14 shared-header pages + `legal.html`)

- **Sept 13 has passed** (today is Tue Sept 15), so it is removed everywhere it was hard-coded: the
  `[ANN]` banner and its note on 14 pages, `legal.html`'s own banner, the home popup table and bullet,
  the home Club card, `girls-club.html`'s season timeline, `programs.html`'s RYL paragraph,
  `club.html`'s `[CL-03]` practice note, `schedule.html`'s 2026 Tryouts table, and three spots on
  `tryouts.html`. The already-hidden Aug 31 rows (gated since v1.69) are deleted outright — a passed
  gate is dead markup.
- **Sept 20 is the last remaining date and is now date-gated** (`data-show-until="2026-09-20"`,
  38 places) so it disappears on its own the morning of Sept 21 — no push needed, the same mechanism
  that retired Aug 31. Where a sentence would be left as a fragment, a `data-show-from="2026-09-21"`
  twin takes over ("…continue at any Wed / Fri open gym"); the popup and tryouts tables get an
  "Any Wed / Fri open gym · 5:30–7:00 PM" row that appears the same day, so neither table is ever
  empty.
- **`legal.html` has no date engine** (it does not load `main.js`), so it carries a plain
  "Tryouts Sept 20" and **must be hand-edited after Sept 20** — the prior session handled Sept 13 & 20
  there the same way. Listed in HANDOFF §5.
- **The RMR OCS bar's "returning 25–26 members are covered through Aug 31" expired on Sept 1.**
  USAV memberships run Sept 1–Aug 31 (the site's own FAQ says so), so returning players now need a
  membership too. The clause is replaced on the 13 pages that carry the bar with "Players without a
  current 2026–27 RMR membership need a $20 tryout/RYL membership…". The FAQ sentences on `club.html`
  and `parent-resources.html` that state the Aug 31 rule generically are evergreen and were left alone.
- **`tryouts.html` SportsEvent structured data** still told Google the event ran Aug 21–31; it now
  says Sept 20, 1:00–2:00 PM MDT.
- **Popup key not bumped** (`cobo-popup-v187`): no new dates were added, only a passed one removed, so
  returning visitors gain nothing from seeing it again (same reasoning as v1.72).
- ⚠ **Not changed, owner's call:** the popup title and the tryouts callout both say "September";
  after Sept 20 the message becomes "try out at any Wed / Fri open gym", and the owner may want a
  different headline (or no popup) for October.
- Method: two anchored Node scripts (each anchor asserted to match exactly once; a file with any miss
  is left untouched), then a positive-controlled sweep for `Sept 13` / `Aug 31` / `13th` outside BUILD
  comments. The first sweep truncated lines at 320 chars and hid the `club.html` practice-note match
  and the OCS clause — the second ran untruncated and found both. Per-page `<span>` open/close deltas
  equal the spans added.
---

## v1.90 — 2026-09-12 · Hiring hero zoomed out + sharpened; JobPosting SEO
`join-our-staff.html`, `assets/img/hiring-hero.jpg`

- Owner: hero "too close and pixelated". Two causes. The file was 1800px wide, so large and
  retina screens upscaled it; re-exported from the 6048px original at **2560px** (q78, under
  520 KB). And the hero's height was capped at ~600px, so the wider the monitor the shorter
  the band relative to its width and the harder the crop into faces. The band now uses
  `min-height:clamp(440px,54vw,860px)` with flex-centred content, showing ~80% of the photo's
  height at common widths (was ~60%). Text block anchored to the bottom of the band (where the overlay is darkest) so the headline no longer covers the central face; photo positioned `center 18%` to keep faces in the upper part. Band height is also capped at the viewport minus header and announcement (`100vh - 260px`) so the headline is always on the first screen.
- **SEO:** three `JobPosting` structured-data entries (Head Coach, Assistant Coach, Trainer)
  with location, schedule, employment type and `directApply`, so Google Jobs can list the
  roles; `validThrough` set to 2026-12-31 and must be updated when hiring closes. Added
  `og:image:width/height/alt` for the new image size. Title, description, canonical, OG,
  Twitter and breadcrumbs were already present.
---

## v1.89 — 2026-09-12 · NEW PAGE: Hiring (`join-our-staff.html`) + Staff dropdown
`join-our-staff.html` (new), nav on all 13 shared-header pages, `sitemap.xml`, `IMAGES.md`,
`HIRING_FORM.md` (new), `scripts/coach-application.gs` (new), 3 new photos in `assets/img/`

- Owner is hiring paid coaches for the season starting November (1–2 head, ~6 assistant,
  trainers). The page mirrors the flyer: taller photo hero, **Role Descriptions** (Head Coach /
  Assistant / Trainer), **What You Get**, **Common Questions** on the teal gradient, and the
  application. Sections alternate white → black → teal → white like the rest of the site;
  cream is used only on the cards and the application box (owner directive). A two-photo band
  was built and removed the same day at the owner's request; its two photos stay in `assets/img/`.
- **Nav:** "Staff" is now a dropdown, Coaching Staff / Hiring, on every page. No footer
  link was added; say so if it should have one.
- **Application** is a Google Form the owner builds by hand, embedded in the cream card.
  The page reads `FORM_URL` at the bottom of the file; while it is empty the card shows an
  email-us message, so the page is never broken. Google handles validation, spam and storage,
  and the owner edits questions in the Forms UI. Question list and settings: `HIRING_FORM.md`.
- **Backup kept:** `scripts/coach-application.gs` is a site-styled-form alternative (Apps
  Script writes to a Sheet, emails admin@). The owner tried it first and it did not work for
  them; it is now tolerant of running standalone (creates its own sheet on `setup()`), and
  the steps are rewritten in plain English in `HIRING_FORM.md`. Not wired to the page.
- Photos from the Nike Camp shoot: `hiring-hero.jpg` (DSC_4981, hero), plus
  `hiring-band-left.jpg` (DSC_4993) and `hiring-band-right.jpg` (DSC_5001), unplaced.
---

## v1.88 — 2026-09-12 · Uniform fitting postponed — date to be announced
All pages (announcement banner), plus `index.html`, `tryouts.html`, `schedule.html`, `girls-club.html`

- Owner postponed the Sept 13 uniform fitting; new date not yet set. Every live reference to the
  fitting date/time was changed to **"postponed — date to be announced"**: the site-wide
  announcement banner (12 pages), the homepage tryout popup table + description, and the tryout /
  schedule / girls-club listing tables. Tryout dates (Sept 13 & 20) are unchanged.
- Homepage popup session key bumped `v169 → v187` so returning visitors see the corrected popup
  (they had already dismissed the version showing the Sept 13 fitting).
---

## v1.87 — 2026-09-02 · "Drop-in" is a separate program — walk-in wording fixed
`tryouts.html`, `schedule.html`

- Owner clarified that **drop-in is a separate program** (drop-in: free for club members, $10 for
  non-members) and must not be conflated with Pre-season Practice & Training. The v1.86 bullet had
  labeled the per-class option "drop in", which read as that other program. The [TO-03] bullet now
  says **"Participants may join classes that day, or walk in for $10 per class."** — no "drop-in"
  wording. Schedule-page row note changed to "$10/class walk-in". The separate drop-in program's
  pricing was not added to a page (no home requested for it); flag if it should appear somewhere.
---

## v1.86 — 2026-09-02 · Pre-season Practice & Training prices filled in
`tryouts.html`, `schedule.html`

- Owner supplied the rates that v1.85 had left as an email prompt: **$150/month club members,
  $295/month non-club**, and **drop-in $10 per class for members / $20 for non-members**. The
  [TO-03] box now shows the $150–$295 range with a drop-in line; the email-for-your-rate line is
  gone. Schedule-page row note updated to match.
---

## v1.85 — 2026-09-02 · Summer Membership retired; Pre-season Practice & Training; Monday sweep
`tryouts.html`, `schedule.html`, `index.html`, `club.html`, `girls-club.html`, `boys-club.html`

- **Summer Membership is retired for the year** (owner: "we will re-add this next year"). The
  [TO-03] block on `tryouts.html` is now **Pre-season Practice & Training — Tues–Fri, 5:00–7:00 PM,
  $295/month for non-club members**, framed as focused, ongoing training into the club season. The
  "summer open gyms included" and "tryout fees included" bullets are gone per the owner. The section
  keeps `id="membership"` so existing deep links still land; the jump-nav label reads
  "Pre-season Training". **To bring Summer Membership back in 2027, the old markup is at commit
  `b83ae5c`** (lines 287–304 of tryouts.html).
- **Club-member rate is not stated.** The owner gave only the $295 non-club price, so the box tells
  club members to email admin@coloradoboom.com rather than inventing a number. Fill in the rate when
  the owner sets one. The same Google Form (forms.gle/yvnstZ89psTTLmux7) stays as the CTA — no new
  form was supplied.
- **Monday open gym / training references removed** (owner: Monday is over). Open Gym schema on
  `schedule.html` dropped Monday from `byDay` (the visible table already said Wed/Fri); the
  Developmental Training card on the home page and the club FAQ said "Mon–Thurs" and now say
  "Tues / Thurs", matching programs.html and the weekly schedule; the girls/boys season calendars'
  summer row reads "(W/F)". **Left alone on purpose:** club team practice days on teams.html and the
  "M/W/F or T/Th/F" club practice pattern (team practices, not open gym), and the [KEEP] comments
  that record Damon's old Mon/Wed slot.
- `schedule.html` weekly table gains a Pre-season Practice & Training row so the two pages agree.
- `tryouts.html` hero says "Fall 2026" (was "Summer 2026") and the three meta descriptions no
  longer say "summer open gyms" — a September page advertising summer read as stale.
---

## v1.84 — 2026-09-02 · Salt Lake City dates for the two 15s teams
`teams.html`

- **Salt Lake City Showdown (UT) moves Apr 1–4 → Mar 26–29 for 15 National - Sidney and
  15 Colorado - Jae only**, per the owner. The other four teams that attend (both 16 Colorados,
  17 National, 17 Colorado) keep Apr 1–4 — the owner named only the two 15s. The row keeps its
  slot (chronological between Power 3 and Power 4).

## v1.83 — 2026-08-31 · Positions spelled out; RYL schedule, Makayla's 12s, name calls
`teams.html`, `ryl-teams.html`, `programs.html`

- **Positions are spelled out on every roster tile, both pages** — Pin Hitter, Setter, Middle,
  Right Side, Libero, Defensive Specialist, Outside Hitter, Utility; multi-position players keep
  the slash ("Libero / Defensive Specialist"). Verified against real volleyball titles; "Middle"
  (not "Middle Blocker") per the owner's own naming. **Paige Stewart is a Pin Hitter** per the
  owner, on both pages (she had been PIN/M on club, Right Side on RYL).

- **Official 2026 RYL schedule on every RYL card**, taken from the RMR's RYL page
  (rmrvolleyball.org, page 9160754): RYL #1 Sun Sept 20, #2 Sun Sept 27, #3 Sun Oct 4 (3:30 PM
  start), #4 Sun Oct 11 — 8:30 AM starts unless noted — and a two-day Championships Sat–Sun
  Oct 17–18 (times TBD; three events played = eligible). The league schedules by event, not by
  team, so all five cards carry the same table plus the 8:30–1:00 / locations-by-RMR note.
  Because the fifth event is a Saturday–Sunday championship, the "five Sunday tournaments" copy
  on `programs.html` was measurably wrong and now reads "four one-day Sunday tournaments plus a
  two-day championship weekend"; its lead says "five league events".

- **RYL practice counts:** owner confirms RYL is two practices a week and club is three.
  **Mel's RYL team: 5:30–7:00 PM per the owner — the days (Tue & Thu) are ASSUMED** to match the
  other RYL Colorado teams; correct in one line if wrong. The club **12 Colorado - Kula adds
  Friday** (Tue, Thu & Fri), which was the one club team still on two days. `programs.html`'s
  RYL blurb now says "two team practices per week".

- **RYL 12 Colorado is coached by Makayla Clemons** — title "12 Colorado - Makayla", coach line
  linked to her staff card, jump label updated. Her staff card keeps listing club assignments
  only (13/16 Colorado), consistent with the other RYL coaches' cards.

- **Name calls (owner asked for best guesses, checked against club data on file):**
  - **Elliana Foster** on both pages — the RYL sheet carries the fuller form; "Ellian" reads as a
    truncation. GUESS: no roster export contains her.
  - **Aimee Aviles Ramirez** replaces the RYL sheet's "Aimee Weinand" — Jae's RYL team is 8/10
    identical to club 14 Colorado - Kimberly, whose only unaccounted libero-type is Aviles
    Ramirez; "Weinand" sits two rows under Alyssa Weinand and reads as autopilot. EVIDENCED but
    not certain.
  - **Kiarya McCready** — the OCS export on file has a Cassia McCready (same family email
    pattern), so the family spells it McCready. EVIDENCED.
  - **Kept:** Ezzeddine, Penney (no source found for either variant; the already-live club
    spellings stand), Betanya Molla (confirmed by the March members report), Brooklynn Coursey.

## v1.82 — 2026-08-31 · Roster tiles, RYL Teams page, one tryout message (10U–18U)
`teams.html`, NEW `ryl-teams.html`, `coaching-staff.html`, `tryouts.html`, and the ANN banner + nav on every page

- **Rosters are tile grids now, not tables.** Four tiles across (3, then 2, as the viewport
  narrows), each tile a white card with a teal top rule: player name in bold, position in teal
  small caps beneath — the same visual grammar as the coach cards. The grid is ready for jersey
  numbers: adding `<span class="pnum">12</span>` as a tile's first child renders a gold corner
  badge, no other edit needed.

- **16 Colorado - Zhu's roster is pulled** back to "posted here soon" per the owner. The other
  four club rosters stay up, as tiles.

- **Coach lines carry full names** ("Head Coach: Tara Tucker"); team *titles* keep the
  first-name convention ("14 National - Tara") per the owner. Zhu remains "Zhu" — the standing
  convention for him. Assistants got last names too: a line reading "Tara Tucker · Assistant:
  Alicia" would have looked half-done.

- **NEW `ryl-teams.html`** — the fall-league mirror of Our Club Teams, generated from it so the
  two pages share card, tile and jump-bar patterns; in the Club Info menu and sitemap. Five
  teams: **12 Colorado** (roster withheld per owner — card kept, practice published),
  **13 Colorado - Zhu**, **14 National - Tara** (9 players, Wed & Fri 6:30–8:00 PM),
  **14 Colorado - Jae**, **14 Colorado - Mel** (practice days not supplied — shows "posted
  soon"; the other Colorado teams are Tue & Thu 5:30–7:00 PM). Positions are full words
  (Setter, Outside…) as supplied. No Schedule panels — RYL is five RMR-scheduled Sunday
  tournaments — and no jersey-number note, since numbers were only promised for club rosters.
  The roster sheet's margin notes were not published.

- **⚠ Name spellings the owner should confirm.** The RYL sheet spells four already-published
  players differently; the site keeps ONE spelling per player (the club page's, already live):
  **Ezzeddine** (sheet: Ezzedine), **Penney** (Penny), **Brooklynn** (Booklynn), **Betanya**
  (Batanya), and **Ellian Foster** (sheet: Elliana). Also as-supplied but worth a glance:
  **Aimee Weinand** (the club page has Aimee *Aviles Ramirez* and a separate Alyssa Weinand —
  same player renamed, or a different one?), and **Kiarya Mccready** (Mccready or McCready?).

- **Coach cards deep-link to their teams.** Every team assignment on the staff page
  ("Head Coach · 14 Colorado") is now a link to that team's card, which auto-opens on arrival —
  the reverse of the coach links the teams page already had. 22 links across 15 cards.

- **One tryout message: "Girls Club Tryouts · 10U–18U."** Per the owner, the tryout page no
  longer mentions RYL tryouts and no longer splits 10U–14U from 15U–18U: one heading, one date
  table, one register button. The 15U–18U "ongoing tryouts" block (heading, callout, recruiting
  checks) is replaced by a **black template band, "Try Out at Any Open Gym"** (10U–18U,
  Wed/Fri 5:30–7:00) — the position-needs copy lives on in the [RB] recruiting banner, which is
  unchanged. The ANN banner on every page, the home-page popup, the open-gym and OCS age
  mentions, and girls-club's cross-reference all follow (the `#ongoing-1518` anchor is gone;
  girls-club points at `#open-gym-tryouts`). The RYL *program* section on `programs.html` stays,
  now pointing at the new RYL Teams page — and its stale "three practices per week (5:00–7:00)"
  claim, contradicted by the owner's practice days, was replaced by a pointer to the per-team
  days.

## v1.81 — 2026-08-31 · "Our Club Teams": Nov 2 start, Friday practices, 12s team, first five rosters
`teams.html`, `coaching-staff.html`, nav on all 12 pages

- **The page (and its nav item everywhere) is renamed "Our Club Teams"** — title, h1, breadcrumb and
  the Club Info menu on every page. Owner's wording.

- **A gold callout now opens the team list: "Practice Begins November 2, 2026."** It reuses the
  site's `.times-callout` (the pattern already used for time-critical facts), white text on the
  dark-teal band. Nov 2, 2026 is a Monday, which fits every team's practice days.

- **Every team adds a Friday practice** at the standard 5:15–7:30 PM window. Two days became three
  for all 14 teams (14 National keeps its Monday 6:30–8:45 exception, its Wed & Fri at the window).
  This also settles a latent contradiction: `club.html` has promised "generally three 2-hour
  practices per week" while every team card listed two days.

- **New team: 12 Colorado - Kula** (Kula Tanuvasa), practice **Tue & Thu** — the owner named this
  team's days explicitly, so it does not get the Friday added elsewhere. Roster and tournament
  schedule show as "posted soon". The owner wrote "Colorado 12 - Kula"; the site's naming is
  age-first everywhere ("13 Colorado", "16 National"), so it is published as **12 Colorado - Kula**.
  Kula Tanuvasa gets a coach card (`coaching-staff.html#coach-kula-tanuvasa`, photo pending) placed
  to keep the head-coach grid alphabetical by last name; the team's coach line deep-links to it.
  A 12U Colorado team was built once before and pulled (v1.72, markup at `3b3c8c5`); this block is
  new, built from the current card pattern rather than the stale markup.

- **First five rosters are live** — 10 players each, name + position, in the same table style as
  the schedules; the Roster summary now shows "· 10 players" the way Schedule shows its season.
  Jersey numbers were not supplied; each roster ends with "Jersey numbers will be posted once
  assigned." Teams: 14 National - Tara, 14 Colorado - Kimberly, 14 Colorado - Mel,
  16 Colorado - Zhu, 16 National - Damon.

- **⚠ One roster was re-labeled, owner should confirm:** the fifth roster arrived as
  **"16 Colorado - Mel"**. No such team exists — the 16 Colorado teams belong to Zhu and Brian, and
  Mel coaches 14 Colorado. Because the other four labels match team+coach exactly and the coach's
  name is how this club tells duplicate team names apart, it is published under
  **14 Colorado - Mel** (the likely cause: the header was copied from the "16 Colorado - Zhu" block
  above it). If those ten players are actually a 16s team, the fix is one block swap.

- **Jump bar breakpoint moved 900px → 1360px.** The centered no-scroll rows were tuned for seven
  links; the 12s makes row one eight links (~1330px), which overflowed the page body between 900
  and 1360. Below 1360 the rows now use their own internal scroll — the same fallback the design
  already used below 900. Verified no horizontal overflow at 390 / 1280 / 1340 / 1366.

- **Pending: RYL teams tab.** Owner will send details separately; stage it on `drafts` first.

## v1.80 — 2026-08-31 · First real coach photos; photo boxes go portrait
`coaching-staff.html`, `assets/css` (page-local), `assets/img/`, `IMAGES.md`

Ships the work stamped v1.79 on the branch plus the backdrop change below; v1.79 was never on
Main, so it has no entry of its own.

- **Three cards get real photos**: Damon Sichler in Club Leadership `[CO-02b]`, Mel Erly and
  Sidney Reese in Coaches `[CO-03]`. The other 13 cards keep the teal gradient placeholder, so
  the page is now visibly part-populated rather than uniformly empty.

- **The photo box changed from 4:3 landscape to 4:5 portrait**, for both the leadership pair and
  the coach grid. The 4:3 box was chosen back when every box was an empty gradient, where the
  ratio only affected page rhythm. With a real head-and-shoulders photo in it, 4:3 is actively
  wrong: the face lands small and the remaining two-thirds of the frame fills with whatever was
  behind the coach. Portrait is the shape the photo wants. Using one ratio for both grids also
  retires an inconsistency — leadership was 1:1 and coaches 4:3 for no stated reason.

- **Photos are cropped, never upscaled.** Each is cut from a 6048x4032 original and delivered at
  1000x1250; the smallest source crop was 1791px wide, so every file is a downscale. Delivered
  files carry 3.0–3.9x the CSS pixel size, which stays sharp past retina.

- **Exposure is set from the face, not the frame.** The first pass used grey-world white balance,
  which assumes the average of a scene is neutral. On these shots the average is warm skin against
  a black backdrop, so it "corrected" the skin toward grey and left all three looking drained. The
  studio shots (Mel, Damon) now get no white balance at all — only a small warmth nudge and a
  contrast curve — and each face is metered on its own skin patch. Sidney's gym shot keeps a light
  balance pass because it has a genuine warm cast off the wood floor, and her face was lifted about
  1.5x from an underexposed original.

- **Photo files are named after the card, not numbered.** `coach-mel-erly.jpg`, not `coach-1.jpg`.
  The cards already carry ids of that form for deep-linking from Our Teams, so the file name and
  the anchor now agree, and a roster reorder no longer renumbers every remaining file. The 13
  placeholder `data-img` attributes were renamed to match; nothing reads that attribute, it is a
  note to whoever adds the next photo. `IMAGES.md` documents the convention and the 4:5 spec.

- **Sidney Reese's backdrop is composited, not photographed.** Hers was the only one of the three
  shot in the gym rather than against the black backdrop, so her card carried a red wall and a lit
  wood floor while the other two were plain black — in a grid of sixteen that reads as a mistake.
  The library has no black-backdrop frame of her (only five such frames exist at all, and every one
  is Mel or Damon), so she was cut out and placed on a backdrop built to match: warm charcoal
  ranging 15–40, a soft light spill behind the head, and fine grain, all measured off the real Mel
  and Damon frames rather than guessed. The cutout is a machine matte with the edges tightened and
  pulled toward the new dark ground, so no bright gym pixel survives in her hair.

  **This means her card is a composite and the other two are not.** It is a faithful likeness and
  nothing about her was altered, but if the club ever states its photos are unretouched, that claim
  does not cover this one. The original gym frame is untouched on OneDrive.

  The cheaper fix for the remaining thirteen: photograph them against the same black backdrop and
  no compositing is needed. `IMAGES.md` now says so.

- The photo supplied as "Sydney" is **Sidney Reese** — confirmed by the owner, 2026-08-31.

## v1.78 — 2026-08-30 · Practice window 5:15–7:30; 14 National adds a Monday slot
`teams.html`

- **Every team's practice window moves from 5:00–7:00 PM to 5:15–7:30 PM.** This matches the
  practice window already documented on `club.html` ("Practice for this group is 5:15–7:30 PM"),
  so the two pages now agree.
- **14 National – Tara adds Monday 6:30–8:45 PM**, kept at its own time rather than rewritten to the
  standard window — the owner flagged it as a deliberate exception. The team now reads
  "Mon · 6:30–8:45 PM / Wed · 5:15–7:30 PM" on two lines.
- Court numbers remain omitted throughout, per the standing instruction; the build still fails if
  "court" reaches a practice string.

---

## v1.77 — 2026-08-30 · Coaching-staff intro back on black
`coaching-staff.html`

- The **[CO-02] intro block returns to a black band**, with the "2026–27 Coaching Staff" heading in
  **gold** (10.06:1) and the paragraph beneath it in **white** (18.9:1). The in-paragraph link to
  Our Teams uses the site's existing on-dark link colour at 11.6:1.
- **[CO-02b] Club Leadership's heading goes back to white.** With two dark bands again, the owner's
  earlier hierarchy holds: the main header carries the gold, sub-headers are white. Gold on gold
  would have flattened the two.
- **[CO-03] Coaches stays cream**, so the page now runs dark intro → dark leadership → cream coaches.
- Because [CO-02] and [CO-02b] are adjacent and both dark, they read as **one** black block; their
  facing paddings are halved (56px each → 26px) so the join does not leave ~112px of empty black.

---

## v1.76 — 2026-08-30 · Practice times, "Zhu", popup scroll-lock, cream coach grid at 4-up
`teams.html`, `coaching-staff.html`, `index.html`

- **Practice times filled in for all 14 teams.** The brief opened with "IGNORE THE COURT
  ASSIGNMENTS, THEY ARE NOT VALID. Do not assign courts." and then listed courts anyway; the
  explicit instruction won, so every court was dropped — including the per-day courts on
  15 National - Tara ("Mon (Court 3) & Tue (Court 6)" became "Mon & Tue"). A build guard fails if
  the word "court" appears in any practice string.
- **Micheal Zhu is referenced as "Zhu"** throughout: both team names (13 Colorado - Zhu,
  16 Colorado - Zhu), the coach lines, the jump labels, and his staff card and anchor
  (`#coach-zhu`). A guard fails if "Micheal" survives anywhere visible.
- **The home popup no longer slides on mobile.** Three causes, all fixed: the page behind was
  never scroll-locked (measured: the page scrolled 500px while the dialog was open), a scroll
  gesture inside the panel chained out to the page, and `92vh` is taller than the *visible*
  viewport on phones where the toolbar overlays it, which pushed the dialog's bottom under the
  browser chrome and read as off-centre. Now: scroll lock on open, `overscroll-behavior:contain`,
  and `dvh` with the `vh` line kept as the fallback — the same fix this codebase already applied
  to the mobile nav in v1.55.
- **Coaching staff: only the Club Leadership band is black**; the intro and both coach grids are
  cream. Gold moved to the one heading still on black — gold on cream is 1.9:1 and unreadable.
- **Four coaches per row** (was three), stepping to 3 / 2 / 1 as the viewport narrows, with a 4:3
  photo box since the cards are now narrower.
- **Spacing:** the ad-hoc inline section padding added while the staff area was one black block
  (`padding-top:0`, `padding-bottom:18px`) is removed, so the three bands use the site's standard
  section rhythm; the trailing grid no longer carries a bottom margin into the section padding.

---

## v1.75 — 2026-08-29 · Mobile + contrast fixes from a measured audit
`assets/css/styles.css`, `index.html`, `coaching-staff.html`

Found by auditing eight pages at 390px wide and measuring every text node against the
surface actually painted behind it, rather than against intended colours.

- **The home page scrolled sideways on phones** — a real defect, and **pre-existing** (the live
  site showed the same 435px content in a 375px viewport before this batch). Cause: grid items
  default to `min-width:auto`, so the contact panel's value column could not shrink below the
  min-content width of "admin@coloradoboom.com" (~221px); with the 110px label column and 32px
  padding the panel came to 411px. Fix: grid children may shrink, the address wraps, and the
  label/value pairs stack below 600px.
- **Jump-nav links were 27px tall** on phones, under touch guidance in a dense two-row bar.
  Padding raises the hit area to ~45px without moving the text.
- **Current-page nav link** was gold on the teal-dark mobile menu at **4.23:1**, just under the
  4.5:1 minimum for 12px text. Now the lighter gold already used in the CTA gradient: **6.03:1**.
- **Popup week-row labels** ("Official Tryouts…", "Uniform Fitting") were `--gold-dark` on white at
  **2.64:1**, a clear failure. Now `--teal-dark` at **7.70:1**.
- Fuller meta description on the coaching-staff page (77 → 158 characters).

Checked and **not** changed: the staff page's gold CTA reads ~10:1 on black; the audit's "1:1"
readings were the measuring script defaulting to white where it could not read a gradient or
photo backdrop, not real failures. Instrument error, confirmed element by element.

---

## v1.74 — 2026-08-29 · Staff page all-black, teams cross-linked to coaches, Visit Us rebuilt
`coaching-staff.html`, `teams.html`, `index.html`

- **Coaching staff is now one black area** (intro, Club Leadership and the coach grid all
  `bg-dark`). The **main header is gold** ("2026–27 Coaching Staff") and the **sub-headers are white**
  ("Club Leadership", "Coaches", "Assistant Coaches"). Leadership keeps its teal-dark nameplate with
  the gold name; assistants keep cream nameplates.
- **Our Teams links through to each coach.** Every coach card on the staff page gained an id
  (`coach-first-last`); each coach name on the teams page is now a link to it, and the target card
  draws a gold focus ring so you land on the right person. Link targets are validated at build time —
  a coach on a team with no staff card fails the build.
- **Coach names on the teams page are first names only** ("17 National - Jawn"), in the team title,
  the jump-nav label and the coach line. Full names stay on the staff page. The build asserts the
  shortened labels are still unique.
- **Team cards are cream** (were white) and the **sticky team nav is black** with white links and a
  gold rule. The site default link colour for that bar (teal-dark) would have been **1.6:1** on black;
  white is **18:1**.
- **[HM-08] Visit Us** is a black band with a cream information panel. **Boomtown Fieldhouse** now
  links to boomtownathletics.com; sanctioning is split into **RMR / USAV** and **AAU** with each
  linked (AAU resolves to aausports.org/volleyball — verified, not guessed); open gym reads
  **Wed / Fri (Sept–Oct)** and the "three days a week, through August" subtitle is gone.
- **SEO:** teams.html gained `ItemList` / `SportsTeam` structured data for all 14 teams.

---

## v1.73 — 2026-08-29 · Coaching-staff colour rework
`coaching-staff.html`

- **Club Leadership: the black moved from the card to the section.** The previous build painted
  the *photo area* black, which is not what was asked — the **section band** is black now
  (`bg-dark`) and the photo placeholder is back to the standard light treatment, so the cards read
  as cards rather than holes in the page.
- **Header text reversed to gold and white**: the "Club Leadership" heading is gold on the black
  band, and on the nameplate the **name is gold** with the **title in white**. The nameplate moved
  from `--teal` to `--teal-dark` for one reason: gold on `--teal` is **2.7:1**, a contrast failure,
  while gold on `--teal-dark` is **4.16:1**, which clears the 3:1 bar for large text (the name is
  20px bold). The build now fails if any of these five pairings drops below its threshold.
- **Coaches now sit on the teal gradient** (`bg-teal-d`, was cream), and the single "Coaching Staff"
  grid is split into **Coaches** (8) and **Assistant Coaches** (6). The split is derived from the
  existing card markup, not retyped, so no name can drift.
- **Assistant coaches get cream nameplates** (`--cream`), which is what distinguishes them from the
  head coaches' white ones. The "Interested in Coaching?" button went gold — teal-on-teal would
  have disappeared into the new background.

---

## v1.72 — 2026-08-29 · Uniform fitting time; 12U/18U pulled; Damon retitled
`teams.html`, `coaching-staff.html`, all 12 full-nav pages (`[ANN]`), `index.html` (`[HM-POP]`),
`tryouts.html`, `schedule.html`, `girls-club.html`

- **Uniform fitting is Sunday Sept 13, 5:00–8:00 PM** — the last "Time TBA" on the site is gone.
  Published on the announcement note (12 pages), the home popup table and bullet, the Tryouts page
  note, the Club Calendar row, and the girls-club season timeline. The popup's sessionStorage key was
  **deliberately not bumped**: the tryout dates people already dismissed it over have not changed, so
  re-opening it for everyone would be noise.
- **12U Colorado and 18U National are no longer public** — the owner is still deciding those rosters.
  Both were coach-OPEN with no schedule. The public team count is back to **14** and the jump nav
  rebalanced to two rows of seven. Their markup lives in git at `3b3c8c5` if they return.
- **Damon Sichler is now Assistant Club Director** (was Girls Club Director) on the staff page.
- Confirmed by the owner and left as built: **Ken = Kyn Van**, and 15 National - Sidney Reese's
  "OPEN (Katie)" assistant stays unassigned.

---

## v1.71 — 2026-08-29 · Full team/coach roster; club leadership on the staff page
`teams.html`, `coaching-staff.html`

- **`teams.html` now carries the owner's full roster: 16 teams**, up from 14. **12U Colorado** and
  **18U National** are new — both have OPEN coaching and no schedule yet, so they show a name, a
  level tile, and "Schedule will be posted here soon."
- **Every team name ends with its head coach** ("13 Colorado - Micheal Zhu"), and the line beneath
  reads "Head Coach: X · Assistant: Y". The roster's numeric suffixes (Colorado 1 / 2, National 1 / 2)
  were dropped in favour of the coach name, per the owner's earlier instruction. **OPEN and PENDING
  render as nothing at all** — a build-time guard fails if either string reaches the page.
- **Jump nav is now two rows of eight**, which the 16-team roster makes exact. Labels carry a coach
  surname only where two teams share a name (14 Colorado, 15 National, 16 Colorado); the nav
  container was widened to 1460px so neither row scrolls sideways.
- **`coaching-staff.html`**: new **Club Leadership** block at the top — **Tara Tucker, Club
  Operations Director** and **Damon Sichler, Girls Club Director** — on black cards with teal
  nameplates. Below it the coach cards are now generated from the same roster data, each showing
  the coach's role and the teams they take (14 coaches). One source of truth: editing the
  roster updates both pages.
- **Name resolution:** the roster's first-name-only coaches were matched to the owner's name list
  five-for-five — Will → Will Ly, Claire → Claire Kwok, Jae → Jae Spain, Randy → Randy Vang, and
  **Ken → Kyn Van** (the one inference; flagged for confirmation). "OPEN (Katie)" and "PENDING" were
  both treated as unassigned.

---

## v1.70 — 2026-08-29 · Coaching roster added; unassigned teams show no coach line
`coaching-staff.html`, `teams.html`

- **`coaching-staff.html`**: the three generic placeholder cards (Head Coach / Girls Program, etc.)
  are replaced with the real 2026–27 roster supplied by the owner: **Will Ly, Kyn Van, Claire Kwok,
  Jae Spain, Randy Vang**. Titles and team assignments were **not** supplied, so none were invented —
  each card carries the name and a photo placeholder only. Add a `<span>` under a name to give it a
  role or team. Section heading changed from "Staff Roster Coming Soon" to "2026–27 Coaching Staff",
  and the meta description was updated to match.
- **`teams.html`**: per owner, a team with no assigned coach now shows **no coach line at all**
  rather than "Coaches: To be announced" — 12 of 14 teams. The two assigned teams
  (15 National - Tara, 15 National - Sidney) are unchanged. Filling a coach in the page's team list
  restores the line automatically.
- **Still pending:** the team-to-coach mapping. The owner's message referenced an OPEN/assigned
  roster that did not come through, so the five names are on the staff page but not yet attached to
  teams. Tara and Sidney are first-name-only and are therefore not on the staff page yet.

---

## v1.69 — 2026-08-29 · September tryouts + uniform fitting, open gym Wed/Fri, teams page detail
All 12 full-nav pages (`[ANN]`), `legal.html`, `index.html` (`[HM-POP]`), `tryouts.html`,
`schedule.html`, `programs.html`, `club.html`, `girls-club.html`, `teams.html`

- **New tryout dates**: Sun **Sept 13, 6:00–7:00 PM** and Sun **Sept 20, 1:00–2:00 PM**, plus a
  **uniform fitting Sept 13** (time still TBA). Added to the announcement bar, the home popup, the
  Tryouts page table, the Club Calendar table, and the girls-club season timeline. The popup's
  sessionStorage key was bumped to `cobo-popup-v169` so returning visitors see it again.
- **Passed dates removed**: Aug 17/19/21/22/**24** are gone from every surface. **Aug 31 was kept** —
  it had not happened yet at build time (built Sat Aug 29) — and carries
  `data-show-until="2026-08-31"` so it retires itself rather than needing another edit. Deleting a
  still-upcoming tryout would have cost the club a session's registrations.
- **Open gym is now Wed / Fri only** (was Mon/Wed/Fri), swept across the announcement note, Tryouts
  page (open-gym + 15U–18U ongoing callouts), Programs, Club Calendar, home contact panel, and the
  club FAQ. Team *practice* days (M/W/F or T/Th/F per team) are a different thing and were left alone.
- **`teams.html`**: every team gained a **Practice Times** collapsible (content to follow).
  Tournament names spelled out and located — `EOYR` → **RMR End of Year Regionals**, Hype Nation
  Rumble → **(Casper WY)**, PNQ → **(Philadelphia PA)**; Colorado events stay unqualified per owner.
  Coach names now render at the end of the team name ("15 National - Tara"), driven by one field per
  team in the page's team list, so filling the remaining 12 is a one-word edit each.

**Build note:** the first attempt at this entry was written through a bash double-quoted string and
backtick code spans were silently eaten by command substitution. Long prose belongs in a file written
by the build script, never inlined into a shell string.

---

## v1.68 — 2026-08-29 · Teams page (new), Private & Group Lessons, Damon paused to Nov, no-gray pass
`teams.html` (NEW), `assets/img/teams-hero.jpg` (NEW), `programs.html`, `club.html`, `tryouts.html`,
`schedule.html`, `sitemap.xml`, `assets/css/styles.css`, nav dropdowns on all full-nav pages

- **NEW `teams.html`** — all 14 girls teams for 2026–27 with owner-provided tournament schedules.
  Each team is a collapsible card (coaches line + Roster + Schedule); a **sticky two-row jump nav**
  follows the scroll and smooth-scrolls to (and auto-opens) the target team — plain anchor jumps
  don't open a closed `<details>`, so links are JS-driven with a computed offset for the two sticky
  bars. Duplicate teams (two 14 Colorado, two 16 Colorado) share one jump link until coach names
  arrive to tell them apart (owner convention: "15 National - Tara", hyphen not parentheses).
  Rosters/most coaches say "to be announced" — **no placeholder names went live**. Hero = new team
  photo; "Follow us on Instagram @coboomvb" under the title. Linked from Club Info > Our Teams.
- **`programs.html` [PG-06]** — new Private & Group Lessons section after Camps ($80 minimum
  1-on-1, $50/player groups of 2+). The whole pricing box is the mailto link (owner: no redundant
  inner buttons); How-It-Works boxes are black. Section order now Camps → Private Lessons →
  Outdoor → Littles, and the Programs dropdown was realigned to match page order (off-page
  Advanced Skills item last) with the new Private/Group Lessons item — dropdown updated on every
  full-nav page.
- **Coach Damon training paused until November** (programs, club, tryouts, schedule): current
  Mon/Wed listings replaced by "returns in November · Wed / Fri" notes that retire themselves
  Oct 31 (`data-show-until`), while the full Wed/Fri listings + signup CTAs are authored hidden
  and **restore themselves Nov 1** (`data-show-from`) — no future edit needed. Original copy kept
  in [KEEP] comments.
- **No-gray text pass** (`styles.css`): owner directive "stop using gray text throughout the
  website" — `--gray-text` #555→#111, `--gray-meta` #AAA→#444, `.sched td` #222→#111. Tokens kept
  so one edit governs the site.

---

## v1.67 — 2026-08-24 · Site-wide line-balancing (hanging lines)
`assets/css/styles.css`

Per owner: review short 1–3 word trailing lines ("hanging lines"). v1.56 applied
`text-wrap:balance/pretty` to a few classes; extended it to **every** heading (`h1–h4` →
balance) and body block (`p, li, dd, figcaption, blockquote` → pretty). The browser now
redistributes words so a lonely last word gets pulled up. **Why not just widen columns:**
line length drives readability (~60–75 characters is the target), so widening to fix a widow
would hurt more than it helps — balancing fixes the symptom without changing measure.
Progressive enhancement; engines without `text-wrap` wrap as before.

---

## v1.66 — 2026-08-24 · Date-based auto-hide engine
`assets/js/main.js`, all 12 pages (`[ANN]`)

Answers the recurring date-upkeep problem (dates had to be hand-edited every few days). New
in `main.js`: a small engine that shows/hides elements by date on each page load, judged in
**America/Denver** time so it flips at local midnight regardless of the visitor's timezone.
- `data-show-until="YYYY-MM-DD"` — hides the element the day **after** that date.
- `data-show-from="YYYY-MM-DD"` — reveals it on that date (author the element `hidden` +
  `style="display:none"` so it stays hidden until then, no flash).
- **Fail-safe:** a bad/missing date is left as authored; with JS off, `until` content stays
  visible (never a blank gap) and `from` content stays hidden.

Applied to the `[ANN]` banner on all 12 pages: only the expiring phrase
"· Official Tryouts Aug 24 & 31" is wrapped in `data-show-until="2026-08-31"`. On **Sep 1** it
retires itself, leaving "Girls Club & RYL Tryouts · 10U–14U · Register Now!" — no gap, no
invented off-season copy. Verified: wrapped exactly once per page, `main.js` passes
`node --check`, hide fires 2026-09-01 and shows through 2026-08-31. **To reuse:** tag any dated
block with the attributes above (e.g. the `[ANN]` `.ann-note` "through August" line next).

---

## v1.65 — 2026-08-24 · De-AI copy pass (remove em-dash overuse + AI-isms)
all 12 pages

Per owner: strip AI writing tells and em dashes, use correct punctuation. Ran a scripted,
verified pass (exact replacements + positive controls, the method in EDITING_GUIDE) across
rendered body text: **~290 em dashes → punctuation** (colons for headings/labels, commas/periods
in prose). Testimonial attributions keep their em dash (conventional, correct). Shared blocks
(NAV/ANN/RB/OCSR/FT) changed identically on every page. Head metadata cleaned on
index/legal/schedule (title/description/og/twitter). Homepage: rewrote the fragment-cascade
paragraph ("We're different. … the player's journey…") into natural prose; dropped "elite" from
the tagline and meta. **Why scripted:** a naive find/replace has shipped bugs here before;
the pass skipped `<head>`, comments, `<script>`/`<style>`, protected attributions, and verified
zero rendered em dashes remained. Facts, dates, prices, links, IDs, and JSON-LD unchanged.

---

## v1.64 — 2026-08-24 · Club phone in metadata + quiet contact row
`index.html`

Per owner: list the phone for Google but keep email primary and the number something a visitor
has to look for. Filled the empty `"telephone"` in the SportsClub/LocalBusiness JSON-LD
(**+1-720-773-0067**) — the on-site metadata Google reads. Added a plain **Phone** row to the
homepage `[HM-08]` contact block below Email (tel: link, no button) with the note "Email is the
fastest way to reach us." **Deliberately not** in the nav or footer, so it stays out of the
always-visible chrome. (The Google Business **Profile** itself is edited at business.google.com,
not on the site.)

---

## v1.63 — 2026-08-24 · Programs reorder + recolor
`programs.html`

Per owner: Girls League above RYL; Open Gym after RYL. New order: Skills Training → **Girls
League → RYL → Open Gym** → Camps → Littles → Outdoor. Recolored to keep the light/dark
alternation intact (no two adjacent sections share a ground, the v1.56 lesson): Girls League &
Open Gym → `bg-teal-d`; RYL & Outdoor → `bg-white`, with button swaps for contrast
(RYL/Outdoor → `btn-outline-teal`, Open Gym → `btn-outline-white`). Jump-nav reordered to match.
Anchor IDs unchanged so the shared nav's `#dev-training`/`#ryl`/`#camps`/`#littles` links still
resolve. Shared blocks untouched (git diff confirmed only programs.html changed).

---

## v1.62 — 2026-08-23 · Unified "Skills Training Membership" on Programs
`programs.html`

Per owner (demo approved): the training options are one program, so consolidated **[PG-02]
Developmental + [PG-02t] Add-On + [PG-02b] Advanced Skills** into one **Skills Training Membership**:
- One membership, tiered price **$150 club members / $295 open enrollment** per month (site's
  `.mship--teal` box, single training signup form).
- Three included sessions, each linking to a full description below (`#s-dev` / `#s-adv` /
  `#s-damon`): Developmental (Tues/Thurs 5:00–6:30), Advanced 14+ (Tues/Wed/Thurs 5:00–7:00),
  Coach Damon (Mon/Wed 7:00–8:30). Open gyms & tryout fees are no longer listed as included, per owner.
- Kept `id="dev-training"` so the shared nav "Developmental Training" link still resolves; trimmed the
  page jump-nav (removed Add-On + Advanced; renamed Developmental → Skills Training).
- Verified in a headless browser at desktop (1250px) and mobile (390px) before publishing.

**Flagged:** the Tryouts page still has a separate "Summer Membership" box listing open gyms + tryout
fees and older session times — align it to this membership, or is it a distinct offer?

---

## v1.61 — 2026-08-23 · Copy-review follow-ups (owner answers)
`club.html`, `programs.html`, `boys-club.html`

- **Girls League** window reversed **Oct–Aug → Aug–Oct**; added "open to any Colorado Boom club
  player" (Programs + the two club.html references).
- **Payment schedule** corrected: Quarterly is now **deposit at signing, then September, December &
  March** (was "half in January, balance in April").
- **Boys program overview** made generic — dropped the girls-only Club Fees link; boys fees are by
  contact for now, per owner.

Confirmed no change: open gym "through August" (changes in Sept); RYL stays girls-focused (it's open
to boys, but no need to mention); no 10U/11U age-table rows (they play up); coach photos to be added
later once the owner has them.

---

## v1.60 — 2026-08-23 · Copy-review fixes
`club.html`, `girls-club.html`, `boys-club.html`, `parent-resources.html`, `index.html`, `programs.html`

A full-site copy review turned up factual / consistency issues (the training sections were excluded —
being redesigned; the schedule calendar left historical). Fixed:
- **Open-gym time** on `club.html` read "5–7 PM"; every other page says **5:30–7:00 PM** — corrected.
- **Girls / Boys program overview** still listed the retired 4-level fee model ("Regional (14U & below)"
  …), contradicting the age-scoped Club Fees. **Girls** rewritten to the 11U–14U / 15U–18U model;
  **boys** made general and pointed to Club Fees / contact (boys pricing is not yet defined on the
  Club Fees page — flagged).
- Homepage popup leftovers from removed evaluations: caption "Evaluations & Tryouts" → "Official
  Tryouts"; "(dates below)" → "(dates above)"; popup key `v157→v158`.
- `girls-club.html` season table "Aug 21–31" → "Aug 24–31" (matches remaining tryouts).
- "all summer" → "through August" (home); "Needs Based" → "Need-Based"; camp "Dates TBD" →
  "to be announced".

Flagged for the owner (not changed): RYL framed girls-only on `programs.html` but boys-included on
club/tryouts; Girls League "Oct–Aug / $80 for 8 weeks" window is unclear; coach-photo placeholders;
whether to add 10U/11U rows to the RMR age table; the "Quarterly" payment label.

---

## v1.59 — 2026-08-23 · Date correction (Aug 22 passed) + training price made consistent
`tryouts.html`, `index.html`, `club.html`, `programs.html`, all banners

- **Today is Sun Aug 23**, so the Sat Aug 22 session has passed. Removed it site-wide: banner
  (12 pages) now "Aug 24 & 31"; tryouts table + this-week callout + "join us" cross-link; homepage
  popup row (key bumped `v156→v157`); club 11U-14U note; forward-looking "Aug 22-31" window →
  "Aug 24-31". **Remaining tryouts: Aug 24 & 31.** schedule.html calendar stays historical.
- **Training price made consistent** per owner: the tryouts "Summer Membership" showed $295/month
  only; now shows **$150–$295** ($150 club members / $295 community) to match the Add-On section.
  (The full unified-program presentation is a separate demo, pending owner review.)

---

## v1.58 — 2026-08-22 · Refresh dates that have passed
all pages

As of Aug 22, the Aug 20 offer release and the Aug 21 tryout session have passed. Updated site-wide:
- **Announcement banner** (12 pages): "Aug 21, 22, 24 & 31" → "Aug 22, 24 & 31".
- **OCS bar** (11 pages) + FAQs + popup: the passed "offers release 9:00 PM, Aug 20 … accept within
  48 hours" line is now evergreen ("offers are sent through the RMR OCS after tryouts,
  pre-evaluated players first").
- **tryouts.html**: removed the Fri Aug 21 session from the this-week callout, the tryout table,
  and the "join us at tryouts" cross-link; offer bullets made evergreen.
- **index.html popup**: removed the Aug 21 row; popup key bumped `v155→v156` so returning visitors
  see the update.
- **club.html**: 11U-14U tryout note "Aug 21" → "Aug 22, 24 & 31"; two offer FAQs made evergreen.
- Forward-looking "Aug 21-31" window → "Aug 22-31" (home hero, popup, programs RYL note).

Left as-is on purpose: `schedule.html` calendar and the `girls-club.html` season table (historical
record), the tryouts `SportsEvent` schema `startDate` (2026-08-21 — the event's actual start;
`endDate` Aug 31 is future), and build-comment history. Kept today (Aug 22) and future (Aug 24, 31);
RYL Sep-Oct and the Nov-June season are future.

---

## v1.57 — 2026-08-22 · All training signups point to one form
all pages

Per owner: consolidate every training-program signup onto a single Google Form
(`forms.gle/yvnstZ89psTTLmux7`, the Add-On Training form). Repointed **22 buttons across 11 pages**,
replacing three separate forms:
- Developmental Training — `nx3jtbQCTXsEVZKU8`
- 14+ Advanced Skills / Membership — `d4GT48VSgh4qve6Z6`
- Advanced Summer Club Training (free week) — `CRPDPm7R5ZcdTQKWA`

Left unchanged: Open Gym (`5wyRdqmmUxUdhkK4A`), Tryouts (`2fEhY72d9GdU5Q8H7`), and the
parent-resources apply form. **Prices unchanged** (Add-On $150 members / $295 community; the 14+
membership $295/month) — link swap only, per owner. Note: each program section still carries its own
name, schedule, and price; they now just share one signup form.

---

## v1.56 — 2026-08-21 · Programs-page polish + removed the added Login button
`programs.html`, `assets/css/styles.css`, all pages (nav)

Owner review of the live v1.55 deploy flagged five visual items:
- **Removed the mobile "Login" button** added to the header in v1.55 — not wanted. (The existing
  "Club Login" nav CTA stays.) Removed from all 11 shared-nav pages and its CSS dropped.
- **Programs background gap:** Add-On Skills Training and Advanced Skills were both `bg-cream`,
  running together with no separation. Advanced switched to `bg-white` so sections alternate again.
- **Developmental "training" photo looked stretched:** the source is a very wide 1400×630 panorama
  that renders as a thin strip (worst on mobile). Cropped to a natural 16:9 via `object-fit:cover`.
- **Hanging lines:** added `text-wrap: balance` (headings/subtitles) and `text-wrap: pretty`
  (body copy) so single-word orphans stop wrapping onto their own line.

Verified in a headless browser at mobile (390px) and desktop (1250px) before publishing.

---

## v1.55 — 2026-08-20 · Club fees split by age band (11U–14U vs 15U–18U)
`club.html`, `programs.html`

The 2026–27 Membership & FAQ packet re-scoped club pricing by age. `club.html` carried one
four-level fee model for all ages, but the 11U–14U and 15U–18U bands now price differently, and
the single "National = $X" figure no longer held across ages.

- **NEW `[CL-04a]` "Team Levels & Fees — 11U–14U (Girls Club)"** above the older-band block:
  Colorado (11U–14U · 1 travel · $375 fee · **$4,875**) and National (**14U only** · 2 travel ·
  $1,000 fee · **$5,500**), RYL included at both, plus an Add-On Training info card. Its own
  two-column fee table, $1,000 deposit line, and a 5:15–7:30 PM practice note.
- **`[CL-04c]` rescoped to 15U–18U.** Removed the "Regional — 14U & below" card (14U now lives in
  the new block) and relabeled the remaining three cards to 15U–18U. **This retires the only
  $0-committed-travel tier for young players** — the old Regional 14U-&-below ($4,500, no travel)
  has no equivalent in the new 11U–14U band, where Colorado ($4,875, one committed Casper Rumble
  event) is the entry level. Surfaced to the owner as a flag, not assumed.
- **`[CL-06]` fee table cut 4→3 columns** (Regional / Colorado / National, all 15U–18U); RYL row
  dropped. **Removed "Pay in full at signing (−$100 discount)"** per owner — no pay-in-full
  discount anywhere on the site now (it existed only here). Deposit, quarterly/monthly, and the
  −$300 sibling discount kept.
- **FAQ:** "How much does club volleyball cost?" now lists both bands; the Regional/Colorado/
  National answer states National is 14U-only within 11U–14U and 11U–13U play Colorado; a new FAQ
  explains the 11U–14U 5:15 start (early warm-up welcome; eases the from-school commute).
- **`programs.html`:** NEW `[PG-02g]` Girls League (#girls-league · **Girls 14U–18U** · Oct–Aug ·
  $80/8wk) with the Google-Form registration link; NEW `[PG-02t]` Add-On Skills Training
  (#add-on-training) as a **two-area club-member-vs-community model** (member rate from September;
  community $150/mo) using the new signup form. `club.html` links to both from the age-band blocks.

**Follow-up in the same batch (owner feedback 2026-08-20):**
- **Mobile nav fix** (`styles.css`) — the open menu used `max-height:calc(100vh - 70px)`; on mobile
  `100vh` exceeds the visible viewport, so the bottom CTAs (Tryout / **Club Login**) hid behind the
  browser toolbar and could not be scrolled to. Switched to `dvh` (vh fallback kept) and pulled the
  CTAs to the top of the menu (`order:-1`) so members reach Club Login immediately. Centralized, so
  it fixes every page.
- **Homepage popup** (`index.html`) — removed the expired Aug 17 & 19 open-evaluation rows (kept on
  `schedule.html` as historical); bumped the popup key `v151→v155` so returning visitors see it.
- **`club.html` age-band jump buttons** on both fee blocks (`#age-11-14` ⇄ `#team-levels`).

**Second follow-up (owner feedback 2026-08-20, evening) — site-wide sweeps:**
- **Add-On pricing corrected:** club-member **$150/mo** (the discount), community/non-club **$295/mo**
  (full). `programs.html` cards + `club.html` info card.
- **Banner date sweep (11 pages):** the shared `[ANN]` note advertised the now-past Aug 17 & 19
  open evaluations; replaced with open-gym + RYL wording. Scripted with a positive control and a
  per-page anchor assertion. `legal.html` has its own banner and was already clean. The standalone
  `[TO-EVAL]` open-evaluations section on `tryouts.html` (headline Aug 17 & 19, now past) was
  **removed** per owner: its jump-nav entry dropped and its two cross-references re-pointed to open
  gym / tryouts ("join us at tryouts"). `schedule.html` keeps the dates as the intentional
  historical record. All 11 swept pages are stamped `v1.55`.
- **Mobile Login (11 pages) + `styles.css`:** a compact "Login" button added to the header bar,
  shown only ≤980px (desktop keeps Club Login in the nav CTAs) so members reach the portal without
  opening the menu.
- **Club Fees menu split (11 pages):** the Club Info dropdown's single "Club Fees" link became
  "Club Fees — 11U–14U" (`#age-11-14`) and "Club Fees — 15U–18U" (`#team-levels`).
- **Image CLS fix (all pages):** global `img` rule gained `height:auto`, and intrinsic
  `width`/`height` were written onto all 27 static `<img>` tags (6 unique images) so the browser
  reserves space and stops layout shift on load.

Not committed — changes left in the working tree for manual upload (GitHub access is read-only
this pass).

---

## v1.54 — 2026-08-15 · Financial aid rewritten for RMR's work-study model
Commit `6027187` · `parent-resources.html`

The owner forwarded a PDF, "RMR Shinkara Volleyball Hardship Assistance Fund," asking where it
should go on the site. **It should not go anywhere.** RMR's own page — titled "RMR 26-27
Financial Aid Program" — states they are *"replacing the Shinkara 'need-based gifting' program
with a 'work-study' model."* Supporting evidence: the PDF is hosted on a different club's
website, and `rmrvolleyball.org` returns 404 for it.

Worse, the site's existing copy repeated the retired promise ("need-based financial assistance
to qualifying families"), so a family following it would reach a job application expecting a
grant form. Fixed rather than extended:

- New **"Earn It: The RMR Work-Study Program"** block with the real rates (refs from $40 a
  match, RMR reports ~$250 a day at Powers events; site staff $25/hour and up), a link to
  RMR's actual application form, and the two differences that matter to a parent — you apply
  to *work*, and there is no annual deadline.
- Partner scholarships split into **"Needs Based Scholarships with Partners"** (owner's wording).
- The Shinkara fund is **named** in the copy on purpose. Families hear about it from other
  clubs; deleting it silently would leave them thinking Colorado Boom offers nothing.
- Quick-link card now scrolls to the section instead of jumping off-site, because the model
  needs a sentence of context before the click.

A build check fails if any page links that PDF or restores the old need-based claim.

---

## v1.53 — 2026-08-14 · Price removed from pre-evaluation copy
Commit `a3af4e3` · `index.html`, `tryouts.html`

Owner asked to drop `$20` from the evaluation references. Removed from all three places
v1.52 introduced. **Deliberately left alone:** the RMR tryout/RYL membership fee and the
open-gym drop-in rate — different charges, still accurate. A check asserts both survive.

Context worth keeping: three separate `$20` amounts can appear to a parent (open-gym drop-in,
RMR membership, evaluation fee). Since evaluations happen *during* open gym, it was never
confirmed whether the evaluation fee replaces the drop-in fee or stacks on it. Unresolved.

---

## v1.52 — 2026-08-14 · Pre-evaluation registration form
Commit `27f2256` · `index.html`, `tryouts.html`, `styles.css`

Zhu supplied a live registration form. Verified before publishing — it resolves to a form
titled "Colorado Boom 10u-14u Open Evaluations."

- Popup: teal-on-white register button directly beneath the Aug 17/19 rows, at a smaller scale
  than the gold tryout CTA so hierarchy reads *earlier and lighter* vs the main commitment.
  Declared in the page's **inline** `<style>` block, which loads after `styles.css`, because it
  otherwise loses a specificity tie with `.popup-sched td:last-child{text-align:right}`.
- `tryouts.html`: evaluation content lifted out of `[TO-04]` into its own `[TO-EVAL]` section
  **above** it, since evaluations happen first. The callout inside `[TO-04]` became a short
  pointer up rather than a second copy.
- Jump nav gained "Evaluations"; the open-gym anchor was retargeted from the removed
  `#open-evals` to `#pre-eval`.

**Security note:** Zhu also sent the form's `/forms/d/<id>/edit` URL — that is the admin editor.
It is not published anywhere, and a build check fails if any page ever contains a Google Forms
`/edit` URL. Only `forms.gle/...` links belong on the site.

---

## v1.51 — 2026-08-12 · Open evaluations, and Aug 21 retimed
Commit `d30a011` · 11 pages

Per Tara: open evaluations Mon Aug 17 and Wed Aug 19, 5:30–7:00 PM for 10U–14U; official
tryouts on Fri Aug 21 moved from 4:00–5:30 to **4:30–6:30 PM**.

Both dates land on existing Mon/Wed/Fri open-gym nights, and they are the last two before
offers release 9:00 PM Thu Aug 20 — so the funnel reads cleanly for a parent. Named as the
headline dates **while keeping** the standing "any Mon/Wed/Fri open gym works too" line, so
nobody arriving on another night is turned away.

Noted and confirmed with the owner: Aug 21 now runs two hours while the other sessions are 90
minutes, and it overlaps Friday open gym by an hour. Not a problem — Aug 24 and Aug 31 already
sit on top of Monday open gym, so tryouts during open gym is existing practice.

---

## 2026-08-11 · `schedule.html` rows missed by the v1.50 sweep
Commit `8ebfeea` · `schedule.html`

The club calendar still listed Girls 15U–18U under the fixed Aug 21/22/24/31 dates and asked
for "hitters, middles & setters" — both superseded hours earlier by v1.50.

**Why it survived, because this will happen again:** the v1.50 guard searched for
`hitters, middles & setters welcome`. This page wrote the same phrase **without** the word
"welcome," so the pattern could not match text that was sitting in plain sight. When sweeping
for superseded copy, match the shortest distinctive fragment, and add a positive control that
proves the check can see a known-bad string.

---

## v1.50 — 2026-08-11 · Banner split, messaging refresh, contrast fix
Commit `839bba5` · 14 files

**Banners.** One overloaded gold bar became three rows, each with one job: gold = official
10U–14U tryout dates + Register; black = current roster needs; new cream **OCS bar** = the
membership and offer-logistics fine print that was drowning the gold bar, with Add Player and
OCS Login buttons.

**Accessibility.** "Register Now!" was white text on gold — measured **1.88:1**, far below the
4.5:1 minimum, on the single most important link on the site. Now a black pill at **18.9:1**,
which also makes it read as the button it is. The OCS bar is cream rather than the teal-light
first tried, because teal text measures 4.72:1 on cream (passes) versus 4.31:1 on teal-light
(fails).

**Copy.** 15U–18U reframed from a fixed August table to ongoing open-gym tryouts with specific
position needs. 10U–14U gained pre-evaluation and walk-in wording. RYL explained as
non-high-school, including that boys may join RYL without joining club. Nike Camp → "Dates TBD"
with flyers relabeled as past (their artwork has July 2026 printed in it) and the dead register
button replaced by a notify-me link.

**Expired claims removed**, including *"15U–18U offers went out in July"* in four places —
`club.html` twice and `parent-resources.html` twice. One of those was inside the FAQ JSON-LD,
which is the copy Google can surface directly in search results.

**Header/UI.** Two-line nav labels left-aligned. Header widened so the logo sits further left
and the menu breathes. The "Tryout Now!" shine was already coded but invisible — a rule hiding
nav underlines (`.nav .btn::after{display:none!important}`) was also hiding the shine sweep.
Popup gained a Register button on the teal header band.

**Also:** an inert analytics hook in `main.js`, so activating Google Analytics later is a
one-line change in one file rather than an edit to all 12 pages.

---

## Before v1.50

No changelog was kept. Each page's top-of-file HTML comment carries its own version history,
and `tryouts.html` has the longest chain. Summarized:

- **v1.47** (2026-07-30) — 15U–18U tryout table added alongside 10U–14U.
- **v1.46** — boys and 15U–18U tables removed as sessions concluded; page reframed around
  Girls 10U–14U; tryout membership corrected $15 → $20 against `rmrvolleyball.org`.
- **v1.45** (2026-07-19) — past July sessions dropped.
- **v1.42–v1.44** (2026-07-14 → 07-16) — Club Login nav button; Club Calendar page added;
  repeated boys session retimings.
- **v1.38–v1.41** (2026-07-14) — `schedule.html` created with the GymDesk widget; recruiting
  banner added; header alignment pass.
- **v1.36–v1.37** (2026-07-04 → 07-12) — tryout popup; enlarged announcement bar with the OCS
  note; jump-nav; Advanced Skills.
- **v1.33–v1.34** (2026-06-22) — button shine; Instagram feed moved to the Cloudflare Worker;
  back-to-top button.

---

## Working notes for whoever edits next

**Shared blocks are copy-pasted, not included.** `[NAV]`, `[ANN]`, `[RB]`, `[OCSR]`, and `[FT]`
live in every page. A wording change is a 12-file edit. Only CSS and JS are genuinely shared.

**`legal.html` is the trap.** Its header and announcement bar are hand-rolled, so site-wide
find-and-replace silently skips it. It has burned us once.

**What worked for multi-file edits:** a throwaway Node script that does exact-string
replacements and **throws if an anchor is missing or matches more than once**, followed by
assertions over all 12 pages — plus a positive control proving each check can detect a
known-bad string. Both real misses in this period were checks that could not match the text
they were hunting.

**Verifying live** takes a browser user-agent (Cloudflare 403s automated fetchers) and usually
one poll, because of the ~10 minute cache.

**Never publish** a Google Forms `/edit` URL, or a document describing a program you have not
confirmed is still running.
