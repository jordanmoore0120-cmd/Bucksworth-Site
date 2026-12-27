---
name: search-console-ga4
description: Google Search Console + GA4 for getyourbucksworth.com — property IDs, how to read clicks/impressions/position correctly, indexing checks, and what the APIs cannot do. Use for any organic-performance, indexing or traffic/conversion question.
---

# Search Console + GA4

## Access (updated 2026-12-10): read the Drive feed FIRST
- **Daily feed in Google Drive, folder "Bucksworth Claude Data"** (folder id `1UywKgqDnHFPyR3hA7OUtY4vR3aMJ99yv`,
  Jordan's Drive; read it with your Google Drive connector). An Apps Script under Jordan's Google
  account ("Bucksworth Data Feed for Claude (Viktor)", GCP project `bucksworth-data-feed`) refreshes it
  every day ~4am AZ. Check `_feed-status.json` first: `generated_at`, row counts per file, and `errors`
  (non-empty = that file is stale; say so in your run summary and ping Viktor in #bucksworth-digital).
  Each file is `{generated_at, rows:[...]}`:
  - `gsc-daily-90d.json`: date, clicks, impressions, ctr, position
  - `gsc-query-page-28d.json` / `gsc-query-page-prev28d.json`: query + page, last 28 final days vs the
    28 days before (use for cannibalization, striking distance, period deltas)
  - `gsc-page-28d.json`, `gsc-device-country-28d.json` (device split)
  - `ga4-daily-90d.json`: sessions, totalUsers, engagedSessions, keyEvents
  - `ga4-channels-28d.json`: channel group + source/medium
  - `ga4-landing-pages-28d.json`: landingPage + channel, sessions, engagedSessions, keyEvents, bounceRate
  - `ga4-events-28d.json`: eventName + pagePath (calls/forms = key events)
  - `ga4-cities-28d.json`: visitor city (top 300)
- GA4 property for the live site: `properties/538697254` ("buck 2026 analytics", stream
  `G-ZDL1V7HMVV`). Ignore the old properties (369427854 old WP site, 390450885 phoenix subdomain).
- `seo-data/gsc-ranking-map.json`, `striking-distance.json`, `performance.json` hold a 90-day Search Console window
  (refreshed 2026-12-27; check `generated` in each file). For anything newer use the Drive feed. The Zapier GA4 app has been broken since 2026-10-06; don't rely on it.
- Google Ads/LSA data: `seo-data/ads-insights.json` (Viktor, every Monday) + Viktor's weekly review in Slack.
- Property: `sc-domain:getyourbucksworth.com` (domain property). Live host is
  `https://www.getyourbucksworth.com` (the apex 301s to www). GA4 tag `G-ZDL1V7HMVV`.

## Reading GSC data correctly
- `ctr` is a 0–1 fraction. `position` is 1-based and LOWER is better. Both are
  impression-weighted, so never average them across rows.
- The last 2–3 days aren't final. "Previous period" = the same number of days
  immediately before.
- Striking distance = position ~8–30 with real impressions. These pages gain the most
  from internal links and answer-first improvements.
- Baseline (2026-09-22): impressions grew 107K (Mar) → 414K (Aug) while clicks stayed
  flat at ~600/month, mostly branded. Money pages sit at positions 20–60. The bottleneck
  is authority/prominence, not indexing.

## What the APIs can't do
- There is NO API to "request indexing" for normal pages. Resubmitting the sitemap is
  the supported nudge. The Indexing API is only for JobPosting/livestream pages.
- Search Console has no backlinks API.
- URL Inspection takes full absolute www URLs, about 5–10 s each.
- An empty result means the pull failed or was filtered wrong. It does NOT mean "not ranking."

## GA4 notes
- Never add, remove, defer or lazy-load the GA4/Ads/Meta tags without Jordan's OK.
- Lead events: website click-to-call and lead-form submit also feed Google Ads
  conversions (see `google-ads`).
