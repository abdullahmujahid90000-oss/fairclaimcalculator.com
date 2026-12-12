/**
 * Landing-page content for each free PDF template under /forms/<slug>/.
 * The PDF itself is generated from scripts/pdf-templates.mjs (same slugs;
 * tests/downloads.test.ts keeps the two lists in sync).
 */
import type { FaqItem } from "@lib/seo/faq-schema";

export interface DownloadPage {
  slug: string;
  /** H1 and card title. */
  title: string;
  /** <title> tag — written for what people search. */
  metaTitle: string;
  description: string;
  /** Short line for hub cards. */
  cardText: string;
  whenToUse: string[];
  howTo: string[];
  faqs: FaqItem[];
  related: { label: string; href: string }[];
  /** Per-page review date; falls back to DOWNLOADS_REVIEWED. */
  reviewed?: string;
  /** Extra explanation, rendered after "How to fill it in". Plain text. */
  sections?: { heading: string; paragraphs: string[] }[];
  /** A filled-in example. Every figure in it is invented and the note says so. */
  example?: {
    heading: string;
    intro: string;
    caption: string;
    headers: string[];
    rows: string[][];
    note: string;
  };
  /** Primary sources for the facts on the page. */
  sources?: { label: string; href: string; note: string }[];
}

export const DOWNLOADS_REVIEWED = "2026-11-18";

export const DOWNLOAD_PAGES: DownloadPage[] = [
  {
    slug: "accident-information-worksheet",
    title: "Car Accident Information Worksheet (Free PDF)",
    metaTitle: "Car Accident Information Sheet — Free Printable PDF",
    description:
      "Free fillable car accident information sheet: what to collect at the scene, from the other driver and insurance to witnesses. Keep one in your glove box.",
    cardText: "Keep it in your glove box. Everything to collect at the scene of a crash.",
    whenToUse: [
      "Right after a crash, once everyone is safe and off the road.",
      "When police don't come to the scene and you need your own record of what happened.",
      "Before you call your insurer, so you have every detail in one place.",
    ],
    howTo: [
      "Print two copies and keep them in your glove box with a pen. You can also fill the PDF on your phone.",
      "At the scene, fill in the crash details first: date, time, exact location, and whether police came and the report number.",
      "Copy the other driver's details from their license and insurance card — not from memory. A photo of both (with permission) avoids mistakes.",
      "Get witness names and phone numbers before they leave. They are hard to find later.",
      "Write down what happened in order while it's fresh. Stick to facts; don't guess about speed or fault.",
      "Work through the checklist at the end, including your state's crash-reporting rule.",
    ],
    faqs: [
      {
        question: "What information should you exchange after a car accident?",
        answer:
          "At minimum: the other driver's name, phone, address, driver's license number, plate number, vehicle description, insurance company and policy number. Most states require drivers to exchange name, address and registration information, and some also require license and insurance details. Also note the police report number if police came.",
      },
      {
        question: "Should I admit fault at the scene?",
        answer:
          "No. Describe what happened factually to the police and your insurer, but don't apologize in a way that sounds like admitting fault or sign any statement other than a police form. Fault is decided later from the evidence.",
      },
      {
        question: "Do I have to report the accident to the state as well as the police?",
        answer:
          "It depends on the state. Some states (such as California and New York) require your own written report to the DMV above a damage threshold, even if police came. Others only require you to notify police. Check your state on our accident-reporting page.",
      },
      {
        question: "What if the other driver won't give me their information?",
        answer:
          "Don't argue. Photograph their plate and car, note the time and place, and call the police. Leaving a crash without exchanging the information your state requires can be an offense for them, not for you.",
      },
      {
        question: "Can I fill this in on my phone instead of printing it?",
        answer:
          "Yes. The PDF has fillable fields that work in most phone PDF apps. For an interactive version that saves as you go, use the checklist on our what-to-do-after-an-accident guide, then carry it into the My Claim tracker.",
      },
      {
        question: "What should I do if the other driver has no insurance?",
        answer:
          "Get the same details you would from any driver, call police, and tell your own insurer promptly; uninsured motorist coverage may apply. Some states also require a separate report when a driver was uninsured, as Ohio does with form BMV 3303.",
      },
    ],
    related: [
      { label: "What to do after a car accident (interactive checklist)", href: "/guides/claim-process/what-to-do-after-a-car-accident/" },
      { label: "Car accident reporting rules by state", href: "/guides/accident-reporting/" },
      { label: "Auto claim evidence checklist (PDF)", href: "/forms/claim-evidence-checklist/" },
      { label: "Car insurance claim checklist guide", href: "/guides/claim-process/auto-claim-evidence-checklist/" },
    ],
    reviewed: "2026-12-12",
    sections: [
      {
        "heading": "Why the details matter later",
        "paragraphs": [
          "Some states require your own written report after a crash, with a deadline. The details on this worksheet are what those forms ask for, so having them written down at the scene saves a second hunt."
        ]
      }
    ],
    example: {
      "heading": "Three state rules, as examples",
      "intro": "Rules differ a lot from state to state. These three show how much: one requires your own report, one only when police don't report, and one only when a driver was uninsured.",
      "caption": "Driver crash-report rules in three states",
      "headers": [
        "State",
        "When you must report",
        "To whom and by when"
      ],
      "rows": [
        [
          "California",
          "Anyone injured or killed, or property damage over $1,000",
          "DMV, form SR-1, within 10 days, even if police reported it"
        ],
        [
          "Florida",
          "Drivers must tell police right away about a crash with injury or apparent damage of $2,000 or more (since October 1, 2026); you file your own report only if police didn't",
          "Your own report when police didn't file one"
        ],
        [
          "Ohio",
          "Only a crash with an uninsured driver causing over $400 of damage or injury over $500",
          "Ohio BMV, form BMV 3303"
        ]
      ],
      "note": "Each state's page in the accident-reporting guide links to its official source. Check your own state before relying on this table."
    },
  },
  {
    slug: "claim-communication-log",
    title: "Insurance Claim Communication Log (Free PDF)",
    metaTitle: "Insurance Claim Log Template — Free Fillable PDF",
    description:
      "Free fillable insurance claim communication log. Record every call, email and letter with your adjuster — dates, names, what was agreed and next steps.",
    cardText: "Record every call, email and letter with your adjuster.",
    whenToUse: [
      "From the first call to your insurer until the claim is paid and closed.",
      "Whenever an adjuster promises something by phone — log it, then confirm it by email.",
      "Before filing a complaint with your state insurance department, which will ask for a timeline.",
    ],
    howTo: [
      "Fill in the claim number, insurer and adjuster details at the top.",
      "Add a row for every contact, the same day: date, who you spoke to, how, what was said, and the next step with its due date.",
      "After any important phone call, send a short email summarizing it (\"As we discussed today…\") and log that too.",
      "Keep the log with copies of every letter and email. If the claim stalls, the log shows exactly where and when.",
    ],
    faqs: [
      {
        question: "Why keep a log of insurance claim calls?",
        answer:
          "Phone calls leave no record. A dated log shows when you responded, what you were told and what the insurer promised. It makes follow-ups specific and is the first thing a state insurance department or attorney will ask for.",
      },
      {
        question: "Should I record my calls with the adjuster?",
        answer:
          "Recording laws differ by state — some require everyone on the call to consent. A simpler and always-legal approach is to log each call and confirm the key points in a follow-up email.",
      },
      {
        question: "How long does an insurer have to respond to me?",
        answer:
          "It depends on the state. In California an insurer has 15 calendar days to give a complete response to a communication that reasonably calls for one, and 40 calendar days after proof of claim to accept or deny the claim (10 CCR 2695.5(b) and 2695.7(b)). Ask your state insurance department for the rules where you live.",
      },
    ],
    related: [
      { label: "Insurance department complaint worksheet (PDF)", href: "/forms/insurance-complaint-worksheet/" },
      { label: "How to respond to a lowball offer", href: "/guides/claim-process/how-to-respond-to-a-lowball-offer/" },
      { label: "Filing a complaint with your state insurance department", href: "/guides/claim-process/filing-a-complaint-with-your-state-insurance-department/" },
    ],
    reviewed: "2026-12-12",
    sections: [
      {
        "heading": "The deadlines a log lets you check",
        "paragraphs": [
          "Most states set deadlines for how quickly an insurer must answer you. California's rules are some of the most specific, and they show what to look for in your own log.",
          "In California an insurer must acknowledge a notice of claim within 15 calendar days (10 CCR 2695.5(e)). It must give a complete response within 15 calendar days to any communication from you that reasonably suggests a response is expected (2695.5(b)). Once it has proof of claim, it has 40 calendar days to accept or deny the claim, in whole or in part (2695.7(b)). If it needs more time, it must say so in writing within those 40 days, list what it still needs, and send a new written notice every 30 days until it decides (2695.7(c)(1)).",
          "Other states have their own timeframes, and your state insurance department can tell you which apply. Whatever they are, a dated log is how you show that one was missed."
        ]
      },
      {
        "heading": "What to write in the \"what was said\" column",
        "paragraphs": [
          "Write down anything you could later need to prove: amounts offered, documents requested, dates promised, and the name of whoever said it. \"Adjuster said she'd look into it\" is weak. \"Adjuster D. Ruiz said the valuation report would be emailed by Friday 3/28\" is something you can follow up on.",
          "End every row with who has to act next and by when. When the next row shows nobody acted, the gap speaks for itself."
        ]
      }
    ],
    example: {
      "heading": "A filled-in example",
      "intro": "Here is what the first weeks of a total-loss claim might look like in the log. The fifth row is the one that matters: a request went unanswered past the date a response was due.",
      "caption": "Example claim communication log (invented)",
      "headers": [
        "Date",
        "Who",
        "How",
        "What was said",
        "Next step and due date"
      ],
      "rows": [
        [
          "Mar 3",
          "Claims line, rep J. Lee",
          "Phone",
          "Reported the crash; given claim number",
          "Adjuster to call within 2 business days"
        ],
        [
          "Mar 6",
          "Adjuster D. Ruiz",
          "Phone",
          "Inspection set for Mar 10 at the body shop",
          "Me: email photos by Mar 7"
        ],
        [
          "Mar 6",
          "Adjuster D. Ruiz",
          "Email sent",
          "Summary of the call; 14 photos attached",
          "Wait for inspection"
        ],
        [
          "Mar 24",
          "Adjuster D. Ruiz",
          "Email sent",
          "Asked for the valuation report and how the value was reached",
          "Response due Apr 8 (15 days)"
        ],
        [
          "Apr 9",
          "None",
          "None",
          "No reply to the Mar 24 email",
          "Me: written follow-up citing the Mar 24 date"
        ],
        [
          "Apr 11",
          "Adjuster D. Ruiz",
          "Email received",
          "Valuation report sent; offer of $14,200",
          "Me: check comparables by Apr 18"
        ]
      ],
      "note": "Every name, date and amount in this example is invented. The 15-day due date in the fourth row uses California's rule; check the rule in your own state."
    },
    sources: [
      {
        "label": "Cal. Code Regs. tit. 10, § 2695.5",
        "href": "https://www.law.cornell.edu/regulations/california/10-CCR-2695.5",
        "note": "15 calendar days to acknowledge a claim and to respond to a claimant's communication; 21 days to answer the Department of Insurance."
      },
      {
        "label": "Cal. Code Regs. tit. 10, § 2695.7",
        "href": "https://www.law.cornell.edu/regulations/california/10-CCR-2695.7",
        "note": "40 calendar days to accept or deny after proof of claim; written notice every 30 days if more time is needed."
      },
      {
        "label": "Cal. Code Regs. tit. 10, § 2695.2",
        "href": "https://www.law.cornell.edu/regulations/california/10-CCR-2695.2",
        "note": "definitions of \"notice of claim\" and \"proof of claim\"."
      }
    ],
  },
  {
    slug: "total-loss-valuation-dispute-letter",
    title: "Total-Loss Valuation Dispute Letter (Free PDF Template)",
    metaTitle: "Total Loss Dispute Letter Template — Free PDF",
    description:
      "Free fillable letter template to dispute a low total-loss offer: ask your insurer to review the valuation, list report errors and your comparable vehicles.",
    cardText: "Ask your insurer in writing to review a low total-loss valuation.",
    whenToUse: [
      "Your car was declared a total loss and the actual cash value (ACV) offer seems low.",
      "The valuation report has wrong facts — trim, options, mileage or condition.",
      "You found comparable vehicles listed or sold for more than the insurer's figure.",
    ],
    howTo: [
      "Get the full valuation report from your insurer first. You're entitled to see how they reached the number.",
      "Run your numbers through the Total-Loss Offer Audit calculator to spot errors and gaps.",
      "Fill in the letter: your offered ACV, the ACV you believe is supported, the facts that don't match, and your comparables.",
      "Keep the tone factual. Ask for a written response and the basis for their decision.",
      "Attach your evidence (use the checklist at the bottom) and keep a copy of everything you send.",
    ],
    faqs: [
      {
        question: "Can I negotiate a total-loss settlement offer?",
        answer:
          "Yes. A total-loss offer is the insurer's estimate of your vehicle's actual cash value, and you can ask them to review it with evidence — errors in the report, better comparable vehicles, and receipts for recent work or upgrades.",
      },
      {
        question: "What if the insurer won't change the offer?",
        answer:
          "Many policies include an appraisal clause that lets each side hire an appraiser, with an umpire resolving differences. You can also file a complaint with your state insurance department. See our guide on when to consider an independent appraisal or attorney.",
      },
      {
        question: "Should I cash the settlement check while disputing?",
        answer:
          "Read what the check and any release say before depositing it. Some settlement documents state that accepting payment closes the claim. If you're unsure, ask the insurer in writing whether cashing it waives your dispute.",
      },
      {
        question: "Does the insurer have to explain how it valued my car?",
        answer:
          "In some states, yes. California requires the cost of the comparables to be fully itemized and explained in writing when the offer is made (10 CCR 2695.8(b)(1)). Whatever your state, ask in writing for the full valuation report and the reason for each adjustment.",
      },
    ],
    related: [
      { label: "Total-Loss Offer Audit calculator", href: "/calculators/total-loss-offer-audit/" },
      { label: "Comparable vehicles worksheet (PDF)", href: "/forms/comparable-vehicles-worksheet/" },
      { label: "How to dispute a total-loss valuation", href: "/guides/total-loss/how-to-dispute-a-total-loss-valuation/" },
      { label: "How to read a valuation report and spot errors", href: "/guides/total-loss/reading-your-total-loss-valuation-report/" },
    ],
    reviewed: "2026-12-12",
    sections: [
      {
        "heading": "What you can ask the insurer to show you",
        "paragraphs": [
          "Ask for the full valuation report before you write. Some states require the insurer to explain its figure. California is a clear example: the cost of the comparable cars must be fully itemized and explained in writing when the offer is made (10 CCR 2695.8(b)(1)).",
          "Under the same rule, any adjustment for a difference between your car and a comparable must be itemized and shown in dollars. A deduction for your car's condition is allowed only if its documented condition was below average for that year, make and model. These are the points a dispute letter can test, line by line."
        ]
      },
      {
        "heading": "Write it so it gets a real answer",
        "paragraphs": [
          "Put one issue in each paragraph, with what the report says, what is correct, and the document that proves it. End with specific questions: which comparables were used, why each adjustment was made, and what figure the insurer will pay once the errors are fixed.",
          "Ask for a written reply by a date. In California an insurer must give a complete response within 15 calendar days to a communication that reasonably calls for one (10 CCR 2695.5(b)); other states set their own timeframes. Log the date you sent the letter."
        ]
      }
    ],
    example: {
      "heading": "A filled-in example of the disputed items",
      "intro": "This is the heart of the letter: a short list of what the report got wrong. The figures continue the comparable vehicles worksheet example.",
      "caption": "Example disputed items in a total-loss valuation (invented)",
      "headers": [
        "Item",
        "Report says",
        "Correct",
        "Proof attached"
      ],
      "rows": [
        [
          "Trim",
          "LX",
          "EX",
          "Window sticker"
        ],
        [
          "Mileage",
          "61,400",
          "52,018",
          "Odometer photo from the tow yard"
        ],
        [
          "Condition adjustment",
          "−$650, \"below average\"",
          "No deduction: no documented damage before the crash",
          "Photos from last month and a service record"
        ],
        [
          "Comparables",
          "Three LX listings, average $17,900",
          "Three EX listings, average $20,882",
          "Comparables worksheet with VINs"
        ],
        [
          "Offer",
          "$17,250",
          "$20,882 requested",
          "Difference: $3,632"
        ]
      ],
      "note": "Every figure is invented. The offer is the report's $17,900 average less its $650 condition adjustment. The requested amount is the average of the owner's three comparables, before tax, fees and deductible."
    },
    sources: [
      {
        "label": "Cal. Code Regs. tit. 10, § 2695.8",
        "href": "https://www.law.cornell.edu/regulations/california/10-CCR-2695.8",
        "note": "comparables itemized and explained in writing; adjustments itemized and shown in dollars; condition deductions only if documented below average (subsection (b)(1))."
      },
      {
        "label": "Cal. Code Regs. tit. 10, § 2695.5",
        "href": "https://www.law.cornell.edu/regulations/california/10-CCR-2695.5",
        "note": "15 calendar days to respond to a claimant's communication (subsection (b))."
      }
    ],
  },
  {
    slug: "diminished-value-claim-letter",
    title: "Diminished Value Claim Letter (Free PDF Template)",
    metaTitle: "Diminished Value Claim Letter Template — Free PDF",
    description:
      "Free fillable diminished value demand letter template. Claim the loss in your car's resale value after a repair, with a checklist of evidence to attach.",
    cardText: "Claim the loss in resale value after your car is repaired.",
    whenToUse: [
      "Your car was repaired after a crash that someone else caused, and its resale value dropped because of the accident history.",
      "You've gathered evidence of the value drop: an appraisal, dealer quotes, or market listings.",
      "Your state allows the kind of diminished-value claim you're making — check our state-law guide first.",
    ],
    howTo: [
      "Confirm your claim type: third-party (against the at-fault driver's insurer) is allowed in most states; first-party (against your own insurer) is limited.",
      "Estimate a baseline with the Diminished Value calculator, then back it up with real market evidence.",
      "Fill in the pre-loss value, post-repair value and the difference you're claiming, and explain how each was determined.",
      "Summarize the repairs, especially structural or frame work, which affects resale value most.",
      "Attach the evidence listed at the bottom and ask for a written response.",
    ],
    faqs: [
      {
        question: "What is a diminished value claim?",
        answer:
          "It's a claim for the loss in your vehicle's market value because it now has an accident and repair history, even after good repairs. Buyers typically pay less for a car with a reported accident.",
      },
      {
        question: "Is the 17c formula the right way to calculate diminished value?",
        answer:
          "It's a common insurer starting point, not a legal standard, and it often produces low numbers. Market evidence — what similar cars with and without accident history actually sell for — is usually stronger. Our 17c guide explains its history and limits.",
      },
      {
        question: "Can I claim diminished value from my own insurance?",
        answer:
          "Usually not, except in a few states and situations. Most diminished-value claims are made against the at-fault driver's insurer. See our state-law guide for first-party diminished value.",
      },
      {
        question: "How much should I ask for in a diminished value letter?",
        answer:
          "Ask for the difference your evidence supports: the value before the crash minus the value after repair, each backed by quotes, an appraisal or listings. A formula figure can be a floor for discussion, but market evidence is what an adjuster has to answer.",
      },
    ],
    related: [
      { label: "Diminished Value calculator", href: "/calculators/diminished-value-baseline/" },
      { label: "What is diminished value?", href: "/guides/diminished-value/what-is-diminished-value/" },
      { label: "First-party diminished value by state", href: "/guides/diminished-value/state-laws-first-party-diminished-value-claims/" },
      { label: "Building diminished-value market evidence", href: "/guides/diminished-value/building-diminished-value-market-evidence/" },
    ],
    reviewed: "2026-12-12",
    sections: [
      {
        "heading": "What makes a diminished value letter persuasive",
        "paragraphs": [
          "Give two values and where each came from: what the car was worth just before the crash, and what it is worth now with the repair on its record. The claim is the difference. Dealer quotes, an independent appraisal, or listings for the same model with and without accident history are all evidence. A number with no source is easy to ignore.",
          "Describe the repair in plain terms, using the repair invoice. Frame, structural and airbag work usually matter most to buyers. Say whether the accident appears on a vehicle history report, because that is what a future buyer will see.",
          "If the insurer replies with a 17c-style figure, remember that the formula is a starting point, not a legal standard. The 17c guide explains where it came from. In Georgia, the state Supreme Court held in Mabry v. State Farm (2001) that an insurer must assess diminished value when it adjusts a covered first-party claim, but it set no formula for doing so."
        ]
      }
    ],
    example: {
      "heading": "A worked example: market evidence against a 17c-style baseline",
      "intro": "Say a car with 31,000 miles had major damage, repaired properly. Here is the owner's market-based claim, with the 17c-style baseline from this site's calculator for comparison.",
      "caption": "Example diminished value claim (invented)",
      "headers": [
        "Line",
        "Amount",
        "Where it came from"
      ],
      "rows": [
        [
          "Value before the crash",
          "$28,500",
          "Average of two dealer retail quotes"
        ],
        [
          "Value after repair, with accident history",
          "$25,300",
          "Same two dealers, told about the repair"
        ],
        [
          "Diminished value claimed",
          "$3,200",
          "$28,500 − $25,300"
        ],
        [
          "17c-style baseline, for comparison",
          "$1,710",
          "$28,500 × 10% × 0.75 (major damage) × 0.80 (20,000 to 39,999 miles)"
        ]
      ],
      "note": "The car, quotes and amounts are invented. The baseline uses the same multipliers as the Diminished Value calculator. The gap between the two lines is why the letter leads with market evidence."
    },
    sources: [
      {
        "label": "Mabry v. State Farm Mut. Auto. Ins. Co., 274 Ga. 498 (2001)",
        "href": "https://storage.courtlistener.com/harvard_pdf/1418705.pdf",
        "note": "Georgia Supreme Court opinion, read in full; it requires an assessment of diminished value but sets no formula."
      }
    ],
  },
  {
    slug: "comparable-vehicles-worksheet",
    title: "Comparable Vehicles Worksheet (Free PDF)",
    metaTitle: "Total Loss Comparable Vehicles Worksheet — Free PDF",
    description:
      "Free fillable worksheet for comparable vehicle listings to check a total-loss valuation: price, mileage, distance, listing date and URL, with a summary.",
    cardText: "Collect comparable listings to check your insurer's ACV.",
    whenToUse: [
      "You're checking whether a total-loss offer matches the local market.",
      "The insurer's comparables are a different trim, far away, or much higher mileage than your car.",
    ],
    howTo: [
      "Search for the same year, make, model and trim, with mileage close to yours, near your ZIP code.",
      "Record each listing's price, mileage, seller and distance, listing date and URL. Save a screenshot too — listings disappear.",
      "Aim for at least three to five strong comparables. Note why any one is better or worse than your vehicle.",
      "Average your comparables and compare with the insurer's ACV in the summary box.",
    ],
    faqs: [
      {
        question: "What makes a good comparable vehicle?",
        answer:
          "Same year, make, model and trim; similar mileage, options and condition; listed or sold recently and close to where you live. The closer the match, the harder it is to dismiss.",
      },
      {
        question: "Should I use asking prices or sold prices?",
        answer:
          "Use both if you can and label which is which. Valuation reports often adjust asking prices down; sold prices are stronger evidence when you can find them.",
      },
      {
        question: "Can the insurer use a newer or older car as a comparable?",
        answer:
          "In California, a comparable must be the same or a newer model year, and a newer year may be used only when there aren't enough of the same year (10 CCR 2695.8(b)(1)). An older model year would not qualify there. Other states set their own rules.",
      },
    ],
    related: [
      { label: "Finding your own comparable vehicles", href: "/guides/total-loss/finding-your-own-comparable-vehicles/" },
      { label: "Total-Loss Offer Audit calculator", href: "/calculators/total-loss-offer-audit/" },
      { label: "Total-loss dispute letter (PDF)", href: "/forms/total-loss-valuation-dispute-letter/" },
    ],
    reviewed: "2026-12-12",
    sections: [
      {
        "heading": "What counts as a comparable: one state's rule",
        "paragraphs": [
          "There is no national rule, but California spells out what an insurer may use, and it is a good test for any listing. A comparable must be of like kind and quality: same manufacturer, same or newer model year, same model type, similar body type, and similar options and mileage. A newer model year may be used only when there aren't enough of the same year (10 CCR 2695.8(b)(1)).",
          "The car must have been available to buy at retail in the local market area within 90 calendar days of the final settlement offer, and it must be identified by VIN, dealer stock number or license plate. The insurer may use an asking price or a sale price. Any adjustment for differences must be fair, and it must be itemized and shown in dollars.",
          "If you live outside California, your own state may be looser or stricter. The worksheet's columns still give you the facts any adjuster or appraiser will ask for."
        ]
      },
      {
        "heading": "Turning the worksheet into a number",
        "paragraphs": [
          "Leave out any listing that doesn't match: a different trim, an older model year, or a car far from home. Average the rest and set that average beside the insurer's figure. If you have fewer than three strong comparables, say so rather than padding the list with weak ones; a short, clean list is harder to dismiss.",
          "The Total-Loss Offer Audit calculator takes the same listings and shows the gap with the arithmetic laid out."
        ]
      }
    ],
    example: {
      "heading": "A filled-in example",
      "intro": "Say an insurer valued a 2019 Honda Accord EX with 52,000 miles at $19,400. The owner found four listings within 35 miles.",
      "caption": "Example comparables for a 2019 Accord EX, 52,000 miles (invented)",
      "headers": [
        "#",
        "Vehicle",
        "Miles",
        "Price",
        "Distance",
        "Date",
        "Price type",
        "Used?"
      ],
      "rows": [
        [
          "1",
          "2019 Accord EX",
          "48,300",
          "$21,495",
          "12 mi",
          "Feb 20",
          "Dealer asking",
          "Yes"
        ],
        [
          "2",
          "2019 Accord EX",
          "55,900",
          "$20,250",
          "31 mi",
          "Mar 2",
          "Dealer asking",
          "Yes"
        ],
        [
          "3",
          "2019 Accord EX",
          "50,100",
          "$20,900",
          "18 mi",
          "Jan 29",
          "Sold",
          "Yes"
        ],
        [
          "4",
          "2018 Accord EX",
          "51,000",
          "$18,700",
          "9 mi",
          "Feb 27",
          "Dealer asking",
          "No: older model year"
        ],
        [
          "",
          "Average of 1 to 3",
          "",
          "$20,882",
          "",
          "",
          "",
          ""
        ],
        [
          "",
          "Insurer's figure",
          "",
          "$19,400",
          "",
          "",
          "",
          ""
        ],
        [
          "",
          "Difference",
          "",
          "$1,482",
          "",
          "",
          "",
          ""
        ]
      ],
      "note": "The cars, prices and dates are invented. The average is ($21,495 + $20,250 + $20,900) ÷ 3 = $20,882, rounded. Listing 4 is left out because an older model year fails the \"same or newer\" test."
    },
    sources: [
      {
        "label": "Cal. Code Regs. tit. 10, § 2695.8",
        "href": "https://www.law.cornell.edu/regulations/california/10-CCR-2695.8",
        "note": "definition of a comparable automobile, the 90-day local-market rule, asking or sale price, and itemized adjustments (subsection (b))."
      }
    ],
  },
  {
    slug: "rental-loss-of-use-log",
    title: "Rental Car and Loss-of-Use Expense Log (Free PDF)",
    metaTitle: "Loss of Use & Rental Car Expense Log — Free PDF",
    description:
      "Free fillable log for rental car and loss-of-use expenses after an accident. Track daily costs against your policy's rental limits and total what you can claim.",
    cardText: "Track every day without your car and every cost it caused.",
    whenToUse: [
      "Your car is in the shop or being evaluated as a total loss and you're paying for a rental or other transport.",
      "You're claiming loss of use from the at-fault driver's insurer.",
    ],
    howTo: [
      "Write your policy's rental limits at the top — per day and total. They're on your declarations page.",
      "Log each day: rental cost, any other transport (rideshare, transit), whether you have a receipt, and notes.",
      "Keep every receipt. Totals at the bottom become the amount you claim.",
      "Check your figures with the Loss of Use calculator before you submit them.",
    ],
    faqs: [
      {
        question: "What is loss of use in a car insurance claim?",
        answer:
          "Compensation for the time you couldn't use your vehicle because of the damage — typically rental car costs, or a daily amount if you didn't rent. It's usually claimed from the at-fault driver's insurer; your own policy's rental coverage has its own limits.",
      },
      {
        question: "How long will insurance pay for a rental car?",
        answer:
          "Your own policy's rental coverage sets a daily and total limit. A claim against the at-fault driver's insurer is generally for a reasonable repair or replacement period. Delays you document may support a longer period.",
      },
      {
        question: "Can I claim loss of use if I didn't rent a car?",
        answer:
          "Often you can ask, but how it is paid varies by state and by insurer. Log every day without the car and every cost it caused, such as rideshare, transit or a borrowed car's fuel, so you have numbers to put to the insurer.",
      },
    ],
    related: [
      { label: "Loss of Use calculator", href: "/calculators/loss-of-use-reimbursement/" },
      { label: "Rental car & loss-of-use reimbursement guide", href: "/guides/claim-process/rental-car-loss-of-use-reimbursement/" },
    ],
    reviewed: "2026-12-12",
    sections: [
      {
        "heading": "Your policy or theirs: why the totals differ",
        "paragraphs": [
          "Rental coverage on your own policy pays up to the limits printed on your declarations page, usually a daily amount and a maximum. Anything the rental costs above the daily amount is yours to pay, and the policy wording decides whether rideshare or transit counts.",
          "A claim against the at-fault driver's insurer has no printed limit. You ask for what the time without your car actually cost, and the insurer may question whether the daily rate or the number of days was reasonable. That is why the log records every day and every receipt: it is your evidence for both."
        ]
      },
      {
        "heading": "Days that are easy to miss",
        "paragraphs": [
          "Count from the day the car became undrivable, not the day the rental started. Days spent waiting for an inspection, for a repair estimate to be approved, or for parts are all days without the car. Write the reason for any delay in the notes column, with the name of whoever told you."
        ]
      }
    ],
    example: {
      "heading": "A filled-in example",
      "intro": "A driver used rideshare for two days, then rented a compact car for 28 days while the car was repaired. The table groups the days to keep it short; on the form you would write one row per day.",
      "caption": "Example rental and loss-of-use log (invented)",
      "headers": [
        "Dates",
        "Days",
        "What",
        "Daily cost",
        "Total",
        "Receipt"
      ],
      "rows": [
        [
          "Mar 3 to Mar 4",
          "2",
          "Rideshare to work",
          "Varies",
          "$79.70",
          "Yes (app)"
        ],
        [
          "Mar 5 to Apr 1",
          "28",
          "Rental, compact",
          "$52.00",
          "$1,456.00",
          "Yes"
        ],
        [
          "Total",
          "30",
          "",
          "",
          "$1,535.70",
          ""
        ]
      ],
      "note": "All figures are invented. Under an own-policy limit of $40 a day up to $1,200, the rental part would be covered at 28 × $40 = $1,120, leaving the driver $336 of the rental plus the $79.70 of rideshare unless the policy covers it. Against the at-fault driver's insurer, the driver would ask for the full $1,535.70."
    },
  },
  {
    slug: "insurance-complaint-worksheet",
    title: "Insurance Department Complaint Worksheet (Free PDF)",
    metaTitle: "How to File an Insurance Complaint — Free Worksheet PDF",
    description:
      "Free fillable worksheet for a complaint to your state insurance department about an auto claim: timeline, what went wrong, the outcome you want.",
    cardText: "Prepare a clear, complete complaint to your state insurance department.",
    whenToUse: [
      "Your insurer stopped responding, missed deadlines, or denied or underpaid a claim without a clear reason.",
      "You've already asked the insurer in writing to fix it and haven't had a satisfactory answer.",
    ],
    howTo: [
      "Collect your claim communication log and every letter and email from the insurer.",
      "Write a dated timeline: each contact, offer and response.",
      "Describe what you believe was handled unfairly, then the specific outcome you want.",
      "Find your state's insurance department in the NAIC directory and file online or by mail, attaching the documents listed.",
    ],
    faqs: [
      {
        question: "Does it cost anything to file an insurance complaint?",
        answer:
          "No. State insurance departments take consumer complaints for free. They can require the insurer to respond, but they generally can't award damages or act as your lawyer.",
      },
      {
        question: "What happens after I file a complaint?",
        answer:
          "The department usually forwards it to the insurer and asks for a written response, then reviews whether the insurer followed state law. Timelines vary by state. See our complaint guide for what a department can and can't do.",
      },
      {
        question: "How long does the insurer have to answer the department?",
        answer:
          "In California, 21 calendar days from the department's inquiry, with a complete written response and any documents requested (10 CCR 2695.5(a)). Other states set their own deadlines; your department will tell you what to expect.",
      },
    ],
    related: [
      { label: "Filing a complaint with your state insurance department", href: "/guides/claim-process/filing-a-complaint-with-your-state-insurance-department/" },
      { label: "Claim communication log (PDF)", href: "/forms/claim-communication-log/" },
      { label: "When to consider an independent appraisal or attorney", href: "/guides/claim-process/when-to-consider-an-independent-appraisal-or-attorney/" },
    ],
    reviewed: "2026-12-12",
    sections: [
      {
        "heading": "What happens to the insurer when you file",
        "paragraphs": [
          "A complaint makes the insurer answer the regulator, not just you. In California, an insurer that receives an inquiry from the Department of Insurance about a claim must send a complete written response within 21 calendar days, covering every issue raised and including any documents the department asks for (10 CCR 2695.5(a)). Other states set their own timelines.",
          "California's Department of Insurance takes complaints online, and its help page warns that paper forms may slow the process. Most departments work the same way, so file online if you can."
        ]
      },
      {
        "heading": "Point to a rule, not only to unfairness",
        "paragraphs": [
          "\"The offer is too low\" is hard for a department to act on. \"I asked for the valuation report on March 24 and had no reply for 16 days\" can be checked against a rule. Read your claim log for missed deadlines, then put each one in the timeline with its date and the document that proves it.",
          "Finish with one specific outcome: a written answer to your letter, a new valuation using the comparables you supplied, or payment of an amount already agreed. A department can press the insurer to respond, but it generally can't award damages."
        ]
      }
    ],
    example: {
      "heading": "A filled-in example timeline",
      "intro": "This is the timeline section as one driver might fill it in, continuing the claim from the communication log example.",
      "caption": "Example complaint timeline (invented)",
      "headers": [
        "Date",
        "What happened",
        "Proof attached"
      ],
      "rows": [
        [
          "Mar 3",
          "Claim reported",
          "Email with claim number"
        ],
        [
          "Mar 24",
          "Asked in writing for the valuation report",
          "Copy of my email"
        ],
        [
          "Apr 9",
          "No reply after 16 days",
          "Claim log"
        ],
        [
          "Apr 11",
          "Report received; offer of $14,200",
          "Valuation report"
        ],
        [
          "Apr 18",
          "Sent dispute letter with three comparables averaging $15,950",
          "Letter and comparables worksheet"
        ],
        [
          "May 20",
          "No reply to the dispute letter after 32 days",
          "Claim log"
        ]
      ],
      "note": "Everything here is invented. Outcome wanted in this example: a written answer to the April 18 letter and a new valuation that addresses the three comparables."
    },
    sources: [
      {
        "label": "Cal. Code Regs. tit. 10, § 2695.5",
        "href": "https://www.law.cornell.edu/regulations/california/10-CCR-2695.5",
        "note": "21 calendar days for an insurer to answer a Department of Insurance inquiry (subsection (a))."
      },
      {
        "label": "California Department of Insurance, Consumer Help",
        "href": "https://www.insurance.ca.gov/01-consumers/101-help/",
        "note": "online complaint forms, and the warning that paper forms may slow the process."
      }
    ],
  },
  {
    slug: "claim-evidence-checklist",
    title: "Auto Insurance Claim Evidence Checklist (Free PDF)",
    metaTitle: "Car Insurance Claim Checklist — Free Printable PDF",
    description:
      "Free printable checklist of documents and evidence for a car insurance claim: crash reports, photos, vehicle records, valuation reports and receipts.",
    cardText: "Every document to gather, from the crash to the settlement.",
    whenToUse: [
      "As soon as you open a claim, to see what you'll need.",
      "When the adjuster asks for documents, to check nothing is missing.",
      "Before disputing a repair estimate or total-loss offer.",
      "If you hand the claim to a public adjuster or attorney, so they have everything at once.",
    ],
    howTo: [
      "Print it or fill it on screen and tick items as you collect them.",
      "Start with the scene items while memories and photos are fresh, then work down the list as the claim moves.",
      "Store everything in one folder (paper or digital), named by date, such as \"2026-11-02 repair estimate\".",
      "Send the insurer copies, never originals, and log what you sent and when.",
      "Keep the folder until the claim is paid and any loan, repair or diminished value question is settled.",
    ],
    faqs: [
      {
        question: "What documents do I need for a car insurance claim?",
        answer:
          "Typically: the police report or report number, photos of the damage and scene, the other driver's information, your policy and claim numbers, repair estimates or the valuation report, and receipts for related costs such as towing and rental.",
      },
      {
        question: "What if I don't have a police report?",
        answer:
          "Some states let you file your own crash report when police didn't come, and some require it. Check your state's rule, and keep your own photos, notes and witness details either way.",
      },
      {
        question: "What receipts should I keep after a car accident?",
        answer:
          "Towing, storage, rental car or rideshare costs, and anything damaged in the car. If you claim against the at-fault driver's insurer, these costs can often be part of the claim.",
      },
      {
        question: "Is there a digital version that saves my progress?",
        answer:
          "Yes. The free My Claim tracker keeps your claim details, a step checklist and a log of every call and email in your browser, and reminds you to follow up.",
      },
      {
        question: "Should I send the insurer everything at once?",
        answer:
          "Send what they ask for, plus anything that clearly supports your position, and keep copies of everything. Log what you sent and when, so if something goes missing you can show it was sent.",
      },
    ],
    related: [
      { label: "Car insurance claim checklist guide", href: "/guides/claim-process/auto-claim-evidence-checklist/" },
      { label: "My Claim tracker", href: "/my-claim/" },
      { label: "Car accident reporting rules by state", href: "/guides/accident-reporting/" },
      { label: "Car accident information worksheet (PDF)", href: "/forms/accident-information-worksheet/" },
    ],
    reviewed: "2026-12-12",
    sections: [
      {
        "heading": "Which document answers which question",
        "paragraphs": [
          "Every claim turns on a few questions: what happened, who was at fault, what the damage costs, and what else you lost. Each document on the checklist answers one of them. If an adjuster asks for something, work out which question they are trying to answer; that tells you what else might help.",
          "If you want the reasons behind each item, the claim checklist guide explains them. This printable version is the one to keep in the claim folder and tick off."
        ]
      }
    ],
    example: {
      "heading": "How the checklist maps to a claim",
      "intro": "This is how the main items line up with what an insurer needs to decide, and when you'll usually need each one.",
      "caption": "Checklist items by the question they answer",
      "headers": [
        "Question",
        "Documents that answer it",
        "Usually needed"
      ],
      "rows": [
        [
          "What happened?",
          "Police report or number, your own notes, photos of the scene, witness details",
          "First days of the claim"
        ],
        [
          "Who was at fault?",
          "Police report, witness statements, photos of vehicle positions, dashcam video",
          "Before the insurer decides liability"
        ],
        [
          "What does the damage cost?",
          "Repair estimates, supplements, or the total-loss valuation report",
          "Once the car is inspected"
        ],
        [
          "What was the car worth?",
          "Purchase records, service history, receipts for recent work, comparable listings",
          "If the car is totaled or you claim diminished value"
        ],
        [
          "What else did you lose?",
          "Towing, storage, rental and rideshare receipts; items damaged in the car",
          "Throughout, while the car is out of use"
        ]
      ],
      "note": "Which documents you need, and when, varies by insurer and state. The insurer can tell you what it still needs for your claim."
    },
  },
];
