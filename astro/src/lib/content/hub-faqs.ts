/**
 * Short FAQs for the hub and index pages, keyed by path. Each answer
 * summarizes what the linked guides already establish (with their sources);
 * nothing here is a fact the guides don't support.
 */
import type { FaqItem } from "@lib/seo/faq-schema";

export const HUB_FAQS: Record<string, FaqItem[]> = {
  "/": [
    {
      question: "Which calculator should I start with?",
      answer:
        "If you're not sure, the tool finder asks what happened to your car and points you to the right calculator, guide and form for that situation.",
    },
    {
      question: "Is FairClaimCalculator connected to an insurance company?",
      answer:
        "No. The site has no financial relationship with any insurer, law firm or appraisal company, and it is funded by display advertising. The calculators show their arithmetic so you can check every step yourself.",
    },
    {
      question: "Does anything I type get sent anywhere?",
      answer:
        "No. The calculators run in your browser, and what you type stays there. There is no sign-up and no email form before you see a result.",
    },
  ],
  "/guides/": [
    {
      question: "What is the difference between a first-party and a third-party claim?",
      answer:
        "A first-party claim is made on your own policy, such as collision coverage. A third-party claim is made against the at-fault driver's liability coverage. They follow different rules for deductibles, deadlines and what can be claimed, and the claims and disputes guides explain both, with examples of when each one makes sense.",
    },
    {
      question: "What if I disagree with the insurer's decision?",
      answer:
        "Ask for the reasons in writing, check them against your evidence, and reply with a factual letter. If that doesn't resolve it, your policy may have an appraisal clause, and your state insurance department takes complaints for free.",
    },
    {
      question: "Do these guides cover my state?",
      answer:
        "The guides explain how claims work everywhere in the U.S. and point out where states differ. The state pages give each state's own rule for crash reporting and for when a car counts as a total loss, each checked against the state's statute or official page. When a guide uses one state as an example, it says which state.",
    },
    {
      question: "Where do the facts in the guides come from?",
      answer:
        "From primary sources: state statutes and regulations, insurance department pages, court opinions and government consumer guides. Each guide lists its sources, and every source is recorded in the public source register. When an original document couldn't be found, the guide says so rather than repeating a claim as fact.",
    },
    {
      question: "Do I need a lawyer for a car damage claim?",
      answer:
        "Many vehicle-damage claims are settled without one. The guide on when to get an appraiser or attorney walks through the signs that outside help is worth paying for, such as a large gap between the offer and your evidence, a denied claim, or an injury. These guides are educational, not legal advice.",
    },
    {
      question: "Does the site cover injury claims?",
      answer:
        "No. It covers damage to your vehicle and the costs that come with it: total losses, diminished value, rentals, low offers and complaints. For an injury claim, talk to a licensed attorney in your state.",
    },
    {
      question: "How current are the guides?",
      answer:
        "Each guide shows the date it was last reviewed, meaning the day its sources and figures were last checked. State rules that change are tracked, and the pages that depend on them are updated when they do.",
    },
  ],
  "/forms/": [
    {
      question: "Can I fill in the forms on my phone?",
      answer:
        "Yes. The PDFs have fillable fields that work in most phone and computer PDF readers, and you can also print them and fill them in by hand. Save a filled copy each time you update it, so you keep a dated record.",
    },
    {
      question: "How should I send a letter to the insurer?",
      answer:
        "Send it in a way that leaves a dated record, such as email to your adjuster or certified mail, and keep a copy. Note the date in your claim log along with the date a reply is due.",
    },
    {
      question: "What should I attach?",
      answer:
        "Copies of the documents that prove each point in the letter, never originals: the valuation report, your comparable listings, photos, receipts or quotes. List the attachments at the end of the letter so nothing goes missing without notice.",
    },
    {
      question: "Which form do I need?",
      answer:
        "Right after a crash, the accident information sheet. While a claim is open, the claim log and the evidence checklist. For a totaled car, the comparable vehicles worksheet and the dispute letter. For a repaired car that lost value, the diminished value letter. For a rental, the loss-of-use log. If the insurer stops responding, the complaint worksheet.",
    },
    {
      question: "Do I need to sign up or pay to download them?",
      answer:
        "No. Every form is a free PDF you can fill in on screen or print, with no email or sign-up. Each form's page also lists every field in it as plain text, so you can see what it asks for before you download it.",
    },
    {
      question: "Are the letter templates legally binding?",
      answer:
        "No. A letter is a written request with your evidence attached. It creates a dated record and asks the insurer for a written answer, which is often what moves a stalled claim. Edit it to match your facts and keep a copy of everything you send.",
    },
    {
      question: "Can I use these forms instead of my insurer's forms?",
      answer:
        "Use them alongside, not instead. If your insurer or your state requires a particular form, such as a proof-of-loss form or a state crash report, fill that in too. These forms help you gather the facts those official forms ask for.",
    },
  ],
  "/guides/diminished-value/": [
    {
      question: "Is diminished value the same as the repair bill?",
      answer:
        "No. The repair bill pays to fix the car. Diminished value is what the car is still worth less afterward, because buyers pay less for a car with an accident on its history. It is claimed on top of the repairs, where the law and your claim type allow it.",
    },
    {
      question: "When is an independent appraisal worth it?",
      answer:
        "When the amount at stake is large, or when the insurer rejects your quotes. A written appraisal from an independent appraiser is strong evidence, but it costs money, so compare its fee with the gap between the offer and what your evidence supports before you order one.",
    },
    {
      question: "Can I claim diminished value on my own policy?",
      answer:
        "Usually it's harder than claiming from the at-fault driver's insurer, and the rules vary by state and policy. Georgia is the best-known case: in Mabry v. State Farm (2001) its Supreme Court held that an insurer must assess diminished value when it adjusts a covered first-party claim. The state-by-state guide covers the rest.",
    },
    {
      question: "Is the 17c formula a legal standard?",
      answer:
        "No. It is a starting point that some insurers use. The Mabry opinion required diminished value to be assessed but set no formula, and the documents behind the formula's reported origin in a later settlement couldn't be found. The 17c guide explains its history and limits.",
    },
    {
      question: "How is a 17c-style baseline worked out?",
      answer:
        "Start with 10% of the car's value before the crash, then multiply by a damage factor (1 for severe down to 0 for none) and a mileage factor (1 under 20,000 miles, falling to 0 at 100,000). A $28,500 car with major damage and 31,000 miles comes to $28,500 × 10% × 0.75 × 0.80 = $1,710.",
    },
    {
      question: "What evidence works best?",
      answer:
        "Evidence from the market: dealer quotes for your car before and after the repair, an independent appraisal, or listings for the same model with and without accident history. A number backed by quotes is harder for an adjuster to dismiss than a formula figure.",
    },
  ],
  "/guides/claim-process/": [
    {
      question: "What should I do in the first days after a crash?",
      answer:
        "Make sure everyone is safe, exchange details with the other driver, photograph the cars and the scene, and get witness contacts. Check whether your state requires a crash report and by when. Tell your insurer promptly, and keep every receipt for towing, storage and rental from the start.",
    },
    {
      question: "Should I claim from my own insurer or the other driver's?",
      answer:
        "It depends on your coverage and on whether fault is clear. Claiming on your own collision coverage can be quicker but usually means paying your deductible first. Claiming from the at-fault driver's insurer avoids your deductible but waits on their decision about fault. The first-party vs. third-party guide compares the two.",
    },
    {
      question: "How long does an insurer have to respond?",
      answer:
        "Each state sets its own deadlines. California's are specific: 15 calendar days to acknowledge a claim, 15 days to answer a communication that calls for a reply, and 40 days after proof of claim to accept or deny it. Log every contact with its date so you can tell when a deadline has passed.",
    },
    {
      question: "When should I file a complaint with the state?",
      answer:
        "After you've asked the insurer in writing to fix the problem and haven't had a reasonable answer. Filing is free. The department forwards your complaint to the insurer and asks for a written reply; in California the insurer has 21 days to answer the department. It generally can't award you damages.",
    },
  ],
  "/calculators/": [
    {
      question: "Can I print or save my results?",
      answer:
        "Yes. The calculators have a print button that also lets you save the result as a PDF from your browser's print dialog, so you can attach the arithmetic to a letter or keep it with your claim file. A printed result shows every input you entered, so an adjuster can follow it line by line.",
    },
    {
      question: "Do the calculators tell me what I'm legally owed?",
      answer:
        "No. They do the arithmetic on the figures you enter and show each step, so you can check an insurer's numbers and see where they differ. What you are owed depends on your policy, your state's law and the facts of your claim.",
    },
    {
      question: "How are the calculators checked?",
      answer:
        "Each one is versioned, tested code. The site's automated test suite checks every calculator's math, including edge cases, before any change is published. Each calculator shows its formula, its sources and the date it was last reviewed.",
    },
    {
      question: "Do I need to create an account?",
      answer:
        "No. There is no sign-up, and what you type stays in your browser. If you want to keep your claim details between visits, the My Claim tracker saves them in your browser only.",
    },
  ],
  "/guides/total-loss/": [
    {
      question: "Does the insurer have to pay sales tax on a totaled car?",
      answer:
        "It depends on the state. California requires tax, transfer fees and the unused registration to be included in the settlement whether or not you buy a replacement. Other states handle it differently. The sales tax guide compares four states' rules, each read at the official source.",
    },
    {
      question: "Can I keep my totaled car?",
      answer:
        "Often, yes. The insurer pays the value minus a salvage deduction, and the car usually needs a salvage title before it can be repaired and inspected. The salvage title guide and salvage calculator show how the numbers work.",
    },
  ],
  "/check-my-offer/": [
    {
      question: "I paid for a rental while my car was out of use. Can I get it back?",
      answer:
        "Often, at least in part. Your own policy's rental coverage pays up to its printed daily and total limits. A claim against the at-fault driver's insurer can include reasonable rental costs. The loss-of-use calculator shows what each would pay and what would be left over.",
    },
    {
      question: "How do I keep track of everything while the claim is open?",
      answer:
        "The free My Claim tracker keeps your claim number, contacts, a step checklist and a dated log of every call and email in your browser. If you prefer paper, the claim communication log and evidence checklist are free printable PDFs.",
    },
    {
      question: "My car was totaled. Which tool do I start with?",
      answer:
        "If you're not sure it's a total loss yet, the threshold checker compares the repair estimate with your state's rule. Once you have an offer, the totaled car value calculator checks the valuation report and its comparables. Then the settlement check breakdown shows how the value turns into your check.",
    },
    {
      question: "My car was repaired. Is there anything to claim?",
      answer:
        "Possibly diminished value: the drop in resale value because the car now has an accident history. The diminished value calculator gives a 17c-style baseline beside market listings. Also log any rental costs with the loss-of-use calculator.",
    },
    {
      question: "I owe more on my loan than the car is worth. What now?",
      answer:
        "Use the gap calculator to see how much would still be owed after the settlement pays the lender. If you have GAP coverage, its terms decide how much of that it pays.",
    },
    {
      question: "The insurer's offer seems low. What should I do?",
      answer:
        "Ask for the full valuation report, check it line by line with the offer calculator, and gather your own comparable cars. Then send a factual dispute letter with your evidence. The claim letter builder can draft it for you.",
    },
  ],
};
