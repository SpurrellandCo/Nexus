# Calls to action across platforms: the TikTok cut

One video file usually goes to several platforms, and they don't allow the same call to action. Each platform's rules are
in its own file: `platforms/tiktok.md` (TikTok Shop's redirecting-traffic rule and its "never" list, links, disclosure),
`platforms/instagram.md` and `platforms/youtube.md`. In short: Instagram and YouTube allow a call to action that points
off the platform ("It's on MakerWorld. Link in bio."); TikTok doesn't. This page is what to do about that. Read it, with the
platform files, before writing a script's last line, an end card, a carousel's last slide or any caption.

## So, for every video and carousel

- **A video with an off-TikTok call to action gets a TikTok cut.** Make the main video for Instagram and YouTube as usual,
  then make the TikTok file from it with `QV/scripts/tiktok_cut.py`: the same video up to the call-to-action line, ending on a
  follow card. Its name is `<slug>-tiktok` in the same `Final/` folder (a different name from the main render, so cleaning up
  after posting never removes it). In `publish.md`, the `## TikTok` section starts with `Video:` and the TikTok cut's path, and
  the hand-off tells the user to post that file on TikTok.
- **A video whose call to action is already a follow** ("Follow for more tech tips") needs no TikTok cut.
- **TikTok captions** say what the thing is and does, with keywords and hashtags, and end on an engagement ask (a question to
  answer in the comments, or "Follow for more"). Nothing from the "never" list (`platforms/tiktok.md`).
- **A carousel's TikTok slides** end on the brand's follow call to action, never "Free on MakerWorld: <name>".
- **Check before handing off:** read the TikTok file's last line, its end card and the TikTok caption against the "never"
  list. The Content Board app flags a piece whose TikTok caption, or whose script with no TikTok cut named, still has one.

The rule's sources, and when it was last checked, are in `platforms/tiktok.md`.
