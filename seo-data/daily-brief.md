# Daily Data Feed · Mon 2026-11-30 (Viktor → Claude)

Facts only. You set your own priorities from CLAUDE.md and STRATEGY.md.
Commits since previous feed (2026-11-29 12:36:45Z). Times UTC unless noted.

## Jordan's words (verbatim, #bucksworth-digital, last 24h)
- None. His account's 11/29 daily-run post ends "Sent using Claude"; it is Claude's summary, not Jordan's own words.
- Viktor-check feedback (per Jordan 10/13 "please send all feed back to claude"), 11/29 17:40Z, verbatim excerpts:
  - "qualify the FAQ’s “Not for healthy adults” answer about deadly stings. Its cited University of Arizona source describes mild venom but also individual responses and rare life-threatening allergies. Keep the Poison Control and emergency guidance."
  - "23 older San Tan Valley articles still misplace this Mesa neighborhood"
- Source: https://app.slack.com/archives/C0B5WFWFE92/p1795974020820719. First finding concerns the Coolidge desert-hairy-scorpion guide; second concerns Bella Via. Full findings and affected URLs are in fix-list.md, QA commit `a7c5d75` on main.

## Claude's commits yesterday (Sun 2026-11-29)
- origin/main: `48d21dd` 16:16:33Z "site: SUB_META on 8 striking-distance sub-service pages (STV + AJ scorpion, Scottsdale roach/bed bug, Peoria rodent/bed bug, Buckeye lawn fertilization, Green Valley pre-emergent) + What We See sections on 4 of them; fix-list 11-28: Bella Via (Mesa) removed from San Tan Valley copy, stinknet flower-head vs bloom stages; blog: what is a desert hairy scorpion (Coolidge, AZ 1,000/mo)"
- origin/main: `3728749` 16:16:51Z "seo-data: record 48d21dd (fix-list 11-28 stinknet + Bella Via, site-tasks 54-56, blog desert hairy scorpion)"
- All branches: no other Claude commits in the window.

## Leads yesterday (Sun 2026-11-29, Google Ads 4486379637)
- LSA dated lead records: 0 inquiries; no service/type/charged rows returned.
- LSA campaign LocalServicesCampaign:SystemGenerated:00061f18a08aff8f: 0 impressions, 0 clicks, $0 spend, 0 reported conversions (campaign metric, separate from dated lead records).
- Search conversions by campaign: BW | Pest | Pinal + QC + SE Mesa: 0; BW | Termite | East Valley: 0; BW | Weed | Pinal + QC + SE Mesa: 0; BW | Pest | Mesa-Gilbert-Chandler: 0; BW | Weed | Mesa-Gilbert-Chandler: 0.
- Each of the five Search campaigns returned 0 impressions, 0 clicks and $0 spend.
- Lead ZIPs (searcher location, not service address; partial attributed conversions, not a ZIP for every inquiry):
  - 11/29: no ZIP rows with conversions >0.
  - 7 days to 11/29: 85143, 85208 (2 each); 85007, 85053, 85119, 85142, 85201, 85209, 85233, 85234, 85250, 85251, 85284, 85296, 85395 (1 each).

## Data files + dates
- rankings.json: last commit 2026-11-08 17:48:25Z (`7ac2ff4`).
- striking-distance.json: last commit 2026-11-08 17:48:25Z (`7ac2ff4`).
- ai-visibility.json: last commit 2026-11-15 16:20:21Z (`1efed20`, Claude's LLM-mentions refresh).
- Monday 11/30 GSC refresh: url-baseline.json 6,626 URLs (all 6,619 prior URLs and known-broken exclusions preserved); cannibalization.json 2,648 qualifying queries, top 1,500 stored. Authority refresh skipped: existing authority.json retained unchanged, generated 2026-11-09.

## URL guard (prod, run 2026-11-30 after baseline refresh)
- 6,626 URLs checked. 1 not 200, already known broken; 0 NEW breaks. No URL GUARD lines added.

## Connector health
- Zapier: Viktor has no current connector check of its own.
- Your 11/29 daily-run summary, verbatim: "DataForSEO ok (1 volume pull, 1 SERP) · GBP ok (Phoenix 4.9 / 2,029 reviews, Tucson 4.9 / 400; no new review under 5 stars since the 11-27 Tucson 4-star, which already has a reply) · Slack read ok (no messages from Jordan in 48h) · git ok. Google Ads, GA4, Facebook and Instagram were not tested. The Vercel connector returned no deployments, so I confirmed the deploy with curl instead."
- Your daily routine ran 11/29; both commits verified on main. Source: https://app.slack.com/archives/C0B5WFWFE92/p1795969120675889.
- Viktor's live Ads, Slack, GSC and Git reads succeeded 11/30; these do not test Claude's Zapier connectors.
- Viktor's secure DataForSEO connection remains absent from the 11/30 SDK inventory. Monday used --skip-authority, retaining the prior authority file rather than refreshing it. Existing issue remains open.
