/* ── Static Blog Data Reader ──────────────────────────────────── */
/* Reads blog content from local JSON files instead of WordPress API. */

import fs from "fs";
import path from "path";

export interface BlogPost {
  id: number;
  slug: string;
  title: string;
  content: string;
  excerpt: string;
  date: string;
  modified: string;
  categories: string[];
  categorySlugs: string[];
  tags: string[];
  featuredMedia: number;
}

export interface BlogCategory {
  name: string;
  slug: string;
  count: number;
}

export interface BlogIndex {
  slug: string;
  title: string;
  date: string;
  modified: string;
  excerpt: string;
  categories: string[];
  categorySlugs: string[];
  canonicalTarget?: string;
  relatedSlugs?: string[];
}

/* ── Cache (loaded once per build / serverless cold start) ── */
let _index: BlogIndex[] | null = null;
let _data: Record<string, BlogPost> | null = null;
let _categories: BlogCategory[] | null = null;

function getContentDir(): string {
  return path.join(process.cwd(), "content", "blog");
}

function loadIndex(): BlogIndex[] {
  if (_index) return _index;
  const raw = fs.readFileSync(path.join(getContentDir(), "index.json"), "utf-8");
  _index = JSON.parse(raw);
  return _index!;
}

function loadData(): Record<string, BlogPost> {
  if (_data) return _data;
  const dir = getContentDir();
  _data = {};

  // Load all data-*.json split files (monthly chunks + legacy)
  const files = fs.readdirSync(dir).filter(
    (f) => f.startsWith("data-") && f.endsWith(".json")
  );
  for (const file of files) {
    const raw = fs.readFileSync(path.join(dir, file), "utf-8");
    const chunk: Record<string, BlogPost> = JSON.parse(raw);
    Object.assign(_data, chunk);
  }

  // Fallback: monolithic data.json (pre-split)
  const mono = path.join(dir, "data.json");
  if (files.length === 0 && fs.existsSync(mono)) {
    const raw = fs.readFileSync(mono, "utf-8");
    _data = JSON.parse(raw);
  }

  return _data!;
}

function loadCategories(): BlogCategory[] {
  if (_categories) return _categories;
  const raw = fs.readFileSync(path.join(getContentDir(), "categories.json"), "utf-8");
  _categories = JSON.parse(raw);
  return _categories!;
}

/**
 * Fetch paginated posts. Matches the old WP API interface.
 */
export function getPosts(
  page = 1,
  perPage = 12,
  categorySlug?: string
): { posts: BlogIndex[]; total: number; totalPages: number } {
  let all = loadIndex();

  if (categorySlug) {
    all = all.filter((p) => p.categorySlugs.includes(categorySlug));
  }

  // Sort newest-first so the blog listing always shows latest posts on page 1
  all = [...all].sort((a, b) => b.date.localeCompare(a.date));

  const total = all.length;
  const totalPages = Math.ceil(total / perPage);
  const start = (page - 1) * perPage;
  const posts = all.slice(start, start + perPage);

  return { posts, total, totalPages };
}

/* ─────────────────────────────────────────────────────────────
   Phone-number guard.

   Blog copy was authored with several phone numbers that are DEAD LINES
   (confirmed by Jordan, Aug 3 2026): (480) 485-9790, (602) 962-2879,
   (480) 396-8881, (480) 485-9625, (480) 485-7078. 19 published posts told
   readers to call a disconnected number.

   Rather than patch 48MB of generated JSON once, every post is normalized on
   read, so any future post the blog engine emits with a stale number is
   corrected too. (877) 860-6020 is deliberately preserved — it's the real
   Southwest Gas emergency line, correctly attributed in gas-line posts.
   ───────────────────────────────────────────────────────────── */
const PHX_PHONE = "(480) 422-8388";
const TUC_PHONE = "(520) 284-9930";
const DEAD_PHONES_DIGITS = [
  "4804859790",
  "6029622879",
  "4803968881",
  "4804859625",
  "4804857078",
];
/* Matches every way a number can appear: (480) 396-8881, 480-396-8881,
   480.396.8881, 480 396 8881, and the bare digits inside tel: hrefs.
   The digits-only form is what mobile taps actually dial, so it must be
   rewritten too — display text alone is not enough. */
const DEAD_PHONE_PATTERNS = DEAD_PHONES_DIGITS.map((d) => ({
  digits: d,
  re: new RegExp(
    `\\(?${d.slice(0, 3)}\\)?[-.\\s]?${d.slice(3, 6)}[-.\\s]?${d.slice(6)}`,
    "g",
  ),
}));
const TUCSON_CITIES = [
  "tucson", "oro valley", "marana", "sahuarita", "vail",
  "catalina foothills", "green valley", "corona de tucson",
];

function correctPhones(post: BlogPost): BlogPost {
  const haystack = `${post.title ?? ""} ${post.content ?? ""} ${post.excerpt ?? ""}`;
  const haystackDigits = haystack.replace(/\D/g, "");
  if (!DEAD_PHONES_DIGITS.some((d) => haystackDigits.includes(d))) return post;

  const lower = `${post.slug ?? ""} ${post.title ?? ""}`.toLowerCase();
  const correct = TUCSON_CITIES.some((c) => lower.includes(c)) ? TUC_PHONE : PHX_PHONE;
  const correctDigits = correct.replace(/\D/g, "");

  const fix = (v?: string) => {
    if (v === undefined) return v;
    let out = v;
    for (const { re } of DEAD_PHONE_PATTERNS) {
      out = out.replace(re, (match) =>
        // A match with no separators is a dialable string (tel: href) — keep it dialable.
        /^\d+$/.test(match) ? correctDigits : correct,
      );
    }
    return out;
  };

  return {
    ...post,
    title: fix(post.title) as string,
    content: fix(post.content) as string,
    excerpt: fix(post.excerpt) as string,
  };
}

/** Fetch a single post by slug */
export function getPostBySlug(slug: string): BlogPost | null {
  const data = loadData();
  const post = data[slug];
  return post ? correctPhones(post) : null;
}

/** Fetch all categories */
export function getCategories(): BlogCategory[] {
  return loadCategories();
}

/** Get all post slugs (for static generation / sitemap) */
export function getAllPostSlugs(): string[] {
  return loadIndex().map((p) => p.slug);
}

/** Get all posts metadata (for sitemap) — excludes noindexed posts with canonical targets */
export function getAllPostsMeta(): { slug: string; modified: string }[] {
  return loadIndex()
    .filter((p) => !p.canonicalTarget)
    .map((p) => ({ slug: p.slug, modified: p.modified }));
}

/** Get canonical target for a blog post (if it should point to a service page) */
export function getCanonicalTarget(slug: string): string | null {
  const idx = loadIndex();
  const item = idx.find((p) => p.slug === slug);
  return item?.canonicalTarget || null;
}

/* ── Pruned posts ──────────────────────────────────────────────
   Posts that were permanent duplicates (never going to be indexed
   under the one-indexable-post-per-money-page rule) had their
   content removed outright rather than left as dead noindexed
   weight. This map sends any inbound link or crawl of the old URL
   straight to the real page with a permanent redirect instead of
   a 404. */
let _prunedRedirects: Record<string, string> | null = null;

function loadPrunedRedirects(): Record<string, string> {
  if (_prunedRedirects) return _prunedRedirects;
  const file = path.join(getContentDir(), "pruned-redirects.json");
  _prunedRedirects = fs.existsSync(file)
    ? JSON.parse(fs.readFileSync(file, "utf-8"))
    : {};
  return _prunedRedirects!;
}

/** Get the redirect target for a pruned (deleted) post slug, if any. */
export function getPrunedRedirect(slug: string): string | null {
  return loadPrunedRedirects()[slug] || null;
}

const RELATED_STOPWORDS = new Set([
  "the", "and", "for", "your", "you", "our", "with", "what", "why", "how",
  "when", "az", "arizona", "guide", "in", "a", "to", "of", "is", "are",
  "on", "at", "near", "home", "homes", "homeowners", "residents", "expert",
  "professional", "reliable", "trusted", "service", "services",
]);

/** Title words used for the fallback relevance score, minus stopwords/short words. */
function titleKeywords(title: string): Set<string> {
  return new Set(
    title
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .filter((w) => w.length > 2 && !RELATED_STOPWORDS.has(w))
  );
}

/**
 * Get related posts for a blog post.
 *
 * Prefers the pre-computed `relatedSlugs` field on the index entry. Posts
 * published without it (everything since 2026-05-23 — a generation gap,
 * not an intentional opt-out) fall back to a same-category, title-overlap
 * match computed on the fly, so the "Related Posts" block and its internal
 * links never silently disappear just because relatedSlugs wasn't set.
 */
export function getRelatedPosts(slug: string): BlogIndex[] {
  const idx = loadIndex();
  const item = idx.find((p) => p.slug === slug);
  if (!item) return [];

  if (item.relatedSlugs?.length) {
    const slugSet = new Set(item.relatedSlugs);
    return idx.filter((p) => slugSet.has(p.slug));
  }

  const itemCategories = new Set(item.categorySlugs);
  const itemKeywords = titleKeywords(item.title);

  const scored = idx
    .filter((p) => p.slug !== slug && p.categorySlugs.some((c) => itemCategories.has(c)))
    .map((p) => {
      const overlap = [...titleKeywords(p.title)].filter((w) => itemKeywords.has(w)).length;
      return { post: p, score: overlap };
    })
    .filter((p) => p.score > 0)
    .sort((a, b) => b.score - a.score || (a.post.date < b.post.date ? 1 : -1));

  return scored.slice(0, 4).map((p) => p.post);
}

/** Extract first image URL and alt text from post content for schema */
export function extractFirstImage(content: string): { url: string; alt: string } | null {
  const match = content.match(/<img[^>]+src="([^"]+)"[^>]*alt="([^"]*)"[^>]*>/i)
    || content.match(/<img[^>]+alt="([^"]*)"[^>]*src="([^"]+)"[^>]*>/i);
  if (!match) return null;
  // First pattern: src is group 1, alt is group 2
  // Second pattern: alt is group 1, src is group 2
  const src = match[0].match(/src="([^"]+)"/)?.[1] || "";
  const alt = match[0].match(/alt="([^"]+)"/)?.[1] || "";
  if (!src) return null;
  // Normalize URL
  const url = src.startsWith("http") ? src : `https://www.getyourbucksworth.com${src}`;
  return { url, alt };
}

/** Decode the HTML entities our posts use so schema text reads like the visible page. */
function decodeEntities(s: string): string {
  const named: Record<string, string> = {
    amp: "&", nbsp: " ", quot: '"', apos: "'", lt: "<", gt: ">",
    rsquo: "\u2019", lsquo: "\u2018", rdquo: "\u201D", ldquo: "\u201C",
    ndash: "\u2013", mdash: "\u2014", hellip: "\u2026", deg: "\u00B0", times: "\u00D7",
  };
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e: string) => {
    if (e[0] === "#") {
      const code = e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : " ";
    }
    return named[e.toLowerCase()] ?? " ";
  });
}

/** HTML -> readable text. Block/cell boundaries become spaces so words never run together. */
function faqText(html: string): string {
  return decodeEntities(
    html
      .replace(/<br\s*\/?>/gi, " ")
      .replace(/<\/(p|li|td|th|tr|div|h[1-6])>/gi, " ")
      .replace(/<[^>]+>/g, "")
  ).replace(/\s+/g, " ").trim();
}

const FAQ_H2 = /<h2[^>]*>((?:(?!<\/h2>)[\s\S])*?(?:Frequently\s+Asked|FAQ|Common\s+Questions)(?:(?!<\/h2>)[\s\S])*?)<\/h2>/i;

/**
 * Extract FAQ Q&A pairs for FAQPage schema.
 * - Only reads the post's FAQ section when it has one (body H3s and tables are not FAQs).
 * - Answers are complete, never cut at a character count (fix-list 2026-12-04).
 * - A pair whose answer holds a table, or is not a clean one-line question with a
 *   readable answer (<= 1,500 chars), is skipped whole rather than cut.
 */
export function extractFaqPairs(content: string): { question: string; answer: string }[] {
  const pairs: { question: string; answer: string }[] = [];
  const isQuestion = (q: string) => {
    const l = q.toLowerCase();
    return q.includes("?") || ["how", "what", "why", "do", "can", "is", "will", "are"].some((w) => l.startsWith(w));
  };
  const push = (rawQ: string, rawA: string, needQ: (q: string) => boolean) => {
    if (/<table/i.test(rawA)) return;
    const q = faqText(rawQ);
    const a = faqText(rawA);
    // A real question is one line; a very long "answer" is article body or footer the HTML
    // swallowed. Skip such pairs whole rather than truncate them.
    if (q.length > 10 && q.length <= 200 && a.length > 20 && a.length <= 1500 && needQ(q)) {
      pairs.push({ question: q, answer: a });
    }
  };

  // Scope: the FAQ H2 section (up to the next H2) when the post has one, else the whole post.
  let scope = content;
  const faqHead = FAQ_H2.exec(content);
  if (faqHead) {
    const rest = content.slice(faqHead.index + faqHead[0].length);
    const next = rest.search(/<h2[\s>]/i);
    scope = next === -1 ? rest : rest.slice(0, next);
  }

  // Pattern 1: <h3>Question</h3> <p>Answer</p>
  const h3Pattern = /<h3[^>]*>([\s\S]*?)<\/h3>\s*(<p[\s>][\s\S]*?)(?=<h[23][\s>]|<\/div|$)/gi;
  let match;
  while ((match = h3Pattern.exec(scope)) !== null) push(match[1], match[2], isQuestion);

  // Pattern 2: <strong>Q: Question</strong> ... A: Answer
  if (pairs.length === 0) {
    const qPattern = /<strong>Q:\s*([\s\S]*?)<\/strong>[\s\S]*?A:\s*([\s\S]*?)(?=<strong>Q:|<h[23][\s>]|<\/div|$)/gi;
    while ((match = qPattern.exec(scope)) !== null) push(match[1], match[2], () => true);
  }

  // Pattern 3: FAQ section with <strong>Question?</strong><br />Answer inside <p> tags
  // Common in older Marblism/WP posts where FAQs use bold questions instead of h3 headings
  if (pairs.length === 0 && faqHead) {
    const strongQPattern = /<p>\s*<strong>([\s\S]*?)<\/strong>\s*(?:<br\s*\/?>)?\s*([\s\S]*?)<\/p>/gi;
    while ((match = strongQPattern.exec(scope)) !== null) push(match[1], match[2], (q) => q.includes("?"));
  }

  return pairs.slice(0, 10); // Max 10 FAQ items
}

/** Strip HTML tags from string */
export function stripHtml(html: string): string {
  return html.replace(/<[^>]+>/g, "").replace(/&[^;]+;/g, " ").trim();
}

/** Format date for display */
export function formatDate(dateStr: string): string {
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
