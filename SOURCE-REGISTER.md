# SOURCE-REGISTER.md — FairClaimCalculator.com v2

Internal reference only — not part of the live site, not linked from
navigation, not in the sitemap. The **public-facing** version of this
register is `/sources/` on the live site, which renders directly from each
calculator's own `sources: string[]` config (see
`astro/src/lib/calculators/*.ts`) so it can never drift from the code. This
file is the fuller internal companion: same facts, plus the primary-source
citations and context that don't fit on the public page.

Every legal, regulatory, or formula-history claim made anywhere on the site
must trace to an entry here. See `ASTRO-REBUILD-PLAN.md` and
`/editorial-policy/` for the sourcing standard this register enforces.

---

## 1. Diminished Value Baseline (`/calculators/diminished-value-baseline/`)

**Claim:** the disclosed 17c-style multiplier table (10% value cap ×
damage-severity multiplier × mileage multiplier) is a commonly published
version of a formula associated with a specific 2002 Georgia class-action
settlement — not a national or state legal standard.

- **Primary source:** *Mabry v. State Farm Mutual Automobile Insurance Co.*,
  Superior Court of Muscogee County, Georgia (2001–2002 class settlement).
  This is the litigation commonly cited as the origin of the "17c" formula
  name and structure that spread into claims-industry practice afterward.
- **Primary source:** Georgia Office of Insurance and Safety Fire
  Commissioner, **Directive 08-P&C-2** (December 2008) — states that no
  specific diminished-value calculation methodology (including 17c-style
  formulas) has been approved by the Commissioner as determinative. This is
  the citation that directly supports the site's repeated framing that the
  formula is *not* a legal standard.
- **How it's used on the site:** `DV_CONFIG.sources` in
  `diminished-value-baseline.ts`; surfaced verbatim on `/methodology/`,
  `/sources/`, and `/disclaimer/`, and referenced inline in the calculator's
  own results page next to the baseline output. As of 2026-08-08, also
  reused verbatim by `/calculators/leased-vehicle-diminished-value/`, which
  imports the same `calculate17cBaseline`/`evaluateMarketEvidence` functions
  rather than duplicating the calculation logic — see register entry #17
  for that page's additional lease-specific sources.
- **What is deliberately NOT claimed:** that any specific state requires or
  endorses this formula; that the formula produces "diminished value" as a
  matter of law; that the 10%/damage/mileage multiplier values are anything
  other than a commonly-published version subject to variation elsewhere.

## 2. Total-Loss Offer Audit (`/calculators/total-loss-offer-audit/`)

**Claim:** the comparable-vehicle statistics (mean, median, range, and a
20%-threshold possible-outlier flag) are descriptive arithmetic only, and
the outlier threshold is a disclosed review heuristic, not a legal or
professional appraisal standard.

- **Basis:** this is a methodology disclosure about the tool's own design,
  not a citation to an external authority — logged here because it is a
  claim about what the numbers do and don't mean, and must not be
  overstated as an industry-standard practice.
- **How it's used:** `TOTAL_LOSS_AUDIT_CONFIG.sources` in
  `total-loss-audit.ts`; the comparable-quality review (year/mileage/trim/
  distance/listing/condition differences) is described the same way —
  factual prompts to verify, never a weighted score or dollar adjustment.

## 3. Settlement Check Breakdown (`/calculators/settlement-check-breakdown/`)

**Claim:** the arithmetic model (stated ACV → tax/fees → deductible → loan
payoff → salvage → prior payments → net to owner/lienholder, plus a
separate possible GAP scenario) reflects a standard first-party/third-party
total-loss settlement waterfall as commonly described in state
insurance-department consumer guides on total-loss claims.

- **Basis:** a general organizing structure drawn from the common pattern
  across state insurance-department consumer-facing total-loss guides
  (e.g., "how your total loss settlement is calculated" style consumer
  pages published by state DOIs), not a citation to any single statute or
  state. Framed on the site as a general model, not state-specific law.
- **How it's used:** `SETTLEMENT_BREAKDOWN_CONFIG.sources` in
  `settlement-breakdown.ts`.
- **What is deliberately NOT claimed:** any specific state's tax/fee
  treatment (the calculator only applies tax/fees the user affirmatively
  says the insurer's own paperwork shows); any GAP payout is guaranteed —
  the tool explicitly labels it a separate, non-guaranteed scenario and
  tells the user to check their GAP certificate's own terms and exclusions.

## 4. Claim Letter & Evidence Packet Builder (`/calculators/claim-letter-builder/`)

**Claim:** the six letter templates are narrow, factual requests with no
invented legal citations, threats, deadlines, or "bad faith" accusations.

- **Basis:** an internal editorial/design rule, not an external citation —
  logged here because it is a standing constraint on what the generated
  text may ever contain, checked by `tests/claim-letter-builder.test.ts`.
- **How it's used:** `LETTER_BUILDER_CONFIG.sources` in
  `claim-letter-builder.ts`.
- **Explicitly out of scope:** a state insurance-department complaint
  template. Not offered until a specific state's actual current complaint
  process and its primary source (the state DOI's own complaint page/form)
  has been verified — see `ASTRO-REBUILD-PLAN.md` open items.

---

## 5. Domain/SEO context source

- **Claim:** fairclaimcalculator.com had zero Google index footprint as of
  2026-07-19, supporting the decision to retire (not redirect) the old
  personal-injury content with no ranking equity at stake.
- **Source:** `PHASE-0-RESEARCH.md` §7.3 — a `site:` search of the domain
  performed as part of pre-rebuild research, returning no results.
- **How it's used:** justifies the retired-content-stub approach (200 +
  noindex, not a redirect) documented in `ASTRO-REBUILD-PLAN.md` §3 and
  `URL-MIGRATION.md`.

---

## 6. Guide Library (23 guides, `/guides/`)

Each guide below cites its sources inline next to the claim (rendered via
its own `sources: string[]` prop in `GuideLayout.astro`) and states plainly,
in its own "What this guide cannot tell you" section, what it does not
verify. Sources marked **(primary)** are official government/regulatory
sources or primary litigation records. Sources marked **(secondary/general)**
are compiled from industry commentary, general concept explanations, or
this site's own methodology notes — not independent verification against
all 50 states' statutes. Guides are told to direct readers to confirm
state-specific rules with their own state insurance department.

### Total Loss cluster (`/guides/total-loss/`)

1. **How Insurers Value a Total-Loss Vehicle** —
   (a) state total-loss threshold variance (percentage-of-ACV test vs.
   Total Loss Formula in ~20 states incl. California, Georgia, Washington)
   — *secondary*, compiled from multiple summaries, not independently
   verified against all 50 states; (b) New Hampshire Insurance Department,
   [List of Accepted Valuation Methods for Total Loss](https://www.insurance.nh.gov/about-us/property-casualty-division/list-accepted-valuation-methods-total-loss)
   — *primary*.
2. **How to Read Your Total-Loss Valuation Report** —
   (a) general commentary on CCC/Mitchell/Audatex-style report structure —
   *secondary/general*; (b) same NH DOI valuation-methods list as above —
   *primary*.
3. **Finding Your Own Comparable Vehicles** (expanded 2026-12-12) —
   [NAIC Model Regulation 902](https://content.naic.org/sites/default/files/model-law-902.pdf) §8A(1)–(2) — *primary*, read 2026-12-12: comparable-automobile
   definition; two or more comparables in the local market within 90 days,
   then proximate areas incl. closest major metro areas, then licensed dealer
   quotes, or a statistically valid database. Matching rules and the worked
   example are this site's method (same as the totaled car value calculator:
   minimum 2, preferred 3); listings invented.
4. **Common Valuation Report Errors to Check For** — checklist of
   factual/data-error categories drawn from consumer-facing guidance and
   litigation commentary about valuation systems generally; not a citation
   to any single insurer or product finding.
5. **ACV vs. Replacement Cost vs. Loan Payoff vs. Asking Price** — general
   concept explanation; cross-references the Settlement Check Breakdown
   calculator's own methodology note.
6. **Sales Tax, Title, and Fees on a Total-Loss Settlement** —
   (a) Texas Comptroller, [Motor Vehicle Tax Guide — Insurance Settlement Transfers](https://comptroller.texas.gov/taxes/publications/96-254/insurance-settlement-transfers.php)
   — *primary*; (b) 34 Tex. Admin. Code § 3.62,
   [Insurance Settlements](https://www.law.cornell.edu/regulations/texas/34-Tex-Admin-Code-SS-3-62)
   via Cornell Law's LII — *primary*. Expanded 2026-12-12; the unverified
   "roughly two-thirds of states" claim was removed from the page. Added,
   all *primary* and read 2026-12-12: (c) NAIC Model 902 §8A(1)–(2)
   (first-party total losses: taxes, license and transfer fees);
   (d) [10 CCR § 2695.8(b)](https://www.law.cornell.edu/regulations/california/10-CCR-2695.8)
   (taxes and one-time fees plus unexpired registration fees, whether or not
   a replacement is bought); (e) [Ga. r. 120-2-52-.06](https://www.law.cornell.edu/regulations/georgia/Ga-Comp-R-Regs-R-120-2-52-.06)
   (taxes and fees capped at what the totaled car would have paid);
   (f) Georgia [Directive 22-EX-2](https://oci.georgia.gov/document/directive/directive-22-ex-2-calculation-taxes-when-auto-insurers-pay-first-party-claims/download)
   (March 11, 2022: tax on agreed cash value from April 1, 2022);
   (g) Washington OIC, [How insurers calculate taxes and fees when your car is totaled](https://www.insurance.wa.gov/insurance-resources/auto-insurance/auto-insurance-claims/how-insurers-calculate-taxes-and-fees-when-your-car-totaled)
   (worked example reproduced with attribution).
7. **Owner-Retained Total Loss & Salvage Titles** (expanded 2026-12-12;
   Wikipedia source removed from the page) —
   (a) 28 C.F.R. [§ 25.55](https://www.ecfr.gov/current/title-28/part-25/section-25.55)
   — *primary*, read 2026-12-12 via the eCFR API: insurers report monthly to
   NMVTIS automobiles of the current or four prior model years determined to
   be a total loss;
   (c) California DMV, VIRPM [19.045 Notice of Retention by Owner](https://www.dmv.ca.gov/portal/handbook/vehicle-industry-registration-procedures-manual-2/salvage-nonrepairable-junk-vehicles/notice-of-retention-by-owner-salvage-vehicle/)
   (VC §11515) — *primary*, read 2026-12-12: insurer files REG 481; owner
   applies for a salvage certificate within 10 days of settlement;
   (d) Texas DMV, [Salvage Vehicles](https://www.txdmv.gov/motorists/buying-or-selling-a-vehicle/title-check-look-before-you-buy/salvage-brands)
   — *primary*, read 2026-12-12: NMVTIS brands incl. "Owner Retained";
   rebuilt and inspected before road use;
   (e) NAIC Model 902 §8A(3) — salvage deduction itemized and explained;
   (b) New York State Department of Financial Services,
   [OGC Opinion No. 00-02-07: Salvage Vehicle Branding](https://www.dfs.ny.gov/insurance/ogco2000/rg000207.htm)
   — *primary*.
8. **How to Dispute a Total-Loss Valuation** (expanded 2026-12-12) —
   [NAIC Model Regulation 902](https://content.naic.org/sites/default/files/model-law-902.pdf) §6C, §7F, §7H, §8A(2), §8A(2)(e) right of recourse (35 days),
   §8A(3) — *primary*, read 2026-12-12; Wash. Rev. Code
   [§ 48.18.620](https://app.leg.wa.gov/RCW/default.aspx?cite=48.18.620) —
   *primary*, appraisal clause example. Worked-example figures invented.
17. **State Total-Loss Threshold Laws Explained** (added 2026-08-01) —
    (a) Brennan, R., "Total Loss Threshold by State," Policygenius, updated
    July 2026 — *secondary*, a dated, editorially-reviewed 50-state + DC
    comparison table by a named, credentialed author (licensed insurance
    expert); this is the primary source for the state-by-state table on the
    page; (b) New Hampshire Insurance Department, List of Accepted
    Valuation Methods for Total Loss — *primary*, same citation as register
    entry #1 (How Insurers Value a Total-Loss Vehicle). **What is
    deliberately NOT claimed:** that the table reflects each state's
    current statute verified directly against primary legal text (it is
    one secondary compiled review, dated, subject to change); that any
    state's number is guaranteed accurate for a specific claim today —
    readers are told to confirm with their state insurance department.
18. **What Happens to Your Loan or Lease After a Total Loss (GAP Insurance
    Explained)** (added 2026-08-01) —
    (a) Consumer Financial Protection Bureau, "What is Guaranteed Asset
    Protection (GAP) insurance?", last reviewed March 8, 2024 — *primary*,
    federal source for what GAP is, that it's optional, and cancellation/
    refund rights; (b) California AB 2311 and SB 1311 (effective Jan. 1,
    2023), as summarized by Ballard Spahr's Consumer Finance Monitor —
    *secondary summary of primary legislation*, used as one illustrative
    state example, explicitly not framed as universal. **What is
    deliberately NOT claimed:** that any specific GAP certificate covers or
    excludes any particular item (varies by provider/contract); that every
    state regulates GAP the way California does; that lease-embedded GAP-
    style protection works identically to standalone GAP insurance.

### Diminished Value cluster (`/guides/diminished-value/`)

9. **What Is Diminished Value?** — general concept explanation; defers the
   17c-specific history/formula to guide #11 below.
10. **Inherent vs. Repair-Related Diminished Value** — general industry
    concept distinction from claims/appraisal literature; not tied to a
    single external citation.
11. **The 17c Formula's Real History, Calculation, and Limits** —
    (a) *Mabry v. State Farm Mutual Automobile Insurance Co.*, Superior
    Court of Muscogee County, Georgia (2001–2002 class settlement) —
    *primary litigation record*, same citation as register entry #1 above;
    (b) Georgia Office of Insurance and Safety Fire Commissioner, Directive
    08-P&C-2 (December 2008) — *primary*, same citation as register entry
    #1 above. Expanded 2026-12-12: (c) *State Farm Mut. Auto. Ins. Co. v.
    Mabry*, 274 Ga. 498, 556 S.E.2d 114 (2001), Supreme Court of Georgia —
    *primary*, opinion read 2026-12-12 via
    [CourtListener PDF](https://storage.courtlistener.com/harvard_pdf/1418705.pdf):
    DV can occur after a proper repair; the order required a suitable
    methodology without mandating a procedure; (d) Insurance Journal,
    [2008-12-09 report](https://www.insurancejournal.com/news/southeast/2008/12/09/96160.htm)
    of Directive 08-P&C-2 — *secondary* (official OCI copy not found online).
    The settlement-to-"17c" link remains *reported, not read*; the page says so.
12. **Building Diminished-Value Market Evidence** (expanded 2026-12-12) —
    (a) Washington State Office of the Insurance Commissioner, [Filing an auto insurance claim](https://www.insurance.wa.gov/insurance-resources/auto-insurance/auto-insurance-claims/filing-auto-insurance-claim) —
    *primary*, read 2026-12-12: diminished value is not paid automatically
    and is subject to proof that market value fell after repair; claims
    usually go to the at-fault party's insurer. (b) Georgia Directive
    08-P&C-2 and (c) N.C. Gen. Stat. § 20-279.21(d)(1), as in entry 16.
    Matching rules and the worked example are this site's method (same as
    the DV calculator, minimum 2 listings per group); listings are invented.
16. **Does Your State Allow a First-Party Diminished Value Claim?** (added
    2026-08-01) —
    (a) Wells-Dietel, B., Erkan-Barlow, A., &amp; Walkowiak, W., "Automobile
    Diminished Value Claims," *Journal of Insurance Regulation*, National
    Association of Insurance Commissioners (NAIC), 2023 — *primary/academic*,
    the main source for the state-by-state case summaries; (b) *State Farm
    Mut. Auto. Ins. Co. v. Mabry*, 274 Ga. 498 (2001), and *U.S. Fidelity &amp;
    Guar. Co. v. Corbett*, 35 Ga. App. 606 (1926) — *primary litigation*;
    (c) *Siegle v. Progressive Consumers Ins. Co.*, 819 So. 2d 732 (Fla.
    2002) — *primary litigation*; (d) *American Manufacturers Mutual Ins.
    Co. v. Schaefer*, 124 S.W.3d 154 (Tex. 2003), and Texas Dept. of
    Insurance Commissioner's Bulletin B-0027-00 (2000) — *primary*; (e) *Ray
    v. Farmers Ins. Exchange*, 200 Cal. App. 3d 1411 (Cal. Ct. App. 1988) —
    *primary litigation*; (f) *Delledonne v. State Farm Mutual Ins. Co.*,
    621 A.2d 350 (Del. Super. Ct. 1992), and *O'Brien v. Progressive
    Northern Ins. Co.*, No. 58, 2001 (Del. 2001) — *primary litigation*;
    (g) N.C. Gen. Stat. § 20-279.21(d)(1) — *primary statute*; (h)
    Matthiesen, Wickert &amp; Lehrer, S.C., "Diminution in Value Cases in All
    50 States" (2022 survey, as cited in source (a)) — *secondary*, used
    only for the documented third-party-recognition state list, explicitly
    framed as not a complete or current-as-of-today 50-state survey.
    **What is deliberately NOT claimed:** that any state not listed has a
    settled rule either way; that any of the above rulings remain
    unchanged today (case law and regulations can shift); that this
    substitutes for confirming current status with a state insurance
    department or licensed attorney.
17. **Diminished Value on a Leased Vehicle** (added 2026-08-08) —
    (a) New York State Department of Financial Services, Office of General
    Counsel, [OGC Opinion No. 11-02-01: "Adjusting the Total Loss of a New,
    Leased Vehicle & Payment to Insured or Loss Payee"](https://www.dfs.ny.gov/insurance/ogco2011/rg110201.htm)
    (February 7, 2011) — *primary regulator opinion letter*, fetched and
    verified directly; cited specifically for its conclusion that whether an
    insurer's loss payment goes to the lessee (named insured) or the
    leasing company (loss payee) "is dependent upon the full terms and
    conditions of the policy," not a fixed default; (b) North Carolina
    General Statutes § 25-2A-219, [Article 2A (Leases), "Risk of Loss"](https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/ByArticle/Chapter_25/Article_2A.html)
    — *primary statute*, fetched and verified directly (exact text: "Except
    in the case of a finance lease, risk of loss is retained by the lessor
    and does not pass to the lessee"); cited as one state's codification of
    the UCC leasing-article risk-of-loss framework, not a claim that every
    state's statute reads identically.
    **What is deliberately NOT claimed:** that either source establishes a
    universal rule on who may file a diminished-value claim on a leased
    vehicle; that every state's leasing statute or insurance-department
    guidance reads the same as these two examples; that this substitutes
    for reading the reader's own lease contract, policy, and state law.

### Claim Process cluster (`/guides/claim-process/`)

13. **First-Party vs. Third-Party Auto Claims** — National Association of
    Insurance Commissioners (NAIC),
    [Unfair Claims Settlement Practices Act (Model Act #900)](https://content.naic.org/sites/default/files/model-law-900.pdf)
    — *primary*, a model law defining first-party/third-party claimants and
    baseline claims-handling standards; states enact their own versions.
    Added 2026-12-12: NAIC [Unfair Property/Casualty Claims Settlement Practices Model Regulation (Model 902)](https://content.naic.org/sites/default/files/model-law-902.pdf), 1997 —
    *primary*, text extracted from the official PDF and read 2026-12-12:
    §3 definitions, §6A/6C 15-day acknowledgment and replies, §7A/7B 21-day
    decision and 45-day status letters, §7D statute-of-limitations notice
    (30 days first-party, 60 third-party), §7F 30-day payment, §7H
    department-review notice, §8B no steering third-party claimants, §8D
    deductible in subrogation demands, proportional sharing. Also the
    Washington OIC page [Filing an auto insurance claim](https://www.insurance.wa.gov/insurance-resources/auto-insurance/auto-insurance-claims/filing-auto-insurance-claim) (deductible recovery, partial fault).
14. **When to Consider an Independent Appraisal or Attorney** (expanded
    2026-12-12) — (a) Wash. Rev. Code
    [§ 48.18.620](https://app.leg.wa.gov/RCW/default.aspx?cite=48.18.620)
    (2025 c 394 s 1) — *primary*, official text read 2026-12-12: required
    appraisal clause for policies with first-party physical damage coverage
    issued or renewed on or after 2026-01-01 (10-day appraiser selection,
    15-day umpire, 30-day appraisal, any two agree binding, own appraiser
    plus half the umpire). (b) NAIC Model 902 §8A(2)(e) right of recourse
    (35 days) and §7D/§7H, as in entry 13. (c) N.C. Gen. Stat.
    § 20-279.21(d)(1). Fees in the worked example are invented.
15. **Auto Claim Evidence Checklist** — practical checklist compiled for
    this site, expanding on the Claim Letter Builder's own evidence
    checklist; not a citation to an external standard.
19. **Rental Car & Loss-of-Use Reimbursement** (added 2026-08-01) —
    (a) Nevada Division of Insurance, filed policy endorsement Form A-431
    (05-11), "Rental Reimbursement Endorsement" — *primary*, a real
    publicly filed example of first-party rental-reimbursement wording
    (24-hour trigger, total-loss cutoff at 72 hours after settlement
    offer); (b) Texas Office of Public Insurance Counsel (OPIC), Auto
    Insurance resources — *primary*, a state consumer-advocate agency's
    framing of loss-of-use as part of property-damage liability coverage.
    **What is deliberately NOT claimed:** that the Nevada-filed endorsement
    applies to any policy other than the one it was filed for; that every
    state's minimum liability law works the way Texas's does; that
    "reasonable" rental period/cost has one fixed definition nationwide.
20. **How to Respond to a Lowball Total-Loss or Diminished-Value Offer**
    (added 2026-08-01) — National Association of Insurance Commissioners
    (NAIC), Unfair Claims Settlement Practices Act (Model Act #900) —
    *primary*, same citation as register entry #13, cited here to support
    the state-insurance-department-complaint escalation step. The
    step-by-step process itself is a methodology note describing how this
    site's own tools/guides fit together, not an external citation.
    **What is deliberately NOT claimed:** that a specific rebuttal will
    succeed; that every state's complaint process works identically. Note:
    this guide deliberately overlaps in structure with guide #8 (How to
    Dispute a Total-Loss Valuation Factually) — it's the general version
    covering both total-loss and diminished-value offers, cross-linked
    both directions, not an independent duplicate.
21. **Filing a Complaint with Your State Insurance Department** (added
    2026-08-08) —
    (a) National Association of Insurance Commissioners (NAIC),
    ["Need Help with Insurance? Insurance Departments Are Your Trusted Source"](https://content.naic.org/article/need-help-insurance-insurance-departments-are-your-trusted-source)
    (Sept. 15, 2025) — *primary*, fetched and verified directly, describes
    what a state DOI can and cannot do; (b) NAIC,
    ["How to File a Complaint and Research Complaints Against Insurance Carriers"](https://content.naic.org/article/how-file-complaint-and-research-complaints-against-insurance-carriers)
    (Sept. 1, 2022) — *primary*, fetched and verified directly, the general
    complaint-filing steps and the NAIC's own complaint-index research tool;
    (c) NAIC, [Insurance Departments contact directory](https://content.naic.org/state-insurance-departments)
    — *primary*, the NAIC's own live, maintained state-by-state DOI contact
    tool, linked directly rather than hand-copied into a 50-state table on
    this site (a table that would go stale between reviews and could not be
    continuously re-verified).
    **What is deliberately NOT claimed:** that this site maintains or
    verifies the individual state contact details itself (it links to the
    NAIC's own directory instead); that filing a complaint will result in
    any particular outcome; that every state's DOI complaint process is
    identical.
22. **Diminished Value vs. Total Loss: Which Claim Do I Have?** (added
    2026-08-08) — general routing/synthesis note cross-linking this site's
    own existing tools and guides based on one factual distinction
    (repaired vs. total loss); not tied to an external citation. Fills the
    uploaded fix-prompts document's item 4.4 ("a short decision-guide
    article that routes users to the right tool based on whether their
    vehicle was repaired or declared a total loss"), which had been covered
    functionally by the interactive `/check-my-offer/` router but not yet
    as a standalone article.

---

## 7. Three new calculators (added 2026-08-14)

**8.1 Total-Loss Threshold Checker (`/calculators/total-loss-threshold-checker/`)**

**Claim:** the same 51-entry state-by-state total-loss threshold table
(percentage rule vs. Total Loss Formula) already published and sourced in
the "State Total-Loss Threshold Laws Explained" guide (register entry #10
in the Guide Library above) is reused verbatim as this calculator's lookup
data — no new state data was researched for this tool.

- **Primary/secondary sources:** identical to the guide's own — the
  Policygenius state-threshold compilation (secondary, periodically
  updated) and the New Hampshire Insurance Department's own published
  valuation-methods list (primary, one real regulator example).
- **How it's used:** `TOTAL_LOSS_THRESHOLD_CONFIG.sources` and
  `STATE_THRESHOLDS` in `total-loss-threshold.ts`. The two data tables
  (guide's static HTML table, calculator's `STATE_THRESHOLDS` array) are
  kept manually in sync — see the code comment on `STATE_THRESHOLDS` — and
  covered by 20 Vitest tests, including exact matches to the guide's own
  worked examples (75%-threshold and TLF worked cases).
- **What is deliberately NOT claimed:** that meeting the threshold means an
  insurer legally must total the vehicle (many total voluntarily below the
  threshold); that the table reflects any state's current statute with
  legal certainty.

**8.2 Loan/Lease Payoff vs. ACV Gap (`/calculators/gap-shortfall/`)**

**Claim:** the tool computes only the raw arithmetic gap between a loan/
lease payoff and a settlement amount — it does not calculate or claim to
know whether GAP insurance would cover that gap.

- **Primary source:** Consumer Financial Protection Bureau, "What is
  Guaranteed Asset Protection (GAP) insurance?" (last reviewed March 8,
  2024) — same source already cited in the "What Happens to Your Loan or
  Lease After a Total Loss" guide (register entry #18).
- **How it's used:** `GAP_SHORTFALL_CONFIG.sources` and
  `GAP_SHORTFALL_CONFIG.commonExclusions` in `gap-shortfall.ts` — the
  5-item common-exclusions checklist shown on the calculator page is the
  identical list already published in the guide, kept as shared data so
  the two never drift apart.
- **What is deliberately NOT claimed:** that any specific GAP policy
  covers or excludes the shortfall shown — the guide and calculator both
  say explicitly that this depends on the user's own certificate, which
  this site cannot see.

**8.3 Sales Tax & Title Fee Estimator (`/calculators/sales-tax-title-fee-estimator/`)**

**Claim:** the tool deliberately does not include a built-in state (or
state+local) sales-tax-rate table; it multiplies a user-entered price by a
user-entered rate, consistent with the existing site-wide policy (already
stated in the "Sales Tax, Title, and Fees on a Total-Loss Settlement"
guide and in `SETTLEMENT_BREAKDOWN_CONFIG`) of never assuming a tax rate
on a user's behalf.

- **Primary source:** Texas Comptroller, Motor Vehicle Tax Guide —
  Insurance Settlement Transfers — same source already cited in the guide
  (register entry #6), referenced here only as one real example of a state
  publishing its own rule, not as a rate source.
- **How it's used:** `SALES_TAX_TITLE_FEE_CONFIG.sources` in
  `sales-tax-title-fee.ts`. The rate-input field rejects implausible
  values (negative, or above 20%) as a sanity check, not a claim about any
  real jurisdiction's actual rate ceiling.
- **What is deliberately NOT claimed:** any specific state or local tax
  rate; that the estimate reflects what a user's insurer actually owes or
  will reimburse.

All three: full arithmetic covered by Vitest (20 + 10 + 14 = 44 new tests,
162 total site-wide), zero accessibility violations (axe-core, full
84-page scan), cross-linked from their respective guides and calculators
index, added to `/sources/`.

## 8. 51 state total-loss threshold pages (added 2026-08-16)

**Claim:** each of the 51 pages under
`/guides/total-loss/state-total-loss-threshold-laws/[state]/` states that
state's total-loss rule (percentage or Total Loss Formula) and the exact
percentage where applicable — no new state data was researched; every
number is pulled directly from the same 51-entry `STATE_THRESHOLDS` table
already sourced for register entries #10 (guide) and #8.1 (calculator).

- **Primary/secondary sources:** identical to the parent guide and
  calculator — the Policygenius state-threshold compilation (secondary)
  and the New Hampshire Insurance Department's own published
  valuation-methods list (primary, one real regulator example). Reused
  verbatim on all 51 pages via the `sources` prop, not re-typed per page.
- **How it's built:** one dynamic Astro route
  (`src/pages/guides/total-loss/state-total-loss-threshold-laws/[state]/index.astro`)
  with `getStaticPaths()` mapping over `STATE_THRESHOLDS` — not 51
  hand-written files, but also not a single sentence with the state name
  swapped in. The explanatory "what this means practically" paragraph
  (`getPracticalMeaning()` in `src/lib/content/state-threshold-copy.ts`) is
  branched by threshold **tier** (100%, 80%, 75%, 70%, 65%, 60%, or TLF) —
  a real factual difference between states — so pages in the same tier
  share applicable text and pages in different tiers get substantively
  different text. The worked dollar example on every page
  (`getWorkedExample()`, same file) is individually computed from that
  state's own real percentage against a $10,000 illustrative ACV; TLF-state
  pages reuse the exact worked TLF example already published in the parent
  guide ($7,500 repair + $1,000 salvage vs. $10,000 ACV). This design
  rationale is also logged in the code comment at the top of
  `state-threshold-copy.ts`, since it's the direct answer to this project's
  own "not mass-generated, not templated with only place-names swapped"
  rule (`ADSENSE-READINESS.md` §4).
- **What is deliberately NOT claimed:** legal certainty about any specific
  state's current statute (same caveat as the parent guide, repeated on
  every state page); that a page's worked $10,000-ACV example reflects the
  user's own vehicle.
- Cross-linked: the parent guide's table now links every state name to its
  page; every state page links back to the parent guide, the Total-Loss
  Threshold Checker calculator (via a `?state=` link that pre-selects that
  state in the calculator's dropdown — a UX addition to the calculator
  itself, not a new data source), and "How Insurers Value a Total-Loss
  Vehicle." Covered by 12 new Vitest tests (6 for `slugifyState`/
  `lookupStateBySlug`, 6 for the copy-generation helpers, matching the
  existing `total-loss-threshold.test.ts` suite's style) — 174 tests
  site-wide. Zero accessibility violations (axe-core, full 135-page scan,
  which includes these 51 pages). Zero broken internal links (4,131 hrefs
  checked across 108 routes). All 51 pages' titles and descriptions
  verified programmatically against the built `dist/` output — worst case
  is "Washington, D.C." at 59/60 title characters and 128/160 description
  characters.

## 8b. State threshold statute checks (2026-10-29 and 2026-11-11)

| State | Rule now used | Source | Checked |
|---|---|---|---|
| Minnesota | 80% | Minn. Stat. § 168A.01 subd. 17b, § 168A.151 | 2026-10-29 |
| Iowa | 70% (50% before 2021-07-01) | Iowa Code § 321.52; Iowa Admin. Code 761—405 | 2026-10-29 |
| Oklahoma | 70% from 2026-11-01 (was 60%) | 47 O.S. § 1111 as amended by SB 1920 (2026); Oklahoma Insurance Department, 2026 Statute and Rule Changes | 2026-11-11 |
| Colorado | 100% (repair cost > retail FMV); hail excluded | C.R.S. § 42-6-102; Colorado DMV Salvage Vehicles page | 2026-11-11 |
| Florida | 80% | Fla. Stat. § 319.30; FLHSMV procedure TL-35 | 2026-11-11 (kept; no row change) |

All other rows still rest on the Policygenius compilation (July 2026) until roadmap topic 17.

## 8c. Total loss payout sources (2026-11-13)

| Claim on the site | Source |
|---|---|
| Settlement order: ACV + sales tax + pro-rated fees, then salvage deducted if the owner keeps the car | Washington OIC, "How insurers calculate taxes and fees when your car is totaled" |
| Kansas requires sales tax and title/registration fees for a comparable vehicle; deductible and retained salvage subtracted | Kansas Insurance Department Bulletin 2013-1 |
| Condition adjustment compares the loss vehicle with dealer inventory / private listings; refurbishment adjustments | CCC Intelligent Solutions, Valuation Glossary |
| Projected sold adjustment challenged in class actions; mixed rulings incl. 2025 Seventh Circuit reversal of class certification | Repairer Driven News; Claims Journal; Insurance Journal (2021–2025) |
| Insurers use licensed valuation systems (CCC, Mitchell, Audatex-based) | New Hampshire Insurance Department, accepted total-loss valuation methods |

## 8d. My Claim tracker (2026-11-16)

| Claim on the site | Source |
|---|---|
| Many states expect insurers to acknowledge a claim within about 15 days (used only as a follow-up prompt) | NAIC Unfair Claims Settlement Practices model (acknowledge within 15 days); NAIC model law chart MC-50 claims settlement provisions (state variations: 10 working days, 15 days) |

## 8e. After-an-accident guidance (2026-11-18)

| Claim on the site | Source |
|---|---|
| About half of U.S. states require drivers in minor, no-injury crashes to move drivable vehicles out of travel lanes | FHWA, Traffic Incident Management Quick Clearance Laws; Missouri DOT "Steer It, Clear It" law page; Arizona DOT news release on moving cars out of travel lanes |
| Missouri drivers won't be penalized by police or insurers for moving a car off the road after a crash with no serious injuries | Missouri DOT "Steer It, Clear It" |
| Replace a child car seat after a moderate or severe crash | NHTSA, Car Seats and Booster Seats |

## 8f. Crash report copies (2026-11-20)

All ten entries live in `astro/src/lib/content/crash-report-copies.ts`, each with its official ordering page:
California (CHP, Request a Collision Report), Texas (TxDOT Crash reports and records), Florida (FLHSMV Florida Crash Portal; Fla. Stat. 316.066 and 321.23), New York (NY DMV order accident reports), Pennsylvania (PSP request a crash report), Illinois (ISP Crash reports E-Pay), Ohio (City of Columbus, Find an Accident Report; ODPS retrieval), Georgia (GDOT crash report request form), North Carolina (NC DMV crash reports), Michigan (MSP Traffic Crash Purchasing System; $15 fee per House Fiscal Agency, March 2026).
Fees not published by the agency (Georgia, North Carolina, Ohio) are shown as "confirm before paying", never guessed.

## 8g. State total loss threshold laws, all 51 (2026-11-21)

All 51 records live in `astro/src/lib/content/state-threshold-facts.ts`, each
with its statute or regulation (`cite`), title agency, insurance regulator and
a source for every dated change; the public list is on `/sources/` and on
each state page. Method and limits: `research/state-total-loss-thresholds.md`
(statute wording read through search excerpts of official pages because
direct page loads were blocked; four states marked unconfirmed). This
replaces the Policygenius compilation (Brennan, "Total Loss Threshold by
State", July 2026) as the basis for the threshold checker and state pages.

| Claim on the site | Source |
|---|---|
| Rhode Island insurer threshold 85% since 2026-06-26 (owner may request a total from 75%); 80% from 2025 | R.I. Gen. Laws § 27-9.1-4 (rilegislature.gov); P.L. 2026 ch. 286 / S 3115 reported by CollisionWeek (2026-06-10, 2026-07-09), Autobody News, Repairer Driven News; H 6053 (2025) on LegiScan |
| Oklahoma 60% → 70% effective 2026-11-01 | Oklahoma Legislature SB 1920 bill page (law without signature 2026-05-13); NAMIC |
| South Dakota SB 227 (75% floor) tabled 2026-02-24, not law | SD Legislature, House Transportation Committee minutes 2026-02-24; Repairer Driven News 2026-02-19 |
| Florida 80% applies to uninsured vehicles; insurer-paid total = total loss | Fla. Stat. § 319.30(3)(a); FLHSMV procedures TL-35/TL-36 |
| Oregon 80% only for damage no insurer covers | ORS 801.527; ODOT DMV insurer guidance |
| Wyoming 75% only where no insurer is involved | Wyo. Stat. § 31-2-107 |
| Virginia main test: repairs > ACV − salvage value; 75% for specific cases | Va. Code § 46.2-1600; Virginia DMV salvage law page |
| Iowa 50% → 70% effective 2021-07-01; applies to vehicles worth $500+ | Iowa Code § 321.52(4); SF 230 (2021); Iowa DOT memo 21-27 |
| Minnesota 80%; late-model / high-value brand rules; recovered-theft exclusion from 2023 | Minn. Stat. § 168A.01 subds. 6a, 8a, 17b; § 168A.151; Laws 2022 ch. 57 |

## 8h. Forms batch 1 (2026-12-12)

Read at the source on Cornell LII, 2026-12-12:
- 10 CCR 2695.2 (definitions of notice of claim and proof of claim),
  https://www.law.cornell.edu/regulations/california/10-CCR-2695.2
- 10 CCR 2695.5 (a) 21 days to answer the Department; (b) 15 days to respond
  to a claimant; (e) 15 days to acknowledge a claim,
  https://www.law.cornell.edu/regulations/california/10-CCR-2695.5
- 10 CCR 2695.7 (b) 40 days to accept or deny; (c)(1) written notice, then
  every 30 days, https://www.law.cornell.edu/regulations/california/10-CCR-2695.7
- 10 CCR 2695.8 (b) taxes and fees in a total-loss settlement; (b)(1)
  comparable automobile, 90-day local market rule, itemized adjustments,
  https://www.law.cornell.edu/regulations/california/10-CCR-2695.8
- California Department of Insurance, Consumer Help,
  https://www.insurance.ca.gov/01-consumers/101-help/ (online complaint forms;
  paper forms may delay the process).

Used on: the claim communication log, comparable vehicles worksheet,
insurance complaint worksheet, and the sources of the Sales Tax & Title Fee
Estimator and Total-Loss Offer Audit.

## 8i. State pages batch (2026-12-12)

Read at the source, 2026-12-12:
- 31 Pa. Code § 62.3(e) (Cornell LII): three valuation methods; higher of two
  if the replacement isn't like kind; deductions limited.
- 2 AAC 92.170 (Cornell LII): actual vs constructive total loss; lost-title
  affidavit; bill of sale.
- N.D.C.C. ch. 39-05 (ndlegis.gov PDF): § 39-05-17.2 damage disclosure
  ($10,000 or 25%, current + 7 model years; $35 flat-rate labor);
  § 39-05-20.2 salvage certificate.
- Va. Code § 46.2-1600 (law.lis.virginia.gov): ACV, rebuilt vehicle 75%
  excluding engine/transmission/drive axle, diminished value compensation.
- RCW 46.04.514 (app.leg.wa.gov): 20-model-year cap on the market-value
  exception.
- N.J.A.C. 13:21-22 (nj.gov MVC PDF): economically impractical to repair,
  highest bona fide estimate, fair market value from approved guides.
- 10 CCR 2695.8(b) (Cornell LII): taxes, fees, salvage deduction for
  California.
- 212 CMR 2.04 (Cornell LII): appraisal copies; supplemental appraisal
  within three business days.
- Conn. Gen. Stat. §§ 38a-353, 38a-354 (cga.ct.gov): two-guide average,
  non-public report, choice of repair shop.
- California DMV, Accident Reporting (SR-1) page.
- Fla. Stat. §§ 316.065, 316.066 (2026 Florida Statutes, leg.state.fl.us)
  and Laws of Florida ch. 2026-39 (SB 488), section 7: reporting line raised
  from $500 to $2,000, effective October 1, 2026.
- Ohio BMV form 3303 (9/25): uninsured accident report details.

Not reachable (bot protection or connection refused): Michigan legislature
and Secretary of State, Arkansas code (Justia), Arkansas DFA and Attorney
General, Ohio Revised Code (codes.ohio.gov), Massachusetts legislature.

### 2026-12-29 additions

- Indiana: BMV proof of financial responsibility page; Driver's Manual ch. 8
  (PDF read); Ind. Code § 9-26-1-1.1 (FindLaw copy, current to Jan 1, 2026).
- Virginia: Va. Code §§ 46.2-371, -372, -373 (law.lis.virginia.gov); DMV
  "Reporting a Crash to DMV".
- Washington: RCW 46.52.030; WAC 446-85-010.
- Kentucky State Police civilian collision reports; Arkansas DFA Safety
  Responsibility.
- Ark. Code § 27-14-2301 (2025, Justia) and Arkansas Attorney General
  "Salvage Titles": read from copies saved by the site owner.
- Insurer-notice guide: NY DFS "Filing Claims Under Your Own Policy"; 11 NYCRR
  65-1.1; 10 CCR § 2695.4; Fla. Stat. § 627.736; TDI cb020; NAIC; Utah
  Insurance Department.
- Refused or timed out: HI, AK, MA, NH, NE, RI, TN, MI official crash pages.

Second batch, same day (accident-reporting details). The official legislature
sites timed out or refused, so statutes were read in FindLaw's copies; each
page states the copy's date:
- R.I. Gen. Laws §§ 31-26-3, -3.1, -4, -6, -7, -9, -13 (to Jan 1, 2026).
- AS 28.35.080 (to Jan 1, 2025); UAF Police vehicle safety page.
- MCL 257.619-.622, .624; 500.3135, .3145 (to Jan 1, 2025).
- Tenn. Code §§ 55-10-106, -107, -108, -111, -114; 55-12-104 (to Jan 2, 2024);
  tn.gov Owner Operator Report page (read directly).
- M.G.L. c. 90 §§ 26, 29 (to Jan 1, 2025).
- Neb. Rev. Stat. §§ 60-695, -696, -697, -699 (to Jan 1, 2024; predates the
  $2,000 change, which rests on the NDOT page read in September).
- New Hampshire form DSMV 400 (rev. 04/14), copy on the Town of Ashland site.

Third batch, same day (Minnesota, Hawaii, Connecticut):
- Minn. Stat. §§ 169.09, 65B.55 (2026 text, read on revisor.mn.gov). The DPS
  crash-report page returned 404 to our reader and form PS2503 returned 403;
  the $5 fee and who may order come from § 169.09, subd. 13.
- HRS §§ 287-4 to 287-8, 291C-15, -16, -18 (FindLaw, to Jan 1, 2025);
  Honolulu PD police-reports and collision-policy pages; Hawaii County PD
  report page (all read directly). Maui County's page refused.
- Conn. OLR report 2009-R-0128 (driver reports ended Oct 1, 1990); C.G.S.
  §§ 14-224, 14-108a (FindLaw, to Jan 1, 2025); DESPP Reports and Records page
  (its older FAQ page conflicts on the seller and waiting time; not used).
  SB 366 (2026) would amend § 14-108a; the bill page shows no action after
  March 31, 2026. Recheck its outcome.

## 9. What is NOT yet in this register

Nothing currently published on the site is missing from this register as
of 2026-08-14. Any future guide, calculator, or claim added after this
point must have its sources logged here — and reflected on the public
`/sources/` page — before publication, never after.
