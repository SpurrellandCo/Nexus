# YouTube

What YouTube allows and requires, for every brand that posts there. Read it before writing a YouTube title, description,
tags or call to action, a carousel's YouTube copy, or a brand profile's YouTube line. A brand's own choices on YouTube
(which links, which affiliate programme) are in its profile's "Per platform" section: a brand can do less than this file
allows, never more.

Checked 2026-12-02 in YouTube Help and the YouTube blog (Sources, below). Re-check when YouTube limits a video for a
reason this page doesn't cover, or a rule here no longer matches what YouTube Studio shows.

## Short or regular video

- A square or vertical video up to **3 minutes** is a Short (uploads since 2024-10-15). A longer one is a regular video,
  whatever its copy says, so check the rendered file's length, never the script's estimate (`short-format.md`, step 7).
- A Short gets the vertical cover and a `## YouTube Shorts` section in the kit; a regular video gets the wide 1280x720
  thumbnail and a `## YouTube` section (`publish-copy.md`).

## Copy limits

| Field | Limit | Notes |
|---|---|---|
| Title | 100 characters | keyword first |
| Description | 5,000 characters | the first two lines show before "more" |
| Tags | 500 characters in all | the commas count, and a tag with a space counts with its quote marks |
| Hashtags | up to 3 show above the title | with more than 60, YouTube ignores every one of them |

**Chapters** (a regular video): the first at `00:00`, at least three in ascending order, each at least 10 seconds long.

## Links

- **A Short has no clickable links.** A link in a Short's description or in its comments shows as plain text that can't
  be clicked, so a Short's description carries no links.
- **Where a link works:** a regular video's description and comments, the channel's profile links, and a Short's
  **Related video** link, which points to another YouTube video (a regular video whose description has the links). A
  clickable outside link in a description needs the channel's advanced features turned on (phone verification, then
  channel history or ID or video verification, in YouTube Studio).
- A call to action that points off YouTube ("It's on MakerWorld", "the links are on my channel page") is allowed.

## Affiliate links and shopping

- **Affiliate links** are allowed where a link works: a regular video's description (and its pinned comment), each with
  its disclosure (below). YouTube's spam policy warns that "excessively posting affiliate content in dedicated accounts"
  may break it: affiliate links go with real content, never a channel of nothing but links.
- **A Short reaches a product through YouTube Shopping**, not a link: a tagged product shows as a Shopping product sticker.
  Tags work on Shorts, regular videos and lives.
- **The YouTube Shopping affiliate program** needs the YouTube Partner Program, at least 500 subscribers in an available
  market (the US is one), and a channel that isn't Music or Made for kids. Join from YouTube Studio, Earn. Since
  2026-08-27 eligible US creators can tag Amazon products too (coverage says this also needs an Amazon Influencer or
  Associates account; check what Studio asks for).

## YouTube Partner Program

- **Shopping and fan funding:** 500 subscribers, 3 public uploads in the last 90 days, and either 3,000 watch hours in the
  last 365 days or 3 million Shorts views in the last 90 days.
- **Ad revenue:** 1,000 subscribers and either 4,000 watch hours in 365 days or 10 million Shorts views in 90 days. From
  2027-02-01 a channel new to the programme needs 8,000 watch hours or 20 million Shorts views for this tier; channels
  already in it keep their terms, and the shopping tier is unchanged.

## Disclosure

- **Affiliate links:** the disclosure sits beside the links in the description, in the brand profile's wording ("Sources
  and claims"). YouTube's own pages don't say an affiliate link alone needs the "Includes paid promotion" box; they say to
  follow the local disclosure laws.
- **Paid promotion:** tick "Includes paid promotion" (the video's details) for a sponsorship, an endorsement or any
  brand deal, a free product given for coverage included.
- **Altered or synthetic content:** say so (the video's details) when realistic content was made or changed with AI,
  for example when it makes a real person seem to say or do something they didn't. Not needed for **the creator's own
  cloned voice** used for a voice-over or dub, or for AI help with the script. A clone of anyone else's voice needs it.
  Content Board's YouTube connection carries this as the account's `containsSyntheticMedia` option.
- **Made for kids:** turns off comments, notifications, cards and end screens and personalised ads, and rules out the
  Shopping affiliate program. Content Board's YouTube connection carries it as `madeForKids`.
- Write the post's labels on the kit's `Labels:` line (`../publish-copy.md`): `Includes paid promotion`, `Altered or
  synthetic content`, or `none` (the creator's own cloned voice is `none`). A Content Board build that reads the
  `Labels:` line turns both on when it uploads (`paidProductPlacementDetails`, `containsSyntheticMedia`); otherwise set
  them in YouTube Studio.

## Sources

Checked 2026-12-02 (the API line 2026-12-03). YouTube's help pages carry no dates of their own.

- Paid promotion and altered content through the API (`paidProductPlacementDetails`, `status.containsSyntheticMedia`):
  https://developers.google.com/youtube/v3/docs/videos

- Shorts length (up to 3 minutes): https://support.google.com/youtube/answer/15424877
- Sharing links (Shorts links not clickable; advanced features): https://support.google.com/youtube/answer/13748639
- Advanced features: https://support.google.com/youtube/answer/9891124
- Related video link on a Short: https://support.google.com/youtube/answer/57404
- Spam policy (affiliate content): https://support.google.com/youtube/answer/9054257
- Title and description limits: https://support.google.com/youtube/answer/57407
- Tags limit (API reference): https://developers.google.com/youtube/v3/docs/videos
- Hashtags: https://support.google.com/youtube/answer/6390658
- Chapters: https://support.google.com/youtube/answer/9884579
- YouTube Shopping affiliate program: https://www.youtube.com/creators/partner-program/shopping/ and
  https://support.google.com/youtube/answer/13376398
- Amazon in YouTube Shopping (2026-08-27): https://blog.youtube/news-and-events/youtube-shopping-amazon-creator-affiliates/
- Partner Program tiers: https://www.youtube.com/creators/partner-program/ and the 2027 changes (2026-08-10):
  https://blog.youtube/news-and-events/youtube-partner-program-updates-2027-new-opportunities-earn/
- Paid promotion: https://support.google.com/youtube/answer/154235 and https://support.google.com/youtube/answer/17596007
- Altered or synthetic content: https://support.google.com/youtube/answer/14328491
- Made for kids: https://support.google.com/youtube/answer/9527654
