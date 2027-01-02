/**
 * Real last-content-change dates for non-blog pages (page-identity rule 5).
 *
 * Used by the sitemap <lastmod> and schema `dateModified`. NEVER use build/deploy
 * time. Only bump a date when that page type's MAIN content materially changed
 * (new section, new answers/facts), and set it to the day that change went live.
 * Template, style, typo, link-only or schema-only edits do not count.
 *
 * Sources (git history on main):
 *  - 2026-10-07 bee9ed8: hub + sub-service cross-link blocks, guarantee wording
 *  - 2026-10-09 aa13a71: sitewide entity copy (home, city, about, reviews,
 *    request-service), AJ + San Tan Valley scorpion local notes
 *  - 2026-12-28: "exterminator" section on the Phoenix and Mesa pest hubs
 *  - 2026-12-29: exterminator sections on Tucson roach and Phoenix bee/wasp pages
 *  - 2026-12-30: exterminator/service sections on Tucson and Surprise bed bug and Phoenix rodent pages
 *  - 2026-12-31: exterminator section on the Paradise Valley pest hub, weed control section on the Queen Creek weed hub
 *  - 2027-01-01: pack rat sections on the Vail, Marana, Oro Valley and Catalina Foothills rodent pages, year-round section on the Marana weed hub
 *  - 2027-01-02: rodent control section on the Gilbert rodent page, wasp removal section on the Tucson bee/wasp page
 *  - 2026-10-10 86d1433: "How to choose a pest control company" table on pest hubs
 */

export const HOME_MODIFIED = "2026-10-09";
export const CITY_PAGE_MODIFIED = "2026-10-09";

/** Static pages with a verified content date. Pages not listed get no lastmod. */
export const STATIC_PAGE_MODIFIED: Record<string, string> = {
  "/about": "2026-10-09",
  "/reviews": "2026-10-09",
  "/request-service": "2026-10-09",
};

const SERVICE_HUB_MODIFIED: Record<string, string> = {
  "pest-and-termite": "2026-10-10",
};
const SERVICE_HUB_DEFAULT = "2026-10-07";

const SUB_SERVICE_MODIFIED: Record<string, string> = {
  "apache-junction-az/pest-and-termite/scorpion-control": "2026-10-09",
  "san-tan-valley-az/pest-and-termite/scorpion-control": "2026-10-09",
  "tucson-az/pest-and-termite/roach-elimination": "2026-12-29",
  "phoenix-az/pest-and-termite/bee-wasp-removal": "2026-12-29",
  "tucson-az/pest-and-termite/bed-bug-treatment": "2026-12-30",
  "surprise-az/pest-and-termite/bed-bug-treatment": "2026-12-30",
  "phoenix-az/pest-and-termite/rodent-exclusion": "2026-12-30",
  "vail-az/pest-and-termite/rodent-exclusion": "2027-01-01",
  "marana-az/pest-and-termite/rodent-exclusion": "2027-01-01",
  "oro-valley-az/pest-and-termite/rodent-exclusion": "2027-01-01",
  "catalina-foothills-az/pest-and-termite/rodent-exclusion": "2027-01-01",
  "gilbert-az/pest-and-termite/rodent-exclusion": "2027-01-02",
  "tucson-az/pest-and-termite/bee-wasp-removal": "2027-01-02",
};
const SUB_SERVICE_DEFAULT = "2026-10-07";

/** City hubs whose own main content changed after the service-wide date. */
const CITY_HUB_MODIFIED: Record<string, string> = {
  "phoenix-az/pest-and-termite": "2026-12-28",
  "mesa-az/pest-and-termite": "2026-12-28",
  "paradise-valley-az/pest-and-termite": "2026-12-31",
  "queen-creek-az/weed-and-lawn-care": "2026-12-31",
  "marana-az/weed-and-lawn-care": "2027-01-01",
};

export function serviceHubModified(serviceSlug: string, citySlug?: string): string {
  return (citySlug ? CITY_HUB_MODIFIED[`${citySlug}/${serviceSlug}`] : undefined) ?? SERVICE_HUB_MODIFIED[serviceSlug] ?? SERVICE_HUB_DEFAULT;
}

export function subServiceModified(citySlug: string, serviceSlug: string, subSlug: string): string {
  return SUB_SERVICE_MODIFIED[`${citySlug}/${serviceSlug}/${subSlug}`] ?? SUB_SERVICE_DEFAULT;
}
