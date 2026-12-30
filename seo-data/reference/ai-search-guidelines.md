# AI-search + ads guidelines (official sources) — Bucksworth
Owned by Claude (reviewed every Monday, Wednesday and Friday per CLAUDE.md §0 check 6). Latest verified Claude review: **2026-12-25** (partial); factual-reference update **2026-12-28**. Every rule below comes from an
official engine/ads document (URL given). **Official docs outrank blog tactics**: if a blog or community tip contradicts a rule here, this file wins. Jordan's house rules (CLAUDE.md §3) still sit above everything: no prices/deals/contract terms in site copy, never "no contract", don't promote AC/HVAC/plumbing, don't break URLs, don't touch tracking tags.
## 1. Google — AI Overviews / AI Mode / Search
Source: https://developers.google.com/search/docs/fundamentals/ai-optimization-guide (consolidated 2026-12-02; read 2026-12-03)
- DO treat AI Overviews/AI Mode as normal SEO: pages must be indexed, snippet-eligible and included in Search generative AI features in Search Console. Eligibility never guarantees crawling, indexing, serving or citation.
- DO make pages easy to reach through **internal links**, keep important content as **text** (not only in images/video), support it with real photos/video, and keep **structured data matching the visible text**.
- DO keep the Google Business Profile information current — Google lists this as an AI-features factor.
- DON'T treat service-area polygons or coordinates as required AI schema or a guarantee of ranking/citation across that territory. DO keep service areas accurate in visible text, not solely a graphic. DON'T claim narrative case studies are invisible to AI, special Review/Service schema is mandatory or guarantees recommendations, or a full rebuild is required. Google says structured data is not required for generative AI search (source above). Schema.org `areaServed` accepts Text, Place, AdministrativeArea or GeoShape; valid vocabulary is not an engine ranking promise: https://schema.org/areaServed .
- DON'T treat `llms.txt`, Markdown, special schema, tiny content chunks or exact long-tail wording as AI eligibility rules. Google Search ignores llms.txt for visibility/rankings. DON'T treat the removed Cloud CDN article's Markdown/llms.txt advice as Search eligibility guidance; its archived text itself says citation benefit is unproven (https://web.archive.org/web/20261221010113/https://cloud.google.com/blog/products/networking/make-your-website-ai-crawler-ready-with-cloud-cdn). Creating fan-out-query variants mainly to manipulate answers is scaled-content abuse. No fixed 90–120-day AI entity-maturity deadline or guaranteed citation follows from this guidance.
- DON'T add `nosnippet`, `data-nosnippet`, `max-snippet` limits or `noindex` to money pages — those are the controls that remove content from AI features.
- Search Console now has a site-wide **Search generative AI control** that removes a site from AI Overviews/AI Mode (https://developers.google.com/search/docs/crawling-indexing/control-what-you-share, updated 2026-10-21). DON'T turn it on: it would take Bucksworth out of AI answers.
- Google controls (2026-11-24; https://developers.google.com/search/docs/fundamentals/gen-ai-controls): DO distinguish Search Console's Search generative AI control (Search/Discover grounding and links, not training) from Google-Extended (covered training and non-Search grounding, not Search inclusion/ranking). Google-Extended is a downstream-use token, NOT a separate crawler; it cannot prevent mentions sourced from other sites. Source: https://developers.google.com/crawling/docs/google-extended . No crawler/tag setting change is authorized here.
- Attribution (2026-11-24; https://developers.google.com/search/docs/fundamentals/gen-ai-attribution-factuality): AI features retrieve indexed results, may run related searches (query fan-out), and corroborate responses against sources. DO preserve indexed/snippet eligibility, accurate text, clear sourcing and real authorship; DON'T fake updated dates. Link selection balances relevance, quality, layout and source diversity; no markup or placement guarantees a citation.
- AI Overview traffic is reported inside Search Console "Web" performance; a dedicated **Generative AI performance report** is live for all sites since 2026-08-31 (https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports). Use it, not guesses, to judge AI visibility. **Update 2026-12-01** (https://developers.google.com/search/blog/2026/12/search-generative-ai-insights): the report now shows **clicks and average CTR** as well as impressions (AI Overviews + AI Mode); Insights adds a gradual-rollout
  Generative AI query-group card with impression share. DO track AI clicks/CTR per page from it when a GSC connector has it.
  Query groups are not individual prompts; share is a 5-band range for groups with >100 impressions, not exact rank or market share.
  Platform properties also gain AI reporting; property groups roll out gradually and require at least two related verified properties, one a platform property.
- Google "AI search conversation" (Sullivan, 2026-12-01, https://developers.google.com/search/blog/2026/12/the-ai-search-conversation):
  existing SEO guidance still applies. DO publish distinctive first-hand content with real photos/video and take part in
  discussions/social authentically under each platform's rules. DON'T pay people to post undisclosed praise (Reddit, groups, reviews).
- AI Mode/AI Overviews link changes (Google, 2026-10-15, https://blog.google/products-and-platforms/products/search/updates-ai-mode-overviews-explore-web/): more
  **inline links** shown higher in answers, and a test of a dedicated **"official websites"** section at the top
  for tasks with only one or two official places. No new requirement: DO keep each page's main answer in a
  clear, citable sentence near the top and the GBP website link pointing at the right page.
- Favicon (https://developers.google.com/search/docs/appearance/favicon-in-search, updated 2026-10-28): Googlebot must be
  able to crawl the home page AND follow any redirects from it (our bare domain 301s to www) to the page that declares the
  favicon, and Googlebot-Image must fetch the favicon file. DON'T block any of those URLs in robots.txt or the CDN.
- Deleted URLs (Google, documentation consolidated 2026-11-27; verified 2026-11-30): https://developers.google.com/search/docs/crawling-indexing/troubleshoot-crawling-errors
  Known 404/410s do not lower crawl capacity or meaningfully drain crawl budget. DO preserve existing URLs under house rules;
  DO 301 real moves to equivalent replacements. DON'T redirect unrelated missing URLs to the homepage, serve fake placeholders,
  or block 404/410 URLs in robots.txt (Google needs to see their status). This does not authorize deleting legacy pages.
- Sitemaps (Google, verified 2026-11-30): DON'T nest sitemap indexes or submit HTML navigation sitemaps to Search Console.
  Removing a URL from a sitemap does not block indexing. DO keep sitemap discovery distinct from indexing controls; no URL changes authorized.
  Sources: https://developers.google.com/search/docs/crawling-indexing/sitemaps/large-sitemaps ; https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap ; https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview
- Redirect/lastmod clarification (Google, 2026-12-07; preserved 2006 guidance, NOT a new crawler or ranking change):
  DO keep every redirect destination crawlable: Google checks robots.txt at each hop; a blocked destination makes the original URL reported blocked in Search Console.
  DO use W3C Datetime for sitemap/index `<lastmod>`: date-only is valid; a time requires a time-zone offset. Avoid curly quotes in manually authored XML.
  Sources: https://developers.google.com/search/docs/crawling-indexing/troubleshoot-crawling-errors ; https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap ; https://developers.google.com/search/docs/crawling-indexing/sitemaps/large-sitemaps
- CDN/WAF (Google, 2026-11-11, https://developers.google.com/search/blog/2026/11/crawling-cdn):
  DO exempt verified crawlers from CAPTCHA/blanket bot challenges and pre-warm caches at a controlled pace.
  Cold caches still hit the origin. For urgent overload, use temporary 429/503 responses for hours or at most 1–2 days,
  not persistent 403/challenge walls. This is configuration guidance, not a reason to change our URLs or tags.
- November core update completed **2026-11-24** (https://status.search.google.com/incidents/WLxcJyC6jMWMfryxsKMc).
  December core ran Dec 2–18, 2026; Google's Dec 18 entry confirms completion (https://status.search.google.com/incidents/AXrqxXXdtSjj3672ux7X; verified Dec 21). January core is only preannounced for January, with no start date (https://status.search.google.com/incidents/fU879N8NogSGvAqh2dqp). DON'T equate incident creation or entry date with rollout start, or fake freshness to chase it.
- Traffic identification (Google's new 2026-11-12 documentation, read 2026-11-16, https://developers.google.com/search/docs/monitor-debug/identify-google-search-traffic):
  DO distinguish Search Console clicks from analytics sessions. Search referrers contain origin only, not the query;
  privacy settings may suppress them. DON'T equate Direct traffic with no search discovery or expect counts to match 1:1.
  UK users' organic Search/Discover AI links carry `googsrc=ai-uk` (verified 2026-12-03); Ads links do not.
  DON'T interpret its absence as no AI traffic: it is UK-only, not a Phoenix/Tucson AI-traffic census. No tag changes authorized.
- Robots fetch errors (documentation correction, not changed crawler behavior; verified 2026-12-03): https://developers.google.com/crawling/docs/robots-txt/robots-txt-spec
  DO keep robots.txt reachable: 5xx/429 stop crawling initially; without a cached good robots file Google stops crawling.
  DNS/network failures generally stop crawling without cached fallback. DON'T assume a failed fetch means unrestricted crawl.
- Search Analytics API (Google, 2026-11-16; https://developers.google.com/webmaster-tools/v1/searchanalytics/query):
  `brandedClassification` is only available for eligible top-level properties; an empty response does NOT establish zero brand demand.
  It cannot be combined with a query filter. `type=webMultimodal` covers Lens, Circle to Search and image uploads, not all AI traffic.
  Multi-country/device filters use `dimensionFilterGroups[].filterLists`; never filter the same dimension in both `filters` and `filterLists`.
- Gen-AI API (Google, 2026-12-09; https://developers.google.com/search/blog/2026/12/search-console-api-ai-platforms): DO use `scope=generativeAi` for AI-only clicks/impressions/CTR, with `type=web`, `webMultimodal` or `discover`; history starts May 18, 2026.
  Default `scope=overall` already includes AI data: DON'T add the AI-only subset to it. No average position or query-level breakdown is supplied; query-group Insights is a different surface.
  Platform properties use the exact `sc-creator-profile:` siteUrl from `sites.list`; their history starts at verification. Product support does not prove Bucksworth data or connector availability.
- Recrawl safety (verified 2026-11-23): DON'T use Google's Indexing API for ordinary service/FAQ pages: it supports only
  `JobPosting` or `BroadcastEvent` embedded in `VideoObject` (https://developers.google.com/search/apis/indexing-api/v3/using-api).
  Crawling may take days to weeks, not a universal 3–6-month indexing/ranking clock. Dynamic pages don't bypass discovery or guarantee immediate rank. URL Inspection/sitemaps request discovery, not instant or guaranteed indexing, citations or corrected AI answers
  (https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl). Schema does not guarantee a citation or hallucination correction.
Helpful content — https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- DO write people-first content showing first-hand experience (our techs, our jobs, local conditions).
- DO answer "Who/How/Why": clear author (Jordan Moore byline), how it was made, made to help customers.
- DON'T write for search engines first: no padding to a word count, no topics outside our expertise, no fake "updated" dates (don't change a date without substantial changes).
- **Main content quality (doc updated 2026-10-02).** Raters judge the main content (text, photos/video,
  tools, reviews, tabbed sections, titles/headings) on four attributes. Check every page/post against them:
  - **Effort**: real human work (our job photos, tech observations, local data). Auto-generated pages or
    bulk AI text "without manual oversight or curation" = little to no effort. Citing sources doesn't replace it.
  - **Originality**: something not already on other sites. Test: swap "Bucksworth" for a competitor and the
    city for another city. If the page is still just as true and useful, it's commodity content; add our own facts.
  - **Talent/skill**: clear writing, real photos, working page tools.
  - **Accuracy**: pest/termite/chemical-safety claims touch health and home value, so treat them as YMYL:
    must be accurate and match expert consensus (AZ Dept of Ag, UA Extension). No invented stats.
Generative AI content — https://developers.google.com/search/docs/fundamentals/using-gen-ai-content
- DO manually fact-check and review **all** AI-drafted content before publishing: body claims, `<title>`,
  meta description, alt text and structured data (Google calls this "critical", doc updated 2026-10-02). Generative models predict words; they don't retrieve facts.
- DO consider a short "how this was made" note where automation was used (e.g. "written with AI assistance, reviewed by our licensed team"), only if it's true.
- DON'T generate many pages without added value — that is **scaled content abuse**.
Spam policies — https://developers.google.com/search/docs/essentials/spam-policies
- DON'T create city-swap pages/posts that differ only by the city name (doorway + scaled content abuse). This is why one question = one post (CLAUDE.md §3).
- DON'T host third-party content to borrow our domain's reputation (site reputation abuse).
- DON'T use hidden text/links, keyword stuffing, sneaky redirects, or back-button hijacking (https://developers.google.com/search/blog/2026/04/back-button-hijacking).
- Back-button FAQ (2026-11-23, spam-policy source above): browser hijacking is prohibited even after non-Search arrivals;
  Discover is covered too. Third-party ad code itself is not banned; hijacking behavior is. App navigation is outside this policy.
- DON'T buy/sell ranking links or run link exchanges; PR/backlinks must be earned. Small scale is not a link-spam exemption.
- Canonicalization (verified 2026-12-24; https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls): DO distinguish duplicate/very similar pages from mere shared keywords. Canonicals and redirects are strong signals, not guaranteed commands; DON'T use noindex for canonical selection. House URL rules and self-canonical blog policy remain controlling; no consolidation authorized.
- December spam update ran **2026-12-08 to 2026-12-09**, globally in all languages (https://status.search.google.com/incidents/heo3hA3QQ3rnMjqxFW5z; verified 2026-12-10).
  DO distinguish this completed spam rollout from the overlapping December core rollout. DON'T attribute Bucksworth ranking changes to either without measurements and evidence.
URL structure — https://developers.google.com/search/docs/crawling-indexing/url-structure (updated 2026-10-23)
- DO separate words in NEW URLs with hyphens (`termite-treatment`), not underscores or run-together words. DON'T rename existing URLs to fix this (page-identity rule #1).
Structured data — https://developers.google.com/search/docs/appearance/structured-data/sd-policies
- DO mark up only what users can see on the page; DON'T mark up hidden, misleading or irrelevant content.
- **FAQ rich results are no longer shown in Google Search (deprecated 2026-05-07)** (https://developers.google.com/search/docs/appearance/structured-data/faqpage). Keep visible FAQ
  sections because they help users and AI answers; FAQPage markup is optional and must match the visible Q&A exactly. Don't add FAQ blocks just for rich results.
- LocalBusiness (https://developers.google.com/search/docs/appearance/structured-data/local-business):
  name/address/phone/hours must match the GBP exactly; use "the most specific LocalBusiness sub-type possible"
  (Google). Correction 2026-11-09: schema.org's current vocabulary defines NO `PestControl`,
  `PestControlService` or `LandscapingBusiness` type (https://schema.org/version/latest/schemaorg-current-https.jsonld;
  schema.org/PestControlService returns 404). For pest/weed work the nearest defined types are `LocalBusiness`
  and `HomeAndConstructionBusiness`. DON'T invent @type values; check a type exists on schema.org before using it. DON'T add self-serving review/aggregateRating stars about our own business expecting rich results, and never put prices/priceRange values in schema (house rule).
- Article markup: author must be a real person (Jordan Moore) with a `url`; dates must be honest.
- Rater guidelines (December 2026, PDF pp. 62, 91, 112; https://guidelines.raterhub.com/searchqualityevaluatorguidelines.pdf): DO distinguish mild misleading claims (Low quality) from harmful misleading claims (Lowest); old content is not automatically low quality when its historical purpose is clear. DON'T fake fresh dates. Multi-part queries express connected needs; equivalent wording can express the same intent. These are rater instructions, not proof of a ranking-system rollout.
## 2. Google Business Profile
Source: https://support.google.com/business/answer/3038177 (read 2026-10-02)
- DO preserve each profile's real-world name: Phoenix "Bucksworth Home Services"; Tucson "Bucksworth Services" (house rule). DON'T rename either profile or add keywords/cities.
- Service-area business: hide the address unless the location is staffed and receives customers during
  posted hours. Address edits can require reverification; permanent signage and in-person customer contact during stated hours are required for storefronts (https://support.google.com/business/answer/2853879; verified 2026-12-21). Virtual offices aren't eligible; a co-working/exec-suite office needs permanent signage, staff during business hours and must receive customers.
- Verification (verified 2026-12-24; https://support.google.com/business/answer/7107242?hl=en): DO use only the methods Google offers the profile. Optional Faster labels beside phone/email choices can expedite verification, not guarantee instant approval or universal access. No profile, phone, email or access changes authorized.
- Service area should stay within ~2 hours' drive of the base. One profile per location with separate staff.
- Use a local phone number per location (PHX (480) 422-8388, TUC (520) 284-9930) and a website URL that represents that location.
- Description: services + history; no URLs, no promos/prices, no keyword lists.
- Performance definitions (https://support.google.com/business/answer/9918094?hl=en; verified 2026-11-30):
  Interactions include website clicks; Calls counts call-button clicks, not answered calls or booked jobs. Data includes organic and Ads.
  DON'T label these totals organic-only leads, confirmed calls or revenue; no tag changes are authorized.
- Offers (https://support.google.com/business/answer/18888417, new help doc, read 2026-11-09): offers can show on the
  profile and in AI Overviews. They come from authorized third-party partners, our own Offers posts, or offers Google
  finds on linked social profiles. So every Offers post and social post must already follow house rules (e.g. never
  "no contract"). An unauthorized/inaccurate third-party offer is removed via GBP Support ("Remove Offers" → Fix Posts). Feature is limited to select regions/languages.
- Removal (verified 2026-12-17; https://support.google.com/business/answer/16043467): DON'T assume closing/removing a profile immediately deletes it from Search/Maps; historical listings can remain and lose visibility over time. No profile changes authorized.
- Content policy (https://support.google.com/contributionpolicy/answer/7400114): no fake engagement,
  no incentivized or gated reviews, no asking reviewers to name employees with rewards attached.
## 3. Microsoft Bing / Copilot
Source: https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a (full primary text read in browser 2026-11-16; publication/change date unverified).
- Bing + Copilot use the same crawl/index/rank foundation; normal SEO = Copilot eligibility.
- DO make each URL focused, independently understandable and explicit about facts/entities. DON'T add prompt
  injection or language engineered to manipulate AI answers; Bing names this as abuse. Structured data and GEO
  do not guarantee citations. These are verified current rules, not evidence of a new November policy rollout.
- DO keep the XML sitemap complete with accurate `lastmod`; DO notify changes quickly via **IndexNow**
  (https://www.indexnow.org/documentation). The site has no IndexNow key yet (see site-tasks).
- DON'T use `NOCACHE`/`NOARCHIVE` on pages we want cited — they limit Copilot answers/citations.
- Announced 2026-10-30: Microsoft begins honoring separate AI Training and page-level AI Grounding
  preferences on **2027-02-01**; `NoArchive`/`NoCache` stop controlling those uses on **2027-03-01**.
  Grounding defaults to Allow; DON'T add `ai-grounding:disallow` or `disallowextended` to pages we want
  cited across AI experiences. Training and grounding are independent; neither guarantees inclusion.
  Source: https://blogs.bing.com/search/2026/10/your-content-your-choice-clearer-preferences-for-training-and-grounding/
- Bing Webmaster Tools has an **AI Performance** report (Copilot citations by URL) — check it monthly.
- AI Performance now has **Topics Portfolio** (beta, 2026-10-13): groups the grounding queries we're cited for into
  themes and lists queries in those themes where other sites are cited and we aren't. Source: https://blogs.bing.com/webmaster/2026/10/introducing-topics-portfolio-beta-in-ai-performance/
- Microsoft Advertising automated bidding (2026-11-18;
  https://about.ads.microsoft.com/en/blog/post/november-2026/building-the-next-generation-of-automated-bidding-at-microsoft-advertising):
  DO evaluate at campaign/portfolio level over sufficient conversions and 1–2 conversion cycles after major changes. Vendor uplift
  averages are not Bucksworth forecasts; bidding, budget or tracking changes still require approval. This is not a reason to launch ads.
- Microsoft AI ad surfaces (2026-11-19, verified 2026-11-23): Bing AI Overview ads use existing campaigns with no separate setup,
  in all markets except China. Microsoft AI Max URL inclusions are rolling out for final URL expansion, text customization and matching.
  DON'T confuse these with Google AI Max controls or treat Microsoft's Copilot purchase uplift as Bucksworth/placement performance.
  Source: https://about.ads.microsoft.com/en/blog/post/november-2026/put-ai-to-work-engaging-customers-in-more-places-whats-new-in-microsoft-advertising-this-november
## 4. ChatGPT search (OpenAI)
Source: https://developers.openai.com/api/docs/bots (old platform.openai.com URL 301s here; content unchanged, verified 2026-12-02).
The former Publisher FAQ article 12627856 is not a verified publisher source: its current search result and directly fetched page are an unrelated Atlas-retirement article (verified 2026-11-23). DON'T use that article to establish publisher rules.
- Search ranking (verified 2026-12-24; https://help.openai.com/en/articles/20001763-chatgpt-search-recommendation-ranking-and-personalization): DO distinguish relevance/recency/intent from guaranteed rank. Conversation context, Memory and location affect lookups; Memory off does not remove all context or approximate IP location. Sources-panel ordering can reflect third-party providers, and a panel link is not necessarily an inline citation (https://openai.com/transparency-and-content-moderation/). DON'T equate a fixed API answer with universal consumer-app visibility.
- DO keep `OAI-SearchBot` and `ChatGPT-User` allowed in robots.txt and allowed by the CDN/firewall. `GPTBot` (training) is a separate choice and doesn't affect ChatGPT search.
- DO distinguish referrals from visibility: Sterling's Dec 9 tests found inconsistent/mixed UTM parameters, not universal removal or a ranking effect (https://www.sterlingsky.ca/what-to-know-about-chatgpt-business-profiles/). No tag changes authorized.
- ChatGPT Ads only: OpenAI requires `OAI-AdsBot` to reach ad landing pages and recommends `OAI-SearchBot` too
  (https://help.openai.com/en/articles/20001243, 2026-10-19). Our robots.txt `User-Agent: * Allow: /` already allows it; don't add a block if ChatGPT Ads are ever used.
- ChatGPT local answers lean on third-party listings/reviews (Yelp, BBB, directories): keep NAP identical everywhere (Whitespark Listing Management).
- Business Hub (verified 2026-12-21; https://help.openai.com/en/articles/20001635-setting-up-your-business-on-chatgpt): DO use only the verification methods/features offered to the exact business; claiming does not guarantee recommendations. Local mentions count location listings/identifying links, not all brand-name text; discovery topics are aggregate themes, not prompts. Blank insights are not zero activity. Public names can change once every 60 days from publication, shared across editors; the new name must relate to the original. Capitalization can change anytime; legal verification name is separate. DON'T rename a business for keywords or create a duplicate to bypass limits.
- Business verification and Persona identity verification are separate. DO continue the matching profile/draft; DON'T create duplicates or pick a wrong city/address to get past verification. Use only the methods offered; no DNS/site/access changes authorized by this reference.
- DON'T assume an agent requires a manual launch: if Publish automatically is on, an eligible agent is scheduled three days after ready; verify the actual launch settings. No Bucksworth setup is established or authorized. Agents cannot currently book, purchase or check orders. DON'T invent offerings, credentials, guarantees or prices (https://openai.com/policies/business-agents-policy/).
## 5. Perplexity
Source: https://docs.perplexity.ai/guides/bots (read 2026-10-02)
- DO allow `PerplexityBot` (search index, not training) and `Perplexity-User`; allow their IP ranges if a WAF is added.
  IP lists moved (doc updated 2026-10-29): https://www.perplexity.ai/perplexitybot.json and https://www.perplexity.ai/perplexity-user.json
  (old perplexity.com URLs). Match on user agent + those IPs; the UA version number may change.
## 6. Claude (Anthropic) and Apple
Sources: https://support.claude.com/en/articles/8896518 ; https://support.apple.com/en-us/119829 (read 2026-10-02)
- DO allow `Claude-SearchBot` and `Claude-User` (search visibility). `ClaudeBot` = training only.
- Shared training signal: Anthropic recognizes it with explicit ClaudeBot precedence; Google plans early-2027 support
  for `__usage_ai-training`. DON'T treat training preference as a blanket search-crawler block or citation requirement.
  Sources: https://developers.google.com/search/blog/2026/10/ai-training-control and the Anthropic source above.
- DO allow `Applebot` (Siri/Spotlight search). `Applebot-Extended` only controls training use.
Robots.txt status (live check 2026-12-28): Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User, PerplexityBot, Claude-SearchBot and Applebot are all allowed (only `/api/` disallowed). **Never add a blanket "block AI" rule or CDN setting** — Googlebot/Bingbot/Applebot are mixed-use crawlers and a hard block cuts search too.
## 7. Google Ads, AI Max, ads in AI Overviews
Sources: https://support.google.com/google-ads/answer/18826097 ; https://support.google.com/google-ads/answer/15910366 (read 2026-10-02)
- Ads in AI Overviews **and AI Mode** (doc rewritten ~2026-10-27, answer/18826097): existing Search, Shopping and PMax
  campaigns are automatically eligible, incl. follow-up turns in AI Mode ("multiturn ads", US); no opt-out and no way to
  target AI placements alone; results are folded into normal campaign/search-terms reports. **Exact and phrase match only
  serve on direct commercial-intent queries**; broad match, AI Max and PMax can also match the AI response to exploratory
  questions. Ads may carry Gemini-written **"AI explainers" drawn from our website** that we can't edit or turn off.
  → DO keep site facts accurate and on-rule (services, areas, guarantee terms, never "no contract"), since Google can quote
  them next to our ads; landing pages should answer the question directly. Negative keywords still apply.
- RSA flexibility (verified 2026-12-17; https://support.google.com/google-ads/answer/7684791): up to one callout, site name or domain URL can serve as a headline or move to the description start. DO keep each eligible asset and its combinations accurate/on-rule. Pinning all H1/H2/H3 prevents these headline substitutions but can affect performance; DON'T change pins, ads or tracking without approval. This documentation does not establish Bucksworth serving.
- Location assets (https://support.google.com/google-ads/answer/9288588; verified 2026-12-21): DO distinguish location groups from geographic targeting. Empty groups mean no location assets; account-level group removals can affect the entire account. GBP business-name filters match exactly; up to three labels use OR, not AND. DON'T change links, filters, groups or ads without approval.
- Editorial (verified 2026-12-28; https://support.google.com/adspolicy/answer/14847994?hl=en): DON'T copy gimmicky symbols or unsupported characters/emoji because another ad served them. Legitimate brand/trademark punctuation can qualify for review, and ordinary meaningful symbols can be allowed; DON'T claim all Unicode is prohibited. A serving screenshot is not policy approval or CTR evidence.
- Translation beta (verified 2026-12-24; https://support.google.com/google-ads/answer/17218209?hl=en): DO account for a NEW independent Search campaign, US-English source and 32 target languages; bids/budget copy unchanged, without currency conversion. DON'T deploy its optional website snippet, duplicate spend or change URLs without approval.
- AI/dynamic asset removal (verified 2026-12-24; https://support.google.com/google-ads/answer/18764446?hl=en): DO distinguish campaign-wide removal in active Search/PMax via Associations from removing one ad's asset. Documentation does not establish Bucksworth availability or authorize removals.
- AI Max is available only for Search campaigns, not Display, Video or Shopping (Google help clarified, verified 2026-12-07).
- AI Max (search-term matching, text customization, **final URL expansion**) can send traffic to pages we
  didn't choose and rewrite headlines. If enabled, exclude non-pest/weed URLs and review asset text against
  house rules (no "no contract", no AC/plumbing, no deal pairing). Changes need Jordan's approval.
- User-based Conversion Lift (read 2026-11-26, https://support.google.com/google-ads/answer/12005564):
  Account eligibility requires at least 1,000 observed conversions **per month**, excluding supplementary data;
  study campaign budget at least $5,000 USD. GA4 web imports and click-ID-only offline imports are unsupported.
  DON'T mistake that restriction for broken normal conversion reporting or change tags/imports without Jordan's approval.
- Advanced Verification (https://support.google.com/adspolicy/answer/7167922): if an ad or landing page
  mentions a **guarantee or warranty, the same page must link to its terms, exclusions and how to claim**. Don't claim response times we can't always meet ("arrive in 30 minutes").
- **Smart Bidding "Learning"** (https://support.google.com/google-ads/answer/13020501, rewritten 2026-10-21): the status
  never lasts more than 7 days and ads keep serving. Only a new/reactivated strategy, adding/removing campaigns or keywords,
  or a significant conversion-goal change triggers it; budget, target, creative and targeting changes never do. DO keep one
  consistent primary conversion goal. DON'T delay a needed budget change out of fear of "resetting learning".
- **Review summaries** (Google Ads help "About Review summaries", reported seroundtable.com/google-ads-ai-review-summaries-doc-42370.html,
  2026-10-26): Search ads in the US can show a positive-only AI summary of our reviews from across the web; no setup.
  → Real reviews on GBP and third-party sites feed our ads too. Never seed or buy reviews.
- **Automated promotions (opt-out, starts 2026-10-12):** Google Ads will pull coupons/deals from our website
  into Search and PMax campaigns with location assets that have no promotion asset. That can put a site deal
  on an ad we didn't approve, or pair two deals. Keep it OFF: Assets → Account-level automated assets → Advanced settings → turn off Automated Promotions (needs Jordan's OK). Source:
  https://support.google.com/google-ads/answer/16049135 + seroundtable.com/google-ads-automated-promotions-october-12-42223.html
## 8. Local Services Ads
Sources: https://support.google.com/localservices/answer/6245891 (now "Local Services Ads requirements",
updated 2026-07-31) ; https://support.google.com/google-ads/answer/17213585 (read 2026-10-02)
- Bucksworth is Google Guaranteed via LSA. Keep "Google Guaranteed" wording consistent and true; don't imply Google endorses us or that we work for Google.
- Everything shown in LSA must be accurate: license, service area, services. Only list areas/services we are
  licensed for and actually serve; keep the business name the same in all customer communication.
- Pricing honesty: never quote low and charge more on arrival; disclose any trip/diagnostic fee upfront.
- **LSA → Performance Max migration:** pest control is in the first US wave (from Aug 2026). The admin gets an
  email 14 days before the migration date. **Export LSA performance history before migration** — old
  reports do not carry over. Name/address then sync one-way from GBP; a name/address change triggers a 24–48h verification review during which the campaign can pause.
- Missed calls: business-hours calls that ring >20 s unanswered are billable from 2026-10-01.
- After migration (read 2026-10-08): the weekly budget becomes a **daily average budget**; monthly spend
  can reach daily average × 30.4 (factor this into the $10K cap). Past leads, messages and call recordings
  carry over; campaign performance reports do NOT. As of 2026-11-19, the redirection page offers a download of total lead spend
  and charged leads split by phone/message/booking, NOT impressions, clicks or other report data. Preserve excluded metrics separately.
  A change to GBP business name, storefront address or **primary category** triggers a 24–48 h review that
  can pause the campaign. The new lead-email toggle opts all users in by default.
- Pay-per-lead PMax spending (Google, verified 2026-12-07; https://support.google.com/google-ads/answer/10486637):
  DON'T apply the usual 2× daily spending limit to this campaign type: it has NO daily spending limit, but retains monthly limits (normally daily average × 30.4; mid-month budget changes affect the calculation).
  This is a campaign-type rule, not proof Bucksworth migrated or exceeded budget. Budget, schedule and tracking changes still require Jordan's approval.
- After migration (read 2026-10-15): budgets/bidding/locations/service types live in Google Ads → Campaigns →
  Settings; photos + custom callouts in Campaigns → Assets; lead inbox + call recordings in Goals → Conversions → Leads.
  Business name, address and hours are edited only in GBP (one-way sync).
- From Oct 2026 LSA ads no longer show "featured professionals"; headshots are optional and don't affect
  serving (Google Ads account notice, reported seroundtable.com/google-ads-featured-professionals-headshots-42325.html,
  2026-10-19). Photos and reviews still show, so keep real job/team photos current.
- Attribution (verified 2026-12-24; https://support.google.com/analytics/answer/9756891?hl=en): DO distinguish GA4 AI Assistant from Organic Search, which includes Google AI Mode/Overviews. Missing attribution is not proof of no referral, and attribution is not incremental revenue. DON'T apply one site's dark-traffic rates to Bucksworth or change tracking.
- Off-site measurement (verified 2026-12-28; https://developers.google.com/analytics/devguides/collection/protocol/ga4): DO distinguish an uncollected phone call from a GA4 Direct session. Measurement Protocol supports supplied offline/server events and supplements tagging, not replaces it; it cannot reconstruct an unobserved voice query. DON'T infer voice-source attribution or exact ROI from Direct/busy trucks, or install tracking without approval. Channel definitions: https://support.google.com/analytics/answer/9756891?hl=en .
- Measurement/billing guard (verified 2026-12-14): DON'T treat GA4's 2/14-month user/event retention as a limit on standard aggregated reports; it affects explorations/funnel reports (https://support.google.com/analytics/answer/7667196). Google Ads postpay bills at threshold or the first of the month, not a universal 30-day cycle (https://support.google.com/google-ads/answer/2375432). Neither establishes Bucksworth settings or permits tracking/budget changes.
- Call reporting (Google, verified 2026-12-14; https://support.google.com/google-ads/answer/9141717): DO distinguish call clicks from tracked calls; disabling reporting removes Calls from ads conversion signals. A GFN can remain linked for several weeks after an initial interaction even when reporting is disabled; subsequent calls reset that period. DON'T treat this as a Bucksworth fault or permission to change tracking.
- PMax learning (Google, verified 2026-12-14; https://support.google.com/google-ads/answer/10724896): DO distinguish temporary Learning status (up to 7 days after major structural changes) from continuous background learning. Evaluate over two conversion cycles or two weeks, whichever is longer, accounting for delay. Budget/target changes not triggering Learning status does NOT authorize them or guarantee results.
## Changelog
- 2026-12-02: reviewed Google AI features page + Search Central blog (2 Dec 1 posts), OpenAI bots, Perplexity bots, Anthropic crawler doc, Bing webmaster blog; GSC gen-AI report now has clicks/CTR, added Google 2026-12-01 authenticity guidance, OpenAI bots doc URL moved; Perplexity/Anthropic/Bing no change.
- 2026-12-03/07/10/14: factual guards: consolidated AI guide, reporting/API/UK limits, crawl/sitemap/error checks, schema guarantees, Search-only AI Max, PMax spend exception, spam rollout, rater guidance, Business Hub, retention/postpay.
- 2026-12-17/21: factual guards: December core completion vs. January preannouncement, no mandatory schema/rebuild/Markdown, RSA flexibility, GBP address/removal, Business Hub verification/name limits and location-asset filters. Required bots allowed; latest genuine Claude review remains 6aee680 (Dec 2).
- 2026-12-23 (Claude review, Wed): no rule change. Read live: Google Search Central updates log (newest entry Dec 11, UGC data program for forums; not relevant to us), Search Central blog feed (newest post Dec 9, already recorded), AI optimization guide (page last updated Dec 2), Search Status Dashboard (January core still only listed as information), OpenAI crawler page (each bot setting is independent; ChatGPT-User does not decide Search inclusion), Perplexity crawler page, Anthropic crawler article, Bing Webmaster blog feed (newest post Oct 13). Live robots.txt has no blocks except /api/. Not read: the Bing guidelines page (needs JavaScript), Google Ads sources, and any JustAI/CI Web Group update (knowledge/ holds only README and services-truth).
- 2026-12-24: factual guards: ChatGPT context/ranking vs. citation, optional GBP Faster verification, canonical signals, link-spam scale, independent translated campaigns, campaign-wide asset removal and GA4 source limits. Claude's Dec 23 partial review preserved; all required bots allowed.
- 2026-12-25 (Claude review, Fri, partial): no change found. Read live: Google Search Central updates log (newest entry still Dec 11), AI optimization guide (still last updated Dec 2), Anthropic crawler article (same three bots). OpenAI and Perplexity crawler pages loaded but were not compared line by line. Not read: Search Central blog, Search Status Dashboard, Bing, Google Ads sources.
- 2026-12-28: factual guards: editorial-symbol exceptions vs. serving screenshots; supplied offline events vs. inferred voice attribution; no fixed indexing clock/dynamic-page bypass. Claude's Dec 25 partial review preserved; required bots allowed. OpenAI diffs were relative-age text only.
- 2026-12-28 (Claude review, Mon, partial): no rule change. Read live: Google Search Central updates log (newest entry still Dec 11), AI optimization guide (llms.txt, special markup and AI-only rewriting still not needed), Search Status Dashboard (January 2027 core update still listed only as information), OpenAI, Perplexity and Anthropic crawler pages (purposes and robots.txt behaviour as already recorded). Not read: Search Central blog, Bing, Google Ads sources, JustAI/CI Web Group material.
- 2026-12-30 (Claude review, Wed, partial): no rule change. Read live: Google Search Central updates log (newest entry still Dec 11), AI optimization guide (special markup, llms.txt and AI-only rewriting still not needed), OpenAI, Perplexity and Anthropic crawler pages (purposes and robots.txt behaviour as already recorded), Bing Webmaster blog (newest post Oct 13). Live robots.txt blocks only /api/. Not read: Search Central blog, Search Status Dashboard, Bing guidelines page, Google Ads sources, JustAI/CI Web Group material.
