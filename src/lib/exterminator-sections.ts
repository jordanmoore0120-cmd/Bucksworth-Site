/**
 * "Exterminator" answer block for pest hubs where Search Console shows real demand for that word
 * and the page never used it (site-task 147, GSC 2026-09-27 to 2026-12-26):
 *   Phoenix: "exterminator" 7,211 imp at 28.3, "exterminator company near me" 636 at 17.3, "exterminator phoenix az" 337 at 33.7
 *   Mesa: "exterminator mesa az" 237 at 30.8, "ant exterminator near me" 615 at 14.6, "bark scorpion exterminator mesa" 187 at 12.9
 *   Paradise Valley (site-task 163, GSC feed 28 days to 2026-12-28, 1,107 imp / 0 clicks): "exterminator paradise valley az" 50 imp
 *   at 15.1, "termite treatment paradise valley az" 75 at 9.8, "termite control paradise valley" 61 at 9.0, "ant control" 40 at 14.1
 * Treatment facts come from src/lib/services.ts, local facts from src/lib/neighborhoods.ts.
 * Do not roll this out to every city: add a city only when its hub has its own exterminator queries.
 */
export interface ExterminatorSection {
  answer: string;
  rows: { sub: string; label: string; does: string }[];
  difference: string;
}

export const EXTERMINATOR_SECTIONS: Record<string, ExterminatorSection> = {
  "phoenix-az": {
    answer:
      "Bucksworth is a licensed exterminator serving all of Phoenix for roaches, wasps, bees, rats, termites, bed bugs and scorpions. A technician identifies the pest, treats the places it lives and breeds, and shows you how it is getting in.",
    rows: [
      { sub: "roach-elimination", label: "Roach exterminator in Phoenix", does: "Gel baits, growth regulators and residual sprays: German roaches in kitchens and bathrooms, sewer roaches where they enter" },
      { sub: "bee-wasp-removal", label: "Wasp and bee exterminator in Phoenix", does: "Removes nests and hives from eaves, walls, trees and structures, and relocates honey bees when possible" },
      { sub: "rodent-exclusion", label: "Rat exterminator in Phoenix", does: "Trapping and removal, sanitizing, then sealing entry points. Citrus and tree cover in Arcadia attract roof rats" },
      { sub: "termite-treatment", label: "Termite exterminator in Phoenix", does: "Inspection for mud tubes and damaged wood, then Sentricon bait stations or a Termidor liquid barrier" },
      { sub: "bed-bug-treatment", label: "Bed bug exterminator in Phoenix", does: "Heat and targeted treatments for eggs, nymphs and adults, with follow-up inspections" },
      { sub: "scorpion-control", label: "Scorpion exterminator in Phoenix", does: "Blacklight inspection, treatment of hiding spots and perimeter sealing" },
    ],
    difference:
      "Most people use the two words for the same service. The difference is what happens after the first visit: an exterminator gets rid of the pests you have now, while pest control also seals entry points and keeps up regular treatments so they don't come back. We do both in Phoenix.",
  },
  "mesa-az": {
    answer:
      "Yes, Bucksworth is a licensed exterminator for Mesa homes. We treat bark scorpions, ants, bed bugs, roaches, rats and termites from Dobson Ranch to Las Sendas, and our office is next door in Apache Junction.",
    rows: [
      { sub: "scorpion-control", label: "Bark scorpion exterminator in Mesa", does: "Blacklight inspection, treatment of block walls and other hiding spots, and perimeter sealing" },
      { sub: "ant-control", label: "Ant exterminator in Mesa", does: "Identifies the species first, then uses granular baits and perimeter treatment aimed at the colony" },
      { sub: "bed-bug-treatment", label: "Bed bug exterminator in Mesa", does: "Treats mattresses, furniture, baseboards and wall voids, then comes back to re-inspect" },
      { sub: "roach-elimination", label: "Roach exterminator in Mesa", does: "Baits and growth regulators that break the breeding cycle, plus treatment where sewer roaches get in" },
      { sub: "rodent-exclusion", label: "Rat and mouse exterminator in Mesa", does: "Traps and removes rodents, cleans up contaminated areas and closes gaps as small as a quarter" },
      { sub: "termite-treatment", label: "Termite exterminator in Mesa", does: "Checks for mud tubes and hollow wood, then treats with bait stations or a liquid barrier" },
    ],
    difference:
      "In everyday use, yes. If you want one problem gone, such as an ant trail or a wasp nest, ask for a one-time treatment. If scorpions or roaches keep returning, ongoing pest control works better because it treats the outside of the home on a schedule and keeps entry points closed.",
  },
  "paradise-valley-az": {
    answer:
      "Yes, Bucksworth is a licensed exterminator for Paradise Valley homes in 85253. We treat termites, bark scorpions, ants, roof rats, spiders and roaches in main houses, casitas, garages and pool areas, from Mummy Mountain to Paradise Valley Ranchos.",
    rows: [
      { sub: "termite-treatment", label: "Termite treatment in Paradise Valley", does: "Inspection for mud tubes and damaged wood, then Sentricon bait stations or a Termidor liquid barrier. Ask us to check the casita and detached garage too" },
      { sub: "rodent-exclusion", label: "Roof rat removal in Paradise Valley", does: "Trapping and removal, cleanup, then sealing entry points. Citrus groves in Paradise Valley Ranchos give roof rats food and cover" },
      { sub: "scorpion-control", label: "Scorpion exterminator in Paradise Valley", does: "Blacklight inspection of walls and landscape rock, treatment of hiding spots and perimeter sealing" },
      { sub: "ant-control", label: "Ant control in Paradise Valley", does: "Identifies the species first, then uses baits and perimeter treatment aimed at the colony" },
      { sub: "spider-prevention", label: "Spider control in Paradise Valley", does: "Removes webs and egg sacs, then treats cracks, eaves and the perimeter" },
      { sub: "roach-elimination", label: "Roach exterminator in Paradise Valley", does: "Baits, growth regulators and treatment where sewer roaches come in" },
    ],
    difference:
      "The terms overlap. People often say exterminator when they want one problem gone, such as rats in the attic, and pest control when they want regular visits. On a large Paradise Valley lot, regular visits help because hillside, citrus and long block walls keep sending new pests toward the house. We do both.",
  },
};
