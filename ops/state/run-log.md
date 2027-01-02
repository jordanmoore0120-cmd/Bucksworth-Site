# Run log — Bucksworth Digital OS

One line per agent action: `YYYY-MM-DD HH:MM | agent | task | what changed | commit SHA | live proof`.

2026-10-07 | setup | — | Digital OS architecture created (ops/, .claude/agents/, page-identity skill) | — | —

## 2026-11-07 daily run (Claude)
- Landed Phoenix white-ants post on main (cherry-pick of 0e7c683 from side branch); added second image (tech-residential-service.jpg), corrected first image alt. Fix-list item closed.
- Lawn-aeration photo item stays open: no turf/lawn-treatment photo exists in /images/photos (asset gap, needs Jordan/Viktor to supply).
- site-tasks.md: every item is [x] except B1 (blocked on Jordan's guarantee terms text). Nothing to do.
- Blog: NO post today. Queue gate: #1 termites (owned by "Don't Let Termites Win" cluster + Phoenix termite posts, same SERP), #2 ants (near-variant of 2023 /blog/how-to-get-rid-of-ants), #3/#6 rodents (owned), #8 owned by bermuda seeding post, #11/#13 owned by city weed-and-feed / lawn-care pages, #10 overseeding Mesa (30 AZ vol) uncertain overlap with Phoenix bermuda-seeding post, skipped. Queue needs a refresh with fresh, un-owned keywords.

## 2026-11-11 daily run (Claude)
- Fix-list: Avondale termite post: second image added (tech-residential-service.jpg, accurate alt, 1600x900), first alt corrected; live DataForSEO SERP confirms distinct intent vs the Goodyear termite guide (national how-to vs local-provider results, zero URL overlap). Lawn-aeration photo item stays open (asset gap).
- Board T001 + T002 (page identity P0): sitemap lastmod and city/hub schema dateModified now come from src/lib/content-dates.ts (real content-change dates); build time no longer used. Static pages without a verified date carry no lastmod.
- Board T009: menu/card/form label "Gravel & Rock Yard Weed Control" (menuLabel); sub-page title, H1, URL unchanged. T008 verified already fixed in aafd013.
- Blog: crabgrass vs bermuda grass (Maricopa, bermuda-grass-control), queue #9, AZ vol 40. Ranks 3-8 failed the gate (see publish-log).
- Connectors: DataForSEO ok (3 live SERPs), GBP ok (Phoenix reviews read). Slack read ok.

## 2026-11-12 daily run (Claude)
- Fix-list: crabgrass-vs-Bermuda (Maricopa) corrected per Viktor QA: pull test = one clue (crabgrass roots at nodes, UC IPM), removal step + gravel FAQ fixed, Casa Grande (Pinal) vs Sahuarita (Pima), "weed control" removed from both photo alts. Lawn-aeration photo item still ASSET GAP.
- Board T010 done: homepage linked 35 cities with a trailing slash (308 each) and 17 other links through 1-2 redirect hops; all now point at the final URL.
- Board T003 (P0) progress: 45 one-hop 301s for the still-404 known_broken_2026_10_07 URLs (pest URLs -> matching Phoenix sub-service, typo blog slugs -> real post, /newhome,/homenew,/title -> /). Every target verified 200 before commit.
- site-qa (ran today, Playwright): 7 FAIL service-truth. Fixed: nearest-cities anchor label "gravel and rock yard weed control", weed vertical description (no "lawn care services"), Fountain Hills rock-yard blog title/excerpt/alt/body ("Rock Yard Weed Control", slug + date unchanged, no GSC impressions). Left on purpose: services.ts sub-service name "Gravel & Rock Yard Maintenance" (page title/H1 identity, menuLabel already shows Weed Control since T009).
- Blog: water bugs vs cockroaches (Gilbert, roach-elimination), AZ 260, from question-keywords.json because blog-queue ranks 1-12 are published/owned.
- Connectors: DataForSEO ok (1 live SERP), GBP ok (Phoenix reviews: 2,026, 4.9, newest 11-11, replied), Slack ok.

## 2026-11-13 daily run (Claude)
- Fix-list P0: bug-infestation redirect loop fixed. The case-only rule in next.config.mjs matched its own lowercase destination (Next matches sources case-insensitively); moved to an exact-case match in src/middleware.ts (EXACT_CASE_REDIRECTS) and taught url-guard.mjs to read it. Root alias + 5 other aliases now reach the article.
- Fix-list: Fountain Hills rock-yard post now promises weed treatment only (no cleanup/rock redistribution/top-offs), HOA fine figures removed, pricing/HVAC/plumbing/same-day bullets removed. Lawn-aeration photo item still ASSET GAP.
- Board T011 (footer sitemap service links -> /phoenix-az/{service}), T012 (8 homepage links through redirects, incl. roach + rock-yard anchors that opened the wrong page), T013 (6 weed hub meta descriptions: "yard maintenance" -> "weed control").
- site-qa (Playwright, live): 1 FAIL (services.ts name, left on purpose - page-identity), 45 WARN before fixes.
- Blog: "Is Weed Killer Safe for Pets?" (Queen Creek, post-emergent-weed-treatment), AZ 720, from question-keywords.json (queue exhausted).
- Commit 5ec1aac on main. GBP ok (Phoenix: 2,026 reviews, 4.9, newest 11-11, replied). DataForSEO ok (1 live SERP). Slack read ok.

## 2026-11-14 daily run (Claude)
- Fix-list: Queen Creek pet-safety post corrected per Viktor QA (no comparative vet-visit/incidence claims, label-specific re-entry + NPIC link, alts describe visible setting only). Lawn-aeration photo item still ASSET GAP.
- Board T003 (P0) progress: 308 one-hop 301s for wp-legacy-urls.json URLs still 404 live (317 re-checked; 15 already 200; 9 left with no equivalent page). Trailing-slash WP URLs still take Next's 308 slash-strip first.
- Board T015: 29 exact /residential/* rules (AC/heating/weed WP pages no longer fall into the pest-hub catch-all); 5 exact-rule chains collapsed (chain count 0).
- Board T014: 3,456 links in 1,443 blog bodies pointed at redirect sources; rewritten to the final URL (482 targets verified 200/0 hops first; href-only diff).
- site-qa (Playwright, live, 30 pages): 1 FAIL (services.ts name, left on purpose - page-identity), 36 WARN (16 internal-link, fixed by T014; 20 body-copy mowing/landscape advice).
- Blog: "DIY Weed Killer Recipes" (Apache Junction, post-emergent-weed-treatment), AZ 320, from question-keywords.json; live SERP = recipe/how-to blogs + extension + AIO.
- Commit 7ace6b2 on main. DataForSEO ok (1 live SERP). Slack read ok.

## 2026-11-15 daily run (Claude)
- Fix-list: AJ DIY weed-killer post corrected per Viktor QA (acetic acid = non-translocating contact; salt separated as soil-mobile, reaches root zones; foxtail barley "perennial or annual"). Lawn-aeration photo item still ASSET GAP.
- Service truth (law #2): weed-hub template "Bermuda Grass Lawn Decline" solution claimed core aeration, dethatching and evaluating mowing on every city weed hub; now lists only sold treatments (fertilization, Bermuda-safe weed control, overseeding). Summer guide mowing-height line removed.
- Board T005 progress (DataForSEO LLM mentions: Google AI 45 source citations, ChatGPT 5 retrievals / 0 citations), T006 done (draft; azmomsquad.com hijacked by a gambling site), T007 done (url-guard workflow installed, 6ab0add).
- site-qa (Playwright, live, 30 pages + CTAs): 0 live findings; static 1 FAIL (services.ts name, left on purpose - page-identity), 20 WARN body copy (homeowner-advice mowing wording).
- Blog: "Does Borax and Sugar Kill Ants?" (San Tan Valley, ant-control), AZ 110, question-keywords.json; live SERP = recipe/how-to + Reddit + AIO.
- Commits 1efed20 + 6ab0add on main. GBP ok (Tucson: 398 reviews, 4.9, newest 11-14, replied). DataForSEO ok (1 SERP + 3 LLM-mention calls). Slack read ok.

## 2026-11-16 daily run (Claude)
- Fix-list: url-guard workflow pipefail (shell: bash + set -o pipefail, tested locally) and weed-fabric installation promise removed from every city weed hub + Green Valley override. Both in bbb82e3. Phoenix aeration photo still ASSET GAP.
- site-tasks.md: only B1 open (blocked on Jordan's guarantee terms). Board T003: live re-check of 389 legacy/known-broken URLs; 2 Casa Grande pest WP URLs 301'd; 9 intentional 404s and 2-hop slash chains documented.
- Blog: "What Do Cockroaches Look Like? A Chandler Homeowner's Guide to Identifying Arizona Roaches" (roach-elimination, AZ 170, question-keywords.json; live SERP = identification guides + AIO + images + PAA).
- Connectors: DataForSEO ok (1 SERP). Slack read ok. GBP/Ads/GA4/Meta not tested this run.

## 2026-11-17 daily run (Claude)
- Fix-list: no new items. Phoenix aeration photo still ASSET GAP.
- site-tasks.md 18-20 (797292c): Mesa/Florence/Maricopa pest hub meta descriptions (generic template -> city-specific; Florence pos 9.2 on 168K imp with 6 clicks is the CTR target), Florence + Maricopa answer-first openers, Green Valley weed hub service truth (rest of the snowbird "maintain yard / photo updates" promise removed in the follow-up commit, plans paragraph + FAQ). Board T016.
- site-qa (Playwright, live, 30 pages + CTAs): 0 live findings; static 1 FAIL (services.ts name, left on purpose - page-identity), 18 WARN body copy.
- Blog: "Do Termites Fly? What Apache Junction Homeowners Should Know About Termite Swarmers" (termite-treatment, AZ 320, question-keywords.json; live SERP = AIO + PAA + pest-company swarmer explainers + Reddit).
- Connectors: DataForSEO ok (1 SERP), GBP ok (Phoenix: 2,026 reviews, 4.9, newest 11-16, replied). Slack read ok.

## 2026-11-18 daily run (Claude)
- Fix-list (43a64e7): AJ do-termites-fly opener now separates worker feeding from soldier defense; Green Valley weed hub pet re-entry advice now follows the product label and the technician's instructions (min. until dry, longer per label, some granular 24h+). The same blanket "30-60 minutes" rule was fixed on the Peoria, Gilbert and Sahuarita hubs and the shared weed FAQ. Phoenix aeration photo still ASSET GAP.
- site-tasks 21-23 (43a64e7): "save 20-30%" deal claims removed from 9 weed hubs + 6 FAQs; HVAC/plumbing promotion removed from 4 weed-hub pest FAQs; unsourced HOA fine figures removed (Surprise, Scottsdale). Titles/H1s/URLs unchanged. All verified live.
- Blog: "How to Get Rid of Crickets: What Florence Homeowners Should Know Before They Draw In Scorpions". The topic came from a live DataForSEO search-volume pull because the queue and question-keywords are exhausted (AZ 880/mo, $0.09 for 50 keywords). Live SERP = AIO + video + PAA + pest-company how-tos. Links to the Florence pest hub (pos 9.2, 168K imp).
- Gate rejections today: bed-bug check (Mesa inspection guide), do scorpions hibernate (legacy winter-nights post answers it; improve that URL), what eats scorpions (Mesa diet post), sting first aid, exterminate cockroaches, black widow deadly.
- Static site-qa: 1 FAIL (services.ts name, left on purpose - page-identity); no new findings. Build + url-guard prepush PASS.
- Connectors: DataForSEO ok (1 volume + 1 SERP), GBP ok (Tucson 398 reviews, 4.9, newest 11-14, replied), Slack read ok. Ads/GA4/Meta not tested.

## 2026-11-19 daily run (Claude)
- Fix-list (0bfff99): weed hubs no longer promise root-barrier installation (Chandler, Gilbert, Mesa, Marana + shared bermuda text) or scalping/topdressing (shared overseeding FAQ + sub-service). Phoenix aeration photo still ASSET GAP.
- site-tasks 24-26 (0bfff99): "NaN-person community" fixed on every city x service hub; pet re-entry now label-governed on the shared pest FAQ + Goodyear/Surprise/Tucson weed hubs; "2,000 families" and $15K/$20K landscape/"costs more" figures removed.
- Blog: "What Are Harvester Ants? What Queen Creek Homeowners Should Know About Bare Dirt Circles and Painful Stings" (ant-control; AZ 880/mo live DataForSEO, Apr peak 1,600). SERP = AIO + KG + PAA + videos + forums. Cites UA Cooperative Extension BYG #16. Rejected: brown recluse arizona (AZ 1,600; ~20 templated spider posts already carry a city-swapped 'brown recluse in my <city> home' H3 - consolidation candidate), termite mud tubes (signs-of-termites series).
- Build + url-guard prepush PASS. Static site-qa: WARN-only body copy.

## 2026-11-20 daily run (Claude)
- Fix-list (db6aaf3): undefined Schema.org types PestControlService/LandscapingBusiness replaced with HomeAndConstructionBusiness in all 5 templates (HVACBusiness/Plumber kept). Phoenix aeration photo still ASSET GAP.
- site-tasks 27-29 (db6aaf3): city-specific meta on 5 striking-distance pest hubs (Phoenix 804K imp), answer-first openers on 5 hubs still on the generic fallback, weed meta service-truth wording (Oro Valley, Peoria, Sahuarita, Green Valley).
- Blog: "What Are Kissing Bugs? What Gold Canyon Homeowners Should Know About Conenose Bugs, Bites and Pack Rat Nests" (rodent-exclusion; 'kissing bug' AZ 4,400/mo live DataForSEO, May peak 8,100). SERP = AIO + PAA + news + forums. Cites UA Extension AZ1992. Money page /gold-canyon-az/pest-and-termite.
- site-qa live crawl: 43 FAIL were all Vercel 403 rate-limits (curl 200). Static: 1 FAIL (services.ts name, left on purpose - page-identity). Build + tsc + url-guard prepush PASS.
- Connectors: DataForSEO ok (1 volume pull, 1 SERP), Slack read ok.

## 2026-11-21 daily run (Claude)
- Fix-list (94154f6): kissing-bug species label corrected (western bloodsucking kissing bug = T. protracta; rubida bullet + FAQ no longer carry that name). Phoenix aeration photo still ASSET GAP.
- site-tasks 30-32 (94154f6): city-specific meta + answer-first openers on Goodyear, Gold Canyon, Sahuarita and Catalina Foothills pest hubs; city-specific meta on 4 near-page-1 sub-service pages with 0 clicks (Tempe + AJ bed bugs, Green Valley rodents, Tucson spiders).
- Blog: "What Are Earwigs? What Mesa Homeowners Should Know About Pincher Bugs in Bathrooms, Patios and Planters" ('earwigs' AZ 4,400/mo live DataForSEO, Jun peak 8,100). SERP = AIO + KG + PAA + extension explainers. Cites UC IPM Pest Note 74102. Money page /mesa-az/pest-and-termite; links Phoenix hub (owns 11 commercial earwig queries, different intent). Rejected: silverfish (AZ 8,100, legacy /silverfish-pest-control owns it - improve that URL), tumbleweeds, wolf spider arizona (topic-check exit 1).
- Build + tsc + url-guard prepush PASS. Local next start: new meta/openers render, post 200 with Article + FAQPage + Breadcrumb, self-canonical, no priceRange.
- Connectors: DataForSEO ok (1 volume pull, 1 SERP), Slack read ok.

## 2026-11-22 daily run (Claude)
- Fix-list: Phoenix aeration photo still ASSET GAP (no turf photos). Nothing else open.
- site-tasks 33-35 (9471ac1): city-specific meta on 6 East Valley/Pinal pest hubs (Gilbert, Queen Creek, San Tan Valley, Casa Grande, Tempe, Scottsdale), 8 weed hubs (new WEED_HUB_META: AJ, QC, STV, Coolidge, Florence, Maricopa, Gold Canyon, Tempe) and 6 near-page-1 sub-service pages (Vail termite, Anthem scorpion, Gilbert mosquito, Coolidge bed bug, QC weed & feed, Marana pre-emergent).
- Blog: "What Are Goatheads? What San Tan Valley Homeowners Should Know About Puncture Vine Burrs in Gravel Yards" ('goatheads' AZ 720/mo, 'goat heads' 1,000, Mar peak 1,300; live DataForSEO). SERP = mixed (images, AIO, PAA, products, video); weed meaning informational. Cites UC IPM Pest Notes 74128. Money page /san-tan-valley-az/weed-and-lawn-care.
- Build + tsc + url-guard prepush PASS. Static site-qa: 1 FAIL (services.ts name, kept on purpose - page-identity).
- Connectors: DataForSEO ok (1 volume pull, 1 SERP), Slack read ok.

## 2026-11-23 daily run (Claude)
- Fix-list (2de983b): goathead guide alt text no longer claims "weed control technician" (photos show general residential treatment). Phoenix aeration photo still ASSET GAP.
- site-tasks 36-38 (2de983b): city-specific meta on 6 pest hubs (Ahwatukee, Fountain Hills, Vail, Laveen, Buckeye, Oro Valley) + answer-first openers on the same 6; city-specific meta on 7 weed hubs (Phoenix, Buckeye pos 11.6, Casa Grande, Ahwatukee, Fountain Hills, Paradise Valley, Catalina Foothills).
- Blog: "What Is a Camel Spider? What Casa Grande Homeowners Should Know About Sun Spiders" ('camel spider' AZ 9,900/mo live DataForSEO, Apr/Sep peak 14,800; 'sun spider' 2,900). SERP = KG + AIO + PAA + videos, no service pages. Cites UA Cooperative Extension Backyard Gardener #8. Money page /casa-grande-az/pest-and-termite. Rejected by topic-check: pack rats (Tucson roof/pack rat post owns it), roof rats, carpenter ants, subterranean termites, centipede arizona (legacy /centipede-pest-control - improve that URL).
- Build + tsc + url-guard prepush PASS. Static site-qa: 1 FAIL (services.ts name, kept on purpose - page-identity), 18 WARN body copy.
- Connectors: DataForSEO ok (1 volume pull, 1 SERP), Slack read ok. GBP/Ads/GA4/Meta not tested.

## 2026-11-24 daily run (Claude)
- Fix-list: Phoenix aeration photo still ASSET GAP (no turf photos; none since 11/16). Nothing else open.
- site-tasks 39-41 (9b8c757): city-specific meta + answer-first openers on 6 pest hubs ranked by DataForSEO AZ demand (Surprise 70/mo, Avondale 70, Litchfield Park 40, Glendale 40, Peoria 30, Anthem 10); weed hub meta on Anthem, Glendale, Avondale (10/mo each). 0/mo hubs left generic (law 1).
- Blog: "What Is a Stink Bug? What Maricopa Homeowners Should Know About Bagrada Bugs and Garden Stink Bugs" ('stink bug' AZ 2,400/mo live DataForSEO, Apr/Oct peak 3,600). SERP = KG + AIO + PAA + videos, explainers. Cites UA Extension AZ1588 (bagrada, confirmed in Pinal County) + UC IPM. Money page /maricopa-az/pest-and-termite (pos 20.2) + Florence hub (pos 9.2).
- Build + url-guard prepush PASS. Local next start: new meta/openers render, post 200 with Article + FAQPage + Breadcrumb, self-canonical, no priceRange.
- Connectors: DataForSEO ok (1 volume pull, 1 SERP), Slack read ok, GBP ok (Phoenix reviews GET: 4.9 avg, 2,028 reviews; 1-star 11/23 already replied). Google Ads, GA4, Facebook, Instagram not tested.

## 2026-11-25 daily run (Claude)
- Start: git fetch returned 503 (GitHub credential service) for ~10 min; synced the 4 new origin/main commits from raw.githubusercontent at e3174a5 via the GitHub connector, then git recovered and the work was rebased onto real origin/main before commit.
- Fix-list (6e70c08): Maricopa stink-bug guide corrections (body-shape comparison, "most species" plant diet, unsupported "work better" claim removed). Phoenix aeration photo still ASSET GAP.
- site-tasks 42-44 (6e70c08): SUB_META + city "What We See" sections on Tucson/Chandler/Gilbert rodent exclusion, Mesa mosquito, Mesa ant, Phoenix spider (GSC 465-1,894 imp, pos 16-25).
- Blog: "What Is a Tarantula Hawk? What Apache Junction Homeowners Should Know About the Orange-Winged Wasp" ('tarantula hawk' AZ 8,100/mo live DataForSEO, Apr-Jun 18,100). SERP = KG + AIO + PAA + videos + forums. Money page /apache-junction-az/pest-and-termite/bee-wasp-removal (pos 15.3).
- Build + url-guard prepush PASS.

## 2026-11-26 daily run (Claude)
- Fix-list (8d5494c): tarantula-hawk guide sting-safety wording (no implied wait; emergency-vet escalation for breathing trouble, head/neck swelling, vomiting, weakness; reactions can be delayed for hours; VCA link). Phoenix aeration photo still ASSET GAP.
- site-tasks 45-47 (8d5494c): SUB_META on Tucson/AJ bee-wasp, Tucson mosquito, STV rodent exclusion, Buckeye termite, Phoenix gravel weed (GSC 497-1,257 imp, pos 15-24); "What We See" sections on the 5 pest pages.
- Blog: "What Is a Vinegaroon? What Vail Homeowners Should Know About Whip Scorpions" ('vinegaroon' AZ 3,600/mo live DataForSEO, Sep 8,100; 'whip scorpion' 1,000). SERP = AIO + KG + PAA + videos + images. Arizona species M. tohono is SE Arizona (Cochise core), so Vail (Tucson basin SE edge) was chosen over an East Valley city. Money page /vail-az/pest-and-termite. Rejected: yellow jacket 9,900 (legacy URL owns), bark scorpion (owned/split), millipedes (legacy URL), africanized bees (~40 city-swapped H3s), paper wasp/mud dauber (40+ posts).
- Build + url-guard prepush PASS. Local next start: 8 changed URLs 200, new meta + sections render; post has Article + FAQPage + Breadcrumb, self-canonical, no priceRange, 11 internal links 200.
- Connectors: DataForSEO ok (1 volume pull, 1 SERP), Slack read ok.

## 2026-11-27 daily run (Claude)
- Fix-list (361273f): Vail vinegaroon guide - removed "(all 85641)" grouping, dropped unsupported "once-or-twice-a-summer" frequency, range aligned with the 2018 revision (NE Sonora + southern Arizona), demand stated as searches/month. Phoenix aeration photo still ASSET GAP.
- site-tasks 48-50 (361273f): SUB_META on Vail bee-wasp, Phoenix overseeding, Sahuarita rodent/spider/bee-wasp (GSC 406-476 imp, pos 12-25); "What We See" sections on the 4 pest pages.
- Blog: "What Are Pill Bugs? What Gilbert Homeowners Should Know About Roly Polies in Yards and Garages" ('pill bugs' AZ 590/mo + 'roly poly' 1,000 live DataForSEO, Mar peak). SERP = KG + AIO + PAA + perspectives + video. Money page /gilbert-az/pest-and-termite. Rejected: silverfish 8,100 (legacy URLs, topic-check exit 1), fleas 5,400/ticks 1,000 (not a listed service), grasshoppers/june bugs (no service fit), house centipede (legacy centipede 301s).
- Build + url-guard prepush PASS. Local next start: 6 changed URLs 200, new meta/sections render; post has Article + FAQPage + Breadcrumb, self-canonical, no priceRange, 11 internal links 200.
- Connectors: DataForSEO ok (1 volume pull, 1 SERP) · Slack read ok · GBP ok (Tucson reviews: 4.9 avg, 400 reviews; new 4-star 11/27 mentions price increases, already replied). Google Ads, GA4, Facebook, Instagram not tested.

## 2026-11-30 daily run (Claude)
- Fix-list (50ab805): Coolidge desert-hairy-scorpion FAQ/body no longer give an absolute "not deadly for healthy adults"; AZ1768 individual-response + rare venom-allergy qualification added, Poison Control + 911 kept. Bella Via (Mesa) removed from the 23 listed San Tan Valley posts plus 9 more found by a full scan (10 titles, 9 excerpts, related-link anchors). Phoenix aeration photo still ASSET GAP.
- site-tasks 57-59 (50ab805): "What We See" local sections on Phoenix gravel weed, QC weed & feed, Marana pre-emergent, Vail termite, Green Valley rodent exclusion, Anthem scorpion, Gilbert mosquito (GSC 529-778 imp, pos 13-20). Pest/weed SUB_META list exhausted; striking-distance.json (11-08) needs a refresh for new candidates.
- Blog: "What Is Cheeseweed? What Mesa Homeowners Should Know About Mallow Weeds in Winter Yards" (cheeseweed AZ 210 + mallow weed 170 + little mallow 140, Dec-Jan peak, live DataForSEO). SERP informational, no weed company ranks. Sources UC IPM 74127 + UA AZ Invasive Plants. Money page /mesa-az/weed-and-lawn-care/post-emergent-weed-treatment. Next weed topic: London rocket (Jan-Feb 880).
- Lesson: when a fix-list item names N affected pages, scan every data file for the same string; 9 more posts carried the same error (including related-link anchor text in unrelated posts).
- Build + url-guard prepush PASS. Connectors: DataForSEO ok, GBP ok (Phoenix 4.9/2,029, Tucson 4.9/400, no new reviews since 11-27), Slack read ok.

## 2026-12-06 daily run (Claude)
- Fix-list (becc56c): desert-broom DIY sentence now separates vinegar (top burn, no root movement, taprooted plant regrows) from salt (mobile in soil, damages desirable plants), per Viktor's 12-05 QA + Illinois Extension. Phoenix aeration photos: still ASSET GAP.
- site-tasks 76-78 (becc56c), from cannibalization.json 11-30: Chandler pest blog (roach link added, plumbing box + warranty cross-sell out, pets FAQ label-first), Gilbert termite blog (intro → termite money page, homepage-pointing Chandler/Mesa anchors fixed, $30/mo x2, "largest pre-treatment provider", builders-trust, competitor names, Flozone FAQ, Sarah M. testimonial removed), San Tan Valley pest blog (intro → STV pest hub, all $129/$249/$49/$139/$30 prices + "save 50%" + "largest" + contracts out, HVAC/plumbing/off-city links out).
- Blog: "What Is Russian Thistle? What Maricopa Homeowners Should Know About the Weed That Becomes a Tumbleweed" ('russian thistle' AZ 480/mo, Mar-Apr 590, cluster ~640, live DataForSEO). SERP informational, no weed company in top 20. Source UC IPM Pest Note 7486. Money page /maricopa-az/weed-and-lawn-care/post-emergent-weed-treatment.
- Build (next build) + tsc + faq-extract test + url-guard prepush PASS. Live: 5 changed URLs 200; new post self-canonical, index/follow, Article + 6-Q FAQPage, no priceRange.
- Connectors: DataForSEO ok (2 volume pulls, 1 SERP) · GBP ok (Phoenix 4.9/2,030) · Slack read ok (no Jordan messages in 48h).

## 2026-12-07 daily run (Claude)
- Fix-list (17df452): Russian-thistle photo alts (Viktor QA 12-06) now describe only what is visible (backpack sprayer past a side-yard gate; hand application at a vertical block-wall joint above ground), with the Maricopa service area stated separately. Same unproven "weed control visit" alt on the same photo neutralized in the cheeseweed (Mesa) and London rocket (Chandler) posts. Phoenix aeration photos: still ASSET GAP.
- site-tasks 79-81 (17df452), from cannibalization.json 11-30: Gilbert scorpion blog (intro → scorpion money page, sitemap-pointing city links → Mesa/Chandler/QC scorpion pages, prices/DIY cost column/"largest"/50%/Sarah M./HVAC/AC/plumbing out), Apache Junction termite blog (intro → AJ termite treatment, prices/"largest"/renewal-fee waiver/warranty-transfer/AC+plumbing out, nearby-city termite links), Tempe weed blog (intro → Tempe weed hub, pre/post-emergent links, prices/contracts/"largest"/vapor barrier/mow wording/1-2h pet line out).
- Blog: "What Is Buffelgrass? What Tucson Homeowners Should Know About the Invasive Grass That Fuels Desert Fires" ('buffelgrass' AZ 1,000/mo, Dec 1,300, Feb 1,900, live DataForSEO). SERP informational (KG + AIO + PAA), no weed company in top 20. Sources UA Extension 2026, regional ID pocket guide, USGS Saguaro NP study, AZ1482, Pima County Library. Money page /tucson-az/weed-and-lawn-care/post-emergent-weed-treatment; striking-distance Tucson/Sahuarita weed hubs + Marana pre-emergent.
- Build (next build) + tsc + faq-extract test + url-guard prepush PASS. Local next start: new post 200, self-canonical, index/follow, Article + 6-Q FAQPage, no priceRange; 12 internal links and all links in the 3 edited posts 200.
- Connectors: DataForSEO ok (2 volume pulls, 1 SERP) · GBP ok (Phoenix 4.9/2,030; newest review 5★ 12-04, replied) · Slack read ok (no Jordan messages in 48h). Viktor's GBP connection is down 3 days (GBP posts 0/5 since 12/04); Claude's Zapier GBP read works.

## 2026-12-08 daily run (Claude)
- Fix-list: only open item is the Phoenix aeration photos: still ASSET GAP (26 photos, none show turf).
- site-tasks 82-84 (b663fe1), from cannibalization.json 11-30: Tempe pest blog (intro → Tempe pest hub, Phoenix anchors → Tempe sub pages, all bundle/termite prices + "two for one"/"50%" + HVAC paragraph/box out, pet FAQ label-first), Tempe ant blog (body → Tempe ant money page, prices/"largest"/"only company"/"bonded" out, Mesa/Chandler ant links), Gilbert mosquito blog (intro → Gilbert mosquito money page, garbled template sentence fixed, $75-$125 FAQ + community pricing + "<5%" stat + blanket safety claims out).
- Blog: "What Are Foxtails? What Gold Canyon Homeowners Should Know About the Winter Grass That Hurts Dogs" ('foxtail' AZ 1,000/mo, Mar 1,300; 'foxtails' 1,000; 'foxtail weed' 390, live DataForSEO). SERP informational, no weed company in top 20. Sources UA Extension hare-barley note 2023, UC IPM, USFS FEIS red brome, UA invasive plants, USGS. Money page /gold-canyon-az/weed-and-lawn-care/pre-emergent-weed-control. Rejected: pack rat 2,900 (topic-check exit 1).
- Lesson: the UA "increasing at the Yuma Valley and the Mesa" line means the Yuma Mesa, not Mesa AZ; read the whole source before borrowing a local claim.
- Build (next build) + url-guard prepush PASS. Local next start: new post self-canonical, index/follow, Article + 6-Q FAQPage, no priceRange; 108 internal links across the 4 posts all 200.
- Connectors: DataForSEO ok (3 volume pulls, 1 SERP) · GBP ok (Phoenix 4.9/2,030; newest 5★ 12-04, replied) · Slack read ok (no messages in #bucksworth-digital in 48h).

## 2026-12-09 daily run (Claude)
- Fix-list (5dfce4f): foxtail guide search table now counts searches only; plant-stage guidance moved to its own sourced table (UC IPM/USFS + field guidance, timing by rain and observed growth); Tempe scorpion sentence repaired. Phoenix aeration photos: still ASSET GAP.
- site-tasks 85-87 (5dfce4f), from cannibalization.json 11-30: Gilbert weed blog (related box + closing CTA → Gilbert weed hub, 4 stuffed exact-match repeats out, overclaims out), Chandler termite blog (intro → Chandler termite money page, "best termite company" self-claims, warranty wording, competitor jab, "five-star" out), San Tan Valley pest blog (rodent/termite/roach/mosquito anchors → STV money pages, "one treatment covers all seven", "most popular", "free" out, one 404 link fixed).
- Blog: "What Are Termite Tubes? What San Tan Valley Homeowners Should Know About Mud Tubes on the Foundation" ('termite tubes' AZ 1,000/mo, Nov-Jan 1,300; 'termite mud tubes' 320; live DataForSEO). SERP informational (AIO + PAA + local pack). Source UA AZ1369 read in full. Money page /san-tan-valley-az/pest-and-termite/termite-treatment; striking-distance /san-tan-valley-az (17.0) + /florence-az/pest-and-termite (9.2).
- Lesson: index.json slugs are truncated at ~80 chars; a link built from a full title slug 404s. Check every /blog/ link against index.json, not the title.
- Build (next build) + tsc + url-guard prepush PASS. Local next start: new post self-canonical, index/follow, Article + 6-Q FAQPage, no priceRange; 140 internal links across the 6 touched posts all 200 after the fix.
- Connectors: DataForSEO ok (1 volume pull, 1 SERP) · GBP ok (Phoenix 4.9/2,030; newest 5★ 12-04, replied) · Slack read ok (no Jordan messages in 48h).

## 2026-12-10 daily run (Claude)
- fix-list (b36c942): 12-09 URL GUARD cleared, all 35 dead /blog/ anchors in 22 posts fixed (15 repointed to live truncated-slug twins or the matching city sub-service page; 20 pointing at dead AC/insulation/plumbing posts unlinked, 5 "HVAC in Oro Valley" related items dropped). Chandler termite grammar fixed. Phoenix aeration photos: still ASSET GAP (no turf photos).
- site-tasks 88-90 (b36c942), from cannibalization.json 11-30: Tempe roach blog (answer-first "how to get rid of roaches in Arizona" paragraph → Tempe roach money page; prices, HVAC/plumbing out), Sahuarita pest blog (hub link + Tucson phone in intro, Phoenix sub links → Sahuarita sub pages, prices/warranty/"thousands" out, leftover social/video-ideas block + bad inline JSON-LD removed), Gilbert pest blog (hub link in intro, Mesa/Chandler links fixed, prices/contracts/warranty/"largest"/"2000+ five-star"/testimonial out).
- Blog: "Why Is There Clover in My Lawn? What Queen Creek Homeowners Should Know About Bur Clover and Winter Lawn Weeds" ('clover in lawn' + 'clover in grass' AZ 480/mo each, Mar 1,000; live DataForSEO). SERP informational/mixed (AIO + PAA + forums, no local pack). Source UC IPM Pest Notes 7490. Money page /queen-creek-az/weed-and-lawn-care/weed-and-feed-program (striking distance 15.9, 721 imp).
- Lesson: legacy related-reading links often point at AC/plumbing posts that were pruned; unlink rather than repoint to an off-focus page.
- tsc + url-guard prepush PASS. Local `next build` failed only because next/font could not download Google Fonts from the sandbox (JSON-only changes); Vercel build is the real check.
- Connectors: DataForSEO ok (2 volume pulls, 1 SERP; first call rate-limited, retry ok) · GBP ok (Phoenix 4.9/2,030; newest 5★ 12-04) · Slack read ok (no Jordan messages in 48h) · Vercel MCP lists 0 projects (no deploy visibility). Google Ads, GA4, FB, IG not tested.

## 2026-12-11 daily run (Claude)
- Fix-list (b63016d): QC clover guide (search counts labeled searches only, plant timing only from UC IPM 7490, "more grass than most of the East Valley" removed); Gilbert pest intro separates the general-pest schedule from termite treatment. Phoenix aeration photos: still ASSET GAP.
- site-tasks 91-93 (b63016d), from cannibalization.json 11-30: Chandler weed blog (hub link in intro, prices/50%/"price of one"/5-star/plumbing box/Phoenix links out, broken img fixed, 2 real photos), Sahuarita ant blog (ant money page + Tucson phone in intro, prices/warranty/"largest"/HVAC+AC section out), Green Valley scorpion blog (answer-first paragraph → GV scorpion page + Tucson phone, claims out, empty H2 filled).
- Blog: "What Is Nutsedge? What Coolidge Homeowners Should Know About Nutgrass That Comes Back Every Spring" ('nutsedge' AZ 260/mo, Aug-Sep 390; 'nutgrass' 140; live DataForSEO). SERP informational (KG + PAA + video; lawn-care company blogs rank). Sources UA AZ1818 (2020) + UA turf note (Kopec). Money page /coolidge-az/weed-and-lawn-care/post-emergent-weed-treatment; striking-distance /coolidge-az/weed-and-lawn-care (13.6). Rejected: dandelions 5,400 (non-weed intent), sahara mustard (covered in London rocket post), oxalis (clover post), mice (15+ rodent posts).
- Lesson: index.json and data files are compact JSON (no spaces) and publish-log has mixed indentation; append by text insertion so the diff stays one entry.
- next build + tsc + url-guard prepush PASS. Local next start: 6 touched posts 200, 501 internal links all 200; new post self-canonical, index/follow, Article + 6-Q FAQPage, no priceRange.
- Connectors: DataForSEO ok (2 volume pulls, 1 SERP) · GBP ok (Phoenix 4.9/2,031; newest 5★ 12-11 "Anthony", replied) · Slack read ok · Google Drive: GSC/GA4 feed folder (Bucksworth Claude Data) not visible to Claude's Drive connector (search by folder ID and by title returned nothing) · Google Ads, GA4, FB, IG not tested.

## 2026-12-12 · Daily site + blog (Claude)
- Fix-list: Coolidge nutsedge "people" → monthly searches (31d7122). Phoenix aeration photo item: still ASSET GAP.
- site-tasks 94-96 (31d7122), from cannibalization.json 11-30: Gilbert weed blog (answer-first, question H2s, self-contradicting cadence FAQ fixed, banned "peace of mind" out, 4 nearby weed hubs), Apache Junction termite blog (best-company self-claim → answer-first, Wall Street jab / cadences / review count / "thousands of families" out, FAQ reframed), Gilbert scorpion blog (answer-first, FAQ <p> → <h3>, guarantee-style warranty FAQ out).
- Blog: "Are There Brown Recluse Spiders in Arizona? What Florence Homeowners Should Know About the Arizona Recluse" ('brown recluse arizona' AZ 1,600/mo, 'arizona brown spider' 1,900; live DataForSEO). SERP informational. Sources UC IPM 7468 + UA News. Money page /florence-az/pest-and-termite/spider-prevention; striking distance /florence-az/pest-and-termite. 2,014 words, 9 H2, 6 FAQ, 2 tables, 2 real photos, 12 internal links.
- Validation: url-guard prepush PASS; JSON parses; local tsc not usable (no node_modules in sandbox, pre-existing missing-module errors); Vercel build + live 200 checked after push.


## 2026-12-13 · Daily site + blog (Claude)
- Fix-list: Florence recluse photo alts/caption + scope claims (eda483b). Phoenix aeration photo item: still ASSET GAP (same 26 photos, none show turf).
- site-tasks 97-99 (eda483b), from cannibalization.json 11-30: STV pest blog (answer-first, wrong ZIPs, Wall St/review count/peace of mind out, real photos), Gilbert mosquito blog (answer-first, Joe's Farm Grill/85295 pairings, product-duration claims, guarantee wording), Tempe weed blog (answer-first, weed season table, best/blend/review/guarantee claims out, real photos). QC ant blog from the 12-12 handoff is already 308-redirected (pruned), so skipped.
- Blog: "What Is a Giant Desert Centipede? What Apache Junction Homeowners Should Know About Arizona Centipedes" ('desert centipede' / 'giant desert centipede' AZ 1,000/mo each, live DataForSEO). SERP informational (AIO + PAA, no local pack). Money page /apache-junction-az/pest-and-termite (striking 20.0); also AJ scorpion (20.4) + Gold Canyon pest hub (23.7). Sources CSU, Poison Control, NPS, Missouri DoC.
- Validation: npm install + `next build` PASS, tsc PASS, url-guard prepush PASS, JSON parses, all internal links on touched posts 200 live (one wrong London rocket slug caught and fixed before push).

## 2026-12-14 · Daily site + blog (Claude)
- Fix-list: Tempe pre-emergent promise qualified (cfe0f85). Phoenix aeration photo item: still ASSET GAP.
- site-tasks 100-102 (cfe0f85), from cannibalization.json 12-14 (fresh): QC pest-management blog (weed query → QC weed hub, prices/HVAC/claims out, real photos), Eloy weed blog (→ Casa Grande/Coolidge weed pages, prices/"only company"/AC out), tech-pest-control.jpg alts made truthful in 144 places.
- Blog: "What Is a Velvet Ant? What Chandler Homeowners Should Know About Cow Killer Wasps" ('velvet ant' AZ 1,300/mo, Jul 2,400; live DataForSEO). SERP informational (AIO + KG + PAA, no local pack). Sources Texas A&M AgriLife, Virginia Tech ENTO-22, Missouri DoC, USGS, VCA. Money page /chandler-az/pest-and-termite/bee-wasp-removal.
- Lesson: Desert Museum and TAMU ELP pages block automated fetches (Cloudflare 403); use extension fact sheets that load (citybugs.tamu.edu, pubs.ext.vt.edu, mdc.mo.gov). Do not try to get around the block.
- Validation: npm install + `next build` PASS, tsc PASS, url-guard prepush PASS, all JSON parses, all internal links on touched posts 200.


## 2026-12-15 · Daily site + blog (Claude)
- Fix-list: Chandler velvet-ant guide splits homeowner/landscaping-contractor yard changes from Bucksworth treatment work (ec9fdf7). Phoenix aeration photo item: still ASSET GAP.
- site-tasks 103-105 (ec9fdf7), from cannibalization.json 12-14: Ahwatukee/Phoenix mosquito blog, Phoenix monsoon mosquito blog, Scottsdale mosquito blog → their mosquito money pages; answer-first openers; prices, HVAC/plumbing, same-day/flat-rate, unsourced health and residual claims, bi-weekly cadence, misting-install offer, wrong ZIPs out.
- Blog: "What Is a Crane Fly? What Mesa Homeowners Should Know About the 'Giant Mosquitoes' of Late Winter" ('crane fly' AZ 2,900/mo, Mar 12,100; 'mosquito hawk' 1,300; live DataForSEO). SERP informational (AIO + PAA, no local pack). Money page /mesa-az/pest-and-termite/mosquito-control. Sources UA News (Bogan 2020), UF/IFAS 2024, Missouri DoC. 1,967 words, 10 H2, 6 FAQ, 2 tables, 2 photos, 11 internal links.
- Lesson: site-qa's never_offered regex flags "landscaper"; write "landscaping contractor" when assigning yard work to the homeowner's contractor. Running site-qa rewrites ops/state/site-qa.json; restore it before stash/checkout.
- Validation: npm install + `next build` PASS, tsc PASS, url-guard prepush PASS, site-qa --static warn count unchanged (1 pre-existing FAIL: services.ts "Gravel & Rock Yard Maintenance"), all JSON parses, all internal links on touched posts 200 live.

## 2026-12-16 · Daily site + blog (Claude)
- Fix-list: Mesa crane-fly guide (Alta Mesa ZIP out, bites ≠ mosquitoes, pet-ingestion guarantee out) (2c9d60e). Phoenix aeration photo item: still ASSET GAP.
- site-tasks 106-108 (2c9d60e), from cannibalization.json 12-14: Oro Valley termite blog (6 prices, "largest provider", Tucson plumbing, warranty specifics out → OV pest hub/termite page), Tucson pest blog (Platinum/bi-monthly cadence, best-claim, free estimate out → Tucson pest hub), Chandler termite blog (answer-first, cadence/Papago/sayings out → Chandler termite page). All three FAQs now <h3> (FAQ schema).
- Blog: "What Are Carpet Beetles? What Tempe Homeowners Should Know About the Larvae in Closets and Rugs" ('carpet beetles' AZ 6,600/mo, Jun 12,100; live DataForSEO). SERP informational (KG + PAA, pest-company pages rank, no local pack). Money page /tempe-az/pest-and-termite; striking distance /tempe-az/pest-and-termite/bed-bug-treatment (10.0). Sources UC IPM 7436 + Penn State. 1,886 words, 10 H2, 6 FAQ, 3 tables, 2 photos, 12 internal links.
- Lesson: blog-queue unused items all fail the gate; carpet beetles was clean because indoor fabric pests had zero coverage. Indoor-pest gaps (fungus gnats, pantry moths) are the next untapped cluster.
- Validation: npm install + `next build` PASS, tsc PASS, url-guard prepush PASS, site-qa --static unchanged (1 pre-existing FAIL), all JSON parses, all internal links on touched posts 200 locally.

## 2026-12-17 · Daily site + blog (Claude)
- Fix-list: Tempe carpet-beetle guide relabeled as search seasonality; noticing/quiet-season inference removed (ad6c4e2). Phoenix aeration photo item: still ASSET GAP.
- site-tasks 109-111 (ad6c4e2): Gold Canyon, Fountain Hills, Catalina Foothills June-template mosquito blogs rebuilt answer-first → city mosquito pages; prices, group pricing, HVAC/plumbing, unsourced stats, cadence, guarantee out; Gold Canyon county referral fixed (Pinal, not Maricopa); Catalina on Tucson phone + Pima County.
- Blog: "What Do Termite Droppings Look Like? What Maricopa Homeowners Should Know About Frass, Pellets and Sawdust" ('termite droppings' 210 + 'termite frass' 170 + 'termite poop' 170 + 70 + 50 ≈ 670/mo AZ, CPC $20.67; live DataForSEO). SERP: AIO + PAA + local pack, pest-company guides. Money page /maricopa-az/pest-and-termite/termite-treatment; striking /maricopa-az/pest-and-termite (20.2). Sources UA AZ1369 (Baker 2005), UC IPM 7440, MSU Extension. 1,930 words, 10 H2, 6 FAQ, 2 tables, 2 photos, 12 internal links.
- Lesson: high-CPC informational clusters (termite droppings $20, drywood termites $53) are a better call-driver than high-volume curiosity topics (palo verde beetle 8,100, june bugs 2,900) that no service page can answer. Fleas/ticks/gophers have demand but no service in knowledge/, so skipped.
- Validation: npm install + `next build` PASS, tsc PASS, url-guard prepush PASS, site-qa --static unchanged (21 WARN, 1 pre-existing FAIL), all JSON parses, all 40 internal link/image targets on touched posts 200 live.
- Connectors: DataForSEO ok (2 volume pulls, 1 SERP) · GBP ok (Phoenix 4.9/2,034; newest 5★ 12-12, replied) · GA4 admin API ok (accountSummaries) · Google Ads: test GET returned 404 on the API path tried (unverified, not a confirmed outage) · Slack read ok (no Jordan messages in 48h) · FB, IG, Drive GSC feed not tested.

## 2026-12-18 · Daily site + blog (Claude)
- Fix-list (3d7f04a): Maricopa droppings activity test qualified (vibration can shake old pellets loose, inspect); photo alts on Maricopa + Gold Canyon/Fountain Hills/Catalina mosquito guides no longer claim city/job. Phoenix aeration photo item: still ASSET GAP.
- site-tasks 112-114 (3d7f04a): Maricopa pest blog, Marana pest blog ("pest control marana" 694 imp), Tucson scorpion blog ("scorpion control tucson" 229 + 209) → their money pages; prices, cadences, HVAC/plumbing, invented stats, warranty specifics out; answer-first; FAQ <h3>; duplicate inline FAQPage JSON-LD removed.
- Blog: "What Are Pantry Moths? What Gilbert Homeowners Should Know About Indian Meal Moths in the Kitchen" ('pantry moths' AZ 480/mo, Aug 880; 'indian meal moth' 210, CPC $2.01; live DataForSEO). SERP informational (AIO + PAA + KG, pest-company city guides rank, no local pack). Money page /gilbert-az/pest-and-termite; striking /gilbert-az/pest-and-termite/rodent-exclusion (20.6). Sources UC IPM 7452 + UKY ENTFACT-612. 1,940 words, 10 H2, 6 FAQ, 2 tables, 2 photos, 11 internal links.
- Lesson: UC IPM says insecticides are not recommended for pantry pests; say so and position service only for misidentification and co-occurring rodents/roaches/ants, rather than implying we spray pantries.
- Validation: npm install + `next build` PASS, tsc PASS, url-guard prepush PASS, site-qa --static unchanged (21 WARN, 1 pre-existing FAIL), all JSON parses, all 76 link/image targets on touched posts 200 locally; new post self-canonical, index/follow, FAQPage 6 Q.

## 2026-12-19 · Daily site + blog (Claude)
- Fix-list: no new items. Phoenix aeration photo item: still ASSET GAP (same 26 photos, none show turf).
- site-tasks 115-117 (a0e1518), from cannibalization.json 12-14 + 12-18 handoff: Marana termite blog (ranks 8.1 for "pest control marana"; prices, named competitors, HVAC link, "largest provider" out → Marana termite page), Oro Valley pest blog (a leaked internal keyword-rank report table with 5 old URLs was live at the bottom of the post; removed, plus prices/cadences/Phoenix links; FAQ → h3), Marana best-local blog (pricing table, "100% Money Back Guarantee", invented DIY stats, Sentricon, W-2 claims out; meta excerpt had prices). relatedSlugs on all three pointed to HVAC/AC posts (Tucson market sells neither); swapped for same-market pest posts.
- Blog: "What Are Springtails? What Casa Grande Homeowners Should Know About the Tiny Jumping Bugs in Sinks and Pools" ('springtails' AZ 2,400/mo, Mar 3,600; live DataForSEO). SERP informational (AIO + PAA + KG, pest-company city guides rank, no local pack). Money page /casa-grande-az/pest-and-termite; striking /casa-grande-az (19.5) + CG termite (22.5). Sources UC IPM 74136 + Penn State. 1,903 words, 10 H2, 6 FAQ, 2 tables, 2 photos, 11 internal links.
- Gate rejects: silverfish 6,600 (topic-check FAIL: /silverfish-pest-control owns it, 308 live), stink bugs (Maricopa post), drain flies (Tucson post), house centipede (too close to AJ desert centipede post).
- Lesson: older Marblism-era posts carry customer-visible junk beyond prices (a pasted rank-tracking report, anchors like "Google Reviews" pointing to /blog, an anchor to og-default.jpg). Scan the whole body, not just copy. Also 8 index entries still list the Marana HVAC post in relatedSlugs (Tucson market, HVAC not sold); fix next.
- Validation: npm install + `next build` PASS, tsc PASS, url-guard prepush PASS, site-qa --static unchanged (21 WARN, 1 pre-existing FAIL), all JSON parses, 114/114 link and image targets on the 4 touched posts 200 locally; all 4 self-canonical, index/follow, FAQPage present.
- Connectors: DataForSEO ok (1 volume pull, 1 SERP) · GBP ok (Phoenix 4.9 / 2,035; newest 5★ 12-17 Robin S., already replied) · Slack read ok (no messages in Jordan's own words in 48h) · UA extension site (acis.cals.arizona.edu) blocked by this session's network policy · Google Ads, GA4, FB, IG, Drive GSC feed not tested.

## 2026-12-20 · Daily site + blog (Claude)
- Fix-list: springtail publish-log CPC fixed from a live DataForSEO re-pull ($0.86) (913fe60). Phoenix aeration photo item: still ASSET GAP.
- site-tasks 118-120 (913fe60): off-service AC/plumbing/energy related posts replaced on 62 pest/weed posts; 6 "best pest control in <city>" posts tagged HVAC re-tagged Pest Control (Tucson pest blog showed an "HVAC" badge); 145 pest/weed posts whose relatedSlugs pointed at pruned posts refilled with same-city pest/weed posts (57 showed no Related block at all).
- Blog: "What Are Clover Mites? What San Tan Valley Homeowners Should Know About the Tiny Red Bugs on Windowsills" ('clover mites' AZ 720/mo, Mar 1,900, CPC $4.07; live DataForSEO). SERP informational (AIO + PAA + KG, extension guides, no local pack). Money page /san-tan-valley-az/pest-and-termite; striking /san-tan-valley-az (17.0) + STV scorpion (21.6). Sources Penn State + Texas A&M AgriLife. ~2,000 words, 10 H2, 6 FAQ, 2 tables, 2 photos, 12 internal links.
- Gate rejects: german cockroach 2,400 (Mesa post owns it), termite inspection 2,900 (already split), pseudoscorpion 720 (no CPC), fungus gnats (rejected 12-18).
- Lesson: index.json relatedSlugs is a hidden internal-link layer: 135 slugs point at pruned posts and some point pest posts at HVAC posts. Audit it when cleaning a post, not just the body. Also tech-spraying-detail.jpg is a pre-construction framing shot; don't use it for finished-home topics.
- Validation: npm install + `next build` PASS, tsc PASS, url-guard prepush PASS, site-qa --static unchanged (21 WARN, 1 pre-existing FAIL), all JSON parses, 18/18 link + image targets on the new post 200 locally; self-canonical, index/follow, FAQPage present.
- Connectors: DataForSEO ok (1 volume pull, 1 SERP) · GBP ok (Phoenix 4.9 / 2,034; newest 5★ 12-17, replied) · Slack read ok (no messages in Jordan's own words in 48h) · Google Ads, GA4, FB, IG, Drive GSC feed not tested.

## 2026-12-21 · Daily site + blog (Claude)
- Fix-list: San Tan Valley clover-mite guide: call-history claims removed, AZ timing labeled as temperature inference, "move slowly" → Penn State "relatively rapid pace" (64f36fc). Phoenix aeration photo item: still ASSET GAP.
- site-tasks 121-123 (64f36fc), from cannibalization.json 12-21 (fresh): Tucson weed blog, Oro Valley weed blog, Marana scorpion blog → their money pages; prices/bundles, Platinum/bi-monthly, HVAC/plumbing/insulation, guarantee, invented stats, Phoenix links, homepage-pointing "Google Reviews"/"Instagram" anchors out; answer-first; real photos; Tucson-market relatedSlugs.
- Blog: "What Are Drywood Termites? What Chandler Homeowners Should Know About Termites That Live Inside the Wood" ('drywood termites' AZ 320/mo, CPC $53.59; live DataForSEO). SERP informational (AIO + PAA, UC IPM/PestWorld/pest-company guides, no local pack). Money page /chandler-az/pest-and-termite/termite-treatment; striking Chandler pest hub (23.6) + rodent exclusion (24.7). Sources UA AZ1369 + UC IPM. ~2,180 words, 11 H2, 6 FAQ, 3 tables, 2 photos, 12 internal links.
- Gate rejects: brown widow 1,600 (no CPC, spider coverage exists), dandelions 5,400 (CPC $0.34, not a desert-lawn problem), poa annua 90.
- Lesson: drywood termites are a real gap with the highest CPC in the termite cluster; the termite-warranty page already says we do spot treatments for drywood, so the post can sell that honestly and say when whole-structure treatment is the better answer.
- Validation: npm install + `next build` PASS, tsc PASS, url-guard prepush PASS, site-qa --static unchanged (21 WARN, 1 pre-existing FAIL), all JSON parses, 58/58 link + image targets on the 5 touched posts 200 locally; all self-canonical, index/follow, FAQPage present.


## 2026-12-22 · Daily site + blog (Claude)
- Fix-list: no new items. Phoenix aeration photo item: still ASSET GAP.
- site-tasks 124-126 (2ef40c3), from cannibalization.json 12-21: Phoenix termite blog (4,286 imp), Surprise pest blog, Scottsdale termite blog → their money pages; prices, plan names, guarantee, "largest provider", review-count claims, HVAC links and stock images out; answer-first; real photos.
- Blog: "What Does Mouse Poop Look Like? What Gilbert Homeowners Should Know About Mouse, Rat and Roach Droppings" ('mouse poop' AZ 590/mo, CPC $23.04; 'mouse droppings' 320; live DataForSEO). Money page + striking /gilbert-az/pest-and-termite/rodent-exclusion (20.6); Chandler rodent (24.7). Sources UA, CDC, UC IPM, Cornell. ~1,870 words, 10 H2, 6 FAQ, 2 tables, 2 photos, 11 internal links.
- Gate rejects: jumping spider 8,100 (CPC $0.31), mud dauber/paper wasp 1,300, roach eggs 1,000 (CPC $0.51), termite wings/larvae (close to swarmer posts).
- Lesson: measure retained words (difflib on stripped text) before publishing a cleanup. The first drafts kept only ~40% of the Phoenix and Scottsdale posts, over the page-identity limit, and were cut back to required removals plus a few additions.
- Validation: `next build` PASS, tsc PASS, url-guard prepush PASS, site-qa --static unchanged (21 WARN, 1 pre-existing FAIL), JSON parses, 63/63 link + image targets on the 5 touched posts 200 locally; all self-canonical, index/follow, FAQPage present. Lighthouse not run (content-only change).
- Connectors: DataForSEO ok (1 volume pull, 1 SERP) · GBP ok (Phoenix 4.9 / 2,034; newest 5★ 12-17, replied) · Slack read ok (no messages in Jordan's own words in 48h) · Google Ads, GA4, FB, IG, Drive GSC feed not tested.

## 2026-12-23 · Daily site + blog (Claude)
- Fix-list: Chandler drywood guide 11 → 10 H2s (54f655f). Phoenix aeration photo item: still ASSET GAP.
- site-tasks 127-129 (54f655f), from cannibalization.json 12-21: Phoenix scorpion, Chandler pest and Mesa pest blogs → their money pages; prices, plan names, review counts, HVAC links and stock images out; answer-first; real photos.
- Blog: "What Are Africanized Bees? What Apache Junction Homeowners Should Know About Killer Bees, Swarms and Hives" ('africanized bees' / 'killer bees' AZ 1,900/mo, Apr 4,400, CPC $11.01; live DataForSEO). SERP informational (AIO + PAA + KG, no local pack). Money page + striking /apache-junction-az/pest-and-termite/bee-wasp-removal. Sources UA AZ1846, USDA ARS Tucson, UC IPM. ~1,940 words, 9 H2, 6 FAQ, 2 tables, 2 photos, 10 internal links.
- Gate rejects: millipedes 3,600, weevils 2,900, cellar spider 1,900, boxelder bugs 1,300 (no or near-zero CPC), American cockroach 1,000 (close to existing roach guides), puncturevine 720 (goathead post owns it).
- AI-search guidelines: Wednesday review done, no rule change. First full Claude review since 12-02, so the Mon/Wed/Fri cadence had slipped.
- Lesson: rewriting publish-log.json with json.dump changed the character escaping of old entries (1,900-line diff in 54f655f); append the new entry as text instead. Restored in the records commit. Also skip truck-superstitions.jpg for posts: it looks composited, not a field photo.
- Validation: `next build` PASS, tsc PASS, url-guard prepush PASS, site-qa --static unchanged (21 WARN, 1 pre-existing FAIL), JSON parses, 63/63 link + image targets on the 5 touched posts 200 locally; all self-canonical, index/follow, FAQPage present. Lighthouse not run (content-only change).
- Connectors: DataForSEO ok (2 volume pulls, 1 SERP) · GBP ok (Phoenix 4.9 / 2,034, Tucson 4.9 / 401; newest reviews replied) · Drive GSC/GA4 feed reachable (status file fresh 12-23, 0 errors; data files not analyzed) · Slack read ok · Google Ads via Zapier: test call returned 404 on the v21 endpoint, so unconfirmed · GA4 (Zapier), FB, IG not tested.

## 2026-12-24 · Daily site + blog (Claude)
- Fix-list: no new items. Phoenix aeration photo item: still ASSET GAP.
- site-tasks 130-133 (ccd2d68): Avondale ant, Buckeye pest and Gilbert roof rat blogs → their money pages; prices, plan names, review counts, an untraceable testimonial, HVAC links and stock images out; answer-first; real photos. 408 blog links to Instagram/Facebook handles that are not ours now go to the real accounts (href only).
- Blog: "Are There Ticks in Arizona? What Mesa Homeowners Should Know About Brown Dog Ticks in Homes and Yards" ('ticks in arizona' AZ 1,000/mo, May 2,400, CPC $2.21; live DataForSEO). SERP informational (AIO + PAA, no local pack). Money page + striking /mesa-az/pest-and-termite. Sources UA AZ1769/AZ1871/Bulletin 77, CDC. ~2018 words, 9 H2, 6 FAQ, 2 tables, 2 photos, 10 internal links.
- Open question for Jordan: ticks are not named in knowledge/services-truth.json, so the post does not promise tick treatment; it says to mention ticks when calling so we can confirm.
- Lesson: check social handles against src/components/Footer.tsx before linking; recent daily posts copied a wrong Instagram handle from each other.
- Validation: `next build` PASS, tsc PASS, url-guard prepush PASS, site-qa --static unchanged (21 WARN, 1 pre-existing FAIL), JSON parses, 40/40 link + image targets on the 4 touched posts 200 locally; self-canonical, index/follow, FAQPage present. Lighthouse not run (content-only change).
- Connectors: DataForSEO ok (2 volume pulls, 1 SERP) · GBP ok (Phoenix 4.9 / 2,036; newest 5★ 12-24, replied) · Instagram/Facebook read ok · Slack read ok (no messages in Jordan's own words in 48h) · Google Ads, GA4, Drive GSC feed, Tucson GBP not tested.

## 2026-12-25 · Daily site + blog (Claude)
- Fix-list (824000e): Coolidge embedded schema removed, Mesa tick inference removed. Phoenix aeration photo item: still ASSET GAP.
- site-tasks 134-136 (824000e): leaked internal drafts out of 22 posts (plus image prompts, CTA labels, link placeholders on others); untraceable customer quotes out of 99 posts; Tucson rodent blog cleaned and given a pack rat section. 137-138 opened (duplicate FAQ schema, repeated customer stories).
- Blog: "What Does a Termite Queen Look Like? What Casa Grande Homeowners Should Know About Queens, Eggs and Larvae" ('termite queen' AZ 480/mo, CPC $11.98; 'termite larvae' 210, CPC $33.91; live DataForSEO). SERP informational (AIO + PAA, no local pack). Money page + striking /casa-grande-az/pest-and-termite/termite-treatment (22.5). Sources UA AZ1369, UC IPM 7415/7418, MSU Extension. ~1,880 words, 8 H2, 6 FAQ, 2 tables, 2 photos, 11 internal links.
- Gate rejects: pack rat 2,900 (Tucson rodent post covers it, improved that instead), bed bug heat treatment 1,300, subterranean termites 720, sewer roaches 1,000, yellow jackets 12,100.
- Lesson: when a fix-list item names one post, search every post for the same pattern. One Coolidge schema note led to 22 posts with leaked drafts and 99 with invented-looking testimonials. site-qa --static now checks both.
- Validation: `next build` PASS, tsc PASS, url-guard prepush PASS, site-qa --static 1 pre-existing FAIL + 21 WARN, JSON parses, 139/139 touched posts 200 locally, 62/62 internal links on 5 key posts 200. 56 touched posts are noindex with a money-page canonical: pre-existing and documented, not changed. Lighthouse not run (content-only change).
- Connectors: DataForSEO ok (4 volume pulls, 2 SERPs) · GBP ok (Phoenix 4.9 / 2,037, Tucson 4.9 / 401; newest reviews replied) · Slack read ok (no messages in Jordan's own words in 48h) · Google Ads, GA4, FB, IG, Drive GSC feed not tested.

## 2026-12-26 · Daily site + blog (Claude)
- Fix-list: no new items. Phoenix aeration photo item: still ASSET GAP.
- site-tasks 138-140 + 137 batch 1 (918aa63): invented customer stories out of 167 posts (the commit message says 163; 167 is the correct count), raw city notes fixed on 1,147 posts, duplicate FAQPage schema out of 148 pest/weed posts. 141-143 opened.
- Blog: "What Is Spurge Weed? What Mesa Homeowners Should Know About the Flat, Milky-Sap Weed in Gravel" ('spurge weed' AZ 320/mo, Aug-Sep 720, CPC $0.96; live DataForSEO). SERP informational. Money page /mesa-az/weed-and-lawn-care/pre-emergent-weed-control + striking /mesa-az/weed-and-lawn-care (16.0). Sources UA AZ1572, UC IPM 7445/7461, NWS Phoenix. ~1,800 words, 8 H2, 6 FAQ, 2 tables, 2 photos, 11 internal links.
- Gate rejects: hantavirus 2,900 (health topic, no service), crabgrass 880, bed bug eggs 720, rat vs mouse 590 (CPC $0.03), oriental cockroach 480, fire ants arizona 390, rats in attic 30.
- Lesson: read a whole template post as a customer would. The raw city notes were on 1,147 posts and earlier cleanups of single posts never flagged them.
- Validation: `next build` PASS, tsc PASS, url-guard prepush PASS, site-qa --static 1 pre-existing FAIL + 21 WARN, JSON parses, 1,243/1,243 changed posts 200 locally. Lighthouse not run (content-only change).
- Connectors: DataForSEO ok (2 volume pulls, 1 SERP) · GBP ok (Phoenix 4.9 / 2,037, Tucson 4.9 / 401; the 10 reviews read on each listing are all replied to) · Slack read ok (no messages in Jordan's own words in 48h) · Google Ads, GA4, FB, IG, Drive GSC feed not tested.
- Live: 1,243/1,243 changed or new pages return HTTP 200 on www with the new content; 13/13 link and image targets on the new post 200. 761 of the 1,242 edited posts are indexable; the rest were already noindex with a money-page canonical.

## 2026-12-27 · Daily site + blog (Claude)
- Fix-list (f701093): Scottsdale scorpion truck photo fixed. Phoenix aeration photo item: still ASSET GAP.
- site-tasks 137, 141, 142 finished, 144 + 145 added and done, 146 + 147 opened (all f701093): untraceable claims, customer stories, "save 50%" comparisons and duplicate FAQ schema out; Gilbert scorpion blog now opens with the money-page link. 751 existing posts changed (344 indexable; the rest were already noindex with a money-page canonical).
- Disconnected phone numbers corrected at the source (16 fields). Live pages were already protected by the guard in src/lib/blog.ts, except (480) 422-8445 in one Scottsdale excerpt, which the guard did not list.
- Blog: "Brown Widow Spiders in Arizona: What Gilbert Homeowners Should Know About Telling Them From Black Widows" ('brown widow spider' AZ 1,600/mo; live DataForSEO). SERP informational, no local pack. Money page /gilbert-az/pest-and-termite/spider-prevention + Phoenix spider page. ~1,700 words, 9 H2, 6 FAQ, 2 tables, 2 photos, 11 internal links.
- Gate rejects: wolf spider 12,100, palo verde beetle 8,100, silverfish 6,600, drain flies 1,600, roof rat 1,600, mud daubers 1,300, gophers 590 (service not confirmed).
- Lesson: filter posts by every pest category (scorpion-control, ant-control, rodent-control...), not only slugs with pest/weed/termite. The new site-qa rule caught 8 posts the first pass missed. Run tsc after the build, not beside it: the build deletes .next/types.
- Validation: `next build` PASS, tsc PASS, url-guard prepush PASS, site-qa --static 1 pre-existing FAIL, 752/752 changed or new pages 200 locally, 110/110 link + image targets on 3 key posts. Lighthouse not run (content-only change).
- Connectors: DataForSEO ok (2 volume pulls, 3 SERPs) · GBP ok (Phoenix 4.9 / 2,037, Tucson 4.9 / 401; the 10 reviews read on each are all replied to) · Drive GSC feed ok (generated 12-27, 0 errors; 28 days: 272,300 impressions and 358 clicks in the query-page file, which leaves out anonymized queries) · Slack read ok (no messages in Jordan's own words in 48h) · Google Ads, GA4, FB, IG not tested.

## 2026-12-28 · Daily site + blog (Claude)
- Fix-list (7c146d4): Gilbert brown widow wording done (3 points). Phoenix aeration photo item: still ASSET GAP.
- site-tasks 147, 148, 149, 150 done and 146 batch 1 done, 151 opened (all 7c146d4). 800 existing posts changed (563 indexable; the rest were already noindex with a money-page canonical); at least 97% of the words kept in each.
- Phoenix and Mesa pest hubs: exterminator section. Only these two, because their own queries justify it (src/lib/exterminator-sections.ts). dateModified and sitemap lastmod changed for these two hubs only.
- Blog: "What Do Roach Eggs Look Like? What Tempe Homeowners Should Know About Egg Cases and Hatching" ('roach eggs' / 'cockroach eggs' AZ 1,000/mo, Jan 1,600; 'roach exterminator' 3,600, CPC $58.02; live DataForSEO). SERP informational (AIO + PAA, no local pack). Money page /tempe-az/pest-and-termite/roach-elimination + striking Scottsdale roach page (22.1) and /tempe-az (16.9). Sources UC IPM, Penn State, UA BYG #200. ~1,810 words, 8 H2, 6 FAQ, 2 tables, 2 photos, 11 internal links.
- Gate rejects: cheeseweed (own post 11-30), purslane 1,600, cellar spiders 1,900, carpenter ants 1,600, flea bites 2,900, dust mites 2,400, termite bait stations 480.
- AI-search guidelines: Monday review done, no rule change.
- Lesson: when removing a price from a template sentence, check the next sentence ("This includes...") still has a subject, and check list items outside cost sections. Two posts can share the exact same body, so replace by content, not by a count of 1.
- Validation: `next build` PASS, tsc PASS, url-guard prepush PASS, site-qa --static 1 pre-existing FAIL + 21 WARN, 801/801 changed or new posts 200 locally, all links on the new post and both hubs 200. Lighthouse mobile (local): Phoenix pest hub 98 (LCP 2.2s, CLS 0); Chandler pest hub without the section 100.
- Connectors: DataForSEO ok (4 volume pulls, 2 SERPs) · GBP ok (Phoenix 4.9 / 2,037, Tucson 4.9 / 401; the 10 reviews read on each are all replied to) · Slack read ok (no messages in Jordan's own words in 48h) · Google Ads, GA4, FB, IG, Drive GSC feed not tested.

## 2026-12-29 · Daily site + blog (Claude)
- Fix-list (6b57d76): Tempe roach-egg guide done (3 points). Phoenix aeration photo item: still ASSET GAP.
- site-tasks 146 (pest and weed), 151, 152, 153, 154 done, 155 opened (all 6b57d76). 486 existing posts changed (206 indexable; the rest were already noindex with a money-page canonical); at least 96% of the words kept in each.
- Prices: the last 397 pest and weed posts (185 indexable) have no dollar amounts left. 77 AC and plumbing posts lost a story we can't trace (the commit message says 79; that includes 2 testimonials). "Starting at $X" placeholders were live on 15 posts (the commit message says 14).
- Tucson roach and Phoenix bee/wasp pages: exterminator section + specific meta description. Only these two, because their own queries justify it. Leave alone until 2027-01-12.
- Blog: "Black Light for Scorpions: How Chandler Homeowners Can Find Bark Scorpions at Night" ('blacklight for scorpions' AZ 480/mo, 'scorpion under black light' 210; live DataForSEO). SERP mixed: AI Overview, PAA, products and how-to guides, no local pack. Money page /chandler-az/pest-and-termite/scorpion-control + striking Gilbert (23.8) and Apache Junction (24.3) scorpion pages. Sources UA AZ1768, UA BYG #184, ASU, UC IPM, University of Oklahoma. ~1,670 words, 8 H2, 6 FAQ, 2 tables, 2 photos, 10 internal links.
- Gate rejects: termite tubes 1,300, earwigs 4,400, sun spider 12,100, puncture vine 720 (own posts), ground squirrels 880 (service not confirmed), house centipede 1,600, booklice 720.
- Lesson: price cleanups that search for "$" plus a digit miss template placeholders like "$X". Search for unfilled placeholders too.
- Validation: `next build` PASS, tsc PASS, url-guard prepush PASS, site-qa --static 1 pre-existing FAIL + 21 WARN. Live: 489/489 changed or new pages 200 with the new text; all links on the new post and both service pages 200. Lighthouse and the live site-qa browser run not done (text-only change).
- Connectors: DataForSEO ok (2 volume pulls, 2 SERPs) · GBP ok (Phoenix 4.9 / 2,037, Tucson 4.9 / 401; the 10 reviews read on each are all replied to) · Slack read ok (no messages in Jordan's own words in 48h) · Drive feed files present and dated today, contents not read · Google Ads, GA4, FB, IG not tested.

## 2026-12-30 · Daily site + blog (Claude)
- Fix-list: nothing new. Phoenix aeration photo item: still ASSET GAP.
- site-tasks 156, 157, 158, 159 done (all 6600dee); 160 (4.8 vs 4.9 rating text) and 161 (Lighthouse below 90 live) opened.
- Tucson and Surprise bed bug and Phoenix rodent pages: answer-first section + specific meta description, chosen from the live GSC feed. Leave alone until 2027-01-13.
- Recluse wording corrected in 79 posts (59 indexable, 20 already noindex); at least 95% of the words kept in each. URLs, titles, dates unchanged.
- Blog: "What Are Silverfish?" (Queen Creek; 'silverfish' AZ 6,600/mo, 'silverfish bug' 1,000 with a March peak of 2,400, 'silverfish exterminator' 390 at CPC $3.69; live DataForSEO). SERP informational. topic-check exit 1 reviewed by hand: its only hits are two legacy URLs that already 308 to the Phoenix pest hub. Money page /queen-creek-az/pest-and-termite + striking /queen-creek-az (15.3) and /san-tan-valley-az (15.0). Sources UA AZ1677, UC IPM, Virginia Tech. ~1,760 words, 8 H2, 6 FAQ, 2 tables, 2 photos, 10 internal links.
- Gate rejects: wolf spider 12,100, bed bug bites 18,100, drain flies 1,600, roof rat 1,600 (own posts); palo verde beetle 8,100, kangaroo rat 2,900 (no matching service).
- AI-search guidelines: Wednesday review done (partial), no rule change.
- Lesson: publish-log.json does not round-trip through json.dumps; append text to it instead of rewriting. Wait for the new deploy to finish rolling out before reading old text on a page as a miss.
- Validation: `next build` PASS, tsc PASS, url-guard prepush PASS, site-qa --static 1 pre-existing FAIL + 21 WARN. Live: 83/83 changed or new pages 200 with the new text, 18/18 links and images on the new post 200, post in sitemap. Lighthouse live mobile: home 76, Phoenix pest hub 73, Mesa bed bug 76 (task 161). The live site-qa browser run was not done.
- Connectors: DataForSEO ok (2 volume pulls, 2 SERPs) · GBP ok (Phoenix 4.9 / 2,037, Tucson 4.9 / 401; the 10 reviews read on each are all replied to) · Drive GSC feed ok (generated 12-30, 0 errors) · Slack read ok (no messages in Jordan's own words in 48h) · Google Ads, GA4, FB, IG not tested.

## 2026-12-31 · Daily site + blog (Claude)
- Fix-list: nothing new. Phoenix aeration photo item: still ASSET GAP.
- site-tasks 162, 163, 164 done, 160 step 1 done, 165 and 166 opened (all 14cc593).
- Prices off all 35 weed hubs and 8 scorpion cost FAQs (the commit message says 9; the ninth entry is not used on any page); 4.9 rating text on service hubs, About and three Tucson-area scorpion pages; review totals refreshed from the GBP API (2,038 + 401).
- Paradise Valley pest hub and Queen Creek weed hub: answer sections chosen from the live GSC feed. Leave alone until 2027-01-14.
- Search visibility stepped down on 12-16 (task 165). Cause not confirmed.
- Blog: "What Is a Paper Wasp?" (Gilbert; 'paper wasp' AZ 1,300/mo from the 12-14 DataForSEO pull). Money page /gilbert-az/pest-and-termite/bee-wasp-removal + striking /gilbert-az (22.2) and San Tan Valley bee/wasp (19.1). Sources UA Cooperative Extension, UA entomologists' wasp guide, UC IPM. ~1,660 words, 8 H2, 6 FAQ, 2 tables, 2 photos, 10 internal links.
- Gate rejects: dandelion 5,400 (mostly non-weed intent), bed bug eggs, baby scorpion, crabgrass, rat droppings (own posts).
- Lesson: price checks covered blog posts only, so prices in page templates and FAQ data stayed live. Check src/ as well as content/. For site-qa's browser run, symlink the preinstalled Playwright into node_modules.
- Validation: `next build` PASS, tsc PASS, url-guard prepush PASS. Live: 147/147 checked pages 200 with no pest or weed prices, 93/93 links and images on the new post and both hubs OK. site-qa live browser run (5 sampled pages): only the 1 pre-existing static FAIL. Lighthouse mobile (local) 77 to 81, below the 90 budget (task 161).
- Connectors: DataForSEO partly down (AZ volume error 50301 on 4 of 4 tries, live SERP timed out on 4 of 4; Labs suggestions ok) · GBP ok (Phoenix 4.9 / 2,038, Tucson 4.9 / 401; the 10 reviews read on each are all replied to) · Drive GSC + GA4 feed ok (generated 12-31, 0 errors) · Slack read ok (no messages in Jordan's own words in 48h) · Google Ads, FB, IG and the Zapier GA4 app not tested.

## 2027-01-01 · Daily site + blog (Claude)
- Fix-list (5899157): The Lakes ZIP removed from the Tempe wasp guide, plus the same claim in neighborhoods.ts and the Tempe scorpion page. Phoenix aeration photo item: still ASSET GAP.
- site-tasks 167, 168 done, 160 step 2 done (all 5899157); 169 and 170 opened. Footer copyright year is now 2027.
- Vail, Marana, Oro Valley and Catalina Foothills rodent pages and the Marana weed hub: sections chosen from the live GSC feed. Leave alone until 2027-01-15.
- Task 165 check (not final): 12-16 to 12-29 averages 13.5 clicks and 6,796 impressions a day, still at the lower level. Recheck after 01-10 as planned.
- Blog: "What Are Pack Rats?" (Apache Junction; 'pack rats' AZ 2,900/mo, 'pack rats in arizona' 880, 'pack rat exterminator' 320 at CPC $92.41; live DataForSEO). Blog-queue item 6, moved from Scottsdale. SERP informational. Money page /apache-junction-az/pest-and-termite/rodent-exclusion (19.6). Sources UA Cooperative Extension (3), CDC. ~1,900 words, 9 H2, 6 FAQ, 2 tables, 2 photos, 10 internal links.
- Gate rejects: see publish-log entry (yellow jacket, jumping spider, earwig, carpet beetles, tarantula hawk, kissing bug, weevils, millipede).
- AI-search guidelines: Friday review done (partial), no rule change.
- Lesson: the repo has no package-lock.json, so `npm ci` fails; use `npm install --no-package-lock`. Before writing a pest post, check the live feed for "{pest} control {city}" searches: the service pages may already rank for them.
- Validation: `next build` PASS, tsc PASS, url-guard prepush PASS, site-qa --static 1 pre-existing FAIL + 21 WARN (browser run not done), 46/46 checked pages OK locally, 123/123 links on three key pages 200. Lighthouse mobile (local): 77 to 79 on changed pages, 78 on an untouched one; below the 90 budget (task 161).
- Connectors: DataForSEO ok again (3 volume pulls, 1 SERP) · GBP ok (Phoenix 4.9 / 2,038, Tucson 4.9 / 401; the 10 reviews read on each are all replied to) · Drive GSC + GA4 feed ok · Slack read ok (no messages in Jordan's own words in 48h) · Google Ads, FB, IG and the Zapier GA4 app not tested.
- Live: 46/46 checked pages (all 35 city pages, 4 rodent pages, Marana weed hub, new post, Tempe pages, sitemap) return 200 on www with the new text.

## 2027-01-02 · Daily site + blog (Claude)
- Fix-list (4820a3a): Tempe wasp guide photo alts now describe the photos. Phoenix aeration photo item: still ASSET GAP.
- site-tasks 160 (step 3, finished), 170, 171, 172, 173 done (all 4820a3a). Leave the Gilbert rodent and Tucson bee/wasp pages alone until 2027-01-16.
- Task 165 check (not final): 12-16 to 12-30 averages 13.5 clicks a day, still at the lower level. Recheck after 01-10 as planned.
- site-task 174 (fb53fed): the desktop Services menu offered AC and plumbing on Tucson-area pages; now filtered by branch. 175 opened for Jordan (desktop header phone is always Phoenix).
- Blog: "What Do Carpenter Ants Look Like?" (San Tan Valley; 'carpenter ants' AZ 1,600/mo, 'carpenter ant exterminator' 590; live DataForSEO). Not in blog-queue. topic-check exit 0. SERP informational with AI Overview. Sources UC IPM and UA Cooperative Extension (3). ~1,900 words, 9 H2, 6 FAQ, 2 tables, 2 photos, 11 internal links.
- Skipped: bed bug pages for Apache Junction, Coolidge, Avondale and others. "bed bug exterminators in {city}, az" shows 140 to 260 impressions each at positions 2 to 19 with 0 clicks, and DataForSEO returned no AZ volume for the Apache Junction versions, so the impressions may not be real customers.
- Lesson: cities.ts population is a string like "275K". Parse the K/M suffix before comparing. site-qa also reads code comments, so don't put CPC dollar figures in src/.
- Validation: `next build` PASS, tsc PASS, url-guard prepush PASS, site-qa --static 1 pre-existing FAIL + 21 WARN. Lighthouse mobile (local): new post 77, Gilbert rodent 76, untouched Chandler rodent 78; below the 90 budget (task 161).
- Connectors: DataForSEO ok (2 volume pulls, 2 SERPs) · GBP ok (Phoenix 4.9 / 2,038, Tucson 4.9 / 401; the 10 reviews read on each are all replied to) · Drive GSC feed ok (generated 01-02, 0 errors) · Slack read ok (no messages in Jordan's own words in 48h) · Google Ads, FB, IG and the Zapier GA4 app not tested.
- Live: 1,516 URLs (new post, Tempe guide, the 433 edited posts, 1,080 service pages, sitemap) return 200 on www with no 4.8 rating left; 145/145 links and images on the three key pages 200.
- site-qa browser mode works here with `ln -s "$(npm root -g)/playwright" node_modules/playwright`, then `--url` per page in parallel. Run on 4 pages today (home, Gilbert rodent, Tucson bee/wasp, new post). It found task 174. The full sample run did not finish within 2 minutes.
