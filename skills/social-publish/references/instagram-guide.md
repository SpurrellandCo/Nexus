# Instagram reel guide (Meta Business Suite)

Instagram's own scheduler on a computer is Meta Business Suite's reel composer (`https://business.facebook.com/latest/`,
then Create reel), as far as it was known in November 2026. **Not yet confirmed on a real run:** each line marked *(check)*
comes from third-party guides, not from this skill driving the page. On the first real run, read the page, adapt, and then
rewrite those lines with what the page really does. If the page looks different from this guide, read it and adapt. Don't
guess at hidden values or click unknown dialogs.

## Facts that shape the run

- **Scheduling window:** about 20 minutes to 29 days ahead. *(check: from third-party guides; read the limit the date picker
  actually allows and fix `WINDOWS.instagram` in `scripts/kit.mjs` if it differs)*
- **Length:** reels scheduled from Business Suite may be limited to 90 seconds. *(check)* A longer video: stop and tell the user.
- **Time zone:** the picker uses the browser's (or the business portfolio's) time zone; check the zone the page shows next to
  the time, and say so in the summary if it isn't this machine's.
- **The account must be in Business Suite.** Business Suite lists the Instagram accounts connected to the user's business
  portfolio or Facebook Page. If the brand's handle (for example `@your.brand`) isn't offered, stop: connecting it
  is the user's job (it needs their Instagram sign-in). Until then, Instagram stays with Content Board's own posting (it
  posts at the scheduled time while the app is running) or the user posts it from the phone.

## Before you start

- **Signed in?** Business Suite shows the business portfolio's name and the user's Facebook profile. If it asks for a login,
  the user signs in. Never enter credentials.
- **Right portfolio:** if the user has more than one business portfolio, check the one selected (top left) holds the brand's
  Instagram account.
- **Cookie banner:** choose the option that declines optional cookies.
- **Any "Boost", "Try Meta Verified" or ad prompts:** close them; never start a paid promotion.

## 1. Open the reel composer

- From Business Suite's home: Create reel (or Content → Create → Reel). *(check)*
- **Where to post:** tick the brand's Instagram account. Tick the Facebook Page only when `instagram.also_facebook` is on
  in the settings (and the summary said so). Untick anything else that's ticked.

## 2. Add the video

- The composer has an "Add video" button with a file input behind it. *(check)*
- **Video up to 10 MB:** upload the staged copy straight into that file input.
- **Video over 10 MB:** click "Add video" / "Upload from desktop" (opens the Mac's Open dialog), then run
  `osascript scripts/choose_file.applescript "<staged video>"`. Ask the user to keep their hands off the keyboard and mouse
  for those few seconds. If it stops with an error, give the user the staged path to pick by hand.
- Check the composer shows the staged file (its name or length). A different file: remove it before going on.
- Wait until the preview plays and any "processing" note is gone.

## 3. Caption

- The reel description box takes the caption from the staged `<account id>-caption.txt`, line breaks included.
  Same order of preference as TikTok: select all in the box, then `document.execCommand('insertText', false, text)`;
  if that doesn't register, the type action (press Escape on any hashtag suggestion list, never Enter on one).
- Read it back and compare every character with the file. Instagram shows the first line (about 55 characters) before
  "more", which the posting kit already wrote for.

## 4. Cover (thumbnail)

- The composer's thumbnail section offers frames from the video and "Upload image" (a custom cover). *(check)*
- Upload the staged cover image, then check the thumbnail preview shows it.

## 5. Options

| Option | Value |
|---|---|
| Share to Feed (show the reel on the profile grid) | `instagram.share_to_feed` |
| AI label | as approved (`instagram.ai_label`; `when-cloned-voice` = on only for a cloned voice) |
| Collaborators, location, product tags, music, boost | leave empty or off |

## 6. Schedule or share

- **Schedule:** open the share options (the arrow beside Share, or "Schedule" under scheduling options *(check)*), pick
  the approved date and time, and read both back from the page, with the time zone shown.
- **Now:** "Share now" only if the approved summary said "post now".
- Before the last click, check every field once more against the approved summary: account(s), caption, cover, options,
  date, time and zone. Any difference, warning, or dialog this guide doesn't describe: stop and ask the user.
- Click **Schedule** (or **Share**). Then open Business Suite's Planner (or Content → Scheduled) and check the reel shows
  there on the right account, date and time. A shared reel has a link: note it.
- If the page shows an error or the reel isn't in the Planner, don't upload it again. Tell the user what the page shows.
