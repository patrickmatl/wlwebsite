# Business listing master record

Copy listing text from this file and nowhere else. It covers the Google Business Profile, Bing Places, Apple Business Connect and every directory. If a listing and this file disagree, the listing is wrong and gets fixed.

Last reviewed 1 December, against `src/data/business.ts` and `src/data/pricing.ts`.

Keeping it true:

- Contact details and hours come from `src/data/business.ts`. Change them there first, then here, then on each listing.
- Every rand amount comes from `src/data/pricing.ts`. If a price changes there, change the same amount in sections 8 to 10 on the same day, and edit any scheduled Business Profile post that quotes it.
- Nothing here promises more than the catalogue does. Where the catalogue lists what a service includes, the text below uses that list.
- Reviews, directory steps and review replies are in `docs/marketing/reviews-and-directories.md`.

## 1. Master record

Copy exactly, on every listing.

```
WL CreationX
Park Lane West Building, 194 Bancor Ave
Waterkloof Glen, Pretoria, Gauteng, 0181, South Africa
+27 62 369 3769   (local format 062 369 3769)
info@wlcreationx.co.za
https://wlcreationx.co.za/
Mon-Fri 08:00-17:00, Sat 08:00-15:00, Sunday closed
Founded 2013
```

| Field | Value |
|---|---|
| WhatsApp | https://wa.me/27623693769 |
| Pin | -25.7864982, 28.2819014 |
| Plus code | 677J+CQ Pretoria |
| Google Maps listing | https://maps.google.com/?cid=11662630280010273748 |
| Review link | https://wlcreationx.co.za/review |
| Logo | https://wlcreationx.co.za/images/brand/logo-512.png |
| Facebook | https://www.facebook.com/wlcreationx |
| Instagram | https://www.instagram.com/wlcreationx |
| LinkedIn | https://www.linkedin.com/company/wlcreationx |

How to use it:

- Write "Bancor Ave" the way Google shows it. Do not swap between "Ave" and "Avenue" in address fields.
- The only founded year is 2013. The About page mentions that the business was registered in 2016. Leave 2016 out of every "founded", "established" and "year" field.
- Use the business email, info@wlcreationx.co.za, to register on every directory. Never a personal address.
- Leave postal address and P.O. box fields empty unless the owner confirms a real one.
- The site and schema write "WL CreationX". The profile on Google reads "WL Creationx". Check which one is on the name sign (section 12). Name edits can trigger a review, so change the casing in a quiet week, not on the same day as a category edit.

Never use, because these are wrong or belong to someone else:

| What | Why it is on this list |
|---|---|
| 210 Albertus St, La Montagne, and Chambord Apartments | The old address. Still printed on several directories. |
| Lynnwood Ridge as the suburb, and postcodes 0183, 0184 and 0152 | Variants that came with the old address. |
| 060 019 6232 and 072 718 5499 | Numbers on a directory page that belong to other businesses. |
| 081 394 8888 | An alternate number on one directory. Use it only if the owner confirms it is a studio line. |
| Founded 2004, 2015 or 2016 | The studio was founded in 2013. |
| Any email other than info@wlcreationx.co.za | Some listings carry a personal address. |

## 2. Coverage wording

The rule: meetings happen in person at the Pretoria studio, shoots happen on location in Pretoria, and everything else is remote by default. Use one of these two texts wherever a listing has room to say where the studio works.

Long form:

```
Meetings are in person at our Pretoria studio. Photography and video shoots happen on location in Pretoria, including Centurion and Pretoria East. Everywhere else in South Africa we work remotely by video call, email and courier. On-site work outside Pretoria is by arrangement, and travel is costed and agreed with you first.
```

Short form:

```
Meet us at our Pretoria studio. We work remotely with clients across South Africa.
```

Leave out of every listing:

- Any promise about travel costs outside Pretoria and Centurion, and any travel amount.
- "We visit clients across Gauteng", and any claim of in-person work in Johannesburg, Midrand, Sandton, the East Rand or anywhere else outside the Pretoria metro.
- "Nationwide" next to anything that sounds like an in-person visit.
- Any statement about taxes, any offer, any delivery time the catalogue does not state, and any claim of support or revisions beyond what the catalogue lists.
- Software or platform names. If a listing asks what the studio builds websites on, the only approved wording is "a content management system such as WordPress".

Client meetings are in person at the studio only, so no listing mentions meetings at client premises in Pretoria or Centurion. If the owner decides otherwise, add the wording here first (section 12, item 8).

## 3. Descriptions

Use these three texts and no others. None carries a link, a phone number or a price. The limits are Google's.

Profile description, 661 characters of the 750 allowed (also the long text for directories with room):

```
WL CreationX is a graphic design and web design studio in Waterkloof Glen, Pretoria, working with businesses since 2013. We design logos, brand identities, websites and online shops, packaging, company profiles and annual reports, and we produce photography and video. Our prices are published on our website, the scope is agreed in writing before work starts, and design projects have two rounds of changes built into the quoted price. You are welcome to meet us at the studio by arrangement. Businesses elsewhere in South Africa work with us remotely by video call, email and courier. On-site work outside Pretoria is by arrangement, with travel agreed first.
```

Medium, 283 characters (directories with a 300-character box):

```
WL CreationX is a design studio in Waterkloof Glen, Pretoria, working with businesses since 2013: logos, branding, websites and online shops, packaging, annual reports, photography and video. Prices are published on our website, and the scope is agreed in writing before work starts.
```

Short, 150 characters:

```
Graphic and web design studio in Waterkloof Glen, Pretoria, since 2013. Logos, branding, websites, packaging, photography and video. Prices published.
```

What these texts leave out on purpose: any "Johannesburg in person" or "Gauteng clients in person" claim, any sentence about who owns the files, any "call, WhatsApp or visit us" line (the hours field already says when), and any revision count other than the catalogue wording.

Plain services list, for directories that ask for one:

```
Logo design, brand identity design, business card and letterhead design, brochure and flyer design, company profile design, packaging design, annual report design, ESG report design, presentation design, website design, e-commerce website design, website maintenance, SEO, Google Ads management, social media design, product and corporate photography, corporate video, drone video
```

## 4. Categories

Reconcile the live list to the end state below. Change one category at a time and wait at least 14 days between changes. Read the live list first and write it down; the last reading in the repo is from 30 November.

| Category | Decision | Reason |
|---|---|---|
| Graphic designer | Primary. Keep for now. | The 30 November local scan was for this term and the studio ranked first at the office. |
| Web designer (use the closest label Google's picker offers; never hold both "Web designer" and "Website designer") | Keep or add | The largest search demand among the studio's services is for web design. |
| Branding agency | Keep or add | Brand identity packages are core to the catalogue. |
| Marketing agency | Test from February, after the January local scans | Crowded category and may dilute the others. Remove it after eight weeks if the profile's Performance page shows no related search terms. |
| Commercial photographer | Optional | Product, corporate and event photography are in the catalogue. Many searches for photographers are for weddings and portraits, so calls can come from the wrong audience. |
| Video production service | Skip for now | Little local demand, and it dilutes the list. |
| Design agency, Internet marketing service, E-commerce agency | Skip | Near-duplicates of the rows above. Google asks for the fewest categories that describe the core business. |
| Web hosting company | Keep it off | Removed on 30 November. The studio does not sell hosting. |

Primary category test, decided in February and not before: demand favours web design, but do not swap the primary on a hunch. Run a "web designer" local scan now as a baseline. If, after the review push, that scan is clearly worse than the "graphic designer" scan, test a primary swap for four weeks, change nothing else in that window, and compare the scans before and after.

## 5. Service area

Pretoria metro only. Google allows up to 20 areas and says the whole area should not be more than about two hours' drive from the business. Enter only places where the studio works in person.

- Enter: Pretoria, Centurion, and the Pretoria East suburbs the owner confirms (section 12, item 4). The site's Pretoria East page names Lynnwood, Brooklyn, Garsfontein, Faerie Glen and Moreleta Park, and no drive time to Menlyn is stated until section 12, item 14 is answered.
- Remove: every area outside the Pretoria metro, including the Mhlanga, Middelburg and Mpumalanga entries recorded on the profile on 30 November. Remote work does not need a service-area entry.
- Keep the street address visible only if the name sign at the address is confirmed (section 7). Google expects permanent signage with the business name at a published address. If there is none, stop and tell whoever is helping: the choices are to add a sign or to hide the address and list the studio as a service-area business, and that changes this file.

## 6. Hours

Regular hours: Mon-Fri 08:00-17:00, Sat 08:00-15:00, Sunday closed. Confirmed by the owner on 30 November.

If visits turn out to be by appointment only, tell whoever is helping. Google asks appointment-only businesses not to list hours, and the wording in section 10 changes.

Special hours. Enter only dates the owner has confirmed. Never publish holiday hours the owner has not confirmed. Dates are computed and should be checked against the official gazette.

| Date | Holiday | Open? |
|---|---|---|
| Wed 16 Dec | Day of Reconciliation | Owner to fill in |
| Fri 25 Dec | Christmas Day | Owner to fill in |
| Sat 26 Dec | Day of Goodwill | Owner to fill in |
| Fri 1 Jan | New Year's Day | Owner to fill in |
| Mon 22 Mar | Human Rights Day (21 March is a Sunday) | Owner to fill in |
| Fri 26 Mar | Good Friday | Owner to fill in |
| Mon 29 Mar | Family Day | Owner to fill in |
| Tue 27 Apr | Freedom Day | Owner to fill in |
| Sat 1 May | Workers' Day | Owner to fill in |
| Wed 16 Jun | Youth Day | Owner to fill in |

Also ask whether the studio shuts over the festive period, and for which dates. Enter it as special hours or a temporary closure.

## 7. Attributes and settings

| Item | Setting | Note |
|---|---|---|
| Opening date | 2013 | Edited on 30 November and pending review. Confirm it now shows 2013. |
| Website | https://wlcreationx.co.za/ | The homepage, with https and the trailing slash. Do not point the profile's website field at a service page. The pillar page goes on the "Web design" service and product entries (sections 8 and 9). |
| Phone | +27 62 369 3769 | The same number as the master record. |
| Appointment link | Leave blank | Add one only if a real booking page exists. |
| Messaging | Nothing to turn on | Google retired Business Profile chat in July 2024. The WhatsApp link can stay where the editor still accepts one. |
| Social profiles | Facebook, Instagram and LinkedIn from section 1 | Facebook was added on 30 November. |
| Attributes | "Online estimates" and "Onsite services" | Both are true: quotes are given online, and shoots happen on site in Pretoria. Leave identity and accessibility attributes off until the owner confirms each one. |
| Name sign | Photograph the name sign or the building directory board (shot EXT-02) | Google expects permanent signage with the business name. Without it, the address may not be eligible to show. |

## 8. Services

Where: Business Profile editor, Edit services. Each description is 300 characters or fewer. Prices appear only where the item is in `src/data/pricing.ts`, with the catalogue ids on the line below. Items marked "from" say "from" or "starts at" in the text. Rename "Social media management" to "Social media design" and merge any duplicates. If a category is not on the profile, file the service under the nearest category that is; do not add a category to hold a service.

### S01. Logo design (Graphic designer)

> Logo concepts designed from scratch for your business. Choose 2, 4 or 6 concepts at R2,080, R3,120 or R4,160. Each includes one final logo, print-ready files and two revision rounds.

Ids: `logo-2`, `logo-4`, `logo-6`. Link: `/logo-design-pretoria`.

### S02. Brand identity design (Branding agency)

> A logo package with a brand colour palette and typography guide, three logo-based patterns, a letterhead design and email signatures. Standard Essentials is R6,683 and includes three creative concepts and four revision rounds. Six packages are listed on our website.

Id: `brand-standard-essentials`. Link: `/branding-solutions-pretoria`.

### S03. Business card and letterhead design (Graphic designer)

> Business card design is R1,040 and letterhead design is R1,290. Each comes with two options to choose from and one final concept.

Ids: `business-card`, `letterhead`. Link: `/pricing/graphic-design-pretoria#business-stationery`.

### S04. Brochure and flyer design (Graphic designer)

> Z-fold brochure design is R2,590 and flyer design (A6 to A4) starts at R950. Both include two options to choose from, one final concept, print-ready files and two revision rounds. Printing is quoted separately once we have your quantity, size, stock and finish.

Ids: `brochure`, `flyer`. Link: `/pricing/print-design-pretoria`.

### S05. Company profile design (Graphic designer)

> Company profile design is R780 per page, with two options to choose from, one final concept and print-ready files. The price depends on how many pages you need.

Id: `company-profile`. Link: `/company-profile-design-pretoria`.

### S06. Packaging and label design (Graphic designer)

> Label or sleeve design for a single product starts at R4,850: concept development, print-ready artwork and dieline setup. A range of three to five products is R9,850, with one master design system applied across the range.

Ids: `packaging`, `packaging-range`. Link: `/pricing/packaging-design-pretoria`.

### S07. Annual report design (Graphic designer)

> Annual report design of up to 24 pages is R18,500: cover concept, full interior layout, financial tables and charts typeset and styled, and print-ready artwork plus a screen-optimised PDF. The price assumes you supply final copy and signed-off figures.

Id: `annual-report`. Link: `/pricing/annual-report-design-and-print-pretoria`.

### S08. ESG and sustainability report design (Graphic designer)

> Basic ESG report design (up to 12 pages) is R7,500. A sustainability or ESG report of up to 24 pages is R16,500 and includes a cover concept, interior layout, sustainability data shown as charts and infographics, and print-ready artwork plus a screen-optimised PDF.

Ids: `esg-report-basic`, `esg-report`. Link: `/pricing/sustainability-esg-report-design-services-pretoria`.

### S09. Presentation design (Graphic designer)

> Presentation concept pack R3,500: a custom template, one final concept and five template slides. Professional presentation deck R6,500: up to 25 custom slides, advanced branding and infographics, and two revision rounds.

Ids: `powerpoint`, `presentation-professional`. Link: `/pricing/presentation-design-services-pretoria`.

### S10. Brand guidelines (Branding agency)

> A brand guidelines document for R6,500: logo usage rules and clear space, a colour, typography and imagery system, and do and do-not examples any supplier can follow.

Id: `brand-guidelines`. Link: `/pricing/graphic-design-pretoria`.

### S11. Social media design (Graphic designer)

> Social media template pack R2,850, story templates from R950, and monthly design packages from R3,500 per month with a monthly template set and profile and story artwork.

Ids: `social-templates`, `social-story-templates`, `social-essential`. Link: `/pricing/social-media-pretoria`.

### S12. Signage and pull-up banner design (Graphic designer)

> Signage and advertising board design starts at R1,560 and varies with the size of the board. Pull-up banner design is R1,450, with print-ready artwork at full size. We design the artwork; fabrication, printing and installation are quoted by your supplier.

Ids: `signage`, `pullup-banner`. Link: `/signage-design-pretoria`.

### S13. Web design (Web designer)

> Responsive website design with content management and SEO setup. Business website design is from R8,980, a six-page website is R14,780 and a nine-page website is R17,420. The final price depends on page count and functionality.

Ids: `website`, `website-6`, `website-9`. Link: `/web-design-pretoria` once that page returns 200 (it is the pillar page); until then `/pricing/website-design-pretoria`.

### S14. E-commerce website design (Web designer)

> An online store with payment gateway integration and a product catalogue. Basic is R19,780. Advanced is R23,690 and adds a larger catalogue, customer accounts and order history. Premium is R27,980 and adds custom features built to the brief.

Ids: `ecommerce`, `ecommerce-advanced`, `ecommerce-premium`. Link: `/pricing/ecommerce-pretoria`.

### S15. Website maintenance (Web designer)

> Essential is R1,500 per month: software and plugin updates, security monitoring and monthly backups. Professional is R3,500 per month and adds content updates and performance monitoring.

Ids: `maintenance-essential`, `maintenance-professional`. Link: `/pricing/website-maintenance-pretoria`.

### S16. SEO services (Marketing agency, once that category is added)

> Essential SEO is R4,850 per month: keyword research, on-page SEO, a technical SEO audit and monthly performance reports. Local SEO setup is from R2,850. No ranking is guaranteed.

Ids: `seo-essential`, `seo-local-setup`. Link: `/pricing/seo-pretoria`.

### S17. Google Ads management (Marketing agency, once that category is added)

> Starter is R4,850 per month: campaign built and launched, keyword and negative-keyword management and a monthly performance report. Advertising spend is paid by you directly to Google.

Id: `google-ads-starter`. Link: `/pricing/google-ads-pretoria`.

### S18. Corporate video production (nearest category on the profile, because "Video production service" is skipped in section 4)

> Corporate video package R21,500: a full-day two-camera shoot, scripting and interview direction, a 2 to 3 minute main film, three social cutdowns and three revision rounds. Shoots are in Pretoria; elsewhere by arrangement.

Id: `video-corporate`. Link: `/videography-services-pretoria`. The Starter video (`corporate-video-starter`) can be a product.

### S19. Brand story video (same category as S18)

> Brand story video R12,500: a half-day shoot and a finished film of 60 to 90 seconds with licensed music, a colour grade and two revision rounds. Shoots are in Pretoria; elsewhere by arrangement.

Id: `video-brand`. Link: `/videography-services-pretoria`.

### S20. Event video coverage (same category as S18)

> Event coverage R9,850: up to 6 hours on site in Pretoria, a highlights reel of 90 to 120 seconds and a next-day teaser clip. Elsewhere by arrangement, with travel agreed first.

Id: `video-event`. Link: `/videography-services-pretoria`.

### S21. Drone video (same category as S18)

> Starter R4,500: up to one hour of aerial filming, an edited highlight clip and Full HD delivery. Business R7,900: a half-day aerial shoot with music, colour grading, 4K delivery and stills. Flights are in Pretoria; elsewhere by arrangement.

Ids: `drone-starter`, `drone-business`. Link: `/pricing/drone-video-pretoria`.

### S22. Product photography (Commercial photographer, if added; otherwise the nearest category)

> Product photography R3,850: up to 15 products, studio lit, with multiple angles per product and retouched, web-ready files.

Id: `photo-product`. Link: `/photography-services-pretoria`.

### S23. Corporate and team photography (same category as S22)

> Corporate and team shoot R6,450: a half-day on site in Pretoria, up to 20 staff headshots, office and culture candids and two revision rounds.

Id: `photo-corporate`. Link: `/photography-services-pretoria`.

### S24. Event photography (same category as S22)

> Event photography R4,950: up to 5 hours of coverage in Pretoria, same-week gallery delivery and full-resolution originals.

Id: `photo-event`. Link: `/photography-services-pretoria`.

Optional services. Add one only when the owner confirms the studio actively sells it:

- Photo retouching (`photo-retouch`, R450 per image, minimum 5 images).
- Animated logo sting (`logo-sting`, R2,950).
- Campaign landing page design (`ads-landing-page`, from R4,850).
- Email marketing (`email-essential`, R2,850 per month).
- Content marketing (`content-essential`, R3,850 per month).
- Newer lines: invitation suite (`invitation-suite`, from R2,950), CV design (`cv-design`, R1,950), book layout (`book-layout`, R650 per page), corporate gift artwork (`corporate-gift-artwork`, R2,450) and merch artwork (`merch-artwork`, R1,560). Copy the plain deliverables from the catalogue, and leave out any line that promises particular working files.

## 9. Products

Where: Business Profile editor, Edit products. Names stay within the editor's limit of about 58 characters. For "from" items the price field takes the base amount and the name says "from". Every button is "Learn more" with the link shown.

| # | Name | Price field | Description | Id | Link |
|---|---|---|---|---|---|
| P01 | Logo design, 2 concepts | R2,080 | Two logo concepts, one final logo, print-ready files and two revision rounds. | `logo-2` | `/logo-design-pretoria` |
| P02 | Logo design, 4 concepts | R3,120 | Four logo concepts, one final logo, print-ready files and two revision rounds. | `logo-4` | `/logo-design-pretoria` |
| P03 | Logo design, 6 concepts | R4,160 | Six logo concepts, one final logo, print-ready files and two revision rounds. | `logo-6` | `/logo-design-pretoria` |
| P04 | Corporate Identity Pack 1 | R4,160 | Two logo concepts, one final logo, business card, letterhead and email signature design, and two revision rounds. | `ci-1` | `/pricing/graphic-design-pretoria#corporate-identity-packs` |
| P05 | Brand identity, Standard Essentials | R6,683 | Three creative concepts, four revision rounds, a final logo package, a colour palette and typography guide, three logo-based patterns, a letterhead design and email signatures. | `brand-standard-essentials` | `/branding-solutions-pretoria` |
| P06 | Business website design (from) | R8,980 | Custom responsive design, content management and basic SEO setup. The final price depends on page count and functionality and is confirmed in a written quote. | `website` | `/web-design-pretoria` once live, until then `/pricing/website-design-pretoria` |
| P07 | Website design, 6 pages | R14,780 | Six custom pages, mobile responsive design, SEO setup and analytics, and content management. | `website-6` | `/pricing/website-design-pretoria` |
| P08 | E-commerce website, Basic | R19,780 | An online store with payment gateway integration and a product catalogue. | `ecommerce` | `/pricing/ecommerce-pretoria` |
| P09 | Label or sleeve design, single product (from) | R4,850 | Concept development, print-ready artwork and dieline setup for one product. Additional pack formats are quoted per format. Printing is quoted separately. | `packaging` | `/pricing/packaging-design-pretoria` |
| P10 | Annual report design, up to 24 pages | R18,500 | Cover concept and full interior layout, financial tables and charts typeset and styled, and print-ready artwork plus a screen-optimised PDF. Assumes you supply final copy and signed-off figures. | `annual-report` | `/pricing/annual-report-design-and-print-pretoria` |
| P11 | Product photography, up to 15 products | R3,850 | Studio-lit photography with multiple angles per product and retouched, web-ready files. | `photo-product` | `/photography-services-pretoria` |
| P12 | Brand story video | R12,500 | Half-day shoot, a 60 to 90 second finished film, licensed music, colour grade and two revision rounds. Shoots are in Pretoria; elsewhere by arrangement. | `video-brand` | `/videography-services-pretoria` |

Optional products:

| # | Name | Price field | Description | Id | Link |
|---|---|---|---|---|---|
| P13 | Startup brand package | R9,999 | Logo design, business card design, a basic five-page website, social media templates, a brand style guide and an email signature. | `bundle-startup` | `/service-bundles-pretoria` |
| P14 | Essential SEO, per month | R4,850 | Keyword research, on-page SEO, a technical SEO audit and monthly performance reports. No ranking is guaranteed. | `seo-essential` | `/pricing/seo-pretoria` |
| P15 | Website maintenance, Essential, per month | R1,500 | Software and plugin updates, security monitoring and monthly backups. | `maintenance-essential` | `/pricing/website-maintenance-pretoria` |

## 10. Questions and answers

First check whether the box exists. Open the listing on a phone, not signed in as the owner, and look for "Questions & answers" or an "Ask" button. Reports say Google is replacing the public Q&A box with an AI "Ask" button, and availability varies by region, so it may not show in South Africa.

- If the box shows: post each question as the business and answer it yourself. Answer new questions within two working days, and report spam.
- If it does not: the same answers still work as the FAQ in a visit-the-studio section on the website, as the wording behind the services and products above, and as plain facts for the assistants that read the site and the profile.

Answers stay under about 350 characters and use only what the site or the catalogue already says.

### Q1. Where is WL CreationX, and can I visit the studio?

> Our studio is at Park Lane West Building, 194 Bancor Ave, Waterkloof Glen, Pretoria. You are welcome to meet us here by arrangement. Call or WhatsApp us on the number on this profile to arrange a time.

Source: `src/data/business.ts`. Drive times and parking are left out until the owner answers section 12, item 14. "Arrange a time" is true whether visitors may drop in or not (section 12, item 2).

### Q2. What are your opening hours?

> Monday to Friday 08:00 to 17:00 and Saturday 08:00 to 15:00. We are closed on Sundays.

Source: `BUSINESS.openingHours`. Add a line about public holiday hours only after special hours are entered (section 6).

### Q3. How much does a logo cost?

> Logo design is R2,080 for 2 concepts, R3,120 for 4 concepts or R4,160 for 6 concepts. Each includes one final logo, print-ready files and two revision rounds.

Source: `logo-2`, `logo-4`, `logo-6`.

### Q4. How much does a website cost?

> Business website design starts at R8,980. A six-page website is R14,780, a nine-page website is R17,420 and a basic online shop is R19,780. The final price depends on page count and functionality, and we confirm it in a written quote.

Source: `website`, `website-6`, `website-9`, `ecommerce`. The sentence about the final price is the catalogue note on `website`.

### Q5. Do you work with clients outside Pretoria?

> Yes. Meetings are in person at our Pretoria studio, and we work with clients across South Africa remotely by video call, email and courier. On-site work outside Pretoria can be arranged, and travel is costed and agreed with you first.

Source: section 2 of this file.

### Q6. How does payment work?

> We send a fixed quote. A 50% deposit books the work into our schedule and the balance is due on handover.

Source: the legal terms page, section 5; the homepage and the logo page say the same.

### Q7. How many rounds of changes are included?

> Design projects have two rounds of changes built into the quoted price, and some packages list more, as shown on each package. An additional round is R520.

Source: `STANDARD_INCLUSIONS` and `extra-revision`. The brand identity packages list four rounds.

### Q8. Who owns the final artwork? (hold)

> You own the artwork on final payment, delivered as final print-ready and web-ready files; native working files are not included and can be quoted separately.

Source: `STANDARD_INCLUSIONS`, word for word. Do not shorten it, reword it or add to it. The owner's rule allows this sentence on price and service pages. Whether it may also go into the profile Q&A is an open decision (section 12, item 9). Do not post this question until the owner says yes.

### Q9. Is there a package for a new business?

> Yes. The Startup brand package is R9,999 and includes logo design, business card design, a basic five-page website, social media templates, a brand style guide and an email signature.

Source: `bundle-startup`.

### Q10. Do you handle printing?

> We prepare print-ready artwork and can manage the print run through to delivery. Printing is bought in from trade printers and quoted separately once we have your quantity, size, stock and finish.

Source: `print-supply`.

### Q11. Do you publish your prices?

> Yes. Prices for logos, websites, packaging, annual reports, photography, video and more are on our website, so you can see the cost before you brief us. Printing and larger custom projects are quoted once we have the details.

Source: the price pages; `print-supply` and the custom development items.

### Q12. Do you offer photography and video?

> Yes. Product photography (up to 15 products, studio lit) is R3,850, a corporate and team shoot is R6,450 and a brand story video is R12,500. Shoots on site are in Pretoria; elsewhere is by arrangement, with travel agreed first.

Source: `photo-product`, `photo-corporate`, `video-brand`; section 2 of this file.

Spare answers, for when someone asks:

- Do you sign NDAs? "Yes. We are happy to sign a non-disclosure agreement." (The contact page FAQ says the same.)
- Do you do social media? "We design social media content: a template pack at R2,850, story templates from R950, and monthly design packages from R3,500 per month." Say "design", not "management", until the owner confirms what the monthly packages include (section 12, item 6).

## 11. Photos and video

Google's specifications:

- Photos: JPG or PNG, 10 KB to 5 MB, 720 by 720 pixels recommended and 250 by 250 as the minimum. In focus, well lit, and no heavy filters or significant alterations.
- Videos: up to 30 seconds, up to 75 MB, 720p or higher.
- The logo and the cover photo are separate slots. If the cover photo is poor, Google may choose a customer photo instead.

Consent and ownership:

- Every identifiable person needs to say yes in writing or on WhatsApp. The same goes for any client whose premises, products or people appear.
- Show client work only where the client agreed. Use only designs the studio is sure it made and may show. The images in `public/images/logos` are described on the site as the studio portfolio, and the owner should confirm each one before it goes on Google.
- The institutional marks in `public/images/clients` stay off Google. They are organisations the studio worked for, not identities it designed.

Plan: one half-day shoot on a weekday between 10:00 and 14:00 in daylight, on a phone held in landscape, with surfaces cleared and no client data on any screen. Allow about three hours for batches 1 and 2. After that, add three or four new photos and one clip a month, taken from real work. Target 25 photos on the profile by the end of February.

| ID | Shot | Type | Batch |
|---|---|---|---|
| ID-01 | Logo, square, plain background. Export at 720 px or larger; one logo only, no tagline | Logo | 1 |
| ID-02 | Cover: the studio or a clean set of work, landscape, subject central because crops vary. No collage, no text | Cover | 1 |
| EXT-01 | Building from the street in daylight, building name visible | Exterior | 1 |
| EXT-02 | Name sign or building directory board showing WL CreationX | Exterior | 1 |
| EXT-03 | The approach from Bancor Ave to the door, or the nearest landmark | Exterior | 1 |
| EXT-04 | Visitor parking (only if the owner confirms visitor parking exists, section 12, item 14) | Exterior | 1 |
| INT-01 | Meeting or reception area, tidy | Interior | 1 |
| INT-02 | Studio floor: desks and screens, nothing client-confidential on screen | Interior | 1 |
| INT-03 | Meeting table with printed samples and swatches | Interior | 1 |
| INT-04 | Photography set or light table, if one exists | Interior | 2 |
| INT-05 | Shelf or wall of printed samples and packaging | Interior | 2 |
| WRK-01 | Designer at the screen working on a layout (face only with consent) | At work | 1 |
| WRK-02 | Hands sketching logo ideas in a notebook, a brief beside it | At work | 1 |
| WRK-03 | Printed colour proof held against the screen | At work | 1 |
| WRK-04 | A meeting at the studio, staged with colleagues (never a real client without consent) | At work | 2 |
| WRK-05 | Video edit timeline on screen | At work | 2 |
| WRK-06 | A packaging mock-up being assembled | At work | 2 |
| TEAM-01 | Team group at the studio (every person consents; names only if they ask) | Team | 2 |
| TEAM-02 | Individual portraits (same consent rule) | Team | 3 |
| WORK-01 | Six logos in a grid on a neutral background, from the studio's own portfolio | Work | 1 |
| WORK-02 | Stationery flat-lay: card, letterhead, envelope | Work | 1 |
| WORK-03 | Annual or ESG report spreads on a table | Work | 2 |
| WORK-04 | Packaging range on a shelf-style set | Work | 2 |
| WORK-05 | Website on a laptop and a phone | Work | 1 |
| WORK-06 | Brochure, company profile pages and business cards | Work | 2 |
| WORK-07 | Presentation slides on a monitor | Work | 2 |
| WORK-08 | Social media graphics on a phone | Work | 2 |
| WORK-09 | Signage or a pull-up banner in place (only with the client's yes) | Work | 3 |
| PHO-01 | Corporate headshot sample (a colleague, or a model release) | Team or work | 2 |
| PHO-02 | Product photography: one product before and after | Work | 2 |
| PHO-03 | Event photography sample (with the host's permission) | Work | 3 |
| PHO-04 | Aerial photo of a public area in Pretoria | Work | 3 |

Batch 1 is 15 photos: ID-01, ID-02, EXT-01 to EXT-04, INT-01 to INT-03, WRK-01 to WRK-03, WORK-01, WORK-02 and WORK-05.

Videos, each 30 seconds or less, 720p or higher and under 75 MB. Post VID-01 and VID-02 in week 1, then one clip a month.

| ID | Length | Clip |
|---|---|---|
| VID-01 | 20 to 25 s | Studio walk-through: street, door, desks, a layout on screen. Captions on, no voice needed |
| VID-02 | 15 to 20 s | Arriving: from the street to the door (include parking only once section 12, item 14 confirms it) |
| VID-03 | 25 to 30 s | Logo process time-lapse: sketch, screen, final on a mock-up |
| VID-04 | 15 to 20 s | A packaging mock-up turning |
| VID-05 | 20 to 30 s | A website scroll, with the client's permission or on the studio's own site |
| VID-06 | 15 to 20 s | A short drone clip over a public place in Pretoria |
| VID-07 | 20 to 30 s | A spoken welcome from the owner, if the owner wants to. Facts only |
| VID-08 | 15 s | Behind the scenes on a photo or video shoot. Consent from everyone visible |

Not worth the time: stock photos, geotagging, heavy filters, photos with large text on them, and other people's work.

## 12. Open decisions

Until the owner answers, the default in the right-hand column is what this file assumes.

| # | Decision | Default used until answered |
|---|---|---|
| 1 | Is there permanent signage with the business name at 194 Bancor Ave? | Treat as unknown. Photograph the sign first (EXT-02) and change nothing else on the profile until it is settled. |
| 2 | Can people drop in during opening hours, or only by arrangement? | Wording that works either way: "call or WhatsApp to arrange a time". |
| 3 | Holiday and festive-period hours | Publish none. |
| 4 | Which Pretoria East suburbs does the studio work in as a matter of course? | Pretoria and Centurion only. |
| 5 | What categories does the profile show today? | Unknown. Write them down and reconcile one at a time (section 4). |
| 6 | Do the monthly social packages include posting and community management, or template and content design only? | "Social media design". |
| 7 | Which portfolio designs are the studio's own and may go on Google? Who agrees to appear in photos and video? | None until confirmed. |
| 8 | Should meetings at client premises in Pretoria and Centurion be added back? | Meetings at the studio only. |
| 9 | May the ownership sentence (Q8) go into the profile Q&A? | Left out. |
| 10 | Does the studio hold a drone licence and insurance, and may it say so? | Left out of every listing. |
| 11 | Which casing is on the name sign: "WL CreationX" or "WL Creationx"? | New listings use "WL CreationX". The profile keeps its current casing until the sign is checked. |
| 12 | Does the studio number run the WhatsApp Business app? | Skip WhatsApp Business setup. |
| 13 | Which accessibility and identity attributes are true? | None added. |
| 14 | Is there visitor parking, and how far is the studio from Menlyn Maine? | Left out of every listing, post and area page. |
