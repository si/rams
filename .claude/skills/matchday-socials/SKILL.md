---
name: matchday-socials
description: Draft SuperRams pre-match hype posts for X, Bluesky and Facebook ahead of a Derby County game. Use whenever asked to draft/write "the socials" for an upcoming/tomorrow's/today's game — distinct from patreon-match-post, which is the day-after report. Triggers include "draft the socials", "matchday posts", "are Derby playing today", or a fixture name plus "for tomorrow's game".
---

# SuperRams matchday socials

Pre-match hype copy for X, Bluesky and Facebook, posted the day of or day
before a Derby County fixture. Established drafting the Burnley (a) preview,
19 September 2026 — treat `posts/2026-09-19-preview-derby-burnley-socials.md`
as the worked example.

## Always output copy-paste text blocks in chat

**Every time these are drafted, reply with the three platform posts as plain
text blocks the user can copy straight out of chat** — not just saved to a
file. Saving the draft to `posts/` is still useful for the archive, but the
chat reply is the actual deliverable Si needs; don't make him open the repo
file to get the copy.

## Process

1. Find the actual fixture (opponent, venue, kick-off, date) from BBC Sport or
   dcfc.co.uk, or web search if those don't load. Offer to add it to the fan
   feed if it's missing (see `CLAUDE.md`).
2. Pull current form/context (recent results, league position) to ground the
   tone — don't write generic hype divorced from how the season's actually
   going.
3. Draft three short posts: X, Bluesky, Facebook.
   - **Facebook stays under ~120 characters, one short punchy line, no
     link/image** — short enough to qualify for Facebook's colourful
     big-text background treatment rather than sitting as a plain grey
     wall of text. Longer copy loses that formatting, so don't let it run
     on.
   - X and Bluesky stay tight too, but aren't bound by that 120-char cap.
     Limits are 280 characters on X and 300 on Bluesky.
4. Save the draft to `posts/<YYYY-MM-DD>-preview-<home>-<away>-socials.md` (same
   `posts/` folder the Patreon reports use), with a short front-matter note
   on status/context/what's unverified (e.g. no confirmed XI yet).
5. Reply in chat with the three text blocks, ready to copy-paste.
6. **Ask Si whether he wants the X and Bluesky posts scheduled for a specific
   time, posted straight away or queued**, then send them to Buffer with
   `tools/buffer.py` based on his answer (`--due-at` with the UK offset,
   `--now`, or neither for the queue). Never post before he answers. See `CLAUDE.md` and `tools/README.md` for the steps and channel
   IDs. Facebook isn't connected to Buffer, so that one stays copy-paste.
   Always put the page link under the Facebook block in chat:
   https://www.facebook.com/derbycountyrams
7. **In the scheduled daily check**, or if Si asks for a reminder, create a
   TickTick task in the **🐏Rams** project (`6a6d92ca5ef551dc12627923`) titled
   `Review matchday socials — <fixture> (<KO time> KO)`, due 6 hours before
   kick-off, with the draft file path in the task content.

## Patreon teasers (after the report is published)

Once Si has published the match report, he may ask for teasers linking to it.
Example: `posts/2026-12-26-preston-1-1-derby-patreon-teaser-socials.md`.
Same steps from saving the draft onwards, with these differences: include the Patreon link with
tracking parameters stripped (on Facebook too, so the 120-character big-text
rule doesn't apply), and ask whether to attach the hero or mascot image.

## Tone rules (shared with patreon-match-post)

- UK-fan voice: sass, self-deprecating humour about the club's own chaos.
- Be honest about a bad run rather than dodging it — leaning into current
  form (a losing streak, a struggling opponent) reads more genuine than
  pretending every game is a big occasion.
- Careful/light with the opposition — a fair, brief nod to their situation
  is fine, no need to kick a team that's also struggling.
- No corporate-safe hedging. Say what a fan in the pub would say.

## Known constraints

- Team news/starting XI usually isn't confirmed the night before — don't
  invent a lineup. If it drops before kick-off, a short follow-up post
  naming the XI is a nice-to-have, not a requirement for these three.
- **No "find us on Bluesky/Facebook/X" CTA in these three posts** —
  each one is already posted natively on the platform it's promoting, so a
  cross-channel plug doesn't fit, and Facebook's version is capped at
  ~120 characters with no room for one anyway. That CTA block is standard
  on the longer-form Patreon match report instead (see
  `patreon-match-post`'s "Find More SuperRams" section) — don't duplicate
  it here.
