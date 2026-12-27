# Daily Rams check: scheduled task prompt

Paste this into the routine "Daily Rams check". The scheduler can't be edited from a session, so this file is the source of truth.

```
Check whether Derby County FC play today, and whether they played yesterday.

TODAY (match day)
If Derby play today, use the matchday-socials skill to draft X, Bluesky and Facebook
copy. Show the copy as plain text blocks. Do NOT post anything to Buffer: ask Si whether
each post should be scheduled for a time, posted straight away or queued. Create a
TickTick task to review the socials, due 6 hours before kick-off (UK time).

YESTERDAY (match report)
If Derby played yesterday, create the first-pass Patreon match report using the
patreon-match-post skill, with posts/2026-11-21-southampton-2-0-derby.md as the worked
example. Derby players only.
1. Gather the facts from dcfc.co.uk (match report, team news), BBC Sport (line-ups with
   squad numbers, formation, subs, bookings, attendance), the table, and WebSearch.
   ESPN and some club sites may be blocked: fall back as the skill describes. Never
   invent facts. Where BBC data is not reachable, mark squad numbers #TBC.
2. Draft posts/<date>-<opponent-slug>-<score>-derby.md in the standard structure.
3. Generate the hero image (tools/cover_image.js) and standings image
   (tools/standings_image.py) and look at both.
4. Try tools/bluesky_digest.py for fan quotes. If unavailable, use a comment prompt in
   "In Their Words"; Si will supply posts later.
5. List every unverified item in "Still open".
6. Commit and push to the session's assigned branch.
7. Create a TickTick task due today to review and tidy the draft, with the checklist and a
   Gemini prompt for the mascot artwork. The artwork must be built on the hero image:
   attach it, keep the crests, score and club names unchanged, and place a cartoon ram
   mascot around them in a pose that suits the result.
8. Send a PushNotification: result, scorers, league position and what needs checking.

FOLLOW-ONS (only when Si asks)
- Patreon handoff page: python3 tools/patreon_handoff.py, publish as an Artifact with
  downloads enabled, list the "Before you publish" checks, remind Si Facebook goes out
  by hand.
- After Si publishes the Patreon post, draft X, Bluesky and Facebook teasers linking to
  it (strip tracking params), then ask schedule/now and whether to attach an image
  (hero or Gemini mascot version).

If Derby played neither yesterday nor today, finish silently. Send no notification.
```
