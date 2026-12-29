import { describe, expect, it } from "vitest";
import {
  isNoindexAccidentReportingStatePage,
  isNoindexStatePage,
  isNoindexThresholdStatePage,
} from "../src/lib/seo/indexing.mjs";

describe("isNoindexThresholdStatePage", () => {
  it("keeps threshold state pages with an unconfirmed rule out of search", () => {
    expect(isNoindexThresholdStatePage("/guides/total-loss/state-total-loss-threshold-laws/utah/")).toBe(true);
    expect(
      isNoindexThresholdStatePage("https://www.fairclaimcalculator.com/guides/total-loss/state-total-loss-threshold-laws/new-mexico/"),
    ).toBe(true);
  });

  it("never hides the hub or unrelated pages", () => {
    expect(isNoindexThresholdStatePage("https://www.fairclaimcalculator.com/guides/total-loss/state-total-loss-threshold-laws/")).toBe(false);
    expect(isNoindexThresholdStatePage("/guides/accident-reporting/texas/")).toBe(false);
    expect(isNoindexThresholdStatePage("/calculators/total-loss-threshold-checker/")).toBe(false);
  });
});

describe("INDEXED_THRESHOLD_STATE_SLUGS (2026-11-21)", () => {
  it("re-indexes rewritten, confirmed state pages and keeps unconfirmed ones out", () => {
    expect(isNoindexThresholdStatePage("/guides/total-loss/state-total-loss-threshold-laws/rhode-island/")).toBe(false);
    expect(isNoindexThresholdStatePage("/guides/total-loss/state-total-loss-threshold-laws/florida/")).toBe(false);
    expect(isNoindexThresholdStatePage("/guides/total-loss/state-total-loss-threshold-laws/new-hampshire/")).toBe(true);
    expect(isNoindexThresholdStatePage("/guides/total-loss/state-total-loss-threshold-laws/mississippi/")).toBe(true);
  });
});

describe("isNoindexAccidentReportingStatePage (2026-12-10)", () => {
  it("keeps accident-reporting pages without proven demand or detail out of search", () => {
    expect(isNoindexAccidentReportingStatePage("/guides/accident-reporting/texas/")).toBe(true);
    expect(isNoindexAccidentReportingStatePage("https://www.fairclaimcalculator.com/guides/accident-reporting/connecticut/")).toBe(true);
  });

  it("keeps the hub and the pages with detail or proven demand indexed", () => {
    expect(isNoindexAccidentReportingStatePage("/guides/accident-reporting/")).toBe(false);
    for (const s of ["california", "florida", "ohio", "indiana", "virginia", "arkansas"]) {
      expect(isNoindexAccidentReportingStatePage(`/guides/accident-reporting/${s}/`)).toBe(false);
    }
    expect(isNoindexAccidentReportingStatePage("/guides/total-loss/state-total-loss-threshold-laws/texas/")).toBe(false);
  });

  it("isNoindexStatePage covers both sets", () => {
    expect(isNoindexStatePage("/guides/accident-reporting/texas/")).toBe(true);
    expect(isNoindexStatePage("/guides/total-loss/state-total-loss-threshold-laws/utah/")).toBe(true);
    expect(isNoindexStatePage("/guides/accident-reporting/ohio/")).toBe(false);
  });
});
