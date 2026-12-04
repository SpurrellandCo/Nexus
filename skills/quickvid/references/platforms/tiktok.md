# TikTok

What TikTok allows and requires, for every brand that posts there. Read it before writing a script's last line, an end
card, a carousel's last slide or a caption for TikTok, or a brand profile's TikTok line. A brand's own choices on TikTok
are in its profile's "Per platform" section: a brand can do less than this file allows, never more. What quickvid does
about the call-to-action rule (the TikTok cut) is in `../platform-policy.md`.

Checked 2026-12-02 in TikTok's support pages, Creator Academy and TikTok Shop Academy (US), read in a browser: most are
JavaScript pages that a plain fetch gets nothing from. Re-check when TikTok flags a video for a reason this page doesn't
cover.

## Videos

- The app records up to 10 minutes, and an upload can run up to 60 minutes. The web uploader posts the whole file;
  trimming is in the app only.
- **Creator Rewards Program** pays only for original videos of at least 1 minute, from a personal account (a business
  account can't join) whose owner is 18 or over, with 10,000 followers and 100,000 views in the last 30 days. TikTok's
  page leaves out ads, paid promotions and sponsored content, so a promo video may earn nothing from it.

## Copy limits

- **Caption:** plan on **2,200 characters**, hashtags inline. That is the limit TikTok publishes (for posts made through
  its API); creators report 4,000 in the app, but no TikTok page says so.
- **Hashtags: 5 at most.** Since August 2025 the app stops a sixth with "Maximum 5 hashtags" (reported widely; no TikTok
  help page states the number). TikTok says more hashtags aren't better and that stuffing keywords can be flagged as spam.
  Use 3 to 5, mixing broad and specific.
- **Search:** TikTok is searched like a search engine. Put the words people search for in the caption, the voice-over and
  the on-screen text.

## Calls to action and links: no redirecting traffic

TikTok Shop's redirecting-traffic rule covers every creator on TikTok Shop (an affiliate or a seller). A video is flagged
when it prompts viewers to leave TikTok for something it promotes, in any form: spoken, on-screen text, an emoji, the
caption, or by pointing at the link in the bio. Free or paid makes no difference, and a model on MakerWorld counts as a
promoted product. Repeated flags lower the account's Creator Health Rating, and a low rating cuts the account's reach. The
rule is written around promoted products; whether it reaches a video with nothing to sell isn't spelled out, so apply it
to every video from a TikTok Shop creator account.

Never on TikTok (in the voice-over, on screen, on a slide, or in the caption):

- "Link in bio", "link in the description", or an arrow at the profile link
- Naming where to get it: MakerWorld, Printables, Thingiverse, Amazon, Etsy, a website or a store, a username on another
  app, "search <name> on <site>"
- Get, grab, download, buy, order, shop, "check it out", "it's available on..." pointed at another site
- URLs, QR codes, discount codes, "DM me", contact details
- Showing how to download or buy on another site (a screen recording of the MakerWorld page, say)
- A `#makerworld`-style hashtag that names another platform

Fine on TikTok: asking viewers to follow, like, comment, save and share ("Follow for more prints"); showing the product and
what it does; naming the printer, the filament or the software as facts of how it was made ("printed on a Bambu Lab P1S"),
without telling people to go and get them.

**Links:** a caption has no clickable link. The profile's website link needs 1,000 followers or a verified business
account, and TikTok counts a link in the bio as a redirecting call to action too: keeping an outside store or model link
in the bio is a risk while the account is a TikTok Shop creator. Say so when it comes up, and never point to it from a
video or caption.

## Affiliate links and TikTok Shop

- **Outside affiliate links** (Amazon and the rest) never appear on TikTok: TikTok Shop's content policy lists links to
  other websites as redirecting traffic.
- **A product sold on TikTok Shop** is linked with TikTok Shop's own product link, added when posting.
- **TikTok Shop affiliate (US):** 18 or over, based in the US, 1,000 followers, and an identity check. Under 5,000
  followers an account starts on a 30-day trial with at most 3 shoppable videos a day, and some product categories set
  extra score minimums (TikTok Shop Academy lists them).

## Disclosure

- **Commercial content:** turn on "Disclose commercial content" when posting anything that promotes a brand, product or
  service, the creator's own included. "Your brand" (labelled "Promotional content") is for the creator's own product,
  such as their own model or store; "Branded content" (labelled "Paid partnership") is for someone else's, and an
  affiliate link counts. TikTok treats product demos, product how-tos and promo codes as commercial. The setting can't be
  changed after posting, and an undisclosed post can be removed, restricted or kept off the For You feed. A tip about an
  app the creator has no deal with promotes nothing and needs no setting.
- **AI-generated content:** turn on the AI-generated content label for realistic AI images, audio or video. That
  includes AI audio that "mimics the voice of a real person", so **a voice-over in the creator's own cloned voice needs the
  label on TikTok** (YouTube doesn't ask for it). Generic text-to-speech that isn't a recognisable person's voice doesn't,
  and nor does a voice-over the creator recorded.
- Write them on the kit's `Labels:` line (`../publish-copy.md`): `Your brand`, `Branded content`, `AI-generated content`,
  or `none`. Content Board sends TikTok a draft, and the draft can't carry either setting, so both are turned on in the
  TikTok app before posting; a Content Board build that reads the `Labels:` line lists them in the steps for finishing the
  draft, and the kit's `## Before posting` says them too.

## Sources

Checked 2026-12-02; dates are the pages' own where they show one.

- Avoid Redirecting Traffic (updated 2026-06-22):
  https://seller-us.tiktok.com/university/essay?knowledge_id=4588077398099713&role=1&course_type=1
- 2026 Fall Edition TikTok Shop Creator and Content Policy Guide (updated 2026-10-30), "Misleading Behavior: Redirecting
  Traffic": https://seller-us.tiktok.com/university/essay?knowledge_id=7224606040442645&role=1&course_type=1
- TikTok Shop content policy (updated 2026-11-06, the rule unchanged):
  https://seller-us.tiktok.com/university/essay?knowledge_id=6837891779151617
- Video length: https://www.tiktok.com/support/faq_detail?id=7581821547946580492 and
  https://www.tiktok.com/creator-academy/article/tips-how-to-repurpose-long-videos (updated 2026-08-18)
- Caption limit (Content Posting API): https://developers.tiktok.com/doc/content-posting-api-reference-direct-post
- Profile website link: https://www.tiktok.com/support/faq_detail?id=7581821550328896012
- Creator Rewards Program: https://www.tiktok.com/support/faq_detail?id=7581821550694013452 and the US terms
  (updated 2026-07-20): https://www.tiktok.com/legal/page/global/creator-rewards-program-us/en
- TikTok Shop affiliate eligibility (updated 2026-09-25):
  https://seller-us.tiktok.com/university/essay?knowledge_id=6939143037667118 and category minimums (updated
  2026-10-21): https://seller-us.tiktok.com/university/essay?knowledge_id=2244964886103809
- Commercial content disclosure: https://www.tiktok.com/support/faq_detail?id=7636670088170904085 and
  https://ads.tiktok.com/resources/help/article/about-the-content-disclosure-setting-for-creators (April 2026)
- Branded content policy (effective 2026-10-30): https://www.tiktok.com/legal/page/global/bc-policy/en
- AI-generated content label (updated 2026-09-25): https://www.tiktok.com/creator-academy/en/article/ai-generated-content-label
  and https://www.tiktok.com/support/faq_detail?id=7636670084747893268
- Search and hashtags (updated 2026-08-18): https://www.tiktok.com/creator-academy/article/Getting-discovered-with-Search
- The 5-hashtag cap (press, August 2025; TikTok made no statement):
  https://www.socialmediatoday.com/news/tiktok-implements-five-hashtag-limit-per-post/757857/
