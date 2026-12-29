# SuperRams repo notes

## Branch naming

Every new branch follows `[season]-[opposition]-[home|away]`, all lowercase
with hyphens:

- season: the season it belongs to, e.g. `2026-27` (seasons run August to May)
- opposition: the other club's name slugged the same way as the crest files,
  e.g. `southampton`, `sheffield-united`, `preston-north-end`
- home or away: from Derby's point of view

Examples: `2026-27-southampton-away`, `2026-27-burnley-home`.

Use this for anything tied to a fixture (previews, socials, Patreon posts,
standings images). If a session is told to use a different branch name, ask
Si before going against this pattern. The exception is the unattended daily
check (`docs/daily-rams-check-prompt.md`), which uses the branch it's given.

## Scheduling posts on Buffer

New social posts can be scheduled straight from Claude using `tools/buffer.py`
(see `tools/README.md` for auth, channel IDs and flags).

Whenever you draft social posts (matchday socials or any other X/Bluesky copy):

1. Show the draft copy in chat as usual.
2. Ask Si whether he wants each post **scheduled for a specific time**,
   **posted straight away** or **queued**. Don't assume, and don't post before he answers
   and the final text is agreed.
3. Based on his answer, send it to Buffer:
   - specific time: `--due-at <ISO 8601 with UK offset>` (`+00:00` GMT,
     `+01:00` BST; clocks change last Sunday of March and October)
   - straight away: `--now`
   - queued: omit both and it goes on the Buffer queue
4. Run with `--dry-run` first if anything about the channel or time is unclear,
   then report back the post ID, channel and due time.

Always use `tools/buffer.py`, not the Buffer MCP connector: the connector is
signed in to a different account and can't post to these channels.

Only X and Bluesky are connected. Facebook copy (and Patreon posts) still need
posting manually, so say so rather than silently skipping them.

## Final step before merging: Patreon handoff

Before a match-post PR is merged, give Si everything he pastes into Patreon.
Skip this if the post is already live on Patreon.

1. Make sure the draft has no `[bracketed]` placeholders left in the Title,
   Public preview or Patrons-only body (check facts against ESPN/BBC first).
2. Generate the handoff page:
   `python3 tools/patreon_handoff.py posts/<post>.md <scratchpad>/<slug>-patreon.html`
3. Publish it as an Artifact with `capabilities: {"downloads": true}` (so the
   image save buttons work) and give Si the link.
4. In chat, list the "Before you publish" checks it shows and remind him that
   Facebook copy still goes out by hand.

Only then is the PR ready to merge.

## Matchday fan feed (Bluesky)

`worker/` is a Cloudflare Worker that captures posts from a Bluesky list of
Derby fans around each fixture. `tools/bluesky_digest.py` adds fixtures and
pulls the digest (see `worker/README.md`). When drafting matchday socials,
offer to add the fixture if it isn't already in `bluesky_digest.py fixtures`.

## Facebook copy: always include the page link

Whenever Facebook copy is shown in chat (socials, teasers, anything), put the
page link directly under the text block so Si can open it and paste:
https://www.facebook.com/derbycountyrams
