# TikTok Studio upload guide

TikTok's web uploader, TikTok Studio (`https://www.tiktok.com/tiktokstudio/upload`), as far as it was known in November 2026.
**Not yet confirmed on a real run:** each line marked *(check)* comes from TikTok's help pages or third-party guides, not
from this skill driving the page. On the first real run, read the page, adapt, and then rewrite those lines with what the
page really does (field names, quirks, what didn't stick), the way the MakerWorld form guide was built. If the page looks
different from this guide, read it and adapt. Don't guess at hidden values or click unknown dialogs.

## Facts that shape the run

- **Scheduling:** 15 minutes to 10 days ahead, on the web only (the phone app can't schedule). A scheduled post can't be
  edited: to change one, delete it in TikTok Studio's Posts list and upload it again.
- **Time zone:** the date and time pickers use the browser's time zone. The plan in the status file is this machine's local
  time, so they match when the browser runs on the same machine. Say so in the summary if the browser's zone differs.
- **One account at a time:** TikTok web is signed in to one account. The brand's handle (for example `@your_brand`)
  must be the one shown on the page before anything is uploaded.
- **Caption:** TikTok takes up to 4,000 characters; the posting kit writes to 2,200, which also fits. Hashtags and
  @mentions open a suggestion list while typing. *(check)*

## Before you start

- **Signed in?** TikTok Studio shows the account's avatar and name (top left or top right). If it asks for a login, the user
  signs in. Never enter credentials. If the wrong account is signed in, ask the user to switch (profile menu, Switch
  account); don't switch for them.
- **Cookie banner:** choose the option that declines optional cookies.
- **A leftover upload:** if the page shows a video from an earlier, unfinished upload, ask the user before discarding it.

## 1. Upload the video

- The page has a file input that takes video files (find it with read_page or find; it may be hidden behind a "Select
  video" button). *(check)*
- **Video up to 10 MB:** upload the staged copy straight into that file input.
- **Video over 10 MB:** click "Select video" (this opens the Mac's Open dialog), then run
  `osascript scripts/choose_file.applescript "<staged video>"`. It types the path into the dialog and opens it, and refuses
  without typing anything if the browser isn't in front or no dialog is showing. Ask the user to keep their hands off the
  keyboard and mouse for those few seconds. If it stops with an error, the dialog may still be open: give the user the
  staged path to pick by hand (Cmd+Shift+G in the dialog, paste, Return).
- Check the page shows the staged file's name (and its length matches the video). A different file: remove it before
  going on.
- Wait until the page shows the upload finished (a progress bar that reaches 100 % or "Uploaded", with the file's name and
  length). Large files take a minute or two. Don't fill anything in before then: TikTok may reset the form. *(check)*

## 2. Description (the caption)

- The description box is a rich-text editor. TikTok fills it with the file's name: replace all of it. *(check)*
- Put the caption in from the staged `<account id>-caption.txt`, exactly as written. In order of preference:
  1. Click into the box, select everything (Cmd+A), then insert the text with the page's own text insertion:
     `document.execCommand('insertText', false, text)` on the focused box. The editor then registers it as typed.
  2. If that leaves the box empty or garbled, type the caption with the browser tool's type action. If a hashtag
     suggestion list is open when a hashtag ends, press Escape (not Enter, which picks a suggestion).
- Read the box back and compare it with the file: every character, line breaks included. Check the character counter
  agrees with the caption length. A hashtag that turned into a different tag, or a mention picked from the list, is wrong.

## 3. Cover

- Open the cover editor ("Edit cover" on the video preview). It offers a frame from the video ("Select cover") and an image
  ("Upload cover"). *(check)*
- Upload the staged cover image (it is under 10 MB, so straight into the cover dialog's file input), then confirm.
- Check the preview now shows the uploaded cover, not a video frame.
- If the page only offers frames, pick the frame closest to the cover and say so in the hand-off.

## 4. Settings

Fill these from the settings file (`tiktok` block), as approved in the summary:

| Setting | Value |
|---|---|
| Who can watch this video | `visibility` (Everyone by default) |
| Allow users to: Comment, Duet, Stitch | `allow_comments`, `allow_duet`, `allow_stitch` |
| Disclose post content | off when `disclose` is `none`; otherwise on, with "Your brand" or "Branded content" |
| AI-generated content | on or off as approved (`ai_label`; `when-cloned-voice` = on only when the brand's voice is a cloned profile) |
| Location, Add link, music | leave empty |
| Copyright check | may run on its own; wait for it, and stop and tell the user if it reports a problem |

Some of these sit under a "Show more" or "Advanced settings" fold. *(check)*

## 5. When to post

- **Schedule:** choose "Schedule" under "When to post", then set the date and the time to the approved slot. Read both
  back from the page (the time picker may round to 5-minute steps *(check)*); if it can't hold the exact time, stop and ask.
- **Now:** leave it on "Now" only if the approved summary said "post now".

## 6. Post

- Before the last click, check every field once more against the approved summary: account, caption, cover, settings, date
  and time. Any difference, warning, or dialog this guide doesn't describe: stop and ask the user.
- Click **Schedule** (or **Post** for "now"). Wait for TikTok's confirmation, then open TikTok Studio's Posts list and check
  the post shows there as scheduled (or published) with the right date and time. A published post has a link: note it.
- If TikTok shows an error or the post isn't in the list, don't upload it again. Tell the user what the page shows.
