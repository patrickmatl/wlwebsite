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
seoTitle: 'Keyword: Benefit (2027)'            # about 60 characters
excerpt: 'One or two sentences with the keyword, one concrete price or fact.'   # about 155 characters
date: '2026-11-30'                              # publish date, not the year in titles
author: 'WL CreationX Team'
coverImage: '/images/blog/default.jpg'
tags: ['keyword', 'service', 'south africa']
category: 'Guides'
---
```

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

## Internal links

- 3 to 6 links per article: related guides (`/creative-industry-blog-pretoria/<slug>`),
  the matching service or pricing page, and `/get-in-touch-pretoria`.
- Check every slug exists. Link to existing pages only.
- Add the new article to `src/app/llms.txt/route.ts`. The sitemap picks it up automatically.

## Rules that must always hold

- **Coverage:** in person only at the Pretoria studio (Centurion and Pretoria East count
  as Pretoria). Everywhere else is remote by default. On-site work elsewhere is by
  arrangement, and travel is costed and agreed with the client first. Never write
  "no travel charge" outside Pretoria and never state a travel figure.
- **Founded 2013.** Hours Mon to Fri 08:00 to 17:00, Sat 08:00 to 15:00.
- **No file promises** (editable or native files) until the owner decides the wording.
- **No legal, medical or compliance advice.** Say "we design what you approve"; the
  client checks advertising rules and law with the right person. POPIA set-up is
  "practical set-up, not legal advice".
- **No invented clients, projects, reviews, numbers or certifications.**
- **No templated city pages.** A past Google manual action covered thin templated city
  pages. City or industry pages need genuinely unique copy and the owner's confirmation.
- Do not publish other firms' prices or names.

## After writing

```
npm test            # price guard + other checks
npx tsc --noEmit
```

Then branch, commit, push and open a pull request. After the deploy, request indexing
for the new URLs in Search Console (about 10 a day).
