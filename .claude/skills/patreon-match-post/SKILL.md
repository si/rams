---
name: patreon-match-post
description: Draft the day-after SuperRams Patreon match report for a Derby County game in the established format (free teaser + paywalled full post, Derby County players only, fan-voice tone with sass and snark). Use whenever drafting or revising a SuperRams Patreon post. Triggers include "Patreon post", "match report", a fixture name plus "write up/draft", or "our standard format". For pre-match hype posts on X, Bluesky and Facebook use matchday-socials instead.
---

# SuperRams Patreon match-post format

This skill documents the structure and rules for the day-after SuperRams
Patreon match report. Pre-match X/Bluesky/Facebook copy has its own skill,
`matchday-socials`.

**Worked example for structure:** `posts/2026-11-21-southampton-2-0-derby.md`.
The original post, `posts/2026-08-04-rotherham-1-1-derby.md`
([published here](https://www.patreon.com/derbycounty/posts/rotherham-1-1-165840685)),
is still a good reference for tone, but it and other posts from before the
Burnley game (19 September 2026) use older plain-text ALL-CAPS headings and
section order. Don't copy their layout. Where any old post disagrees with
this file, this file wins.

## Why this format

SuperRams' USP is **the players and the fans**, not being a stats/news aggregator —
that's what AFTV, TAW, and every score-app already do. Two consequences that
shape every decision below:

- **Cover Derby players only.** Never build out the opponent's full lineup,
  player-by-player analysis, or opponent stats beyond what's needed to tell
  the story of the match (e.g. who scored, who conceded a penalty). This
  isn't laziness — it's the point. It also means every post adds to a running
  per-player knowledge base (see "Player tracker" below) instead of spreading
  effort thin across 20+ players fans don't actually follow.
- **Content flow is "day after," not matchday.** Produce the write-up the day
  after kick-off, per the wider SuperRams Fan Voices content plan
  (`superrams-fan-voices-launch-plan.md` in Drive).

## Draft file layout

Save to `posts/<YYYY-MM-DD>-<home>-<h>-<a>-<away>.md` (match date, short club
names, home team first), with images in `posts/assets/<same slug>/`.
`tools/patreon_handoff.py` reads these headings, so keep them exact:

- `# Draft: <Home> <h>-<a> <Away>`, then Published / Fixture / Status bullets
- `## Title field`, `## Public preview (above the paywall)` and
  `## Patrons-only body (below the paywall)`, each with its copy in one
  fenced code block
- `## Images`, `## Still open` (one bullet per unverified item; these become
  the pre-publish checks) and `## Sources`

## Post structure (in order)

**All headings and sub-headings are real Markdown** (`##` for section
headings, `###` for player names within "The People, Not Just the Sheet")
— not plain-text/ALL-CAPS lines with bold applied after pasting. Established
in the Burnley 1-1 Derby post (19 September 2026), overriding the earlier
plain-text approach the Rotherham example used.

1. **Title** — short, punchy, includes the score. e.g. "Rotherham 1-1 Derby:
   last dress rehearsal, and about a thousand of us bothered to watch it"
2. **Public preview** (above the paywall) — free to all. **Break at the end
   of each sentence** — one sentence per line/paragraph, not one dense
   block — so it reads easily as a teaser. Sets up the result and the one
   detail worth teasing, ends on a hook pointing to the paywalled section.
   This is the only part non-patrons ever see.
3. **— Paywall —** (Patreon's native "Add paywall" divider, inserted manually
   in the editor — there is no way to script this via the API/automation
   layer; see "Known constraints" below)
4. **## The Match** — no emoji. Four lines, one fact per line, in this
   exact order: competition, fixture, date & time, venue. e.g.:
   ```
   ## The Match

   EFL Championship, Matchday 8
   Burnley vs Derby County
   Saturday 19 September 2026, KO 15:00
   Turf Moor, Burnley
   ```
5. **## Starting XI Rams** — Derby's XI only. One line per player:
   `<shirt-colour icon> #<squad number> — <Name>`. Use ⚪ for Derby (the
   club's identifying colour) regardless of which actual kit was worn; mark
   any unconfirmed squad number as `#TBC` rather than guessing — squad
   numbers get reissued every season and conflicting sources are common.
   Flag TBC entries explicitly to the user so they can verify before
   publishing.
6. **## Subs** — just "Subs", no explanatory suffix after it. One line per
   substitution, minute bolded as the anchor, unicode arrows mapping the
   change: `**<minute>'** <player off> ↓ · ↑ <player on>`
7. **## The People, Not Just the Sheet** — the heart of the post. One `###`
   sub-heading per Derby player worth a mention (not every player needs
   one), each followed by a short paragraph of personality-driven
   commentary. This is where the sass lives — see "Tone" below. Never give
   the opposition this treatment.
8. **## Stats Snapshot** — one line per item below and nothing
   else. League position belongs in Standings, not here:
   - `Goals:` `<minute>' <player> (pen if penalty)`, comma/line-separated for
     multiple
   - `Bookings:` `(<minute>) <player> (yellow/red)`, or "none reported"
   - `Attendance:` official figure if published, plus "(Derby County fans:
     <n>)" if known; if no official figure exists, say so explicitly and
     give whatever qualitative detail is available (e.g. stands closed, away
     end size) rather than inventing a number
   - `Distance travelled:` miles from Pride Park — **away games only**, omit
     entirely for home fixtures
9. **## The Read** — analysis/opinion tying the match to what's coming
   next, **broken into small paragraphs** rather than one dense block — a
   new paragraph every 2-3 sentences or whenever the angle shifts.
10. **## Standings** (renamed from "League Table Snapshot") — Derby's
    position plus their nearest neighbours, above and below, in the
    Championship table as it stands after this match.

    **Generate the table image with `tools/standings_image.py`** (the
    standard case, established with the Southampton 2-0 Derby post, 21
    November 2026). It replaces cropping Si's screenshots. Precede the
    image with one natural sentence giving Derby's own numbers plus who's
    immediately above and below, so the headline fact reads even before
    the image loads/for anyone skimming — not the terse
    `pos. Team — P· Pts· GD` shorthand, an actual sentence:
    "Derby are now `<pos>`(th/st/nd/rd) in the table with `<points>`
    points from `<played>` games and a goal difference of `<GD>`, above
    `<team below>` and below `<team above>`."
    e.g. "Derby are now 22nd in the table with 5 points from 8 games and
    a goal difference of -7, above Preston North End and below Bolton
    Wanderers." Then the image directly below it.

    Run, one `pos|team|played|points|gd` argument per row, top to bottom:
    ```
    python3 tools/standings_image.py \
      posts/assets/<post-slug>/standings.png \
      "20|Lincoln City|16|15|-12" "21|Watford|16|15|-14" \
      "22|Burnley|15|10|-9" "23|Derby County|16|10|-18" \
      "24|Preston North End|16|9|-17"
    ```
    Output: white background, black horizontal rules only (no vertical
    lines), columns Pos / Team / P / Pts / GD, Derby's row in luminous
    yellow with a thick border, and a dotted line under 21st marking the
    relegation line. Flags: `--highlight "<team>"` (default Derby County),
    `--relegation-after <pos>` (default 21; `0` turns it off, e.g. if the
    five rows don't straddle the line it simply won't appear).

    Embed it in the draft with alt text listing every row, so the data
    survives for screen readers and if the image fails:
    `![Championship table, 20th to 24th: 20 Lincoln City, P16, 15 pts, GD -12. ... 23 Derby County (highlighted), ...](assets/<post-slug>/standings.png)`
    Send the PNG to Si as well, since Patreon needs it uploaded by hand.

    Rows: two teams above and two below Derby is the default (five rows
    total); trim to what's actually available at the very top or bottom
    of the table (e.g. only one team below Derby if Derby's 23rd of 24).
    Source from BBC Sport's Championship table or ESPN's API, otherwise the
    best corroborated WebSearch summary — **flag explicitly if the table is pulled pre-match rather
    than confirmed post-match** (results across the whole division lag in
    search indexes), and flag any neighbour with a game still to play
    before the post goes out, rather than silently presenting stale
    positions as current. Sanity-check Derby's line against the pre-match
    table plus this result.

    **If Si supplies a table screenshot instead**, crop it to the same
    five rows and use that. **If the script can't run**, fall back to a
    bullet list (no markdown table — see "Known constraints"), one line
    per team, `<pos>. <Team> — P<played> · Pts<points> · GD<goal difference>`,
    with Derby's row bolded.
11. **## In Their Words** — 2-4 fan quotes from Bluesky/Facebook. Use the
    posts Si supplies if he has sent any. Otherwise **start from the fan-feed
    digest**: `python3 tools/bluesky_digest.py match <YYYY-MM-DD>` returns
    the matchday posts from the Bluesky "Rams fans" list, with top posts by
    engagement and links. Also mine it for the general mood and talking
    points elsewhere in the post. If it errors (no `FAN_FEED_URL`, fixture
    not added, Worker unreachable), say so and fall back to searching.

    Format as **Markdown pull quotes**, quoted word for word (mark any cut
    with `[...]`), with the handle linked to the post:
    ```
    > "It'll be a result that will bring many mixed emotions..."
    > — [@derbydaniel.bsky.social](https://bsky.app/profile/derbydaniel.bsky.social/post/<id>)
    ```
    If there's a screenshot of the post, save it as `bsky-<handle>.png` in
    the post's assets folder and embed it above its quote, with the full
    post text as alt text.

    **If there's nothing to pull**, don't leave a placeholder gap — either
    cut the section or replace it with a direct comment-seeding prompt tied
    to something specific from the match (see the Rotherham example).
12. **## Find More SuperRams** — standard CTA block, identical every post,
    pointing readers at the other channels. Always include, in this order:
    ```
    🔵 Bluesky: https://bsky.app/profile/derbycounty.bsky.social
    📘 Facebook: https://www.facebook.com/derbycountyrams
    🐦 X: https://x.com/derbycounty
    ```
    One short line of framing above the links (e.g. "More Rams chat, every
    day, not just matchday:") — keep it brief, this isn't the place for more
    sass, just a clear pointer to where the rest of the community hangs out.
13. **## What's Next** — **the last section in the post**, after Find More
    SuperRams. Format: team, home/away, date and time, then how many days
    away that is from this match, e.g.:
    ```
    ## What's Next

    Wrexham — Home — Saturday 10 October 2026, KO 15:00 (21 days)
    ```
    Get the date and KO from BBC Sport's fixtures page or dcfc.co.uk. Si's
    preferred fixture list is [fixtur.es](https://fixtur.es/en/team/derby-county),
    but it's usually blocked: only cite it if you actually checked it, and
    otherwise add a "Still open" item for Si to confirm there.

## Hero image

Generate it with `tools/cover_image.js` (1920x1080 JPG), which recreates
Si's Canva cover style: diagonal split in each club's spot colour (home
left, away right), crests in white circles, score in the middle, club names
underneath in white Alfa Slab One with a black outline, "EFL Championship <Day D Mon YYYY>"
across the top (`--competition` to change it for cup games) and a subtle
SUPERRAMS.COM watermark bottom centre.

```
node tools/cover_image.js posts/assets/<slug>/hero-<slug>.jpg "<Home>" "<Away>" "<h> - <a>" --date YYYY-MM-DD
```

- Team names must match `tools/club_colours.json` / the crest slugs
  (e.g. "Derby County", "Preston North End"). Derby uses the ram head
  (`tools/crests/derby-county.svg`), everyone else their ESPN crest.
- Override a colour with `--home-colour "#hex"` / `--away-colour "#hex"`
  if a kit/crest colour reads better for that fixture.
- Look at the output before using it: long names auto-shrink to stay on
  their side of the diagonal, but check nothing crosses it.
- Si's original Canva template is still at https://canva.link/zhp1gafamj0uzsa
  if he wants to hand-tweak one.

## Mascot artwork (Gemini, by hand)

Si generates the mascot artwork on Gemini from the hero image. **Always build
it around the hero image from `tools/cover_image.js`**: the club crests, the
score and the club names stay exactly as generated. The mascot is only
placed around those details, in a pose that suits the result (e.g. a
shrugging ram after a late equaliser). Give Si a ready-to-paste prompt that
says to attach the hero image, keep its crests, score and names unchanged,
and add the mascot around them. Put it in the review TickTick task. Gemini
chat for reference: https://share.gemini.google/cV4twxaMPHUn

`tools/cover_image.js` also has a `--mascot` flag (used for Bristol City),
but it replaces Derby's crest with the mascot, so don't use it unless Si
asks.

## Final step before merging: Patreon handoff

Follow "Final step before merging: Patreon handoff" in `CLAUDE.md`.

## Tone rules

- UK-fan voice: sass, snark, self-deprecating humour about the club's own
  chaos. This is what makes it a fan site and not a press release.
- **Be freely, harshly critical of our own players and manager.** That's
  earned; we're the ones who show up.
- **Be careful/light with opponents.** A fair compliment when genuinely
  earned (e.g. a good goal) is fine and actually lands better coming from a
  rival fan; never build out opponent analysis beyond a sentence or two of
  color needed to tell the story.
- No corporate-safe hedging. Say what a fan in the pub would say.

## Player tracker

Every post updates `SuperRams — Player Tracker 2026-27` (Google Sheet) — one
row per Derby player who featured, tracking Starts / Sub Appearances / Total
Appearances / Goals / Assists / Yellow / Red / Last Updated / Notes. This is
the season-long knowledge base the "Rams only" focus is building toward —
check it before writing player commentary so recurring notes (form, role
changes, injury history) can build on what's already there instead of
re-discovering it each week.

## Known constraints

- **No Patreon connector/API path exists for creating or formatting posts.**
  Zapier's Patreon integration only covers membership/pledge events, IFTTT
  can trigger off new posts but can't create them, and n8n has no dedicated
  create-post action — Patreon's public API doesn't expose post creation to
  third parties. Draft here, then copy-paste manually into Patreon's editor.
- Patreon's editor drops markdown tables and often strips emoji on paste —
  use bullet lists instead of tables. The Rotherham post shipped with
  "very minimal emoji" surviving, despite the draft using ⚪ (once per
  lineup entry — this is the shirt-colour icon the whole Starting XI
  format depends on), plus 📍 🗓️ 👇 🗣️ elsewhere. **⚪ is the highest-risk
  one to lose** since a stripped icon silently degrades the lineup back to
  an unlabeled list with no visual indication anything went wrong. After
  pasting, always verify the lineup icons actually rendered before
  publishing — don't assume paste preserved them, and retype by hand in the
  editor if it didn't.
- Draft with real Markdown headings (`##`/`###`) per "Post structure"
  above. Patreon's editor generally converts pasted Markdown headings to
  its own heading styles on paste, but **verify after pasting** the same
  way as the ⚪ icon above — if a heading pastes as plain text instead,
  reapply Patreon's heading style by hand rather than leaving it flat.
- Don't use Canva MCP image generation for the hero image; it was
  unreliable here. `tools/cover_image.js` replaces it (see "Hero image").
- For a club not in `tools/crests/` or `tools/club_colours.json` (cup
  opponents, promoted clubs), pull its crest from ESPN's team list (see
  `tools/crests/README.md`) and add a spot colour before running the script.
- **Cloud sessions can only reach an allow list.** Reachable:
  `*.bbc.co.uk`, `*.dcfc.co.uk`, `site.api.espn.com` and `a.espncdn.com`
  (plus package registries). Fetch those directly. Most other sports sites
  (Sky Sports, Fotmob, Express & Star, Yahoo Sports, fixtur.es,
  worldfootball.net, Wikipedia) are blocked, so don't spend a turn retrying
  them: use WebSearch and flag the fact as search-summary-only, or ask Si
  for a screenshot. If an allowed site fails too, do the same.

## Best sources by data type

- **BBC Sport's match page** (Line-ups tab) is the most reliable source for
  the **XI with squad numbers, exact substitution minutes and individual
  bookings**. It can catch a substitution the club report omits (it did for
  Derby 1-2 Birmingham). If the fetch fails, ask Si for a screenshot of that
  tab.
- **The official club match report** (dcfc.co.uk/news/.../report-...) is best
  for **prose detail**: chance-by-chance description, attendance with the
  away-end breakdown, and the full bench. It often gives the order of subs
  without minutes and may not mention bookings. If Si sends it as a PDF,
  read it with `pdftotext -layout` (from `poppler-utils`).
- **BBC Sport's Championship table** or **ESPN's API** for Standings. ESPN
  is also a good cross-check for the score, line-ups and bookings.
- **Fotmob's Stats tab** (screenshot from Si) for team totals such as shots,
  possession and corners, useful in The Read. It doesn't name who was booked.
- **WebSearch summaries** are good enough for the score, goalscorers and
  manager quotes, but rarely for sub minutes or individual bookings.

## When sources disagree

**BBC Sport wins.** If BBC and another source (Sky, dcfc.co.uk, search
summaries) differ on a minute, scorer, booking, attendance or table, use the
BBC figure and note the other in "Still open" only if it matters. Example:
Derby 1-1 Blackburn had the penalty at 18' on BBC and 16' elsewhere, and
Szmodics's sub at 78' on BBC and 79' on Sky: BBC's were used.

**Table order** is points, then goal difference, then goals scored, then
head-to-head (EFL rules, per a secondary source quoting the handbook). Check
the order you're showing follows that, and use BBC's table rather than
widgets on club sites, which can be stale.

## Data-gathering checklist

Before drafting, confirm (see "Best sources by data type" above for where
to look for each):
- [ ] Final score, competition, venue, date/kick-off
- [ ] Derby's starting XI with squad numbers (flag any unconfirmed)
- [ ] Substitutions with minutes
- [ ] Goalscorers with minutes (and pen/own-goal flags)
- [ ] Bookings, if any, with the individual player
- [ ] Attendance — official figure or best available reported detail
- [ ] Distance from Pride Park (away games only)
- [ ] Next fixture, date and KO
- [ ] Post-match league table for Derby and their nearest neighbours,
      rendered with `tools/standings_image.py`
- [ ] 2-4 fan quotes, or a comment prompt instead

Before handing over:
- [ ] Find More SuperRams block included (every post)
- [ ] Hero image generated with `tools/cover_image.js` and checked
- [ ] Every unverified fact listed in "Still open"
- [ ] Player tracker updated, or listed in "Still open" if it wasn't
- [ ] Patreon handoff page generated, published and linked (final step
      before merging)

## Reference material

- Worked examples: see the top of this file. Every published post is
  archived in `posts/`, one file per post.
- Wider content strategy: `superrams-fan-voices-launch-plan.md` (Google Drive)
- Season-long stats: `SuperRams — Player Tracker 2026-27` (Google Sheet)
