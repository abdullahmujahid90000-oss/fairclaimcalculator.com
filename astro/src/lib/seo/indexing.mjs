// Which templated state pages search engines may index.
//
// On 2026-11-08 the 51 state total-loss threshold pages measured 89–94%
// identical text to each other (only the state name and one percentage
// differ). That is the "scaled content" pattern Google's spam policies
// demote, and it can drag down the whole site and an AdSense review. They
// stay live (noindex,follow, out of the sitemap) and the hub page keeps the
// full 51-state table, until each is rewritten with genuinely
// state-specific substance (statute citation, state rules, examples).
//
// When a state page has been rewritten that way, add its slug here
// (e.g. "minnesota"). Used by the page template and the sitemap filter.
//
// 2026-11-21: every page was rebuilt around its own statute, details and
// change history (src/lib/content/state-threshold-facts.ts). These 21
// measured under 0.60 against their most similar sibling (word-level
// difflib ratio of <main>, `python3 scripts/audit-site.py --similarity`)
// and their rule is confirmed. The other 30 measured 0.60–0.66 and need
// more state-specific substance (roadmap topic 17). States whose rule could
// not be confirmed (Mississippi, New Hampshire, New Mexico, Utah) stay out
// whatever they measure.
//
// 2026-12-29: Search Console showed the hidden pages were earning clicks (the
// 26 with data had 20 of the site's 53 clicks in three months), so every
// state with a confirmed rule is indexed again. Similarity alone no longer
// keeps a page out; an unconfirmed rule still does.
export const INDEXED_THRESHOLD_STATE_SLUGS = [
  "alabama",
  "alaska",
  "arizona",
  "arkansas",
  "california",
  "colorado",
  "connecticut",
  "delaware",
  "florida",
  "georgia",
  "hawaii",
  "idaho",
  "illinois",
  "indiana",
  "iowa",
  "kansas",
  "kentucky",
  "louisiana",
  "maine",
  "maryland",
  "massachusetts",
  "michigan",
  "minnesota",
  "missouri",
  "montana",
  "nebraska",
  "nevada",
  "new-jersey",
  "new-york",
  "north-carolina",
  "north-dakota",
  "ohio",
  "oklahoma",
  "oregon",
  "pennsylvania",
  "rhode-island",
  "south-carolina",
  "south-dakota",
  "tennessee",
  "texas",
  "vermont",
  "virginia",
  "washington",
  "washington-dc",
  "west-virginia",
  "wisconsin",
  "wyoming",
];

export const THRESHOLD_STATE_PATH = "/guides/total-loss/state-total-loss-threshold-laws/";

/** True for a built URL or path of a threshold state page that must stay out of search. */
export function isNoindexThresholdStatePage(urlOrPath) {
  const path = urlOrPath.replace(/^https?:\/\/[^/]+/, "");
  if (!path.startsWith(THRESHOLD_STATE_PATH)) return false;
  const slug = path.slice(THRESHOLD_STATE_PATH.length).replace(/\/$/, "");
  return slug !== "" && !INDEXED_THRESHOLD_STATE_SLUGS.includes(slug);
}

// 2026-12-10 (Phase 0 audit, research/00-audit-2026-12-10.md): 48 of the 51
// accident-reporting state pages measured 0.60–0.81 against their most
// similar sibling (median 0.72), above the 0.60 line used for the threshold
// pages, and 15 had under 400 words. They stay live and linked from the hub
// (noindex,follow, out of the sitemap) until each is rewritten with
// state-specific substance and measures under 0.60. Add a slug here once
// its page passes.
//
// 2026-12-29: 12 pages with a confirmed rule and proven search demand (40+
// impressions in three months of Search Console data) are indexed again.
// The rest wait for state-specific detail.
// Later that day: connecticut, hawaii and minnesota added after a sourced
// rewrite (800+ words each, closest sibling 0.44).
export const INDEXED_ACCIDENT_REPORTING_STATE_SLUGS = [
  "alaska",
  "arkansas",
  "california",
  "connecticut",
  "florida",
  "hawaii",
  "indiana",
  "kentucky",
  "massachusetts",
  "michigan",
  "minnesota",
  "nebraska",
  "new-hampshire",
  "ohio",
  "rhode-island",
  "tennessee",
  "virginia",
  "washington",
];

export const ACCIDENT_REPORTING_STATE_PATH = "/guides/accident-reporting/";

/** True for a built URL or path of an accident-reporting state page that must stay out of search. */
export function isNoindexAccidentReportingStatePage(urlOrPath) {
  const path = urlOrPath.replace(/^https?:\/\/[^/]+/, "");
  if (!path.startsWith(ACCIDENT_REPORTING_STATE_PATH)) return false;
  const slug = path.slice(ACCIDENT_REPORTING_STATE_PATH.length).replace(/\/$/, "");
  return slug !== "" && !INDEXED_ACCIDENT_REPORTING_STATE_SLUGS.includes(slug);
}

/** True for any templated state page that must stay out of search and the sitemap. */
export function isNoindexStatePage(urlOrPath) {
  return isNoindexThresholdStatePage(urlOrPath) || isNoindexAccidentReportingStatePage(urlOrPath);
}
