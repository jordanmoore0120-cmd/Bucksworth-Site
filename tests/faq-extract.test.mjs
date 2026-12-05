// Regression test for fix-list 2026-12-04: FAQPage answers must be complete, readable and
// limited to the post's FAQ section. Run: node tests/faq-extract.test.mjs
import assert from "node:assert/strict";
import fs from "node:fs";
import { extractFaqPairs } from "../src/lib/blog.ts";

const sample = `
<h2>When Does It Grow?</h2>
<h3>How Many Arizona Searches Does It Get?</h3>
<p>Monthly searches:</p><table><tr><td>September 2026</td><td>30</td></tr><tr><td>October 2026</td><td>20</td></tr></table>
<h2>Frequently Asked Questions About Filaree</h2>
<h3>Is filaree a broadleaf weed?</h3>
<p>${"Yes. Filaree is a winter annual broadleaf weed &amp; it grows in rock yards. ".repeat(10)}</p>
<p>Second paragraph.</p>
<h3>Can I pull it by hand?</h3>
<ul><li>Pull it young.</li><li>Get the taproot.</li></ul>
<p>Bag the seed heads.</p>
`;
const pairs = extractFaqPairs(sample);
assert.equal(pairs.length, 1, "body table H3 and non-<p> answers are not FAQ items");
assert.equal(pairs[0].question, "Is filaree a broadleaf weed?");
assert.ok(pairs[0].answer.length > 500, "answers are not cut at 500 characters");
assert.ok(pairs[0].answer.endsWith("Second paragraph."), "answer is complete");
assert.ok(pairs[0].answer.includes("weed & it"), "entities decoded");
assert.ok(!/\d{4}\d/.test(pairs[0].answer));

// Live posts named in the fix-list: every answer complete (ends in punctuation), no table digits run together.
const slugs = [
  "what-is-filaree-what-casa-grande-homeowners-should-know-about-storksbill-in-winter-rock-yards",
  "what-is-london-rocket-what-chandler-homeowners-should-know-about-winter-mustard-weeds",
  "what-is-chickweed-what-gilbert-homeowners-should-know-about-this-winter-lawn-weed",
  "what-is-prickly-lettuce-what-san-tan-valley-homeowners-should-know-about-this-winter-weed-and-sowthistle",
];
const posts = new Map();
for (const f of fs.readdirSync("content/blog").filter((f) => /^data-.*\.json$/.test(f))) {
  const d = JSON.parse(fs.readFileSync(`content/blog/${f}`, "utf8"));
  for (const p of Array.isArray(d) ? d : Object.values(d)) posts.set(p.slug, p);
}
for (const slug of slugs) {
  const p = posts.get(slug);
  assert.ok(p, `post ${slug} exists`);
  const got = extractFaqPairs(p.content);
  assert.equal(got.length, 6, `${slug}: exactly the 6 visible FAQ items (got ${got.length})`);
  for (const { question, answer } of got) {
    assert.match(answer, /[.!?)"”]$/, `${slug}: complete answer for "${question}"`);
  }
}
console.log("faq-extract: PASS");
