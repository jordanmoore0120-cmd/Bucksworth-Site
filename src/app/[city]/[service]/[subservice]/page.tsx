import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  CITIES,
  getCityBySlug,
  getPhoneForBranch,
  getPhoneForBranchRaw,
} from "@/lib/cities";
import {
  SERVICES,
  getServiceBySlug,
  getSubServiceBySlug,
} from "@/lib/services";
import { getNeighborhoods } from "@/lib/neighborhoods";
import { nearestCities, anchorFor } from "@/lib/nearest-cities";
import { getContentOverride } from "@/lib/content-overrides";
import { getLocalNote } from "@/lib/local-notes";
import CityBar from "@/components/CityBar";
import Breadcrumbs from "@/components/Breadcrumbs";
import ProcessSteps from "@/components/ProcessSteps";
import FAQAccordion from "@/components/FAQAccordion";
import { speakableWebPageSchema } from "@/lib/speakable";
import CTASection from "@/components/CTASection";
import RelatedPosts from "@/components/RelatedPosts";
import { getRelatedBlogPosts } from "@/lib/blog-links";
import CitySync from "@/components/CitySync";
import OtherServices from "@/components/OtherServices";
import ReviewsSection from "@/components/ReviewsSection";
import { aggregateRating, tagForService, REVIEW_TOTALS } from "@/lib/reviews";

interface SubServicePageProps {
  params: Promise<{ city: string; service: string; subservice: string }>;
}

/* ── Static params: generate all city x service x sub-service combos ── */
export async function generateStaticParams() {
  const combos: { city: string; service: string; subservice: string }[] = [];
  for (const city of CITIES) {
    const verticals =
      city.branch === "phoenix"
        ? SERVICES
        : SERVICES.filter((s) => s.slug === "pest-and-termite" || s.slug === "weed-and-lawn-care");
    for (const svc of verticals) {
      for (const sub of svc.subServices) {
        combos.push({
          city: city.slug,
          service: svc.slug,
          subservice: sub.slug,
        });
      }
    }
  }
  return combos;
}

/* ── Meta ── */
/* 2026-11-21 (site-task 32, GSC striking-distance 2026-11-08): sub-service pages near page 1 with 0 clicks that
   still used the generic template description. City-specific wording from src/lib/neighborhoods.ts; no prices. */
const SUB_META: Record<string, string> = {
  /* 2027-01-01 (site-task 167): "pack rat control {city}" at positions 5 to 23 with 0 clicks and the generic description. */
  "vail-az/pest-and-termite/rodent-exclusion": "Pack rat control in Vail, AZ. We trap and remove pack rats, roof rats and mice, clean up, then seal the gaps, from Del Lago to Rocking K Ranch. Call (520) 284-9930.",
  "marana-az/pest-and-termite/rodent-exclusion": "Pack rat and rodent control in Marana, AZ for Continental Ranch, Dove Mountain and Gladden Farms. We trap, remove and seal entry points. Call (520) 284-9930.",
  "oro-valley-az/pest-and-termite/rodent-exclusion": "Pack rat removal and rodent control in Oro Valley, AZ, from Rancho Vistoso to Canada Hills. Free inspection, trapping, cleanup and sealing. Call (520) 284-9930.",
  "catalina-foothills-az/pest-and-termite/rodent-exclusion": "Pack rat control in the Catalina Foothills near Ventana Canyon and Sabino Canyon. We find the nest, remove the rats and seal the house. Call (520) 284-9930.",
  /* 2026-12-30 (site-tasks 156 to 158): live GSC feed, 0 clicks with the generic description. */
  "tucson-az/pest-and-termite/bed-bug-treatment": "Bed bug exterminator in Tucson, AZ for homes, apartments and rentals. We inspect first, treat with heat and targeted products, then re-check. Call (520) 284-9930.",
  "surprise-az/pest-and-termite/bed-bug-treatment": "Bed bug services in Surprise, AZ: free inspection, heat and targeted treatment, and follow-up visits from Sun City Grand to Asante. Call (480) 422-8388.",
  "phoenix-az/pest-and-termite/rodent-exclusion": "Rat and rodent control in Phoenix, AZ. We inspect, trap and remove roof rats, pack rats and mice, then seal the entry points. Call (480) 422-8388.",
  /* 2026-12-29 (site-tasks 152 + 153): exterminator queries at positions 6 to 25 with 0 clicks and the generic description. */
  "tucson-az/pest-and-termite/roach-elimination": "Roach exterminator in Tucson, AZ for German cockroaches in kitchens and sewer roaches at drains and doors. Free inspection, baits and follow-up. Call (520) 284-9930.",
  "phoenix-az/pest-and-termite/bee-wasp-removal": "Bee and wasp exterminator in Phoenix, AZ: hives in walls, eaves and trees, plus wasp nests. We relocate honey bees when possible. Call (480) 422-8388.",
  "tempe-az/pest-and-termite/bed-bug-treatment": "Bed bug treatment in Tempe, AZ for homes, apartments and rentals near ASU, The Lakes and South Tempe. We inspect first, then treat. Call (480) 422-8388 for a free inspection.",
  "apache-junction-az/pest-and-termite/bed-bug-treatment": "Bed bug treatment in Apache Junction, AZ 85119 and 85120 from our local office on W Houston Ave. We inspect first, then treat homes and rentals. Call (480) 422-8388 for a free inspection.",
  "green-valley-az/pest-and-termite/rodent-exclusion": "Rodent and pack rat exclusion in Green Valley, AZ 85614. We remove rats and mice, then seal entry points on homes near Continental and Madera Canyon. Call (520) 284-9930 for a free inspection.",
  "tucson-az/pest-and-termite/spider-prevention": "Spider control in Tucson, AZ for black widows and other spiders around block walls, garages and patios, from Midtown to Rita Ranch. Call (520) 284-9930 for a free inspection.",
  /* 2026-11-22 (site-task 35, GSC striking-distance 2026-11-08, all 0 clicks): Vail termite pos 18.1 / 660 imp, Anthem scorpion
     pos 18.0 / 535 imp, Gilbert mosquito pos 15.7 / 529 imp, Coolidge bed bug pos 20.9 / 529 imp, Queen Creek weed & feed
     pos 15.9 / 721 imp, Marana pre-emergent pos 18.1 / 588 imp. Bed bugs only on Phoenix-branch pages (services-truth.json). */
  "vail-az/pest-and-termite/termite-treatment": "Termite inspection and treatment in Vail, AZ 85641 for homes in Del Lago, Rocking K Ranch and near Colossal Cave Mountain Park. Call (520) 284-9930 for a free termite inspection.",
  "anthem-az/pest-and-termite/scorpion-control": "Bark scorpion control in Anthem, AZ 85086 for homes in Anthem Country Club, Anthem Parkside and below Daisy Mountain. We treat and seal entry points. Call (480) 422-8388 for a free inspection.",
  "gilbert-az/pest-and-termite/mosquito-control": "Mosquito control in Gilbert, AZ for yards near Val Vista Lakes, the Riparian Preserve and Agritopia. We find standing water and treat where mosquitoes rest. Call (480) 422-8388 for a free inspection.",
  "coolidge-az/pest-and-termite/bed-bug-treatment": "Bed bug treatment in Coolidge, AZ 85128 for homes and rentals, from Downtown Coolidge to Coolidge Estates. We inspect first, then treat. Call (480) 422-8388 for a free inspection.",
  "queen-creek-az/weed-and-lawn-care/weed-and-feed-program": "Weed & feed in Queen Creek, AZ 85142 and 85140: weed control plus lawn fertilization for Bermuda lawns in Hastings Farms and Sossaman Estates. Call (480) 422-8388 for a free estimate.",
  "marana-az/weed-and-lawn-care/pre-emergent-weed-control": "Pre-emergent weed control in Marana, AZ 85653 and 85658 for gravel yards in Continental Ranch, Dove Mountain and Gladden Farms. Stop weeds before they sprout. Call (520) 284-9930.",
  "tucson-az/pest-and-termite/rodent-exclusion": "Rodent and pack rat exclusion in Tucson, AZ. We remove rats and mice, then seal entry points on homes from Sam Hughes to Tanque Verde. Call (520) 284-9930 for a free inspection.",
  "chandler-az/pest-and-termite/rodent-exclusion": "Rodent exclusion in Chandler, AZ for homes in Ocotillo, Andersen Springs and Chandler Heights. We remove rats and mice, then seal the gaps they use. Call (480) 422-8388 for a free inspection.",
  "gilbert-az/pest-and-termite/rodent-exclusion": "Rodent control in Gilbert, AZ: we trap and remove roof rats, pack rats and mice, then seal the gaps they use. Free inspection. Call (480) 422-8388.",
  "mesa-az/pest-and-termite/mosquito-control": "Mosquito control in Mesa, AZ for yards near Dobson Ranch Lake, Red Mountain Park and Superstition Springs. We find standing water and treat where mosquitoes rest. Call (480) 422-8388.",
  "mesa-az/pest-and-termite/ant-control": "Ant control in Mesa, AZ from Dobson Ranch to Las Sendas and Eastmark. We find the colony and treat trails, nests and entry points. Call (480) 422-8388 for a free inspection.",
  "phoenix-az/pest-and-termite/spider-prevention": "Spider control in Phoenix, AZ for black widows and other spiders in block walls, garages and patios, from Arcadia to Desert Ridge. Call (480) 422-8388 for a free inspection.",
  "tucson-az/pest-and-termite/bee-wasp-removal": "Wasp removal and bee removal in Tucson, AZ: nests under eaves and patio covers, hives in walls and meter boxes, from Midtown to Rita Ranch. Call (520) 284-9930.",
  "phoenix-az/weed-and-lawn-care/gravel-rock-yard-maintenance": "Gravel and rock yard weed control in Phoenix, AZ: pre-emergent to stop new weeds plus post-emergent sprays on what's already up, from Arcadia to Desert Ridge. Call (480) 422-8388.",
  "tucson-az/pest-and-termite/mosquito-control": "Mosquito control in Tucson, AZ after monsoon rains. We find standing water and treat where mosquitoes rest, from Sam Hughes and Midtown to Tanque Verde. Call (520) 284-9930.",
  "apache-junction-az/pest-and-termite/bee-wasp-removal": "Bee and wasp removal in Apache Junction, AZ 85119 and 85120: hives in walls, eaves and sheds, plus wasp nests, near the Superstitions and the Apache Trail. Call (480) 422-8388.",
  "san-tan-valley-az/pest-and-termite/rodent-exclusion": "Rodent and pack rat exclusion in San Tan Valley, AZ 85140 and 85143, from Johnson Ranch to Pecan Creek. We remove rodents, then seal the gaps they use. Call (480) 422-8388.",
  "buckeye-az/pest-and-termite/termite-treatment": "Termite treatment in Buckeye, AZ 85326 and 85396 for homes in Verrado, Tartesso, Sundance and Festival Ranch. Inspection first, then a treatment plan. Call (480) 422-8388.",
  /* 2026-11-27 (site-task 48, GSC striking-distance 2026-11-08): Vail bee-wasp pos 15.4 / 476 imp / 0 clicks, Phoenix
     overseeding pos 12.5 / 436 imp / 5 clicks, Sahuarita rodent exclusion pos 22.5 / 429 imp, spider prevention pos 24.6 /
     428 imp, bee-wasp pos 20.3 / 406 imp (all 0-1 clicks). Sahuarita scorpion skipped: its content override has its own meta.
     Overseeding facts from services.ts (Oct 1-20 Phoenix window, perennial ryegrass, watering schedule); no prices. */
  "vail-az/pest-and-termite/bee-wasp-removal": "Bee and wasp removal in Vail, AZ: hives in walls, sheds and meter boxes, plus paper wasp nests, for homes in Del Lago, Rocking K Ranch and near Colossal Cave. Call (520) 284-9930.",
  "phoenix-az/weed-and-lawn-care/overseeding": "Winter lawn overseeding in Phoenix, AZ with perennial ryegrass. Best window is October 1-20; we seed and give you a watering schedule for germination. Call (480) 422-8388 for a free estimate.",
  "sahuarita-az/pest-and-termite/rodent-exclusion": "Rodent and pack rat exclusion in Sahuarita, AZ for homes in Rancho Sahuarita, Quail Creek and Las Campanas. We remove rats and mice, then seal entry points. Call (520) 284-9930.",
  "sahuarita-az/pest-and-termite/spider-prevention": "Spider control in Sahuarita, AZ for black widows and other spiders in block walls, garages and patios, from Rancho Sahuarita to Quail Creek and Las Campanas. Call (520) 284-9930.",
  "sahuarita-az/pest-and-termite/bee-wasp-removal": "Bee and wasp removal in Sahuarita, AZ: hives in walls, eaves and irrigation boxes, plus wasp nests, in Rancho Sahuarita, Quail Creek and Las Campanas. Call (520) 284-9930.",
  /* 2026-11-28 (site-task 51, GSC striking-distance 2026-11-08, all 0 clicks except Buckeye rodent 4): Marana mosquito
     pos 19.0 / 495 imp, Buckeye bee-wasp pos 15.2 / 485 imp, Buckeye rodent exclusion pos 23.3 / 479 imp, Goodyear bee-wasp
     pos 14.2 / 457 imp, Casa Grande termite pos 22.5 / 399 imp, San Tan Valley bee-wasp pos 19.1 / 393 imp. Neighborhoods and
     landmarks from neighborhoods.ts; neighborhood-level ZIPs left out (fix-list 11-27 lesson: a ZIP pairing needs a source). */
  "marana-az/pest-and-termite/mosquito-control": "Mosquito control in Marana, AZ after monsoon rains, for yards in Continental Ranch, Dove Mountain and Gladden Farms. We find standing water and treat where mosquitoes rest. Call (520) 284-9930.",
  "buckeye-az/pest-and-termite/bee-wasp-removal": "Bee and wasp removal in Buckeye, AZ: hives in block walls, eaves and meter boxes, plus wasp nests, for homes in Verrado, Tartesso, Sundance and Festival Ranch. Call (480) 422-8388.",
  "buckeye-az/pest-and-termite/rodent-exclusion": "Rodent and pack rat exclusion in Buckeye, AZ for homes in Verrado, Tartesso, Sundance and Festival Ranch. We remove rats and mice, then seal the gaps they use. Call (480) 422-8388.",
  "goodyear-az/pest-and-termite/bee-wasp-removal": "Bee and wasp removal in Goodyear, AZ: hives in walls, eaves and meter boxes, plus wasp nests, from Estrella Mountain Ranch and Canyon Trails to Palm Valley. Call (480) 422-8388.",
  "casa-grande-az/pest-and-termite/termite-treatment": "Termite inspection and treatment in Casa Grande, AZ, from older homes Downtown to Mission Royale and Coyote Ranch. Inspection first, then a treatment plan. Call (480) 422-8388.",
  "san-tan-valley-az/pest-and-termite/bee-wasp-removal": "Bee and wasp removal in San Tan Valley, AZ: hives in block walls, meter boxes and eaves, plus wasp nests, from Johnson Ranch and Circle Cross Ranch to Pecan Creek. Call (480) 422-8388.",
  /* 2026-11-29 (site-tasks 54 + 56, GSC striking-distance 2026-11-08, 0-1 clicks each): San Tan Valley scorpion pos 21.6 /
     485 imp, Apache Junction scorpion pos 20.4 / 332 imp (both Pinal, both already had a local-notes section but the generic
     meta), Scottsdale roach pos 24.7 / 440, Peoria rodent exclusion pos 17.3 / 366, Scottsdale bed bug pos 18.4 / 333, Peoria
     bed bug pos 20.1 / 331, Buckeye lawn fertilization pos 17.2 / 400, Green Valley pre-emergent pos 17.6 / 368. Names from
     neighborhoods.ts; no neighborhood-level ZIPs; city ZIPs from cities.ts. */
  "san-tan-valley-az/pest-and-termite/scorpion-control": "Bark scorpion control in San Tan Valley, AZ for newer homes in Johnson Ranch, Pecan Creek and Circle Cross Ranch near San Tan Mountain Regional Park. Call (480) 422-8388.",
  "apache-junction-az/pest-and-termite/scorpion-control": "Bark scorpion control in Apache Junction, AZ for homes below the Superstition Mountains, from Gold Canyon to the Apache Trail. We treat and seal entry points. Call (480) 422-8388.",
  "scottsdale-az/pest-and-termite/roach-elimination": "Roach control in Scottsdale, AZ for American and German roaches, from older homes in Old Town to McCormick Ranch and Gainey Ranch. Inspection first. Call (480) 422-8388.",
  "peoria-az/pest-and-termite/rodent-exclusion": "Rodent and pack rat exclusion in Peoria, AZ, from older homes in Old Town Peoria to Vistancia near Lake Pleasant. We remove rats and mice, then seal the gaps. Call (480) 422-8388.",
  "scottsdale-az/pest-and-termite/bed-bug-treatment": "Bed bug treatment in Scottsdale, AZ for homes, condos and rentals from Old Town to North Scottsdale. We inspect first, then treat and follow up. Call (480) 422-8388.",
  "peoria-az/pest-and-termite/bed-bug-treatment": "Bed bug treatment in Peoria, AZ for homes and rentals from Old Town Peoria to Vistancia and Terramar. We inspect first, then treat and follow up. Call (480) 422-8388.",
  "buckeye-az/weed-and-lawn-care/lawn-fertilization": "Lawn fertilization in Buckeye, AZ 85326 and 85396 for Bermuda lawns in Verrado, Sundance and Festival Ranch, timed to desert heat and growth. Call (480) 422-8388.",
  "green-valley-az/weed-and-lawn-care/pre-emergent-weed-control": "Pre-emergent weed control in Green Valley, AZ 85614 and 85622 for gravel yards and desert landscaping, timed ahead of monsoon and winter rains. Call (520) 284-9930.",
};

export async function generateMetadata({
  params,
}: SubServicePageProps): Promise<Metadata> {
  const { city: cSlug, service: sSlug, subservice: ssSlug } = await params;
  const city = getCityBySlug(cSlug);
  const service = getServiceBySlug(sSlug);
  const sub = service ? getSubServiceBySlug(sSlug, ssSlug) : undefined;
  if (!city || !service || !sub) return {};

  const phone = getPhoneForBranch(city.branch);
  const override = getContentOverride(cSlug, sSlug, ssSlug);
  return {
    title: override?.metaTitle ?? `${sub.name} in ${city.name}, AZ — Trusted Local Pros`,
    description: override?.metaDescription ?? SUB_META[`${cSlug}/${sSlug}/${ssSlug}`] ?? `${sub.name} in ${city.name}, AZ. ${sub.shortDesc} Licensed & insured. Same-day service available. Call ${phone} for a free estimate.`,
    alternates: {
      canonical: `https://www.getyourbucksworth.com/${cSlug}/${sSlug}/${ssSlug}`,
    },
  };
}

/* ── Page ── */
export default async function SubServicePage({
  params,
}: SubServicePageProps) {
  const { city: cSlug, service: sSlug, subservice: ssSlug } = await params;
  const city = getCityBySlug(cSlug);
  const service = getServiceBySlug(sSlug);
  const sub = service ? getSubServiceBySlug(sSlug, ssSlug) : undefined;
  if (!city || !service || !sub) notFound();

  const phone = getPhoneForBranch(city.branch);
  const phoneRaw = getPhoneForBranchRaw(city.branch);
  const branch = city.branch === "phoenix" ? "Phoenix" : "Tucson";

  // Get neighborhood data for hyper-local content
  const nd = getNeighborhoods(cSlug);

  // Check for content override (priority pages with 2000+ unique words)
  const override = getContentOverride(cSlug, sSlug, ssSlug);

  // Build contextual content blocks — use override if available, else default 1200+ word template
  const baseContent = override?.content ?? buildContent(sub.name, sub.longDesc, city.name, branch, city.county, phone, service.name, city.zipCodes, city.population, nd.neighborhoods, nd.landmarks);
  const localNote = override ? undefined : getLocalNote(cSlug, sSlug, ssSlug);
  const content = localNote ? [...baseContent, localNote] : baseContent;

  // Related sub-services (same vertical, excluding current)
  const relatedSubs = service.subServices.filter((s) => s.slug !== ssSlug);

  // Nearby cities with this service
  const nearbyCities = CITIES.filter(
    (c) =>
      c.branch === city.branch &&
      c.slug !== city.slug &&
      true
  );

  // FAQs — use override if available
  const faqs = override?.faqs ?? buildFaqs(sub.name, city.name, phone, service.name, branch);

  // Get related blog posts for internal cross-linking
  const relatedPosts = getRelatedBlogPosts(cSlug, ssSlug, sSlug, 4);

  // Schema.org Service
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `https://www.getyourbucksworth.com/${cSlug}/${sSlug}/${ssSlug}#service`,
    name: `${sub.name} – ${city.name}, AZ`,
    description: sub.longDesc,
    serviceType: sub.name,
    provider: {
      "@type": ({"pest-and-termite":"HomeAndConstructionBusiness","air-conditioning-and-heating":"HVACBusiness","plumbing-and-water-heaters":"Plumber","weed-and-lawn-care":"HomeAndConstructionBusiness"} as Record<string,string>)[service.slug] || "LocalBusiness",
      name: "Bucksworth Home Services",
      telephone: phone,
      url: "https://www.getyourbucksworth.com",
      address: {
        "@type": "PostalAddress",
        addressLocality: city.name,
        addressRegion: "AZ",
        addressCountry: "US",
      },
      geo: { "@type": "GeoCoordinates", latitude: city.lat, longitude: city.lng },
      aggregateRating: aggregateRating(city.branch),
    },
    aggregateRating: aggregateRating(city.branch),
    areaServed: { "@type": "City", name: city.name, containedInPlace: { "@type": "State", name: "Arizona" } },
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: `https://www.getyourbucksworth.com/request-service`,
      servicePhone: { "@type": "ContactPoint", telephone: phone, contactType: "customer service" },
    },
  };

  // BreadcrumbList schema
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.getyourbucksworth.com" },
      { "@type": "ListItem", position: 2, name: city.name, item: `https://www.getyourbucksworth.com/${cSlug}` },
      { "@type": "ListItem", position: 3, name: service.name, item: `https://www.getyourbucksworth.com/${cSlug}/${sSlug}` },
      { "@type": "ListItem", position: 4, name: sub.name, item: `https://www.getyourbucksworth.com/${cSlug}/${sSlug}/${ssSlug}` },
    ],
  };

  // FAQPage schema for agentic search
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableWebPageSchema(`https://www.getyourbucksworth.com/${cSlug}/${sSlug}/${ssSlug}`, `${sub.name} in ${city.name}, AZ`)) }} />
      <CitySync branch={city.branch} city={city.name} slug={city.slug} />
      <CityBar currentCity={city} />
      <main id="main-content">
      <div className="container">
        <Breadcrumbs
          crumbs={[
            { label: city.name, href: `/${city.slug}` },
            { label: service.name, href: `/${city.slug}/${service.slug}` },
            { label: sub.name },
          ]}
        />
      </div>

      {/* Hero */}
      <section className="city-hero">
        <div className="city-hero-inner">
          <p className="city-hero-eyebrow">
            {`${city.name}, Arizona`} &bull; {service.name}
          </p>
          <h1>
            {override?.heroHeadline ? (
              <>{override.heroHeadline}</>
            ) : (
              <><span className="orange">{sub.name}</span> in {`${city.name}, AZ`}</>
            )}
          </h1>
          <p className="city-hero-desc speakable-intro">{override?.heroDescription ?? sub.longDesc}</p>
          <div className="city-hero-badges">
            <Link href="/reviews" className="city-hero-badge city-hero-badge--link">
              &#9733; {REVIEW_TOTALS.rating.toFixed(1)} Stars ({REVIEW_TOTALS.count.toLocaleString()} Reviews)
            </Link>
            <span className="city-hero-badge">&#10003; Licensed &amp; Insured</span>
            <span className="city-hero-badge">&#9201; Same-Day Available</span>
            <span className="city-hero-badge">&#128176; Free Estimates</span>
          </div>
          <div className="city-hero-cta">
            <a href={`tel:${phoneRaw}`} className="btn-call">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24 11.72 11.72 0 003.66.59 1 1 0 011 1v3.59a1 1 0 01-1 1A17 17 0 013 4.92a1 1 0 011-1h3.59a1 1 0 011 1 11.72 11.72 0 00.59 3.66 1 1 0 01-.24 1.01l-2.2 2.2z" />
              </svg>
              Call {phone}
            </a>
            <a href={`/request-service?city=${city.slug}&service=${service.slug}`} className="btn-estimate">
              Get Free Estimate &rarr;
            </a>
          </div>
        </div>
      </section>

      {/* Deep SEO content - 1200+ words */}
      <section className="svc-hub-content">
        <div className="svc-hub-content-inner">
          {content.map((block, i) => (
            <div key={i}>
              <h2>{block.heading}</h2>
              {block.paragraphs.map((p, j) => (
                <p key={j}>{p}</p>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* Process steps */}
      <ProcessSteps
        steps={service.process}
        color={service.color}
        title={`Our ${sub.name} Process`}
      />

      {/* Mid CTA */}
      <CTASection
        city={city}
        variant="primary"
        headline={`Need ${sub.name} in ${city.name}?`}
        subtext={`Same-day service. Free inspections. Call ${phone}${service.slug !== "plumbing-and-water-heaters" ? " or book online." : "."}`}
        hideEstimate={service.slug === "plumbing-and-water-heaters"}
      />

      {/* FAQ */}
      <FAQAccordion faqs={faqs} title={`${sub.name} FAQ - ${city.name}`} />

      {/* Link up to the city service hub (the page that should rank for "{service} {city}") */}
      {(service.slug === "pest-and-termite" || service.slug === "weed-and-lawn-care") && (
        <section className="svc-hub-content">
          <div className="svc-hub-content-inner">
            <p>
              {sub.name} is one part of our work here. See everything we do for{" "}
              <Link href={`/${city.slug}/${service.slug}`}>
                {service.slug === "pest-and-termite" ? `pest control in ${city.name}` : `weed control in ${city.name}`}
              </Link>
              , or call {phone}.
            </p>
            <p>
              Close by, we also handle{" "}
              {nearestCities(city, 3).map((c, i, arr) => (
                <span key={c.slug}>
                  <Link href={`/${c.slug}/${service.slug}/${sub.slug}`}>{anchorFor(service.slug, sub.slug, c.name)}</Link>
                  {i < arr.length - 2 ? ", " : i === arr.length - 2 ? ", and " : "."}
                </span>
              ))}
            </p>
          </div>
        </section>
      )}

      {/* Related blog posts — internal cross-linking for SEO */}
      <RelatedPosts
        posts={relatedPosts}
        cityName={city.name}
        serviceName={sub.name}
      />

      {/* Related services */}
      <section className="svc-cards-section">
        <div className="container">
          <h2 className="section-title">
            Other {service.name} Services in {city.name}
          </h2>
          <div className="svc-hub-grid">
            {relatedSubs.slice(0, 6).map((rs) => (
              <Link
                key={rs.slug}
                href={`/${city.slug}/${service.slug}/${rs.slug}`}
                className="svc-hub-card"
              >
                <h3>{rs.name}</h3>
                <p>{rs.shortDesc}</p>
                <span className="svc-hub-card-link">Learn More &rarr;</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Nearby cities for this sub-service */}
      <section className="nearby-section">
        <h2 className="nearby-heading">
          {sub.name} in Nearby Cities
        </h2>
        <div className="nearby-grid">
          {nearbyCities.map((c) => (
            <Link
              key={c.slug}
              href={`/${c.slug}/${service.slug}/${sub.slug}`}
              className="nearby-link"
            >
              {c.name}
            </Link>
          ))}
        </div>
      </section>

      {/* Other services in this city */}
      <ReviewsSection
        seed={`${city.slug}/${service.slug}/${sub.slug}`}
        branch={city.branch}
        tag={tagForService(service.slug)}
        itemReviewedName={`Bucksworth ${sub.name} — ${city.name}, AZ`}
        count={4}
      />

      <OtherServices city={city} currentServiceSlug={service.slug} />

      {/* Bottom CTA */}
      <CTASection city={city} variant="secondary" hideEstimate={service.slug === "plumbing-and-water-heaters"} />

      </main>
    </>
  );
}

/* ═══════════════════════════════════════════════════════════════════
   Content Builder — generates 1200+ word SEO-rich content
   Unique per sub-service x city combination
   ═══════════════════════════════════════════════════════════════════ */
interface ContentBlock {
  heading: string;
  paragraphs: string[];
}

function buildContent(
  subName: string,
  longDesc: string,
  cityName: string,
  branch: string,
  county: string,
  phone: string,
  verticalName: string,
  zipCodes: string[],
  population: string,
  neighborhoods: { name: string; zips: string[]; desc: string }[],
  landmarks: string[]
): ContentBlock[] {
  const zips = zipCodes.length > 0 ? zipCodes.join(", ") : "";
  const n0 = neighborhoods[0];
  const n1 = neighborhoods[1];
  const n2 = neighborhoods[2];
  const n3 = neighborhoods[3];
  const topNhoods = neighborhoods.slice(0, 5).map((n) => n.name);
  const svc = subName.toLowerCase();

  // Hash city+sub for deterministic variation
  const hash = (cityName + subName).split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  const variant = hash % 3;

  // Branch-specific climate details
  const climateDetail = branch === "Phoenix"
    ? `The Valley of the Sun averages 299 days of sunshine per year, driving temperatures above 115°F in peak summer. ${cityName} sits within the ${county} County heat island where pavement and rooftops amplify daytime temperatures and slow nighttime cooling.`
    : `The Tucson basin sits at 2,600 feet elevation where the Santa Cruz River corridor and five surrounding mountain ranges create a unique microclimate. ${cityName} in ${county} County experiences intense monsoon storms from July through September that bring flash flooding, humidity spikes, and rapid pest migration.`;

  // Population-based community description
  // cities.ts stores "275K" / "1.6M"; reading only the digits made Gilbert, Mesa and Phoenix "tight-knit" (site-task 173).
  const popNum = parseFloat(population) * (/M/i.test(population) ? 1_000_000 : /K/i.test(population) ? 1_000 : 1);
  const communityType = popNum > 200000
    ? `As one of Arizona's largest cities with approximately ${population} residents, ${cityName} has a wide range of housing, from older single-story homes to newer master-planned communities`
    : popNum > 50000
    ? `${cityName}'s growing population of approximately ${population} residents means a mix of established neighborhoods and new construction, each presenting different ${svc} challenges`
    : `${cityName} is a tight-knit community of approximately ${population} residents where neighbors share recommendations and word of mouth matters, and Bucksworth holds a 4.9-star rating on Google`;

  return [
    {
      // Deliberately NOT restating the H1 ("{subName} in {cityName}, AZ") here —
      // repeating the exact H1 phrase as the first H2 reads as on-page keyword
      // cannibalization between heading levels. Rotate a distinct framing instead,
      // same hash-based variant used elsewhere in this file for natural diversity.
      heading: variant === 0
        ? `What ${subName} Involves for ${cityName} Homeowners`
        : variant === 1
        ? `${county} County's Guide to Professional ${subName}`
        : `Understanding ${subName} Service in ${county} County`,
      paragraphs: [
        `${longDesc} Bucksworth Home Services has delivered expert ${svc} in ${cityName} since 2013, and we understand that ${county} County properties face conditions that national chains and generic providers simply cannot address.${n0 ? ` From ${n0.name}${n0.zips[0] ? ` (${n0.zips[0]})` : ""} to ${n1 ? n1.name : "surrounding areas"}${n1?.zips[0] ? ` (${n1.zips[0]})` : ""}, our licensed technicians tailor every job to the specific property and neighborhood.` : ""}`,
        `${communityType}. Bucksworth matches the right technician, equipment, and approach to each situation, backed by same-day availability and free upfront estimates.`,
        `Need ${svc} in ${cityName} today? Call ${phone} — our ${branch} dispatch team can often get a technician to your door within hours, not days.`,
      ],
    },
    {
      heading: `Neighborhood-Level Coverage in ${cityName}`,
      paragraphs: [
        n0
          ? `${n0.name} — ${n0.desc} Our technicians who service ${n0.name} properties know these conditions and arrive prepared with the right equipment and materials for the job.`
          : `${cityName}'s neighborhoods vary widely in age, construction style, and landscaping. Desert-adjacent properties face different ${svc} challenges than homes in established, irrigated communities. Our technicians evaluate each property individually.`,
        n1
          ? `${n1.name} — ${n1.desc} The contrast between ${n0 ? n0.name : "other areas"} and ${n1.name} is exactly why Bucksworth never uses a one-size-fits-all approach in ${cityName}.`
          : `Whether your home backs up to open desert or sits in a mature subdivision with irrigated landscaping, Bucksworth adapts our ${svc} methods to your specific environment.`,
        n2
          ? `${n2.name} — ${n2.desc}${n3 ? ` And over in ${n3.name}, ${n3.desc.charAt(0).toLowerCase() + n3.desc.slice(1)}` : ""} Every ${cityName} zip code — ${zips || "all local codes"} — gets the same expert attention.`
          : `We cover every ${cityName} zip code — ${zips || "call for coverage"} — with the same expert attention. Local knowledge matters, and our ${branch}-based technicians have it.`,
        landmarks.length > 1
          ? `Whether your property is near ${landmarks[0]}, ${landmarks[1]}${landmarks.length > 2 ? `, or ${landmarks[2]}` : ""}, you are in our service zone. ${cityName} homeowners near these landmarks deal with specific ${svc} patterns our team has seen hundreds of times.`
          : landmarks.length === 1
          ? `Homes near ${landmarks[0]} and throughout ${cityName} are all within our service zone. Local conditions near major landmarks often create predictable ${svc} patterns our team knows well.`
          : ``,
      ].filter(Boolean),
    },
    {
      heading: variant === 0
        ? `Why ${cityName} Properties Are Vulnerable Without ${subName}`
        : variant === 1
        ? `The ${cityName} Environment and Your Home: Why ${subName} Matters`
        : `${subName} Challenges Specific to ${cityName}, Arizona`,
      paragraphs: [
        climateDetail,
        variant === 0
          ? `For ${cityName} homeowners, this means ${svc} is not optional — it is part of responsible home maintenance. The desert does not forgive neglect. A small issue in March becomes an emergency by July when temperatures and pest activity both peak. Bucksworth's preventive approach catches problems early when they are cheapest and easiest to resolve.`
          : variant === 1
          ? `These conditions directly impact ${cityName} homes. ${county} County's hard water, alkaline soil, and UV-battered building materials create a cascade of maintenance challenges. Bucksworth technicians train specifically for the ${branch} metro's unique conditions and use materials rated for Arizona's extreme environment.`
          : `${cityName}'s position in the ${branch} metro creates a distinct set of ${svc} demands. The combination of extreme heat, monsoon moisture, desert wildlife, and rapid development means homeowners need a provider who understands this specific area — not just Arizona in general, but this community in particular.`,
        `${n0 ? `In neighborhoods like ${n0.name}, ${n0.desc.charAt(0).toLowerCase() + n0.desc.slice(1)}` : `Across ${cityName}`} Our team factors in your home's age, construction type, lot orientation, landscaping, and proximity to washes or preserve areas when designing a ${svc} plan that actually works long-term.`,
      ],
    },
    {
      heading: `How Bucksworth Handles ${subName} in ${cityName}`,
      paragraphs: [
        `Every ${svc} job in ${cityName} starts with a thorough property assessment. Our technician inspects the exterior, interior access points, and key risk areas specific to your neighborhood. You get a written scope of work and firm price before we touch anything.`,
        variant === 0
          ? `We use commercial-grade products and equipment that withstand Arizona's heat, UV, and monsoon moisture. Nothing we install or apply is generic big-box store product — it is selected specifically for ${county} County conditions and your home's construction type.`
          : variant === 1
          ? `Our ${branch} warehouse stocks professional-grade materials chosen for local conditions. We do not use residential-grade products that degrade in ${cityName}'s extreme UV and heat. Every solution is designed to perform through Arizona's toughest months.`
          : `Bucksworth maintains a local inventory of professional-grade materials at our ${branch} facility, which means we do not have to order parts or products — your ${svc} job gets done on the first visit with the right materials, not whatever a big-box store had on the shelf.`,
        `After the work is complete, we walk you through what we did, what to watch for, and how to prevent future issues. Most ${cityName} customers choose one of our ongoing maintenance plans — scheduled visits that keep your home protected year-round and catch small problems before they become expensive emergencies.`,
      ],
    },
    {
      heading: `Service Area Coverage: ${topNhoods.length > 0 ? topNhoods.join(", ") : cityName} & Surrounding Areas`,
      paragraphs: [
        `Bucksworth serves every corner of ${cityName} and the surrounding ${branch} metro — ${zips ? `zip codes ${zips}` : "all local zip codes"} and adjacent communities.${topNhoods.length > 0 ? ` Our most-served neighborhoods include ${topNhoods.join(", ")}${neighborhoods.length > 5 ? `, plus ${neighborhoods.length - 5} additional areas` : ""}.` : ""}`,
        `Our ${branch} dispatch center is staffed during business hours to ensure fast scheduling. When you call ${phone}, most appointments are available same-day or next-day. Emergency calls get priority routing to the nearest available technician.`,
        `Already a Bucksworth customer in ${cityName}? Our maintenance plan members get priority scheduling, discounted rates, and a dedicated technician who knows your property history. Ask about our annual plans when you call.`,
      ],
    },
    {
      heading: `Why ${cityName} Homeowners Trust Bucksworth for ${subName}`,
      paragraphs: [
        `Bucksworth is family-owned by Jordan and Taylor Moore, who founded the company in Apache Junction in 2013 with one truck and a simple philosophy: treat every home like it is Gigi's. That means honest assessments, quality materials, fair prices, and genuine care. It has earned us 2,000+ five-star reviews from homeowners across the ${branch} metro, including families throughout ${cityName}.`,
        `We are one of the few ${branch}-area companies that is Google Guaranteed — meaning Google independently verified our licenses, insurance, and employee backgrounds. Arizona ROC #343924 and AG License #9613 are active and in good standing. When you hire Bucksworth for ${svc} in ${cityName}, the work is backed by both our guarantee and Google's.`,
        `Ready for your free ${svc} assessment in ${cityName}? Call ${phone} today. No trip fees, no hidden charges, no pressure — just an honest evaluation and a written estimate you can count on. Same-day appointments available across all local zip codes.`,
      ],
    },
  ];
}

/* ── FAQ Builder ── */
function buildFaqs(
  subName: string,
  cityName: string,
  phone: string,
  verticalName: string,
  branch: string
): { q: string; a: string }[] {
  const svc = subName.toLowerCase();
  return [
    {
      q: `How much does ${svc} cost in ${cityName}, AZ?`,
      a: `${subName} pricing depends on your home's size, the scope of work, and specific conditions at your property. Bucksworth always provides a free on-site inspection and written estimate before starting — no trip fees or hidden charges. Call ${phone} for your free estimate in ${cityName}.`,
    },
    {
      q: `Can I get same-day ${svc} in ${cityName}?`,
      a: `Yes. Bucksworth offers same-day and next-day service throughout ${cityName} and the ${branch} metro area. Our dispatch team at ${phone} can check today's availability for your zip code. Emergency situations get priority routing.`,
    },
    {
      q: `Is Bucksworth licensed for ${svc} in ${cityName}?`,
      a: `Absolutely. Bucksworth Home Services holds Arizona ROC License #343924, AG License #9613, and is Google Guaranteed — meaning Google has independently verified our business licenses, insurance, and employee background checks. We have proudly served homeowners here since 2013.`,
    },
    {
      q: `What warranty does Bucksworth offer on ${svc}?`,
      a: `All ${svc} work comes with our satisfaction guarantee. Maintenance plan members receive extended coverage and priority scheduling. Your technician will explain the specific warranty terms included with your written estimate before any work begins.`,
    },
    {
      q: `What ${cityName} neighborhoods does Bucksworth serve for ${svc}?`,
      a: `We serve every neighborhood and zip code in ${cityName} as well as surrounding ${branch} metro communities — 35 cities total. Whether you are right in town or in a nearby area, our technicians are typically 30 minutes or less from your door.`,
    },
    {
      q: `Do I need to be home for ${svc} service in ${cityName}?`,
      a: `We recommend being home for the initial inspection so our technician can walk you through findings and recommendations. For ongoing maintenance visits, many customers give us exterior access instructions and we handle everything while you are at work.`,
    },
  ];
}
