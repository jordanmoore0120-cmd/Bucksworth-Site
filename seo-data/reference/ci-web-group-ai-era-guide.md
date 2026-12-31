# CI Web Group / JustStartAI — "The Contractor's Strategic Guide to Owning the AI-Era Web"

Source: Jennifer Bagley (CEO, CI Web Group), JustStartAI playbook, posted May 30 2026. Jordan shared screenshots with Viktor on 2026-09-30 and asked that its lessons govern all Bucksworth website, SEO, AEO/GEO, and ads work for both Claude and Viktor. This file is a condensed, Bucksworth-adapted version, not the verbatim article.

## The one objective
We are not in the website business or the SEO business. We are in the business of **acquiring the best customers at the lowest cost per lead, again and again, for years.** Every tactic must do at least one of these four things, or it isn't worth doing:
1. Lower the cost per lead.
2. Bring in better customers (high intent, pre-sold, don't haggle).
3. Compound over time (an owned asset that gets more valuable every day).
4. Reduce risk (legal, accessibility, privacy).

**Rented vs. owned.** Paid ads (Google Ads, LSA) are rented growth: the leads stop the day spend stops, and cost per lead rises as competitors bid. The website, reviews, GBP, citations, and AI citations are owned growth that compounds. Keep ads for today's calls, but put the durable effort into the owned asset.

## The five front doors (all reward the same foundation)
1. **Traditional blue links.** Shrinking.
2. **AEO, the quick answer.** Example: "Who handles scorpions near me right now?" Win it with a tight **40–60 word answer**, Speakable schema, and the phone number right there.
3. **GEO, the synthesis.** Example: "Compare the best pest control companies in Mesa." The AI builds its recommendation from reviews, listings, and authority across the web.
4. **AI search** (Perplexity, AI Overviews, ChatGPT search). Being the cited source is the new page one.
5. **Agents** (Google-Agent, ChatGPT agent mode, Perplexity Comet). The agent reads a stripped-down text version of the page, then books or contacts on the customer's behalf. If it can't parse us, it can't transact with us.

## Algorithm pattern (2025–2026 core updates)
These updates reward real first-hand expertise, **information gain** (saying something competitors don't), fast and stable pages (Core Web Vitals is a tiebreaker; pages over 3s lose traffic), and strong entity signals. They punish thin, undifferentiated, and recycled content and **"fake freshness"** (changing dates without adding real new information). AI-written content is not penalized; *undifferentiated* content is.

## Accessibility = machine-readability
Everything that makes the site readable to a screen reader also makes it readable to an AI agent. Accessibility is also a legal exposure: ADA suits commonly target small businesses, and accessibility overlay widgets do NOT protect you.
- One H1, and a logical H2/H3 order. Real headings, not styled divs.
- Alt text on every meaningful image. Phone number and service area in real text, never only inside an image.
- Labeled form fields. Use a real form, not `mailto:`. No login or CAPTCHA wall in front of a basic inquiry.
- Real text links with descriptive anchors, not "click here" or JS-only links.
- Target WCAG 2.2 AA.
- Never block legitimate AI agents or crawlers with the firewall or robots.txt.

## Content rules for Claude (added to STRATEGY.md §4)
- **Information gain is mandatory.** Every post must include at least one thing the current top 3 results don't have. Examples: a Bucksworth field observation, AZ-specific timing (monsoon, 70°F night thresholds), a local data point, a real technician tip, or a real field photo. Before writing, state in the run output what the information-gain element is.
- **First-hand expertise.** Use "our technicians," real job types, and real photos from `/images/photos/`, with clear evidence that a knowledgeable human is behind the content.
- **AEO block.** The first 40–60 words directly answer the target question, and the phone number appears near that answer.
- **GEO decision content** ("how to choose," "what to expect," "what affects cost"). Explain cost *factors* only. **Never quote prices, deals, or contract terms in blog copy** (Bucksworth rule; this overrides the article).
- **No fake freshness.** Only update `modified` when real new information is added.
- Keep the URL count lean and never publish a near-duplicate. The anti-cannibalization gate in STRATEGY.md §3 stays mandatory.

## Off-site authority (Viktor)
- Show up when someone asks ChatGPT/Perplexity to "compare the best pest control in {city}". Track this in `seo-data/ai-visibility.json`.
- Get recent, detailed reviews that name the service and the city.
- Keep NAP consistent everywhere (Whitespark citations).

## Legal layer
Terms, Privacy Policy, and an **Accessibility Statement** must reflect what the site actually does today. Any AI chat or booking feature needs disclosure and guardrails. Monitoring is ongoing, not a one-time fix.

## Phased plan
1. Diagnose honestly (audit).
2. Fix the foundation (speed/CWV, lean URLs, WCAG 2.2 AA).
3. Build compounding content (AEO + GEO + first-hand).
4. Build off-site authority (listings, reviews, entity).
5. Update the legal layer.
6. Maintain and compound (the web shifts roughly quarterly).

## Bucksworth audit against this checklist (Viktor, 2026-09-30)
| Item | Result |
|---|---|
| Homepage mobile Lighthouse (DataForSEO, lab) | Perf 84, A11y 96, Best-practices 100, SEO 100. LCP 1.9s ✓, CLS 0 ✓, **TBT 570ms ✗, TTI 7.2s ✗** (too much JS). **Color-contrast failures ✗** |
| Crawl/index health (GSC URL Inspection, 60 random blog + 20 other URLs) | 58/60 blog indexed, 1 noindex, 1 crawled-not-indexed. Money pages indexed. **No crawl-budget crisis** ✓ |
| AI crawlers in robots.txt | GPTBot, ClaudeBot, PerplexityBot, OAI-SearchBot, Google-Extended allowed ✓. **`Disallow: /_next/` blocks the JS/CSS Google needs to render pages ✗** |
| Headings | One H1 on homepage ✓ |
| Contact | /contact → /request-service is a real form with labels (9 labels) ✓. No mailto on money pages ✓ |
| Schema | City pages: LocalBusiness, PestControlService, Service, FAQPage, BreadcrumbList, Review ✓. **No Speakable anywhere ✗** |
| llms.txt | Exists ✓. Now leads with pest/termite + weed and says 35 cities ✓ (live check 2026-10-02). Google says llms.txt is not needed for AI features; keep it accurate, don't invest more in it |
| Accessibility Statement | **/accessibility → 404 ✗** |
| Privacy / Terms | Live (200) ✓. Content review still needed |

## Official-source factual guards (verified 2026-12-10)
The historical 40–60-word/Speakable suggestions above are third-party ideas, not Google eligibility requirements. Google's consolidated guide says no ideal length, mandatory tiny chunks or special AI schema/files. Keep important information as visible text; structured data must match it.
Source: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
CI's Dec 6 service-map article supplies no controlled evidence that coded polygons overcome proximity, guarantee territory-wide rankings, or cause AI engines to ignore all businesses without geographic schema. Do not treat these claims as engine requirements or Bucksworth measurements. `areaServed` can use Text, Place, AdministrativeArea or GeoShape; valid vocabulary is not a ranking promise.
Sources: https://www.ciwebgroup.com/blog/why-visual-service-area-maps-fail-ai-search/ ; https://schema.org/areaServed ; Google source above. No site or profile edits authorized.
The September audit above is historical, not current status. Its reported `PestControlService` does not establish a valid schema.org type; see the official-source correction in ai-search-guidelines.md.

CI's Dec 9 seasonal GEO article supplies no primary engine documentation or controlled evidence for a universal 90–120-day entity-resolution clock, mandatory December rebuild or guaranteed spring AI recommendations. Google's consolidated guide says existing SEO applies and eligibility does not guarantee inclusion. Do not turn the vendor timeline into an engine rule or a site-rebuild instruction. Source: https://www.ciwebgroup.com/blog/why-december-perfect-time-launch-2027-geo-strategy/ ; Google source above (read 2026-12-10).
CI's Dec 7 ROI phases and Dec 8 texting comparison are vendor frameworks, not verified Bucksworth results or tests of every CRM. Their guaranteed revenue/100% follow-up and 98% open-rate assertions lack linked primary measurements; they do not authorize new SMS systems, tracking edits or appointment writes. Sources: https://www.ciwebgroup.com/blog/tracking-roi-ai-consulting-services/ ; https://www.ciwebgroup.com/blog/chiirp-integration-vs-native-crm-texting/ (read 2026-12-10).


## Factual qualifications (verified 2026-12-24)
CI's Dec 21 Groot/Oracle description is a vendor workflow, not tested Bucksworth tooling or proof that shared keywords automatically split ranking signals. Google treats canonicals as strong signals for duplicate/very similar pages, not commands for all semantically related pages. No merge, URL/canonical change or site task is authorized. Sources: https://www.ciwebgroup.com/blog/how-we-monitor-seo-cannibalization-real-time/ ; https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls .
CI's Dec 22 attribution/ROI promises do not prove exact attribution, incremental lift, inevitable payback or collected revenue; a booking is not a sale. Vendor month-to-month terms are not Bucksworth contract terms. Source: https://www.ciwebgroup.com/blog/how-prove-roi-website-intelligence-skeptical-partner/ .
CI's Dec 23 HVAC/Service Nation comparison supplies no controlled evidence that custom architecture universally outranks templates or raises valuation. It does not authorize HVAC promotion, new neighborhood pages or asset-ownership claims. Source: https://www.ciwebgroup.com/blog/service-nation-memberships-vs-independent-growth-strategies-for-hvac-dealers/ .


## Factual qualifications (verified 2026-12-28)
CI's Dec 27 voice-dashboard article overstates exact voice attribution. An off-site call without a collected event does not automatically become a GA4 Direct session; Direct classifies recorded traffic, not every unobserved interaction. Google's Measurement Protocol can record supplied offline/server events and supplements tagging; it does not recover unknown voice queries or guarantee complete attribution/ROI. No tracking or phone changes authorized. Sources: https://www.ciwebgroup.com/blog/why-your-daily-kpi-dashboard-isnt-capturing-voice-search-conversions/ ; https://support.google.com/analytics/answer/9756891?hl=en ; https://developers.google.com/analytics/devguides/collection/protocol/ga4 .
CI's Dec 26 hail article supplies no universal 3–6-month indexing/ranking clock or evidence dynamic pages bypass discovery. Google says crawling may take days to weeks and inclusion is never guaranteed. Its separate conversational-intent article does not establish mandatory schema, proprietary infrastructure or guaranteed AI citations; its forecast is not a measured 2026 outcome or Bucksworth demand. Sources: https://www.ciwebgroup.com/blog/why-standard-roofing-blogs-fail-to-capture-traffic-during-sudden-sunbelt-hail-storms/ ; https://www.ciwebgroup.com/blog/the-future-of-modern-seo-moving-beyond-keywords-to-conversational-intent/ ; https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl ; https://developers.google.com/search/docs/fundamentals/ai-optimization-guide .
CI's Dec 24 weather-pause and Dec 25 Detroit industrial-HVAC articles are not Arizona pest/termite/weed demand evidence. No fleet grounding, 100% wasted-spend result, industrial qualification or tool deployment was verified for Bucksworth. No ad/status automation, HVAC promotion, site overhaul or new queue item follows. Sources: https://www.ciwebgroup.com/blog/why-we-recommend-automating-your-ad-pauses-before-ice-storms-ground-your-fleet/ ; https://www.ciwebgroup.com/blog/highlighting-automotive-facility-upgrades-to-win-commercial-hvac-bids-in-detroit/ .


## Factual qualifications (verified 2026-12-31)
CI's Dec 28 review-engine article implies that native first-party Review schema can earn a local contractor organic review stars. Google's self-serving-review exclusion covers LocalBusiness/Organization reviews controlled by that entity, whether native or in a third-party widget. Direct hosting does not create eligibility; proprietary architecture also supplies no universal domain-authority, ranking or permanent-ownership guarantee. Its suggestion to selectively encourage satisfied customers to cross-post conflicts with Google's prohibition on selectively soliciting positive reviews. No new review flow, schema or platform is authorized. Sources: https://www.ciwebgroup.com/blog/relying-on-third-party-review-sites-vs-hosting-verified-testimonials-on-your-domain/ ; https://developers.google.com/search/docs/appearance/structured-data/review-snippet ; https://support.google.com/contributionpolicy/answer/7400114?hl=en .
CI's Dec 29 January-launch and Dec 30 Austin plumbing articles do not establish Arizona pest/termite/weed demand, a universal campaign deadline, guaranteed indexing/rank or a compulsory rebuild. No HVAC/plumbing promotion, autonomous spend/dispatch change or site task follows. Sources: https://www.ciwebgroup.com/blog/planning-your-january-fresh-start-marketing-campaigns-before-the-holidays-hit/ ; https://www.ciwebgroup.com/blog/aligning-your-spring-plumbing-content-with-austins-tiered-water-restriction-guidelines/ ; https://developers.google.com/search/docs/fundamentals/ai-optimization-guide .
