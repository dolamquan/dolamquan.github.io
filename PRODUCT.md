# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js (React), chosen by the user. Static export (`output: "export"`) so it can host on GitHub Pages, Netlify or Vercel without a server. Project lives at `Graduate Application\Website` (OneDrive). `node_modules`, `.next` and `out` are rebuilt locally with `npm install` and `npm run build`.

## Users

Primary: graduate admissions committees and prospective faculty advisors (M.S. CS applications, cycle 2026–27) who click through from an application, SoP or email. They skim in minutes, wanting to see what research questions Quan has worked on, what he personally built, how rigorous the methods were, and who supervised it. Secondary: research collaborators and industry recruiters.

## Product Purpose

A personal academic website for Quan Do, CSE undergraduate at Santa Clara University (expected June 2027). It presents research, publications in preparation, academics, industry experience, projects, and teaching/community service. Success: a faculty reader leaves able to state Quan's research threads and one concrete contribution from each, and knows how to reach him or download the CV.

## Positioning

Research spans three threads that most applicants would not hold together: ML for computer systems (coherence-aware RL cache replacement in ChampSim), evaluation and reliability of LLMs (journalistic source annotation benchmark), and responsible AI (Markkula Center sourcing ethics). ARDC (AI training-data governance) is industry experience, not research. The through-line is careful measurement: building the substrate, verifying it (653 tests / 14,348 assertions; scoring-bug audit), then evaluating.

## Capabilities and Constraints

- Sections: research, publications, education/academics, industry experience, selected projects, teaching & community, skills, contact.
- Contact shown: email qldo@scu.edu, linkedin.com/in/do-quan0310, github.com/dolamquan. Phone number is NOT shown on the site.
- CV download: `public/QuanDo_CV.pdf` is a copy of `Resume/QuanDo_MS_v4.pdf` (current CV as of 2026-12-08). Note: that PDF contains the phone number.
- Headshot: user will supply; the site reserves a slot at `public/headshot.jpg`.
- Hosted on GitHub Pages at https://dolamquan.github.io (Actions workflow `.github/workflows/deploy.yml`).

## Evidence on Hand

Source: `Graduate Application/Resume/QuanDo_MS_v4.pdf`, SoP draft, contribution essay.
- Manuscript [1]: Andrew Vattuone, Ryan Vattuone, Quan Do, Radhika Grover. "Coherence-Aware Reinforcement Learning Cache Replacement for Multicore Private Caches" (working title), in preparation 2027.
- Manuscript [2]: Subramaniam Vincent, Takaaki Kobayashi, Suha Zariya, Aasshka Vasudev, Quan Do. "Benchmarking LLMs for Journalistic Source Annotation" (working title), in preparation, for submission February 2027. All five authors are marked * equal contribution (co-first authors).
- Education also includes Stanford University, Undergraduate Summer Visitor (non-degree), Summer 2024: GPA 3.85, CS 109 and CS 161, 10 units.
- Projects: Far from Help (CSEN 281 wildfire capstone, Dec 2026: PR-AUC 0.198, 7.8× random, ROC-AUC 0.863, 2.1× more large fires avoided); Agent Control Tower (Oct 2026).
- Metrics that may be quoted: 94.3% statement recall, 95.6% precision, ≤1.8-pt run-to-run SD, 50 stories / 1,049 source rows, justification agreement 48.3% → 53.1%, 653 tests / 14,348 assertions, 24-case validation suite, 3 ordering races, 14 SPEC CPU2017 workloads, 17 API routes, 528-outlet typology, 100+ websites, 5+ policy briefs, team of 5 engineers, 122 tests, 30+ students/quarter, 50+ first-year students. GPA 3.886. Tau Beta Pi, University Honors Program.
- rl_mesi evaluation is ongoing: there are NO results numbers for it. Never fabricate a speedup or hit-rate gain.
- No testimonials, awards beyond those listed, or press exist.

## Product Principles

1. Research first, stated as questions: each thread leads with the question it asks.
2. Show the work, not adjectives: concrete mechanisms and real numbers from the CV.
3. Honest status: in-preparation and ongoing work is labeled as such.
4. Fast to skim for a busy faculty reader; depth available on demand.

## Accessibility & Inclusion

WCAG 2.2 AA; full keyboard navigation; respects prefers-reduced-motion; readable print stylesheet is a plus (faculty print pages).
