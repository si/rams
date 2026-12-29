---
name: patreon-match-post
description: Draft SuperRams matchday content in the established format — either the day-after Patreon match-report (free teaser + paywalled full post, Derby County players only, fan-voice tone with sass and snark) or the matchday pre-match socials (short Bluesky/X + Facebook hype posts, same voice). Use whenever drafting or revising a SuperRams Patreon post for a Derby County match, OR whenever checking if Derby play today and drafting socials for that game. Triggers include "Patreon post", "match report", a fixture name plus "write up/draft", "our standard format", "matchday socials", "draft socials for the game", or "are Derby playing today".
---

# SuperRams Patreon match-post format

This skill documents the exact structure and rules for a SuperRams matchday Patreon
post, established while drafting the Rotherham United 1-1 Derby County post
(4 August 2026, published at
https://www.patreon.com/derbycounty/posts/rotherham-1-1-165840685). Treat that
post — archived in full at `posts/2026-08-04-rotherham-1-1-derby.md` (repo
root) — as the canonical worked example. When in doubt about tone or structure, match it.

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
8. **## Stats Snapshot** — exactly five lines, no more:
   - `Goals:` `<minute>' <player> (pen if penalty)`, comma/line-separated for
     multiple
   - `Bookings:` `(<minute>) <player> (yellow/red)`, or "none reported"
   - `Attendance:` official figure if published, plus "(Derby County fans:
     <n>)" if known; if no official figure exists, say so explicitly and
     give whatever qualitative detail is available (e.g. stands closed, away
     end size) rather than inventing a number
   - `Table:` Derby's league position after this result, plus the
     opponent's for context — e.g. "Derby 22nd (P7 W1 D1 L5), Birmingham
     climb to 9th (P7 W2 D4 L1)". Source from Fotmob's Table tab or
     WebSearch; flag if the position is unconfirmed rather than guessing.
     Omit for fixtures with no league table (friendlies, cup rounds) — the
     Rotherham worked example predates this line and has no Table entry
     for exactly that reason, not because it was missed.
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
    Source from fixtur.es where reachable, otherwise the best corroborated
    WebSearch summary (eflchampionship.co.uk summaries have been the most
    complete) — **flag explicitly if the table is pulled pre-match rather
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
11. **## In Their Words** — 2-3 pulled fan quotes from Bluesky/Facebook,
    **Start from the fan-feed digest** where available:
    `python3 tools/bluesky_digest.py match <YYYY-MM-DD>` returns the
    matchday posts from the Bluesky "Rams fans" list, with top posts by
    engagement and links. Also mine it for the general mood and talking
    points elsewhere in the post. If it errors (no `FAN_FEED_URL`, fixture
    not added, Worker unreachable), say so and fall back to searching.
    formatted as **Markdown pull quotes**: `> "<quote>"` on its own block,
    with the attribution on the line directly after (still inside or
    immediately below the blockquote), e.g.:
    ```
    > "It'll be a result that will bring many mixed emotions..."
    > — @derbydaniel.bsky.social
    ```
    **If there's nothing to pull** (common for quiet pre-season friendlies),
    don't leave a placeholder gap — either cut the section or replace it with
    a direct comment-seeding prompt tied to something specific from the match
    (see the Rotherham example for how this played out).
12. **## Find More SuperRams** — standard CTA block, identical every post,
    pointing readers at the other channels. Always include, in this order:
    - Bluesky: [@derbycounty.bsky.social](https://bsky.app/profile/derbycounty.bsky.social)
    - Facebook: [Derby County Rams](https://www.facebook.com/derbycountyrams)
    - X: [@derbycounty](https://x.com/derbycounty)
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
    Cite [fixtur.es](https://fixtur.es) as the source for the fixture
    date/KO (Si's preferred fixture-list reference) — link it inline, e.g.
    "per [fixtur.es](https://fixtur.es/en/team/derby-county)". If this
    session's WebFetch can't reach fixtur.es directly (a recurring network
    constraint — see "Known constraints"), still cite it as the reference
    and get the actual date/time from WebSearch, flagging if the two don't
    obviously agree.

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

## Final step before merging: Patreon handoff

Before a match-post PR is merged, give Si everything he pastes into Patreon:

1. Make sure the draft has no `[bracketed]` placeholders left in the Title,
   Public preview or Patrons-only body (check facts against ESPN/BBC first).
2. Generate the handoff page:
   `python3 tools/patreon_handoff.py posts/<post>.md <scratchpad>/<slug>-patreon.html`
3. Publish it as an Artifact with `capabilities: {"downloads": true}` (so the
   image save buttons work) and give Si the link.
4. In chat, list the "Before you publish" checks it shows and remind him that
   Facebook copy still goes out by hand.

Only then is the PR ready to merge.

## Matchday pre-match socials

On matchday itself (before kick-off, so the day-after Patreon report isn't
possible yet — no score/lineups/stats exist), a lighter deliverable covers
the gap: short hype posts for the SuperRams Bluesky/X and Facebook accounts,
same fan voice as the Patreon post. Established while drafting the Derby v
Birmingham City game (12 September 2026); canonical example at
`../../../posts/2026-09-12-derby-birmingham-social-prematch.md`.

Do this every time a scheduled or ad-hoc check finds Derby playing that day:

1. **Confirm the fixture** — opponent, competition, venue, date/kick-off
   (WebSearch; direct fetches to sports-news domains are blocked by this
   environment's egress policy — see "Best sources by data type" below —
   so rely on search summaries and flag anything single-sourced).
2. **Gather quick context** — recent form (last result, home/away run),
   table position, head-to-head, and team news/injuries for both sides.
   Keep it brief; this isn't the full data-gathering checklist below.
3. **Draft two posts, not one per platform beyond this:**
   - **Bluesky/X** — one post, comfortably under 280 characters (fits both
     platforms' limits with room to spare). Punchy, sub-one-paragraph.
   - **Facebook** — a longer, more conversational version of the same
     hype, 2-3 short paragraphs.
   Same tone rules as below: harsh/self-deprecating about Derby, light on
   the opponent. Lead with "MATCHDAY" and the kick-off time; work in the
   sharpest piece of context (a bad run, a key absence, a chance to catch
   the opponent cold).
4. **Save the draft** to `posts/<match-date>-<opponent>-social-prematch.md`
   (repo root `posts/`, same folder as full match reports) — fixture facts,
   team news, the two post drafts in fenced code blocks with character
   counts, a reminder that the full Patreon report is still a day-after job
   once the result's in, and sources.
5. **Commit and push** the draft file to the working branch, same as any
   other repo change.
6. **Create a TickTick task** to review and post the drafts manually
   (Bluesky/X/Facebook aren't connected to Buffer — see
   `metrics/README.md`), in the **🐏Rams** project
   (`6a6d92ca5ef551dc12627923`), titled `Review matchday socials — <fixture>
   (<KO time> KO)`, due 6 hours before kick-off, with the draft file path in
   the task content.
7. **Give the user the two post texts directly, copy-paste ready** — don't
   make them open the repo file to get the copy. The saved file is the
   archive/audit trail, not the delivery mechanism.

These are drafts for Si to post manually — never publish to Buffer or any
social platform directly; there's no connected SuperRams channel to do so
even if a tool existed for it.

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

## Known constraints (as of Aug 2026)

- **No Patreon connector/API path exists for creating or formatting posts.**
  Zapier's Patreon integration only covers membership/pledge events, IFTTT
  can trigger off new posts but can't create them, and n8n has no dedicated
  create-post action — Patreon's public API doesn't expose post creation to
  third parties. Draft here, then copy-paste manually into Patreon's editor.
- Patreon's editor drops markdown tables and often strips emoji on paste —
  use bullet lists instead of tables. The Rotherham post shipped with
  "very minimal emoji" surviving, despite the draft using ⚪ (once per
  lineup entry — this is the shirt-colour icon the whole "STARTING XI"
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
- **Network access is limited to an allow list.** Reachable: `*.bbc.co.uk`,
  `*.dcfc.co.uk`, `site.api.espn.com` and `a.espncdn.com` (plus package
  registries). Prefer BBC Sport's match page and ESPN's API for score,
  lineups and the table. Most other sports sites (Sky Sports, fixtur.es,
  worldfootball.net, Wikipedia) are blocked, so anything from them comes via
  WebSearch snippets: flag those as search-summary-only rather than fetched
  and cross-checked.

## Best sources by data type

Learned while corroborating the Derby 1-2 Birmingham post (12-13 September
2026), where three sources each filled a different gap the others left:

- **BBC Sport's Line-ups tab** (BBC is on the network allow list, so try
  fetching it first; otherwise a screenshot from Si) was the single most reliable source for **exact
  substitution minutes and individual bookings with their minute**. It's
  laid out as one row per starter with the sub who replaced them and the
  minute inline, plus a yellow/red card icon and minute next to any player
  booked. Ask Si for a screenshot of this tab specifically if subs/cards are
  still open after the club report and WebSearch — it closed every
  remaining gap in one image both previous rounds had left as TBC. Note it
  can catch a substitution the club's own report omits entirely (a fourth
  Derby sub was on BBC's page but not dcfc.co.uk's account of the game).
- **The official club match report** (dcfc.co.uk/news/.../report-...) is the
  best source for **prose detail**: chance-by-chance description of the
  half, confirmed attendance including the away-end breakdown, and the
  full squad/subs-bench list. It often narrates the substitution sequence
  ("X came on for Y") without giving the clock minute, and doesn't
  reliably mention bookings at all — treat it as the best narrative source,
  not the best minute-accurate one. Si has been sourcing this as a PDF
  export of the blog post; readable with `pdftotext -layout` (needs
  `poppler-utils` — install with `apt-get install -y poppler-utils` if
  missing) rather than the page-image `Read` path, which is slow and
  unnecessary for a text-heavy report.
- **Fotmob's Stats tab** (screenshot from Si — direct fetch also blocked)
  is the best source for the **STATS SNAPSHOT-adjacent aggregate numbers**
  match stats (shots, on-target, possession, pass accuracy, fouls,
  corners, offsides) and the total card count per team, plus post-match
  league table position. It won't tell you which individual player was
  booked, only the team totals.
- **WebSearch summaries** (Sky Sports, Yahoo Sports, Express & Star, etc.
  via search snippets, since direct fetch to all of these is blocked) are
  good enough for the score, goalscorer minutes, and manager reaction
  quotes, but don't expect sub minutes or individual bookings from search
  snippets alone — that level of detail needs one of the three sources
  above.
- **Direct WebFetch is blocked by this environment's egress policy** for
  every sports-news domain tried so far: Sky Sports, Fotmob, Express &
  Star, Yahoo Sports. Don't burn a turn retrying WebFetch on these — go
  straight to WebSearch for a summary, or ask Si for a screenshot/PDF if
  the summary isn't granular enough.

## Data-gathering checklist

Before drafting, confirm (see "Best sources by data type" above for where
to look for each):
- [ ] Final score, competition, venue, date/kick-off — WebSearch
- [ ] Derby's starting XI with squad numbers (flag any unconfirmed) —
  club report or a lineup screenshot from Si
- [ ] Substitutions with minutes — BBC Sport line-ups tab (most reliable);
  club report gives the sequence but often not the minute
- [ ] Goalscorers with minutes (and pen/own-goal flags) — WebSearch or
  club report
- [ ] Bookings, if any, with the individual player — BBC Sport line-ups
  tab; club report and WebSearch often omit these entirely
- [ ] Attendance — official figure or best available reported detail —
  club report (usually gives the away-end breakdown too)
- [ ] League table position for Derby and the opponent, post-match —
  Fotmob's Table tab
- [ ] Distance from Pride Park (away games only)
- [ ] Next fixture, per fixtur.es
- [ ] Current league table position for Derby and their nearest neighbours,
      rendered with `tools/standings_image.py`
- [ ] Find More SuperRams CTA block included (standard, every post — see
      "Post structure" #13)
- [ ] Hero image generated with `tools/cover_image.js` and checked (see "Hero image" section)
- [ ] Patreon handoff page generated, published and linked (see "Final step before merging")

## Reference material

- Full worked example: `../../../posts/2026-08-04-rotherham-1-1-derby.md`
  (i.e. `posts/` at the repo root — every published post gets archived there,
  one file per post)
- Wider content strategy: `superrams-fan-voices-launch-plan.md` (Google Drive)
- Season-long stats: `SuperRams — Player Tracker 2026-27` (Google Sheet)
