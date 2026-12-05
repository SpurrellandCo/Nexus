---
name: social-publish
description: Post or schedule a finished reel on TikTok and Instagram through the user's own signed-in browser, for the cases the platforms' APIs can't do (TikTok's API only makes drafts; Instagram's API can't schedule). Reads one piece's records (status file and posting kit - the video or TikTok cut, cover, caption and planned date for each account), shows one summary for approval, then fills in TikTok Studio and Meta Business Suite, schedules at the planned time (or posts now), checks the platform shows it, and records the post so the Content Board app and content-backlog never post it twice. YouTube stays with Content Board's own posting. On first use it runs a short setup and saves the user's defaults on their own machine. Use when the user asks to post, publish or schedule a reel or video on TikTok or Instagram, says "post this", "schedule it on TikTok", or wants a piece that's ready to post put out.
---

# Social publish

Puts one finished reel out on the brand's TikTok and Instagram accounts the way a person would: in the user's own
signed-in browser, with the platform's own scheduler. It exists because the APIs fall short: TikTok's (unaudited) API only
puts a video in the account's drafts, and Instagram's API has no scheduling, so the Content Board app can only post
Instagram while it's running at the planned time. YouTube's API schedules properly, so YouTube stays with Content Board.

The user approves one summary; that approval covers filling in each form and clicking Schedule (or Post) for exactly what
the summary showed. Anything on the page that doesn't match the summary stops the run for a question.

Reels only, in the project layout (`itemLayout: 2`: a project folder with a `Reel/` piece holding `status.md`). Carousels and
the older video-folder layout aren't handled yet: say so and stop.

## Settings (private)

The user's defaults live in `~/.nexus-local/social-publish.json` on their own machine, never in this skill. Read it first:

- **Missing:** run "First-time setup", then carry on with step 1.
- **Present:** go straight to step 1.

Fields (see `references/settings-template.json`): `tiktok.visibility`, `tiktok.allow_comments`, `tiktok.allow_duet`,
`tiktok.allow_stitch`, `tiktok.disclose` (`none`, `your-brand` or `branded`), `tiktok.ai_label`, `instagram.route`
(`business-suite`), `instagram.share_to_feed`, `instagram.also_facebook`, `instagram.ai_label`. An `ai_label` of
`when-cloned-voice` means on only when the brand's `video.voice` in `accounts.json` is a cloned voice profile, not `own`.

## First-time setup

Run this once. Tell the user it's a one-time setup and the answers are saved only on this machine.

1. **Check what's available.**
   - A browser-automation tool attached to the user's own browser, signed in to TikTok (as the brand's account) and to Meta
     Business Suite. Without one, say so and stop: this skill only adds the browser part. Never sign in for the user.
   - Videos over 10 MB go in through the Mac's Open dialog (`scripts/choose_file.applescript`, macOS only). Check it can
     work: `osascript -e 'tell application "System Events" to get name of first application process whose frontmost is true'`
     should print an app name; an error about assistive access means the app running these commands needs Accessibility
     permission (System Settings → Privacy & Security → Accessibility). The user grants it; never change it for them.
2. **Ask these in one message,** each with its default in brackets:
   1. TikTok, who can watch? [Everyone]
   2. TikTok, allow comments, Duets and Stitches? [all on]
   3. TikTok "Disclose post content": none, your own brand, or paid partnership? [none]
   4. AI-generated label on TikTok and Instagram? [only when the brand's voice-over is a cloned voice]
   5. Instagram: also show the reel on the profile grid (Share to Feed)? [yes]
   6. Instagram: also post the reel to the brand's Facebook Page? [no]
3. **Save** from the template (leave out its `_about` notes); merge into the file if it already exists. Show the user what
   was saved and say they can change it any time by asking or editing the file.

## 1. Find the piece

- **The user named it** (a piece folder, a project folder or a title): resolve it to the piece folder. A project folder's
  pieces come from `node $NEXUS_HOME/skills/content-backlog/scripts/status.mjs pieces "<project folder>"`; use its reel.
  A title: look for the project folder under each brand's `contentRoot` in `~/.nexus-local/accounts.json` (read it, never
  write it).
- **Not named:** look for `*/Reel/status.md` files under the brands' content roots with a `tiktok:` or `instagram:` line that
  starts with `scheduled`, list them soonest first (project, account, date and time), and ask which.
- If the content root isn't there (a network share that isn't mounted), say so and stop.

## 2. Read what would go out

From this skill's folder, run:

```
node scripts/kit.mjs "<piece folder>"
```

It prints, for each TikTok and Instagram account of the brand: the record line, the planned slot, whether the platform can
schedule it now (`when`), the video (for TikTok, the section's TikTok cut when it names one), the cover, the caption and its
length, the pinned comment, what Content Board's own posting has already done (`delivery`), and any `problems`. Then:

- **`status: posted`, `skipped` or `n/a`** (`n/a`: the video was made before the account's start date): nothing to do for
  that account. If every account is done, say so and stop.
- **`problems`** (the piece's and each account's): show them. Don't post an account until its problems are fixed or the
  user decides how (a missing cover: a video frame instead, only if they say so). They include:
  - anything Content Board's own posting has done that means the video went out or may have (every delivery state but
    `failed`, `failed-before-send` and a TikTok draft), and a delivery log that can't be read. Stop for that account and
    ask, because it may already be live;
  - copy or a spoken script that sends viewers off TikTok, which is never posted to TikTok
    (`$NEXUS_HOME/skills/quickvid/references/platform-policy.md`): post a TikTok cut or change the copy;
  - a caption whose length doesn't match the count in its label, a TikTok video that may be an old render, a file that's
    missing, empty or outside the piece folder.
- **`delivery.draft: true`** (TikTok): Content Board put this video in the TikTok app's drafts. Posting from the web makes a
  separate post, so the hand-off tells the user to delete that draft.
- **`when`** (`localTime` is the slot; a plan with only a date goes out at the brand's posting time, `timeSource`, as in
  Content Board; say so in the summary):
  - `schedule`: schedule it for the planned date and time.
  - `too-soon`: the slot is past or too close for the platform's scheduler. Offer to post now or pick a later time.
  - `too-far`: beyond the platform's scheduling window (TikTok 10 days). Say when to run this again. The plan stays as it
    is; if nobody does, Content Board handles it at the time (TikTok only as a draft).
  - `no-slot`: the account is owed with no plan. Ask for a date and time, or "now".

## 3. Get approval

Show one short summary per account and wait for approval or changes:

- account and handle; **when** (weekday, date, time and time zone, or "now");
- video file, length and size (say when it's the TikTok cut);
- cover file and cover text;
- caption: its first line and length, said to be the posting kit's text word for word (show it in full if asked);
- settings from the settings file (TikTok who can watch, comments/Duet/Stitch, disclosure, AI label; Instagram Share to
  Feed, Facebook Page, AI label);
- what happens after: the post is recorded so Content Board won't post it again, plus any Content Board TikTok draft to delete.

Say plainly that approving lets you fill in each form and click Schedule (or Post) for exactly this, and that anything on
the page that differs stops the run for a question. If the user changes the copy, change that account's section of the
posting kit to match (so the record shows what went out), then run `kit.mjs` again and show the new summary.

## 4. Stage the files

```
node scripts/kit.mjs "<piece folder>" --stage "<a temporary folder>"
```

This copies each account's video and cover into that folder (a local copy uploads faster than a network share, and its
path is plain to type) and writes each caption to `<account id>-caption.txt`; the output gains `staged` paths and
`captionFile`. A file with `overUploadToolLimit: true` (over 10 MB) goes in through the Open dialog (the guides say how).

## 5. Fill in and post, one account at a time

TikTok first, then Instagram. For each approved account:

1. Run `node scripts/kit.mjs "<piece folder>" --platform <platform>` again. If its record or `delivery` changed since the
   approval (Content Board may have acted meanwhile), stop for this account and tell the user.
2. Open the platform in a new browser tab and follow its guide section by section: `references/tiktok-guide.md` or
   `references/instagram-guide.md`. Check the signed-in account is the brand's before uploading anything.
3. After each section, read back what the page shows (account, caption text, cover preview, settings, date, time and zone)
   instead of assuming the input took.
4. Before the last click, compare the page with the approved summary once more. Any difference, warning, error, or dialog
   the guide doesn't describe: stop and ask. Otherwise click **Schedule** (or **Post**/**Share** for "now").
5. Check the platform's own list (TikTok Studio's Posts, Business Suite's Planner) shows it with the right date and time.
   If it doesn't, never upload it a second time: tell the user what the page shows.
6. Record it (step 6) before moving to the next account.

## 6. Record each post

Right after the platform confirms, record it in the piece's status file:

```
node $NEXUS_HOME/skills/content-backlog/scripts/status.mjs post "<piece folder>" tiktok "posted, no link (2026-12-01)"
node $NEXUS_HOME/skills/content-backlog/scripts/status.mjs post "<piece folder>" instagram "https://www.instagram.com/reel/EXAMPLE/ (2026-12-01)"
```

- A post scheduled on the platform counts as a post on the date it goes live (the reel skill's rule): `posted, no link
  (<go-live date>)`. Posted now with a link showing: `<link> (<today>)`.
- This replaces the account's `scheduled <date>` plan, and that's what keeps the Content Board app from posting it again:
  its automatic posting only takes accounts that still hold a plan, and re-reads the status file just before it sends.
- If `status.mjs` refuses (for example the record belongs to another video), show the message and ask; don't force it.
- Write nothing else to the piece's folders. Old renders are cleared by the reel skill once every account has a post.

## 7. Hand off

Report, per account: scheduled or posted, when (date, time and zone), the link or "no link until it goes live", and that
it's recorded. Then what's left for the user:

- **Pinned comment:** a scheduled post can't take comments until it's live. Give each account's pinned-comment text from
  the posting kit to post and pin once it is.
- **Content Board's TikTok draft**, if there was one: delete it from the TikTok app's drafts (Profile → Drafts).
- **YouTube:** Content Board's own posting; mention its record line from the status file.
- When a scheduled post goes live, a link can be added later with the same `status.mjs post` command.

After the first real run on a platform (or whenever a page behaved differently), update that platform's guide: replace the
*(check)* lines with what the page really did, and fix `WINDOWS` in `scripts/kit.mjs` if a scheduling limit differs.

## Tool-specific notes

In Claude Code, the browser is Claude in Chrome. The session must be started with Chrome on: a session started with
`--no-chrome` has no browser tools, so ask the user to start a new one (`claude --chrome`, or turn on "Enabled by default"
in `/chrome`, which applies to sessions started afterwards). Load the browser tools in one tool search, check the user's
tabs, and work in a new tab; close it at the end. Upload a file of 10 MB or less with the file-upload tool, using the file
input's ref from find/read_page; never click a file input for that, because it opens a native picker the tool can't see.
For a bigger video, the native picker is the route: click the page's upload button once, then run
`osascript scripts/choose_file.applescript "<staged path>"` from the shell. Before it, ask the user to keep hands off the
keyboard and mouse; it refuses if Chrome isn't the frontmost app. If an upload path on a network drive is refused, upload
the staged copy. Avoid anything that opens a JavaScript alert or confirm dialog (it blocks the extension). Batch predictable
click/type/screenshot sequences into one browser call.
