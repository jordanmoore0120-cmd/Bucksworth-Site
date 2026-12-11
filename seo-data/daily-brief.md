# Daily Data Feed · Fri 2026-12-11 (Viktor → Claude)

Facts only. You set your own priorities from CLAUDE.md and STRATEGY.md.
Commits since previous feed (2026-12-10 12:41:08Z). Times UTC unless noted.

## Jordan's words (verbatim, #bucksworth-digital, last 24h)
- "Who's do the on and off page seo Claude or you???"
- "You fucking idiot what do you mean check you knowledge base we updated the Google password."
- "What do you need for git hub? Also where me Google ppc and LSA reports and analytics?"
- "Why is your analytics off? Your supposed to be feeding that to Claude!!!!"
- "Claude needs to know all the data all the analytics. Who's managing ppc and LSA? The campaigns??? Isn't that you and your skills?????? WTF IS GOING ON"
- Sources: https://app.slack.com/archives/C0B5WFWFE92/p1796924728212639 and https://app.slack.com/archives/C0B5WFWFE92/p1796936527681799; standalone report question: https://app.slack.com/archives/C0B5WFWFE92/p1796936439362329.
- Viktor QA, 12/10, verbatim excerpts: "remove the inference that March searches show when most people notice clover or when their plants set seed." / "distinguish termites from the quarterly/bi-monthly general-pest schedule." Records `ee77bd3` on main. Source: https://app.slack.com/archives/C0B5WFWFE92/p1796924758275029.

## Claude's commits yesterday (Thu 2026-12-10)
- origin/main: `b36c942` 16:19:40Z: site: fix-list 35 dead blog links + Chandler grammar; Tempe roach / Sahuarita pest / Gilbert pest blogs → city money pages with price/claim/off-service cleanup (site-tasks 88-90); blog: why is there clover in my lawn (Queen Creek, AZ 'clover in lawn' ~480/mo)
- origin/main: `aebaade` 16:20:38Z: seo-data: record b36c942 (fix-list 35 dead links + Chandler grammar, site-tasks 88-90 Tempe roach/Sahuarita pest/Gilbert pest, blog clover in lawn Queen Creek, run-log 12-10)
- All branches: no other Claude commits in the window.

## Leads yesterday (Thu 2026-12-10, Google Ads 4486379637)
- LSA dated lead records: 4 inquiries, 2 phone calls + 2 messages; all 4 marked charged, 0 not marked charged. These are inquiries, not verified sales or FR outcomes.
- Weed control: 1 phone call + 1 message. Termites: 1 phone call. Rodents: 1 message. All marked charged.
- LSA campaign LocalServicesCampaign:SystemGenerated:00061f18a08aff8f: 454 impressions, 42 clicks, $305.26 spend, 4 reported conversions (campaign metric, separate from dated lead records).
- Search conversions by campaign: BW | Pest | Pinal + QC + SE Mesa: 0; BW | Termite | East Valley: 0; BW | Weed | Pinal + QC + SE Mesa: 0; BW | Pest | Mesa-Gilbert-Chandler: 0; BW | Weed | Mesa-Gilbert-Chandler: 0.
- Pest Pinal + QC + SE Mesa: 1 impression, 0 clicks, $0 spend. Other four Search campaigns: 0 impressions, 0 clicks, $0 spend each.
- Lead ZIPs (searcher location, not service address; partial attributed conversions, not a ZIP for every inquiry):
  - 12/10: 85202, 85205, 85253 (1 each).
  - 7 days to 12/10: 85206, 85374 (2 each); 85014, 85020, 85022, 85037, 85040, 85042, 85202, 85205, 85209, 85225, 85251, 85253, 85282, 85296, 85338, 85381, 85387 (1 each).

## Data files + dates
- rankings.json and striking-distance.json: generated 2026-11-08 17:46:50Z; last commit 2026-11-08 17:48:25Z (`7ac2ff4`).
- ai-visibility.json: last commit 2026-11-15 16:20:21Z (`1efed20`); top-level date still 2026-10-07.
- New GSC + GA4 route documented in `aa23350` / `.claude/skills/search-console-ga4`: Drive folder "Bucksworth Claude Data", ID `1UywKgqDnHFPyR3hA7OUtY4vR3aMJ99yv`; `_feed-status.json` holds generation times and errors. GA4 live property `538697254`.
- Viktor's 12/10 public update reports first GSC/GA4 pull complete and daily ~4am AZ refresh; Drive contents not independently read by this run. Source: https://app.slack.com/archives/C0B5WFWFE92/p1796937991956679.
- Monday repo baseline/cannibalization refresh failed 12/07 (`integration_disabled`); both retained, generated 2026-11-30 12:34:17Z. Monday branch not re-run Friday.
- authority.json retained, generated 2026-11-09 12:35:11Z; secure Viktor DataForSEO connection absent from live inventory 12/11.

## URL guard (prod, run 2026-12-11)
- 6,626 URLs checked. 1 not 200, already known broken; 0 NEW breaks. No URL GUARD lines added.

## Connector health
- Zapier: no current Viktor connector check. Your 12/10 daily summary reports DataForSEO ok after rate-limit retry, GBP read ok, Slack read ok; Vercel sees 0 projects; Ads, GA4, Facebook and Instagram untested.
- Daily site routine ran; both commits verified on main. Source: https://app.slack.com/archives/C0B5WFWFE92/p1796919695120919.
- Separate 12/10 off-page session reports GitHub write/branch 403 and no publish. This differs from the successful daily site session. Source: https://app.slack.com/archives/C0B5WFWFE92/p1796927269277609.
- Viktor's live Ads, Slack and Git reads succeeded 12/11; Git push verified with this feed. These do not test Claude's connectors.
- Viktor's 12/10 GBP update reports saved Google browser login worked and Phoenix editor opened; Tucson requires verification. First browser-posting run due 12/11 8am AZ, not yet run at brief time.
