# WL CreationX article template (Ubersuggest-style)

Use this for every new guide in `src/content/blog/*.mdx`. It is modelled on the way
Ubersuggest's article drafts are structured: a direct answer first, scannable key
takeaways, question-style headings that match how people search, and an FAQ.
Ubersuggest's drafts are a **format reference only**. Never publish their text as is
(they quote competitors' prices and unverified ranges). Write every article by hand.

## Before you write

1. **Pick the keyword.** Use Ubersuggest keyword research (no credits needed for
   suggestions). Prefer terms with real volume and low difficulty, for example
   "company profile design" (about 390 a month) over a town with 10 searches.
2. **One article, one question.** If a second keyword needs its own answer, write
   a second article.
3. **Check what exists.** `ls src/content/blog` and avoid duplicates. Link to related guides.
4. **Take prices only from `src/data/pricing.ts`.** The guard test
   (`src/lib/__tests__/guards.test.ts`) fails on any rand amount that is not in the
   catalogue. Never add derived totals or ranges the catalogue does not contain.

## File and front matter

File name = URL slug: `src/content/blog/<keyword-slug>.mdx`. Do not put the year in
new slugs. Titles say **2027** where a year helps (existing `-2026` slugs stay as they
are, because changing a URL breaks links).

```mdx
---
title: 'Question or benefit headline with the main keyword'
seoTitle: 'Keyword: Benefit (2027)'            # 60 characters or fewer
excerpt: 'One or two sentences with the keyword, one concrete price or fact.'   # about 155 characters
date: 'YYYY-MM-DD'                              # publish date (the day you publish), not the year in titles; never copy an old 2026 date
updated: 'YYYY-MM-DD'                           # omit for a new guide; set only on a guide you have changed
author: 'WL CreationX Team'                     # the code and test currently pin this; owner default D4 wants 'Published and maintained by WL CreationX' (code change pending)
coverImage: '/images/blog/default.jpg'
tags: ['keyword', 'service', 'south africa']
category: 'Guides'
---
```

**`title` and `excerpt`** are copied word for word into `llms.txt` (under Optional, Guides), where an
assistant reads them without the guide around them. They follow the same rules as the body: catalogue
prices only, 2027 rather than 2026, no software brand or native file format such as Figma, Photoshop,
AI or PSD (owner decision D2), no other firm's name, and nothing the guide does not say.
`llms.test.ts` fails on a software brand or native file format in either field.

**`updated`** is optional and means one thing: the day a reader would see a difference in the
guide (words, a price, an FAQ answer). A typo fix does not count. Leave it out of a new guide.
When you change a published guide, set it to that day. Never set a later day, and never a day
before `date`. Keep `date`, the slug and the cover image as they are. Nothing on the page shows
`updated` (owner decision D3 keeps new dates out of visible copy). It feeds three machine-readable
places: `dateModified` in the Article JSON-LD, the `article:modified_time` social tag and the
sitemap `lastmod`, which reads `updated` and falls back to `date`.

A guide first published from 2026-12-01 to 2026-12-31 shows no date on its page or on the guides
hub, because owner decision D3 allows no new visible date that reads 2026. Its `date` still feeds
`datePublished`, the sitemap and the social tags. `NO_VISIBLE_DATE_FROM` in `src/lib/blog.ts` holds
the cut-off.

## Body structure

1. **Direct answer (bold, 2 to 4 sentences).** Answers the title question completely,
   with the keyword and the catalogue price. This is what Google and AI answers quote.
2. **`## Key takeaways`** with 4 to 6 short bullets, each starting with a bold phrase.
3. **Question-style `##` headings** that match real searches ("What should a logo brief
   include?"), each followed by a direct answer in the first sentence, then detail.
   Use `###` for sub-questions. Use lists and numbered steps where a reader would scan.
4. **Prices section** (when relevant): list catalogue prices and link the pricing page.
5. **Mistakes to avoid** or a short checklist.
6. **`## Frequently asked questions`** with 3 to 5 `###` questions, 1 to 3 sentence answers.
7. **`## Work with a Pretoria studio`**: one paragraph, studio address, call to action
   linking to `/get-in-touch-pretoria`.

Aim for 600 to 1,000 words. Plain South African English, no filler, no hype words.

## The FAQ contract

Code reads the FAQ section and builds the FAQPage markup from it (`src/lib/article-faq.ts`), so
the markup always says what the reader sees. That only works if the section keeps this shape:

- The heading is exactly `## Frequently asked questions`: level 2, those words.
- Every question is its own `###` heading and ends in `?`. Write 3 to 5 questions.
- Each answer is 1 to 3 plain sentences under its question. Inline links such as
  `[text](/path)` are fine; reference-style links (`[text][ref]` with a `[ref]: /path` line) are
  not. No lists, tables, code, images or headings inside an answer: a question whose answer is
  anything but plain prose is left out of the markup, and `articles.test.ts` fails the guide so
  the gap is fixed before it ships.
- Only `## Work with a Pretoria studio` may follow the FAQ. The first `##` heading after it
  ends the section.

## Internal links

- 3 to 6 links per article: related guides (`/creative-industry-blog-pretoria/<slug>`),
  the matching service or pricing page, and `/get-in-touch-pretoria`.
- Check every slug exists. Link to existing pages only.
- Nothing to register for the sitemap or `llms.txt`. Both are generated from one route registry
  (`src/lib/site-routes.ts`), which reads `src/content/blog` from disk, so a new post is picked up
  automatically: its title and excerpt go into `llms.txt`, and its `updated` (or else its `date`)
  becomes the sitemap `lastmod`. Do not edit the llms route or the sitemap to add a post.
- Add the slug to a cluster in `src/data/guide-clusters.ts`. The cluster groups the guide in
  `llms.txt`, on the guides hub and in the related-guides blocks, and the internal-links test
  fails a post that is in none.

## Rules that must always hold

- **Coverage:** in person only at the Pretoria studio (Centurion and Pretoria East count
  as Pretoria). Everywhere else is remote by default. On-site work elsewhere is by
  arrangement, and travel is costed and agreed with the client first. Never write
  "no travel charge" outside Pretoria and never state a travel figure.
- **Founded 2013.** Hours Mon to Fri 08:00 to 17:00, Sat 08:00 to 15:00.
- **No file promises, and no software brands or native file formats** (Figma, Photoshop, the AI and
  PSD formats; no "native", "editable", "source" or "open" files). The one permitted sentence is the
  `STANDARD_INCLUSIONS` wording in `src/data/pricing.ts`, and only on price and service pages, never in a
  guide (owner decision D2).
- **No legal, medical or compliance advice.** Say "we design what you approve"; the
  client checks advertising rules and law with the right person. POPIA set-up is
  "practical set-up, not legal advice".
- **No invented clients, projects, reviews, numbers or certifications.**
- **No templated city pages.** A past Google manual action covered thin templated city
  pages. City or industry pages need genuinely unique copy and the owner's confirmation.
- Do not publish other firms' prices or names.

## After writing

`npm test` also enforces rules this page does not otherwise spell out:

- seoTitle of 60 characters or fewer.
- The closing paragraph contains "2013".
- At least three "## ...?" headings outside the FAQ.
- The only external host allowed is support.google.com.
- No Markdown tables and no unescaped braces.
- Keyword-owner anchors must point where the keyword map says.
- No "information regulator" or "popia act".
- No turnaround figures.
- A guide dated before 2026-12-01 shows a visible 2026 date and skips the 600 to 1,000 word audit, so give a new guide its real publish date.

```
npm test            # price guard, and every rule on this page: articles.test.ts audits each guide
npx tsc --noEmit
```

Then branch, commit, push and open a pull request. After the deploy, request indexing
for the new URLs in Search Console (about 10 a day).
