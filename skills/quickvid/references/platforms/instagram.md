# Instagram

What Instagram allows and requires, for every brand that posts there. Read it before writing an Instagram caption, a
Reel's call to action, a carousel's Instagram copy, or a brand profile's Instagram line. A brand's own choices on
Instagram are in its profile's "Per platform" section: a brand can do less than this file allows, never more.

Checked 2026-12-02 in Instagram Help, Meta's business help and Meta's own announcements, read in a browser: most of
Meta's help pages are JavaScript that a plain fetch gets nothing from, and they carry no dates. Re-check when a post is
limited for a reason this page doesn't cover.

## Reels

- A Reel can run up to **20 minutes**, but one over **3 minutes** isn't recommended to people who don't follow the
  account, so a Reel meant to reach new people stays at 3 minutes or less.
- Upload at 9:16, at least 720 pixels wide and 30 fps (Instagram takes 1.91:1 to 9:16).
- **Trial Reels** go to non-followers only, to test a Reel before sharing it with everyone. They need a public account
  with 200 followers (a professional account) or 1,000 (a personal one).
- **Music:** some business accounts don't get the licensed music library and use Meta's Sound Collection instead. Check
  that a trending sound is available to the account before the kit names it (`short-format.md`, Sound).

## Copy limits

- **Caption:** 2,200 characters, and about the first 125 show before "more", so the hook goes first.
- **Hashtags: 5 at most** on a post or a Reel (down from 30, since 2025-12-18). More than 5 and the post won't go up.
  Use 3 to 5.
- **Search:** Instagram search reads usernames, bios, captions, hashtags and places. Put the keywords and hashtags in
  the caption, not a comment.

## Links

- **A caption or comment link can't be clicked.** Write none there.
- **Where a link works:** the profile, which takes up to 5 links ("link in bio"); a product added with **Add products**
  (below); and a link on a post or Reel for accounts on Meta's paid Meta One plans, a few a month by plan.
- A call to action that points off Instagram ("It's on MakerWorld. Link in bio.") is allowed.

## Affiliate links

- **Add products:** Instagram's own affiliate tool puts a product on a Reel or post that viewers can tap. Amazon is one of
  the shops: it needs a US resident aged 18 or over with a public professional account, more than 1,000 followers and an
  Amazon Associates account that follows Amazon's terms. Meta is rolling it out gradually (news reports date the Amazon
  launch 2026-11-16), so check the account has it before the kit relies on it.
- Without it, an affiliate link goes in the profile's links, and the caption says where to find it.

## Disclosure

- **Paid partnership label:** a post or Reel with an affiliate link uses the "Paid partnership" label (no business
  partner needs to be tagged). So does any paid brand deal. Add it when posting.
- **AI label:** turn on "Add AI label" for photorealistic video or realistic-sounding audio made or changed with AI.
  Meta's own example is "a reel narrated with a realistic AI-generated voiceover", and it names no exception for the
  creator's own voice, so **a Reel narrated in the creator's own cloned voice gets the AI label**. A voice-over the
  creator recorded doesn't.
- Write them on the kit's `Labels:` line (`../publish-copy.md`): `Paid partnership`, `AI info`, or `none`. Meta's
  Content Publishing API takes both when a Reel is posted (`is_paid_partnership`, Instagram API with Facebook Login only;
  `is_ai_generated`), so a Content Board build that reads the `Labels:` line turns them on as it posts; an older build sets
  neither, so add them in the Instagram app. A Paid partnership post needs the account's branded content tools turned on
  in Instagram first, or Meta refuses it before anything is posted.

## Sources

Checked 2026-12-02 (the API lines 2026-12-03). Meta's help pages carry no dates of their own.

- Labels through the API (`is_ai_generated`, 2026-06-22; `is_paid_partnership`, 2026-04-22):
  https://developers.facebook.com/documentation/instagram-platform/changelog and
  https://developers.facebook.com/documentation/instagram-platform/content-publishing

- Hashtags: https://help.instagram.com/351460621611097 and the 5-hashtag announcement (2025-12-18):
  https://www.threads.com/@creators/post/DSalXGPCWM4
- Caption limit (Graph API reference, which still says 30 hashtags; the help page and announcement above are newer):
  https://developers.facebook.com/documentation/instagram-platform/instagram-graph-api/reference/ig-user/media
- Reel length and recommendations: https://help.instagram.com/225190788256708
- Reel upload sizes: https://help.instagram.com/1038071743007909
- Bio links: https://help.instagram.com/iphone-app/362497417173378
- Links on posts and Reels with Meta One: https://www.meta.com/help/subscriptions/1121274400471172/
- Affiliate products (Add products, Amazon): https://help.instagram.com/982341200806383 and
  https://help.instagram.com/991004943585580; launch coverage:
  https://retaildive.com/news/instagram-creators-add-amazon-affiliate-links-reels-posts/874889
- Paid partnership label with affiliate links: https://help.instagram.com/616901995832907 and
  https://www.facebook.com/business/help/128845584325492
- AI label: https://help.instagram.com/iphone-app/761121959519495
- Music for business accounts: https://www.facebook.com/business/help/402084904469945
- Trial Reels: https://help.instagram.com/1013292530224018
- Search: https://about.instagram.com/blog/announcements/break-down-how-instagram-search-works (2021-08-25)
