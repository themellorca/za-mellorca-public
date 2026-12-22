---
hub: patterns
record_id: PAT-246
slug: the-operational-risk-of-unknown-data-lineage
title: The Operational Risk of Unknown Data Lineage
description: When nobody can say where a management figure comes from or what happened to it on the way, every surprising number becomes a week-long investigation and every upstream change a hidden risk.
lead: When nobody can say where a management figure comes from or what happened to it on the way, every surprising number becomes a week-long investigation and every upstream change a hidden risk.
category: Data Quality, Ownership & Governance
published_date: 2026-12-22
updated_date: 2026-12-22
eyebrow: Data Quality, Ownership & Governance
pattern_family: Data Quality, Ownership & Governance
observable_condition: When a key management figure looks wrong, it takes days to trace its sources and steps, and upstream system changes alter reported results without warning.
primary_identification: Unknown data lineage: the path from source systems through exports and transformations to reports is undocumented and unowned.
commercial_value_dimensions: Decision quality, risk, management time and resilience
sources:
  - provenance - Glossary - CSRC | https://csrc.nist.gov/glossary/term/provenance
  - Data lineage - Power BI | https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-data-lineage
related:
  - When Manual Data Cleaning Becomes a Permanent Role | /patterns/when-manual-data-cleaning-becomes-a-permanent-role/
  - When poor data quality becomes an automation failure | /patterns/when-poor-data-quality-becomes-an-automation-failure/
  - When nobody knows which system holds the correct data | /patterns/when-nobody-knows-which-system-holds-the-correct-data/
summary: When nobody can say where a management figure comes from or what happened to it on the way, every surprising number becomes a week-long investigation and every upstream change a hidden risk.
layout: plain
---
## Observable condition

A Stellenbosch wine export and logistics agent with about thirty staff produces a monthly management pack for its owners. One page shows gross margin per shipment. In October the figure for the largest European customer dropped sharply, and the owners asked why.

Nobody could answer quickly. The margin figure came from a summary sheet, which pulled from another workbook, which combined an export from the freight system with exchange rates typed in by the financial manager and a cost allocation built years ago by an employee who has since left. Somewhere along that chain, something had changed. It took a week of tracing formulas and comparing old copies to discover that a new cost type had been added in the freight system and was being counted twice.

The number was wrong for a month. Decisions about pricing for that customer had already been discussed on the basis of it.

## Realisation

The realisation is that a figure you cannot trace is a figure you cannot defend. Most management numbers pass through several steps: capture, export, transformation, combination and presentation. When nobody knows those steps, every unexpected result becomes an investigation, and every change in a source system is a risk that nobody sees coming.

Knowing where data came from, and what happened to it along the way, is not an academic concern. It is what lets a business answer "is this right?" in minutes rather than days.

**Realisation prompt:** pick the single most important number in your monthly report. Ask the person who produces it to draw, on one page, every source and step it passes through.

## Identification

This is a pattern of unknown data lineage. The visible symptom is a long, stressful investigation whenever a key figure looks wrong. The common assumption is that the report contains an error that someone made. The structural cause is that the path from source to report was never documented or owned, so changes upstream break figures downstream without warning, and nobody can trace the effect back to its origin.

It overlaps with [when your dashboard is really a manually updated spreadsheet](/patterns/when-your-dashboard-is-really-a-manually-updated-spreadsheet/), which focuses on the manual labour of producing reports. This pattern is about traceability: even an automated report is risky if nobody knows what feeds it.

## Diagnosis

- **Chains of workbooks.** Figures pass through several linked spreadsheets, each built by a different person at a different time.
- **Undocumented transformations.** Allocations, exclusions, currency conversions and adjustments are buried in formulas or queries without explanation.
- **Upstream changes go unnoticed.** New codes, fields or categories in a source system alter results without anyone downstream being told.
- **Knowledge sits with individuals.** The person who understood the chain has moved on, or is the only one who can fix it.
- **No owner of the path.** Each step has a user, but nobody is responsible for the journey from source to report.

## Commercial impact

The commercial value at stake is decision quality, risk, management time and resilience.

Decisions are made on numbers that may be wrong, and nobody can quickly prove otherwise. Pricing, customer, staffing and investment choices are only as sound as the figures behind them.

Risk increases with every change. Adding a product line, a cost code or a new system can quietly alter reported results. Without lineage, the business finds out after the fact, if at all.

Management time is consumed by investigation. Senior people spend days tracing formulas instead of acting on results.

Resilience is low. When the one person who understands the chain is unavailable, reporting stalls or continues unchecked.

## Common misidentification

The usual misreading is that the report needs a better design or a new reporting tool. A new tool built on the same undocumented sources inherits the same uncertainty.

A second is to blame the person who produces the report. They are usually maintaining a chain they did not design and cannot fully see.

A third is to assume lineage only matters for large organisations with data teams. Small businesses often have fewer controls and more key-person dependence, which makes traceability more important, not less.

## Possibility

The possibility is that every important figure has a known path: where its data originates, what steps change it, and who owns each step. When something looks wrong, the business can walk that path in minutes.

The concept is well defined. NIST's glossary describes [provenance](https://csrc.nist.gov/glossary/term/provenance) as the chronology of the origin, development, ownership, location and changes to a system or its data, and also as metadata describing where data originated. Some tools now show this path directly. Microsoft's documentation on [data lineage in Power BI](https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-data-lineage) describes a lineage view that shows the connections from data sources through semantic models to reports, including the last refresh time, to help answer questions such as what happens if a piece of data changes or why a report is not up to date.

Where reports are still spreadsheet-based, a simple written map of sources and steps achieves much of the same benefit.

## Intervention

Begin with the five figures that matter most to owners and managers. For each, document the source systems, the exports, the transformations and the people involved. Keep it to one page per figure.

Where a step involves manual adjustments or hand-typed values, write down what is done and why. Where a chain of workbooks exists, consider consolidating it into fewer, documented steps or into a reporting tool that records lineage itself.

Ask source-system owners to tell the report owner whenever codes, fields or categories change. Add a simple reconciliation check, such as comparing a total against the source, so that breaks are caught early.

## Practical next actions

1. Choose the five figures in your management reporting that drive the most important decisions.
2. Map each one from source system to final report on a single page, naming every step and person.
3. Write down every manual adjustment, allocation or typed-in value and the reason for it.
4. Name an owner for each figure who is responsible for the whole path, not just the final step.
5. Set up a notice from source-system owners whenever codes, fields or categories change.
6. Add a reconciliation check that compares each key total against its source every month.

## Common questions

### Do we need special software to track data lineage?

Not to start. A one-page map per key figure, kept up to date, gives most of the benefit. Reporting tools with built-in lineage views become useful as the number of reports grows.

### How detailed should the map be?

Detailed enough that someone new could follow the figure from source to report and explain each change. If a step needs a conversation with one specific person to understand, it needs more detail.

### Who should own a figure's lineage?

Usually the person who presents or relies on the figure, such as the financial manager for margin. They do not need to perform every step, but they should know every step and be told when one changes.

## Diagnostic questions

- How long does it take to explain an unexpected movement in your key management figures?
- Could anyone other than the usual preparer trace your margin figure back to its sources?
- How many linked spreadsheets sit between your systems and your board or management pack?
- Are source-system changes ever communicated to the people who produce reports?
- Which figures depend on a manual adjustment that nobody has written down?

## Bottom line

A number without a known origin and path is an opinion with decimals. Mapping and owning the journey from source to report lets the business trust its key figures, see the effect of changes before they mislead, and answer hard questions quickly.

## Article summary

If every surprising figure in your reporting triggers days of tracing spreadsheets and old copies, the problem is unknown data lineage rather than a single error. Mapping sources, steps and owners for your most important numbers improves decision quality, reduces risk from upstream changes and lowers dependence on individuals. Our page on [data, reporting and visibility](/topics/data-reporting-and-visibility/) and our [digital systems audit](/services/digital-systems-audit/) service explain how we help trace these paths. If this sounds familiar, [explore our solutions](/solutions/) or [start a conversation](/contact/) about the numbers you rely on.
