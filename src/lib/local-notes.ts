/* ──────────────────────────────────────────────
   local-notes.ts — City-specific notes appended to templated sub-service pages
   Key format: "{citySlug}/{serviceSlug}/{subserviceSlug}"
   Facts come from neighborhoods.ts and llms.txt only (site-tasks #16: city-swap audit).
   ────────────────────────────────────────────── */

import type { ContentBlock } from "./content-overrides";

const NOTES: Record<string, ContentBlock> = {
  /* 2027-01-01 (site-task 167, GSC feed, 28 days to 2026-12-29, 0 clicks): these pages rank near page 1 for "pack rat control {city}"
     but said "pack rats" only in the service description. Vail 48 imp at 5.8, Marana 51 at 10.6, Oro Valley 28 at 23.0, Catalina
     Foothills 16 at 7.1. Biology from UA Cooperative Extension (Packrats-Shaku.pdf 2023, Woodrats.pdf 2022); service facts from
     services.ts; places from neighborhoods.ts. Do not copy to a city without its own pack rat queries. */
  "vail-az/pest-and-termite/rodent-exclusion": {
    heading: "Need Pack Rat Control in Vail?",
    paragraphs: [
      "Yes, we handle pack rat control in Vail. A technician finds the nest and the places the rats are getting in, traps and removes them, cleans up the contaminated area, then seals the gaps. Call (520) 284-9930 for a free rodent inspection.",
      "Vail gives pack rats what they like best: cactus, brush and quiet places to build. On semi-rural lots around Rocking K Ranch and near Saguaro National Park East, check sheds, wood piles, horse trailers and any vehicle that sits for weeks. In Del Lago, start with the prickly pear and cholla closest to the house, then the garage door seal and the spot where the AC lines enter the wall.",
      "A pack rat nest looks like a heap of sticks, cactus pieces and trash, and University of Arizona Cooperative Extension puts ground nests at 3 to 5 feet across. Don't rake one apart yourself. Nests can hold kissing bugs, ticks, fleas and droppings that carry disease, and dry sweeping puts that dust in the air.",
    ],
  },
  "marana-az/pest-and-termite/rodent-exclusion": {
    heading: "How Does Pack Rat Control Work in Marana?",
    paragraphs: [
      "Pack rat control in Marana takes three steps: trap and remove the rats, clean up the nest area, and seal the house so the next one can't get in. Trapping alone doesn't last, because an empty nest next to good food can attract a new rat. Call (520) 284-9930 and we'll inspect for free.",
      "Where we look depends on the lot. Continental Ranch homes border desert washes, so the first stop is the back wall, the landscape rock and anything stored along the side yard. In the Tortolita foothills around Dove Mountain, pack rats nest in cholla and boulder piles and then explore garages. By the farm fields near Gladden Farms, rodents can also move toward houses when a field is cleared, so garage doors and utility openings matter most.",
      "Not sure which rodent you have? A pack rat has a furry tail, big ears and a pale belly and feet. A roof rat's tail is scaly and nearly bare. Roof rats climb to attics, while pack rats usually build a stick nest outside first. We treat both, along with mice, and the inspection tells us which plan fits.",
    ],
  },
  "oro-valley-az/pest-and-termite/rodent-exclusion": {
    heading: "Who Handles Pack Rats and Rodent Control in Oro Valley?",
    paragraphs: [
      "Bucksworth handles pack rat removal and rodent control across Oro Valley, in 85737 and 85755. We inspect the yard, garage and roofline, trap and remove the rodents, sanitize, and close the entry points. Call (520) 284-9930 for a free inspection.",
      "Pusch Ridge and Catalina State Park put wild desert right beside the neighborhoods. In Rancho Vistoso, look where the landscaping meets open desert or a golf course edge. In Canada Hills, check under decks and around boulders on sloped lots. In Sun City Oro Valley, pay attention to a second car, golf cart or RV that sits while you travel, since pack rats build in engine compartments of vehicles that are rarely driven and chew the wiring.",
      "Three habits make a yard less inviting: pick up fallen fruit and mesquite pods, keep cactus and dense shrubs away from the walls of the house, and open the hood of a parked car every week or two. If you find sticks or cactus pieces on the engine, don't start it. Call us first.",
    ],
  },
  "catalina-foothills-az/pest-and-termite/rodent-exclusion": {
    heading: "Pack Rat Control in the Catalina Foothills: What to Expect",
    paragraphs: [
      "On our first visit for pack rat control in the Catalina Foothills, a technician walks the property for nests, checks the house for openings and tells you which problem to fix first. Then we trap, remove, sanitize and seal. Call (520) 284-9930 to set up a free inspection.",
      "Large desert lots near Ventana Canyon, Sabino Canyon and Skyline Country Club are natural pack rat country, so the goal isn't to clear every nest in sight. The ones that matter are against the house, under a guest house or shed, in a pool equipment area or beside the driveway. Nests farther out in natural desert can often be left alone.",
      "Pack rats also bring company. University of Arizona entomologists list their nests as common breeding sites for kissing bugs, which can crawl indoors through cracks and bite. If you have found a kissing bug in a bedroom, ask us to look for a nest close to that wall.",
    ],
  },
  "apache-junction-az/pest-and-termite/scorpion-control": {
    heading: "What We See on Scorpion Calls in Apache Junction",
    paragraphs: [
      "Apache Junction is where our company is headquartered, on West Houston Avenue, so these are streets and desert edges our technicians drive every day. Scorpion pressure here follows the terrain: homes in the Superstition Foothills (85119) and Gold Canyon (85118) sit right against the Superstition Mountains, while properties along the Apache Trail (85120) are surrounded by rugged, undisturbed desert. Near Lost Dutchman State Park, rock piles, washes and block walls give bark scorpions daytime shelter just feet from the house. On these properties we start with a blacklight walk of the block wall, rock borders and garage door, because that is where entry points show up first.",
    ],
  },
  "san-tan-valley-az/pest-and-termite/scorpion-control": {
    heading: "What We See on Scorpion Calls in San Tan Valley",
    paragraphs: [
      "San Tan Valley is mostly newer construction built on former desert floor, and that changes the scorpion problem. In Circle Cross Ranch, building has displaced scorpion populations that now shelter in fresh block walls, landscape rock and utility boxes. Johnson Ranch (85143) backs onto desert washes that act as travel routes, and Pecan Creek (85140) borders open desert on the east side. Homes close to San Tan Mountain Regional Park and Goldmine Mountain see the most migration. On these homes we check weep holes, garage door seals and plumbing penetrations carefully, and we re-inspect the perimeter after monsoon storms.",
    ],
  },
  "mesa-az/pest-and-termite/mosquito-control": {
    heading: "What We See on Mosquito Calls in Mesa",
    paragraphs: [
      "Most Mesa mosquito calls start with water we can point to. In Dobson Ranch (85202), the lake and the mature landscaping around it keep shade and moisture close to backyards, and yards near Mesa Riverview and Red Mountain Park see the same pattern after summer storms. In East Mesa and Superstition Springs (85206, 85209), the spike follows monsoon rain, when pots, toys, pool covers and clogged yard drains hold water for days. On every visit we walk the yard for standing water first, show you what to dump or fix, then treat the shaded plants and walls where adult mosquitoes rest during the day.",
    ],
  },
  "chandler-az/pest-and-termite/rodent-exclusion": {
    heading: "What We See on Rodent Calls in Chandler",
    paragraphs: [
      "Rodent work in Chandler looks different from one side of the city to the other. In Andersen Springs (85224, 85226), near Chandler Fashion Center, mature trees and dense shrubs give roof rats cover and a path onto the roof, so we check roof vents, eaves and where branches touch the house. In Ocotillo (85248, 85249), the lakes and desert edge bring more rodent traffic into yards and garages. In Chandler Heights, on the semi-rural southern border, we also look at sheds, wood piles and block walls. Whatever the neighborhood, we remove the rodents first, then seal the gaps they used so they can't come back in.",
    ],
  },
  /* 2027-01-02 (site-task 171, GSC feed, 28 days to 2026-12-30, 0 clicks): "rodent control gilbert az" 104 imp at 20.8, "rodent control
     gilbert" 88 at 19.1, "rat exterminator gilbert" 27 at 15.7. AZ volume 170/mo (480 in Oct 2026) (DataForSEO).
     The page said "exclusion" but never answered "rodent control" or "rat exterminator". */
  "gilbert-az/pest-and-termite/rodent-exclusion": {
    heading: "Who Handles Rodent Control in Gilbert, AZ?",
    paragraphs: [
      "Bucksworth does. Our rodent control in Gilbert covers the whole job: a free inspection, trapping and removing the rats or mice, cleaning up the contaminated area, and sealing the openings. If you searched for a rat exterminator in Gilbert, this is the page you want. Call (480) 422-8388.",
      "In Gilbert, rodent pressure tends to follow water and trees. Val Vista Lakes (85234, 85295) is a lakefront community where water features draw rodents into yards, and Cooley Station's mature trees give roof rats a way onto the roof. Higley and Agritopia (85236, 85296) were farmland not long ago, and rodents that lived in the fields now live beside homes. At Power Ranch and Seville on the southeast edge, desert-side lots bring pack rats close to garages and block walls. Our technicians trap and remove first, then seal roof vents, garage door gaps and utility openings, which are common ways in.",
      "Not sure what you have? Scratching overhead at night points to roof rats. A pile of sticks and cactus near a wall or under a parked vehicle points to pack rats. Small droppings in a pantry or drawer usually mean mice. Before we arrive, pick up fallen citrus, bring pet food inside at night, and take a photo of any droppings instead of sweeping them, because dry sweeping can put germs in the air.",
    ],
  },
  "tucson-az/pest-and-termite/rodent-exclusion": {
    heading: "What We See on Rodent and Pack Rat Calls in Tucson",
    paragraphs: [
      "Tucson rodent calls split into two kinds. On the desert edge, in the Catalina Foothills (85718), Tanque Verde against the Rincon Mountains (85749) and Saddlebrooke to the north, pack rats are the main problem: they nest in brush and rock piles, then move into garages and engine bays. In older central neighborhoods like Sam Hughes (85716), Midtown (85711, 85712) and South Tucson, older construction leaves more gaps for roof rats and mice to get inside. We match the work to the house: removal and nest clean-out first, then sealing the openings we find, from garage door gaps to roof and utility penetrations.",
    ],
  },
  "phoenix-az/pest-and-termite/spider-prevention": {
    heading: "What We See on Spider Calls in Phoenix",
    paragraphs: [
      "Phoenix spider calls are mostly about black widows in the places people reach without looking: block walls, garages, patio furniture, meter boxes and the corners of covered patios. Desert-edge areas like Desert Ridge (85050, 85054), Deer Valley and the South Mountain foothills tend to have more insects around the house at night, and more insects means more spiders. In established neighborhoods such as Arcadia and Moon Valley, mature landscaping and citrus give spiders shelter close to the walls. We clear webs, treat cracks and crevices around the house and garage, and treat the perimeter to cut down the insects spiders feed on.",
    ],
  },
  "mesa-az/pest-and-termite/ant-control": {
    heading: "What We See on Ant Calls in Mesa",
    paragraphs: [
      "Ant problems in Mesa change with the setting. In Dobson Ranch (85202) and Alta Mesa (85204), mature landscaping and irrigated yards keep ant colonies close to the house, and trails show up along patios, kitchens and bathrooms. In Las Sendas, Red Mountain and Eastmark, where homes sit next to open desert, we see more harvester ant mounds in gravel yards and along sidewalks. Before we treat, our technicians identify the ant, because baits that work on one species can be ignored by another. Then we follow the trails back toward the nest and treat the colony, the trails and the entry points.",
    ],
  },
  /* 2027-01-02 (site-task 172, GSC feed, 28 days to 2026-12-30, 0 clicks): "wasp removal tucson" 48 imp at 12.6, "wasp nest removal
     tucson" 43 at 17.6, "tucson wasp removal" 33 at 14.4. AZ volume 50/mo (140 in Nov 2026) (DataForSEO).
     The page talked almost only about bees. */
  "tucson-az/pest-and-termite/bee-wasp-removal": {
    heading: "Need Wasp Removal in Tucson?",
    paragraphs: [
      "Yes, we do wasp removal in Tucson. A technician identifies what built the nest, treats and removes it, then treats the spot so wasps are less likely to rebuild there. Keep kids and pets away from it, and call (520) 284-9930 with the location and a photo if you can take one from a safe distance.",
      "Paper wasp nests are open and umbrella-shaped, and they usually hang under eaves, patio covers, playsets and grill lids. Yellowjackets often nest out of sight, in the ground or inside a wall, so you notice steady traffic at one hole instead of a nest. Don't plug that hole or pour anything into it. That can leave angry wasps looking for another way out, sometimes into the house.",
      "Bee and wasp calls in Tucson come from two kinds of homes. In older central neighborhoods like Sam Hughes (85716), Midtown (85711, 85712) and South Tucson, older construction has more gaps, so bees often move into wall voids, attics and eaves. On the desert edge, in Rita Ranch (85747), Tanque Verde (85749) and the Catalina Foothills (85718), we find hives in meter boxes, irrigation valve boxes, sheds and block walls, and paper wasp nests under patio covers. Bees in Arizona can be defensive, so don't spray or seal a hive yourself. We find where the bees go in, remove the hive or nest, and treat the spot so a new colony is less likely to move in.",
    ],
  },
  "apache-junction-az/pest-and-termite/bee-wasp-removal": {
    heading: "What We See on Bee and Wasp Calls in Apache Junction",
    paragraphs: [
      "Apache Junction sits against open desert, and that shapes our bee and wasp calls. Homes in the Superstition Foothills (85119) and along the Apache Trail (85120) have more sheds, outbuildings and block walls, and those are where we find most hives and wasp nests. Water draws bees in summer, so leaking hose bibs, pool edges and drip lines near the house are common trouble spots. Paper wasps build under eaves and patio covers. If you see bees going in and out of one opening, keep people and pets back and call us. We remove the hive or nest, treat the spot, and point out the openings that should be sealed so bees don't move back in.",
    ],
  },
  "tucson-az/pest-and-termite/mosquito-control": {
    heading: "What We See on Mosquito Calls in Tucson",
    paragraphs: [
      "Most Tucson mosquito calls come after monsoon storms, when water sits for days in places homeowners don't check. In Sam Hughes (85716) and Midtown (85711, 85712), shaded yards with older trees and irrigated beds keep mosquitoes close to patios. In Rita Ranch (85747), Tanque Verde (85749) and the Catalina Foothills (85718), we find standing water in plant saucers, pool covers, rain barrels, clogged yard drains and low spots in gravel. On every visit we walk the yard for water first and show you what to dump or fix, then treat the shaded plants and walls where adult mosquitoes rest during the day.",
    ],
  },
  "san-tan-valley-az/pest-and-termite/rodent-exclusion": {
    heading: "What We See on Rodent Calls in San Tan Valley",
    paragraphs: [
      "San Tan Valley is mostly newer homes built on former desert floor, so rodent calls usually start at the edge of the desert. In Johnson Ranch (85143), homes back onto desert washes that rodents use as travel routes. In Pecan Creek (85140) on the east side, and on lots near San Tan Mountain Regional Park and Goldmine Mountain, pack rats nest in brush and landscape rock, then move into garages and engine bays. On newer homes the gaps we find most are at garage door seals, utility and plumbing penetrations and roof vents. We trap and remove the rodents first, then seal the entry points so they can't get back in.",
    ],
  },
  "buckeye-az/pest-and-termite/termite-treatment": {
    heading: "What We See on Termite Calls in Buckeye",
    paragraphs: [
      "Much of Buckeye is newer construction pushing into raw desert, in communities like Verrado in the White Tank Mountain foothills (85396), Tartesso (85396), Sundance (85326) and Festival Ranch (85326). Subterranean termites already live in that soil, and on newer homes we often find mud tubes on the slab edge, along block walls and in the garage. If your builder hired Bucksworth for the pre-construction treatment, your home may already have warranty coverage, so check that before paying for a new treatment. We inspect the whole home first, then recommend a treatment for what we actually find, and every treatment includes a warranty and an annual re-inspection.",
    ],
  },
  /* 2026-11-27 (site-tasks 49-50): facts from neighborhoods.ts (Vail, Sahuarita) only. */
  "vail-az/pest-and-termite/bee-wasp-removal": {
    heading: "What We See on Bee and Wasp Calls in Vail",
    paragraphs: [
      "Vail sits on the southeast edge of the Tucson basin, against the Rincon Mountains, and our bee and wasp calls there follow the open desert. Newer homes in Del Lago border undeveloped land, so bees scouting for a hive site find block walls, meter boxes and irrigation valve boxes first. Larger, semi-rural lots around Rocking K Ranch and toward Colossal Cave Mountain Park have more sheds, outbuildings and stacked material, and that's where we find many hives and paper wasp nests. Water pulls bees in during the hot months, so dripping hose bibs and pool edges matter. If bees are flying in and out of one opening, keep people and pets back and call us. We remove the hive or nest, treat the spot and show you which openings to seal.",
    ],
  },
  "sahuarita-az/pest-and-termite/bee-wasp-removal": {
    heading: "What We See on Bee and Wasp Calls in Sahuarita",
    paragraphs: [
      "In Sahuarita, bee calls follow water. Rancho Sahuarita (85629) is built around Sahuarita Lake, parks and irrigated common areas, so bees and wasps have water close by all summer. On the desert edge in Quail Creek and on the newer south side in Las Campanas, we find hives in block walls, meter boxes, irrigation valve boxes and the roof eaves of newer homes, and paper wasp nests under patio covers and in garage corners. Bees in Arizona can be defensive, so don't spray, plug or knock down a hive yourself. We find where the bees go in, remove the hive or nest, treat the spot and point out the gaps to seal so a new swarm is less likely to move in.",
    ],
  },
  "sahuarita-az/pest-and-termite/rodent-exclusion": {
    heading: "What We See on Rodent Calls in Sahuarita",
    paragraphs: [
      "Sahuarita's newer neighborhoods sit next to open desert and farmland, and that's where most of our rodent calls start. Quail Creek borders open desert and agricultural land, and pack rats and roof rats move from brush, fields and landscape rock into garages, attics and engine bays. In Rancho Sahuarita (85629), mature landscaping and fruit trees near the lake and parks give rodents food and cover close to the house. On Las Campanas and other newer streets on the south side, the gaps we find most are at garage door seals, utility and plumbing penetrations and roof vents. We trap and remove the rodents first, then seal the entry points so they can't get back in.",
    ],
  },
  "sahuarita-az/pest-and-termite/spider-prevention": {
    heading: "What We See on Spider Calls in Sahuarita",
    paragraphs: [
      "Most spider calls in Sahuarita are black widows, and we find them in the same places on almost every home: block wall gaps, meter boxes, garage corners, patio furniture and the space under pool equipment. Rancho Sahuarita (85629) has irrigated yards and lake-side parks that keep insects, and the spiders that eat them, close to the house. In Quail Creek and Las Campanas, homes border open desert, so spiders and their prey move in from the edge, especially once nights cool down in fall. We treat the perimeter, eaves and wall voids, knock down webs and egg sacs we can reach, and show you the clutter and gaps that let spiders settle back in.",
    ],
  },
  /* 2026-11-28 (site-tasks 52-53): facts from neighborhoods.ts (Marana, Buckeye, Goodyear, Casa Grande, San Tan Valley)
     and services.ts only. No neighborhood-level ZIPs (fix-list 11-27 lesson: a ZIP pairing needs a source). */
  "marana-az/pest-and-termite/mosquito-control": {
    heading: "What We See on Mosquito Calls in Marana",
    paragraphs: [
      "In Marana, mosquito season follows the monsoon. Continental Ranch is a large master-planned community where homes border desert washes, and after a summer storm those washes, plus yard drains, pots and pool covers, can hold water for days. Gladden Farms sits on the western edge next to agricultural land, and irrigated fields and yards keep moisture close to homes. Up in Dove Mountain, in the Tortolita Mountain foothills, we check the same spots, plus planters and decorative water features. On every visit we walk the yard for standing water first, show you what to dump or fix, then treat the shaded plants and walls where adult mosquitoes rest during the day.",
    ],
  },
  "buckeye-az/pest-and-termite/bee-wasp-removal": {
    heading: "What We See on Bee and Wasp Calls in Buckeye",
    paragraphs: [
      "Buckeye keeps growing into raw desert, and bees go where they find shelter and water. In Verrado, in the White Tank Mountain foothills, and in Tartesso, where new streets push into open desert, we find hives in block wall gaps, meter boxes and the roof eaves of newer homes. In Sundance and Festival Ranch, paper wasps build under patio covers, in garage corners and behind light fixtures, and drip lines and pools give both of them water all summer. Bees in Arizona can be defensive, so don't spray, plug or knock down a hive yourself. We find where the bees go in, remove the hive or nest, treat the spot and point out the gaps to seal so a new swarm is less likely to move in.",
    ],
  },
  "buckeye-az/pest-and-termite/rodent-exclusion": {
    heading: "What We See on Rodent Calls in Buckeye",
    paragraphs: [
      "Most rodent calls in Buckeye start at the desert edge. Verrado sits in the White Tank Mountain foothills and Tartesso is expanding into raw desert, so pack rats nest in brush and landscape rock, then move into garages and engine bays. In Sundance, south of I-10, and in Festival Ranch on the eastern edge, newer construction keeps disturbing rodents that were already living on the land. On newer homes the gaps we find most are at garage door seals, utility and plumbing penetrations and roof vents. We trap and remove the rodents first, then seal the entry points so they can't get back in.",
    ],
  },
  "goodyear-az/pest-and-termite/bee-wasp-removal": {
    heading: "What We See on Bee and Wasp Calls in Goodyear",
    paragraphs: [
      "Goodyear bee calls split by neighborhood. In Estrella Mountain Ranch, backed against Estrella Mountain, and in Canyon Trails on the south side where new construction meets the desert, we find hives in block walls, meter boxes and irrigation valve boxes. Palm Valley is more established, and its mature palm trees and roof lines give bees and paper wasps plenty of places to build. In Pebble Creek, golf courses and lakes keep water close all summer. Bees in Arizona can be defensive, so don't spray, plug or knock down a hive yourself. We find where the bees go in, remove the hive or nest, treat the spot and point out the gaps to seal so a new swarm is less likely to move in.",
    ],
  },
  "casa-grande-az/pest-and-termite/termite-treatment": {
    heading: "What We See on Termite Calls in Casa Grande",
    paragraphs: [
      "Termite calls in Casa Grande look different across town. In Downtown Casa Grande, the historic core, older buildings have had decades of exposure, so we look closely at wood near the ground, door frames and any spot where soil touches the structure. In Coyote Ranch on the east side and in Mission Royale, on homes built on slab, we find subterranean termite mud tubes running up the slab edge, along block walls and in the garage. If your builder hired Bucksworth for the pre-construction treatment, your home may already have warranty coverage, so check that first. We inspect the whole home, then recommend a treatment for what we actually find, and every treatment includes a warranty and an annual re-inspection.",
    ],
  },
  "san-tan-valley-az/pest-and-termite/bee-wasp-removal": {
    heading: "What We See on Bee and Wasp Calls in San Tan Valley",
    paragraphs: [
      "San Tan Valley is mostly newer homes built on former desert floor, and bees move in wherever they find a dry cavity and water nearby. In Johnson Ranch and Circle Cross Ranch, we find hives in block wall gaps, meter boxes and the roof eaves of newer homes. In Pecan Creek on the east side, and on lots near San Tan Mountain Regional Park and Goldmine Mountain, swarms come in from the open desert in spring, and paper wasps build under patio covers and in garage corners all summer. Bees in Arizona can be defensive, so don't spray, plug or knock down a hive yourself. We find where the bees go in, remove the hive or nest, treat the spot and point out the gaps to seal so a new swarm is less likely to move in.",
    ],
  },
  /* 2026-11-29 (site-tasks 55-56): city sections for Scottsdale roach, Peoria rodent exclusion, Buckeye lawn fertilization
     and Green Valley pre-emergent (GSC striking-distance 2026-11-08). Neighborhood names from neighborhoods.ts, no
     neighborhood-level ZIPs. */
  "scottsdale-az/pest-and-termite/roach-elimination": {
    heading: "What We See on Roach Calls in Scottsdale",
    paragraphs: [
      "Scottsdale roach calls split by the age of the house. In Old Town Scottsdale, older construction and older drain and sewer lines give American roaches an easy way up through floor drains, laundry rooms and garages, especially on hot summer nights. Around McCormick Ranch and Gainey Ranch, mature trees, lakes and heavy landscaping keep mulch and irrigated beds damp, so we find roaches sheltering in planters and block-wall gaps right next to the house. German roaches are a different problem: they ride in on boxes, appliances and secondhand furniture and live in kitchens and bathrooms, in any neighborhood. We figure out which roach you have first, because the treatment and the fixes are not the same.",
    ],
  },
  "peoria-az/pest-and-termite/rodent-exclusion": {
    heading: "What We See on Rodent Calls in Peoria",
    paragraphs: [
      "Peoria rodent calls come from two kinds of neighborhoods. In Old Town Peoria, older homes have more gaps around roof lines, vents and utility lines, and roof rats use citrus trees and overgrown vines to reach them. In North Peoria, in Vistancia, Westwing Mountain and the Lake Pleasant Heights area, homes sit next to open desert, and pack rats move into block walls, landscape rock and parked cars. Terramar's mature landscaping in central Peoria gives rodents cover close to the house. On every exclusion job we find how they get in, remove the rodents, then seal the gaps with materials they can't chew through, so the problem doesn't come back next season.",
    ],
  },
  "buckeye-az/weed-and-lawn-care/lawn-fertilization": {
    heading: "What We See on Lawn Calls in Buckeye",
    paragraphs: [
      "Most Buckeye lawns are Bermuda grass on newer lots in Verrado, Sundance, Tartesso and Festival Ranch, and many of those yards sit on soil that was raw desert a few years ago. That soil holds little organic matter, so a new lawn needs regular feeding to fill in. Bermuda grows hardest in the heat and goes dormant and brown when winter nights turn cold, so we time fertilizer to active growth instead of the calendar, and we adjust when a yard is overseeded with winter ryegrass. Before we feed a lawn, we look at watering, mowing height and any weeds, because fertilizer on a weedy or underwatered lawn feeds the problem too.",
    ],
  },
  "green-valley-az/weed-and-lawn-care/pre-emergent-weed-control": {
    heading: "What We See on Weed Calls in Green Valley",
    paragraphs: [
      "Most Green Valley yards are gravel and desert landscaping, not lawns, from the established neighborhoods around the Green Valley Recreation centers to the semi-rural lots in Desert Hills and the Continental area. Weeds there come in two waves: one after the summer monsoon rains and one after winter rains. Pre-emergent works by stopping seeds as they sprout, so timing matters more than anything. It has to be down and watered in before each wave of rain, or the weeds are already up. We apply it across gravel beds, along walls and in the edges where weeds start, and we spot-treat anything that already came up.",
    ],
  },
  /* 2026-11-30 (site-tasks 57-59): city sections on the highest-impression striking-distance sub-service pages that had
     city meta but no local section (GSC striking-distance 2026-11-08): Phoenix gravel weed (778 imp, pos 20.4), Queen Creek
     weed & feed (721, 15.9), Marana pre-emergent (588, 18.1), Vail termite (660, 18.1), Green Valley rodent exclusion (586,
     13.3), Anthem scorpion (535, 18.0), Gilbert mosquito (529, 15.7). Names from neighborhoods.ts only, each checked to sit
     in that city (fix-list 11-29 Bella Via lesson); Encanterra and Civano left out; no neighborhood-level ZIPs. */
  "phoenix-az/weed-and-lawn-care/gravel-rock-yard-maintenance": {
    heading: "What We See on Gravel Yard Weed Calls in Phoenix",
    paragraphs: [
      "Phoenix rock yards get weeds from two directions. In North Phoenix and along the South Mountain desert edge, seed blows and washes in from open desert after every rain, so a clean yard can be green again within weeks of a monsoon storm. In older neighborhoods like Arcadia, Encanto-Palmcroft and Maryvale, the gravel is often thin, the landscape fabric has broken down, and Bermuda grass runs in from lawns and alleys. We put pre-emergent down before the winter and monsoon rains to stop new seeds, spray what is already up, and treat driveways, walkways and wall lines where weeds start first.",
    ],
  },
  "queen-creek-az/weed-and-lawn-care/weed-and-feed-program": {
    heading: "What We See on Weed and Feed Calls in Queen Creek",
    paragraphs: [
      "A lot of Queen Creek was farmland not long ago, and you can still see it in the yards. Around Hastings Farms, Sossaman Estates and the farms near Schnepf Farms, larger lots and horse properties mean more open ground, more irrigation and more weed seed blowing in from fields and the Queen Creek Wash. Most of the lawns we treat are Bermuda grass that gets overseeded with winter ryegrass. Our weed and feed program follows the year: pre-emergent in fall and late winter, spot treatments when weeds break through, and fertilizer and micronutrients timed to when the grass is actually growing.",
    ],
  },
  "marana-az/weed-and-lawn-care/pre-emergent-weed-control": {
    heading: "What We See on Weed Calls in Marana",
    paragraphs: [
      "Marana yards sit next to a lot of open ground. Continental Ranch borders desert washes, Gladden Farms is on the western edge near agricultural land, and Dove Mountain climbs into the Tortolita Mountain foothills. All three get weed seed carried in by wind and runoff, and most yards are gravel and desert landscaping where weeds root easily between rocks. Pre-emergent only works if it is in the soil before the seeds sprout, so we apply it in early fall and late winter, ahead of the rains that set off each new flush, and spot-treat anything that is already up.",
    ],
  },
  "vail-az/pest-and-termite/termite-treatment": {
    heading: "What We See on Termite Calls in Vail",
    paragraphs: [
      "Much of Vail is newer construction on former desert, and subterranean termites were in that soil before the houses were. In Del Lago and the newer subdivisions southeast of Tucson, we find mud tubes on slab edges, block walls and garage stem walls, often after monsoon rain softens the soil. In Rocking K Ranch and other semi-rural lots near Saguaro National Park East and the Rincon Mountains, wood piles, sheds, fence posts and landscaping against the house give termites more to work with. We inspect the whole property first, then recommend a treatment for what we find, and every treatment includes a warranty and an annual re-inspection.",
    ],
  },
  "green-valley-az/pest-and-termite/rodent-exclusion": {
    heading: "What We See on Rodent Calls in Green Valley",
    paragraphs: [
      "Pack rats drive most rodent calls in Green Valley. Around the Green Valley Recreation neighborhoods, established desert landscaping, prickly pear and golf course edges give them food and cover right next to homes. In Desert Hills and the Continental area toward Tubac, semi-rural lots back onto open desert, and we often find nests in sheds, under parked cars and in engine compartments. Homes below Madera Canyon and the Santa Rita Mountains see steady traffic coming in from the foothills. We trap and remove first, then seal garage door gaps, roof vents and utility openings, closing gaps as small as a quarter so they can't get back in.",
    ],
  },
  "anthem-az/pest-and-termite/scorpion-control": {
    heading: "What We See on Scorpion Calls in Anthem",
    paragraphs: [
      "Anthem was built right into the Sonoran Desert, and bark scorpions came with it. Homes in Anthem Parkside sit along parks and trails that connect straight to open desert, Anthem Country Club backs onto desert-edge golf terrain, and lots near Daisy Mountain see the most migration in late spring and after monsoon storms. On Anthem homes we usually find scorpions coming in under garage doors, through weep holes in block walls and around plumbing and utility penetrations. We start with a blacklight inspection of the walls, rock borders and garage, seal the gaps we find, then treat the perimeter.",
    ],
  },
  "gilbert-az/pest-and-termite/mosquito-control": {
    heading: "What We See on Mosquito Calls in Gilbert",
    paragraphs: [
      "Gilbert has more standing water than most people realize. Val Vista Lakes is built around water, the Riparian Preserve's ponds sit in the middle of town, and in Agritopia and Higley, former farmland where irrigated gardens and lawns keep yards damp. After monsoon storms, mosquitoes also breed in yard drains, plant saucers, pool covers and anything else that holds water for a week. On every visit we walk the yard for breeding spots first, treat standing water we can't remove with larvicide, then apply a barrier spray to the shaded plants and walls where adult mosquitoes rest during the day.",
    ],
  },
  /* 2026-12-01 (site-tasks 60-61): the last two striking-distance pest/weed sub-service pages with city meta but no local
     section (GSC striking-distance 2026-11-08): Phoenix overseeding (436 imp, pos 12.5) and Tucson spider prevention (320
     imp, pos 13.9). Names from neighborhoods.ts, each inside that city; facts from services.ts; no ZIPs, no prices. */
  "phoenix-az/weed-and-lawn-care/overseeding": {
    heading: "What We See on Overseeding Calls in Phoenix",
    paragraphs: [
      "Most Phoenix lawns we overseed are Bermuda grass in established neighborhoods like Arcadia, Moon Valley and the Biltmore area, where mature trees and grass yards are still common. Bermuda goes dormant and turns brown once winter nights cool off, so a ryegrass overseed is what keeps the yard green through March. Timing decides how well it takes: we seed in the first part of October, after the Bermuda has been scalped short, so the ryegrass reaches the soil and sprouts while the days are still warm. Shady spots under big trees and yards with uneven sprinkler coverage come in patchy, so we check the watering before we seed and leave you a watering schedule for even germination.",
    ],
  },
  "tucson-az/pest-and-termite/spider-prevention": {
    heading: "What We See on Spider Calls in Tucson",
    paragraphs: [
      "Black widows are the spider most Tucson homeowners call us about, and we find them in the same places across town: block walls, meter boxes, pool equipment, garage corners and patio furniture. In Sam Hughes and Midtown, older homes and mature landscaping leave more cracks and clutter where webs go unnoticed. In Rita Ranch and Tanque Verde, homes sit next to open desert, and porch lights pull in the insects spiders feed on, so webs build up along eaves and entryways. We remove webs and egg sacs, treat cracks and crevices and the perimeter, and point out the lighting and clutter that keep feeding them.",
    ],
  },
  /* 2026-12-30 (site-tasks 156 to 158, live GSC feed 28 days to 2026-12-27, 0 clicks): Tucson bed bug "bed bug services" 1,228 imp
     at 27.4 and "bed bug exterminator(s) in tucson, az" 336; Surprise bed bug "bed bug services" 1,131 at 18.0 and "bed bug treatment
     near me" 420 at 23.7; Phoenix rodent "rat control phoenix" 119 at 30.1 and "rodent inspection" 71 at 14.2. Facts from services.ts,
     neighborhoods.ts, UC IPM (bed bugs, rats) and A.R.S. 33-1319. Do not copy to a city without its own queries. */
  "tucson-az/pest-and-termite/bed-bug-treatment": {
    heading: "Need a Bed Bug Exterminator in Tucson?",
    paragraphs: [
      "Bucksworth is a licensed bed bug exterminator for Tucson houses, apartments and rentals, from Sam Hughes and Midtown to Rita Ranch. A technician inspects first to confirm it is bed bugs, treats with heat and targeted products, then comes back to re-inspect. Call (520) 284-9930 for a free inspection.",
      "Before we arrive, look within about 6 feet of where you sleep: mattress seams, box spring joints, the bed frame, the headboard and baseboards. Dark spots and light brown shed skins count as signs even if you never see a live bug. Leave store-bought foggers on the shelf. University of California pest guides say they don't work on bed bugs. Try not to carry bedding or furniture into other rooms, because that can spread the problem.",
      "If you rent an apartment, tell your landlord in writing as soon as you know. Arizona law (A.R.S. 33-1319) requires tenants to give written or electronic notice, and it bars landlords from leasing a unit they know has a current infestation. That section does not cover single-family rentals. This is general information, not legal advice.",
    ],
  },
  "surprise-az/pest-and-termite/bed-bug-treatment": {
    heading: "What Do Bed Bug Services in Surprise Include?",
    paragraphs: [
      "Our bed bug services in Surprise include a free inspection, heat and targeted treatment for eggs, nymphs and adults, and follow-up visits to check that they are gone. We treat mattresses, furniture, baseboards and wall voids. Call (480) 422-8388 to book a bed bug exterminator anywhere from Sun City Grand to Asante.",
      "Heat and targeted products do different jobs. Heat reaches bugs and eggs in items that are hard to spray, such as bedding and upholstered furniture. Targeted products go into cracks, baseboards and wall voids, where bed bugs hide between meals. The inspection tells us which rooms need which.",
      "You can help before the visit. Wash bedding and clothes in hot water, dry them on the hottest setting the fabric allows, and vacuum along mattress seams and baseboards. If you just got home from a trip or had guests stay over, check the luggage and the guest bed too. Bed bugs usually arrive in luggage, clothing or used furniture, not because a home is dirty.",
    ],
  },
  "phoenix-az/pest-and-termite/rodent-exclusion": {
    heading: "Need a Rat Exterminator in Phoenix?",
    paragraphs: [
      "Bucksworth is a licensed rat exterminator and rodent control company serving all of Phoenix. We inspect the house, trap and remove the rats or mice, clean up contaminated areas, then seal the gaps they used. Call (480) 422-8388 for a free rodent inspection.",
      "Which rodent you have changes the plan. Roof rats climb, so in Arcadia, Moon Valley and other areas with citrus and mature trees we look up: roof vents, eaves, attic spaces and branches that touch the house. Pack rats are more common at the desert edge in North Phoenix, where they nest in brush and get into garages and engine bays. Mice can use gaps too small for most people to notice, usually around pipes and garage door seals.",
      "Removal without exclusion rarely lasts, because the next rodent finds the same opening. A rodent inspection should end with a list of entry points, not just a count of traps. While you wait for us, pick up fallen fruit, bring pet food inside at night and trim branches back from the roof.",
    ],
  },
  /* 2026-12-29 (site-tasks 152 + 153, GSC 90 days to 2026-12-26): both pages rank for "exterminator" searches but never used the
     word. Tucson roach: "german cockroach exterminator near me" 1,287 imp at 6.5, "exterminator for roaches" 340 at 15.7.
     Phoenix bee/wasp: "bee exterminator near me" 1,245 at 16.7, "bee exterminator" 924 at 18.2, "wasp control near me" 612 at 19.7.
     Facts from services.ts and neighborhoods.ts. Do not copy to a city without its own queries. */
  "tucson-az/pest-and-termite/roach-elimination": {
    heading: "Need a Roach Exterminator in Tucson?",
    paragraphs: [
      "Bucksworth is a licensed roach exterminator serving Tucson from Midtown and Sam Hughes to Rita Ranch and Tanque Verde. A technician first works out which roach you have, because German roaches breed inside the kitchen while American (sewer) roaches come in from outside. Call (520) 284-9930 for a free inspection.",
      "German cockroaches are small, tan and usually found near the stove, fridge, dishwasher or bathroom sink. We treat them with gel baits and growth regulators placed in the cracks where they hide, then follow up, because young roaches can hatch after the first visit. Skip store-bought foggers before we arrive. They can scatter roaches into other rooms.",
      "American roaches are large and reddish brown. They tend to show up around drains, garages and doors, so cockroach control for them centers on entry points and a residual treatment outside. Older homes in central Tucson often have more gaps around pipes, and we point those out so they can be sealed.",
    ],
  },
  "phoenix-az/pest-and-termite/bee-wasp-removal": {
    heading: "Need a Bee or Wasp Exterminator in Phoenix?",
    paragraphs: [
      "Bucksworth is a licensed bee and wasp exterminator serving all of Phoenix. We remove hives and nests from walls, eaves, trees and other structures, and we relocate honey bees when possible. Keep people and pets well away from the nest, don't spray it, and call (480) 422-8388.",
      "For bees, tell us where they are going in and how long you have seen them. A cluster hanging on a branch may be a swarm that is resting, while steady traffic in and out of one hole usually means a hive in the wall. Africanized honey bees live in Arizona and can defend a hive in large numbers, so don't plug the opening or knock on the wall.",
      "For wasps, look under patio covers and eaves, where paper wasps build open, umbrella-shaped nests. Wasp control means treating and removing the nest, then treating the spot so they are less likely to rebuild there. In Arcadia, Moon Valley and other neighborhoods with mature trees, check branches near doors and play areas too.",
    ],
  },
};

export function getLocalNote(
  citySlug: string,
  serviceSlug: string,
  subserviceSlug: string
): ContentBlock | undefined {
  return NOTES[`${citySlug}/${serviceSlug}/${subserviceSlug}`];
}
