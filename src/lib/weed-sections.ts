/**
 * Weed control answer block for weed hubs where Search Console shows "weed control {city}" demand
 * but the generic template never answers it (site-task 164).
 *   Queen Creek (GSC feed, 28 days to 2026-12-28): "weed control services queen creek az" 150 imp at 8.6,
 *   "weed control queen creek" 21 at 9.4, 0 clicks; the title said only "Weed & Lawn Care".
 *   Marana (site-task 168, GSC feed, 28 days to 2026-12-29, 945 imp / 0 clicks): "year-round weed control marana" 48 imp at 6.5,
 *   "marana weed removal service" 47 at 4.3, "professional weed control marana" 45 at 7.3, "weed control marana az" 39 at 4.8,
 *   "goathead and tumbleweed removal marana" 33 at 10.8. Its title comes from service-hub-overrides.ts.
 * Treatment facts come from src/lib/services.ts, local facts from src/lib/neighborhoods.ts.
 * Do not copy to a city without its own queries. Hubs in service-hub-overrides.ts already have their own copy.
 */
export interface WeedSection {
  metaTitle?: string;
  heading: string;
  answer: string;
  rows: { sub: string; see: string; label: string; does: string }[];
  timingHeading: string;
  timing: string;
}

export const WEED_SECTIONS: Record<string, WeedSection> = {
  "queen-creek-az": {
    metaTitle: "Weed Control in Queen Creek, AZ | Weed & Lawn Care",
    heading: "What Do Weed Control Services in Queen Creek Include?",
    answer:
      "Our weed control services in Queen Creek cover two jobs: post-emergent spray that kills the weeds you can see, and pre-emergent that stops the next round of seeds from sprouting. We treat gravel yards, lawns, driveways and walkways in 85142 and 85140, from Sossaman Estates to Encanterra.",
    rows: [
      { sub: "post-emergent-weed-treatment", see: "Green weeds already up", label: "Post-emergent weed treatment", does: "we identify the weed, then use the herbicide that fits it and the plants around it" },
      { sub: "pre-emergent-weed-control", see: "A clean yard that fills in every season", label: "Pre-emergent weed control", does: "a soil barrier put down in early fall and late winter, before seeds sprout" },
      { sub: "gravel-rock-yard-maintenance", see: "Weeds coming through rock", label: "Gravel and rock yard weed control", does: "pre-emergent plus spot sprays for front yards, side yards and driveways" },
      { sub: "bermuda-grass-control", see: "Bermuda runners in rock or flower beds", label: "Bermuda grass control", does: "selective or systemic herbicide where bermuda doesn't belong" },
      { sub: "weed-and-feed-program", see: "Weeds in a thin lawn", label: "Weed and feed", does: "weed control and seasonal fertilizer on one schedule" },
    ],
    timingHeading: "When should you treat weeds in Queen Creek?",
    timing:
      "In December and January, winter weeds such as London rocket and mustards are already growing, so post-emergent comes first. February is the key window for the pre-emergent that blocks spring and summer weeds like spurge and puncturevine. On larger lots near Queen Creek Wash and San Tan Mountain Regional Park, seed keeps drifting in from open ground, so one spray rarely lasts the year.",
  },
  "marana-az": {
    heading: "What Does Year-Round Weed Control in Marana Include?",
    answer:
      "Year-round weed control in Marana means we kill the weeds that are up now, then put down pre-emergent before each new season of seeds sprouts. We treat gravel yards, lawns, driveways and side yards in 85653 and 85658, including Continental Ranch, Dove Mountain, Gladden Farms and Saguaro Ranch.",
    rows: [
      { sub: "post-emergent-weed-treatment", see: "Goatheads, young tumbleweeds or spurge already growing", label: "Weed removal with post-emergent", does: "we identify the weed and spray it before it drops burrs or seed" },
      { sub: "pre-emergent-weed-control", see: "The same weeds back every spring and fall", label: "Pre-emergent weed control", does: "a soil barrier put down before winter and summer seeds sprout" },
      { sub: "gravel-rock-yard-maintenance", see: "Weeds coming through gravel", label: "Gravel and rock yard weed control", does: "pre-emergent under the rock plus spot sprays for anything that gets through" },
      { sub: "bermuda-grass-control", see: "Bermuda runners where you don't want grass", label: "Bermuda grass control", does: "systemic herbicide that moves down into the roots, usually over several treatments" },
      { sub: "weed-and-feed-program", see: "A thin lawn with weeds in it", label: "Weed and feed", does: "weed control and fertilizer on one schedule" },
    ],
    timingHeading: "When are goatheads and tumbleweeds easiest to stop in Marana?",
    timing:
      "Before they sprout. Goatheads (puncturevine) and Russian thistle, the plant that becomes a tumbleweed, are warm-season weeds, so the February to March pre-emergent is the one that counts. In January, treat the mustards and other winter weeds that are already green. If dead tumbleweeds have blown in against a wall or fence, bag them before they scatter more seed. We spray weeds and put down pre-emergent, but we don't haul away brush.",
  },
};
