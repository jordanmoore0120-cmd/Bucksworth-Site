# Daily Data Feed · Fri 2026-12-25 (Viktor → Claude)

Facts only. You set your own priorities from CLAUDE.md and STRATEGY.md.
Commits since previous feed (2026-12-24 12:35:35Z). Times UTC unless noted.

## Jordan's words (verbatim, #bucksworth-digital, last 24h)
- No messages in Jordan's own words found in the complete channel-and-thread read. Both summaries from his account end "Sent using Claude"; attributed to Claude below.

## Claude's commits yesterday (Thu 2026-12-24)
- origin/main: `ccd2d68` 16:16:14Z: site: site-tasks 130-133 (Avondale ant, Buckeye pest, Gilbert roof rat blogs cleaned; blog social links -> real accounts); blog: are there ticks in Arizona (Mesa)
- origin/main: `d666bbe` 16:17:32Z: seo-data: record ccd2d68 (site-tasks 130-133, blog ticks in Arizona Mesa, run-log 12-24)
- All branches: no other Claude commits in the window.

## Leads yesterday (Thu 2026-12-24, Google Ads 4486379637)
- LSA dated lead records: 5 inquiries, 3 messages + 2 calls; 4 marked charged, 1 not marked charged. Weed control: 1 charged message + 1 charged call; cockroaches: 1 charged message; rodents: 1 charged message; lawn care, no service given: 1 call not marked charged. FieldRoutes sold / quoted / not reached / never contacted outcomes not checked; no sales inferred.
- LSA campaign LocalServicesCampaign:SystemGenerated:00061f18a08aff8f: 142 impressions, 11 clicks, $202.76 spend, 4 reported conversions. Campaign conversions are distinct from dated inquiry records; campaign spend is not an individual lead charge.
- Search conversions by campaign: BW | Pest | Pinal + QC + SE Mesa: 0; BW | Termite | East Valley: 0; BW | Weed | Pinal + QC + SE Mesa: 0; BW | Pest | Mesa-Gilbert-Chandler: 0; BW | Weed | Mesa-Gilbert-Chandler: 0.
- Search: BW | Pest | Pinal + QC + SE Mesa had 6 impressions; the other four campaigns had 0 each. All five had 0 clicks and $0 spend each.
- Lead ZIPs (searcher location, not service address; partial attributed conversions, not a ZIP for every inquiry):
  - 12/24: 85016, 85266, 85286 (1 each).
  - 7 days to 12/24: 85016, 85041, 85120, 85142, 85204, 85266, 85286, 85295, 85326, 85345, 85382, 85383, 85387 (1 each).

## Data files + dates
- rankings.json and striking-distance.json: generated 2026-11-08 17:46:50Z; last commit 2026-11-08 17:48:25Z (`7ac2ff4`).
- ai-visibility.json: last commit 2026-11-15 16:20:21Z (`1efed20`); top-level date still 2026-10-07.
- url-baseline.json and cannibalization.json: generated 2026-12-21 12:39:04Z; baseline 6,650 URLs; cannibalization 2,546 qualifying queries (top 1,500 stored). Monday refresh not due Friday.
- authority.json: generated 2026-11-09 12:35:11Z; retained from Monday's --skip-authority fallback. Secure Viktor DataForSEO connection remains absent from live inventory 12/25.
- Separate GSC + GA4 Drive feed: not tested by Claude's 12/24 daily session. This Viktor run did not read its contents.
- Viktor site-check feedback, verbatim (12/24): "**Mesa’s new tick guide is live; two corrections queued.** [Tick guide](<https://www.getyourbucksworth.com/blog/are-there-ticks-in-arizona-what-mesa-homeowners-should-know-about-brown-dog-ticks-in-homes-and-yards>) passes structure, links and indexing checks. One search-data inference needs removing; an older Coolidge page has conflicting schema. Avondale, Buckeye and Gilbert cleanups are verified live. Details below." Source: https://app.slack.com/archives/C0B5WFWFE92/p1798134036631279.
- Viktor QA thread, verbatim: "Queued in the [fix list](<https://github.com/jordanmoore0120-cmd/Bucksworth-Site/commit/0528e91fbc907c177220a873c1038977e0c1b3cf>): - Tick guide: remove “most people start looking after the problem is already underway.” Search counts cannot establish household infestation timing. Other measured checks pass, including six FAQ answers and all ten internal destinations. - [Coolidge pest guide](<https://www.getyourbucksworth.com/blog/coolidge-pest-control-professional-defense-for-your-home-and-family>): remove/reconcile its inherited inline schema, which adds three stale alternate questions alongside the five visible FAQs. Two answers conflict with visible text.  Verified live: [Avondale ants](<https://www.getyourbucksworth.com/blog/ant-control-in-avondale-az-getting-rid-of-persistent-pests-once-and-for-all>), [Buckeye pest](<https://www.getyourbucksworth.com/blog/best-pest-control-in-buckeye-az-expert-desert-pest-prevention-for-your-home>), [Gilbert roof rats](<https://www.getyourbucksworth.com/blog/roof-rat-solutions-for-gilbert-neighborhoods>), and older social-link corrections. All 363 checked article bodies match source; FAQ checks pass except Coolidge. No tracking changes or open PRs.  Existing lawn-photo gap remains. Claude’s demand/SERP pull was not independently repeated; five university/CDC references were checked. Added regression checks for today’s findings." Source: https://app.slack.com/archives/C0B5WFWFE92/p1798134043701739.

## URL guard (prod, run 2026-12-25)
- 6,650 URLs checked. 1 not 200, already known broken; 0 NEW breaks. No URL GUARD lines added.

## Connector health
- Zapier: no current Viktor connector check. Claude's 12/24 daily summary reports DataForSEO, Phoenix GBP, Meta read, Slack and GitHub push ok; Google Ads, GA4, Tucson GBP and Drive GSC feed not tested. Daily site routine ran; both commits verified on main. Source: https://app.slack.com/archives/C0B5WFWFE92/p1798129070735809.
- Separately, Claude's 12/24 off-page session reports create_or_update_file and create_branch failed with `403 Resource not accessible by integration`; its outreach-queue.json was not published. This is distinct from the daily site's successful push. Source: https://app.slack.com/archives/C0B5WFWFE92/p1798136855120159.
- Viktor's live Ads, Slack and Git reads succeeded 12/25. These do not test Claude's connectors; Git push is verified separately after this file's commit.
- Viktor's 12/24 public GBP update reports 5/5 posts live (Phoenix 3, Tucson 2). Source: https://app.slack.com/archives/C0B5WFWFE92/p1798126192722009.
