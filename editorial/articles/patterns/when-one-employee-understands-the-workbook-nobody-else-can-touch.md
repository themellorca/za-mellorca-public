---
hub: patterns
record_id: PAT-266
slug: when-one-employee-understands-the-workbook-nobody-else-can-touch
title: When One Employee Understands the Workbook Nobody Else Can Touch
description: Pricing or planning logic lives in a workbook only its author can safely change. Every update waits for them, nobody checks their work, and a junior hire still sends inputs to the senior colleague.
lead: Pricing or planning logic lives in a workbook only its author can safely change. Every update waits for them, nobody checks their work, and a junior hire still sends inputs to the senior colleague.
category: Spreadsheet Dependency & Shadow Operations
published_date: 2026-12-23
updated_date: 2026-12-23
eyebrow: Spreadsheet Dependency & Shadow Operations
pattern_family: Spreadsheet Dependency & Shadow Operations
observable_condition: One employee maintains a pricing or planning workbook that everyone else is afraid to edit, so every change waits for them.
primary_identification: Single-custodian logic: business rules are encoded in undocumented, unlabelled and untested formulas, so understanding and changing them depends on one person's memory.
commercial_value_dimensions: Speed of change, pricing accuracy, continuity and scalability
sources:
  - Display the relationships between formulas and cells - Microsoft Support | https://support.microsoft.com/en-us/office/display-the-relationships-between-formulas-and-cells-a59bef2b-3701-46bf-8ff1-d3518771d507
  - Overview of Excel tables - Microsoft Support | https://support.microsoft.com/en-us/office/overview-of-excel-tables-7ab0bb7d-3a9e-4b56-a3c9-6c94334e492c
  - Horror Stories - European Spreadsheet Risk Interest Group | https://eusprig.org/research-info/horror-stories/
related:
  - Why Teams Keep Creating Trackers for Things the System Should Track | /patterns/why-teams-keep-creating-trackers-the-system-should-handle/
  - The hidden risk of one file controlling an operation | /patterns/the-hidden-risk-of-one-file-controlling-an-operation/
  - The Cost of Rebuilding the Same Spreadsheet Every Month | /patterns/the-cost-of-rebuilding-the-same-spreadsheet-every-month/
summary: Pricing or planning logic lives in a workbook only its author can safely change. Every update waits for them, nobody checks their work, and a junior hire still sends inputs to the senior colleague.
layout: plain
---
## Observable condition

A packaging manufacturer in Germiston with about a hundred and ten staff prices every tender from one workbook. The estimator who built it eight years ago enters board grade, print colours, run length and delivery distance, and the workbook returns a price with material, machine time, waste and margin built in. Sales trusts it completely.

Nobody else edits it. When the board supplier raised prices, the change waited four days until the estimator was back from a site visit. When a new die-cutting machine arrived, its rates were added by the estimator after hours. A junior estimator was hired a year ago to share the load, and she still sends her inputs to her senior colleague to run through "the real sheet" because she was told not to touch the formulas.

## Realisation

The realisation is that the risk is not only what happens if this person leaves. It is what happens every day while they stay. Every price update, every new product and every correction queues behind one person. The business has turned an individual into the only route through which its pricing logic can change, and it has done so without ever deciding to.

The workbook is also untested by anyone else. Its owner checks their own work, which is the one form of review least likely to catch a long-standing error.

**Realisation prompt:** ask a capable colleague to change one rate in your most important workbook and explain which results will move. Watch how long it takes, and whether they are willing to try.

## Identification

This is a pattern of single-custodian logic. The visible symptom is a workbook that one person maintains and everyone else is afraid to touch. The common assumption is that the author is simply very good with Excel and the answer is to train a backup. The structural cause is that business rules such as pricing, scheduling or costing have been encoded in cell formulas that are undocumented, unlabelled and untested, so understanding them requires the author's memory.

It differs from [when only one person knows where the report's numbers come from](/patterns/when-only-one-person-knows-where-the-reports-numbers-come-from/), which is about how reported figures are assembled. This pattern concerns an operational workbook that makes decisions, and the change bottleneck it creates as well as the continuity risk.

## Diagnosis

- **Rules live in formulas, not words.** The pricing policy exists only as nested formulas. Nobody has written down what the workbook is meant to do, so nobody can check whether it does it.
- **Cell addresses instead of names.** A formula that refers to Rates!F47 tells a reader nothing. Microsoft's [overview of Excel tables](https://support.microsoft.com/en-us/office/overview-of-excel-tables-7ab0bb7d-3a9e-4b56-a3c9-6c94334e492c) describes structured references, which let formulas use table and column names instead of addresses, and calculated columns that apply one formula to a whole column.
- **Inputs, rules and outputs are mixed.** Rates, assumptions and results sit on the same sheets, so it is unclear which cells may be changed safely.
- **No second reviewer.** Changes are made and checked by the same person, often under time pressure.
- **Fear is rational.** Others avoid the workbook because a change can break something they cannot see. Without tools to trace the effect of a change, that caution is sensible.

## Commercial impact

The commercial value at stake is speed, accuracy, continuity and the ability to scale.

Speed is lost when quotes, price changes and new products wait for one person's availability. In tender-driven work, a delay can mean a missed deadline.

Accuracy is exposed because the logic has had no independent review. The European Spreadsheet Risks Interest Group keeps a collection of [spreadsheet horror stories](https://eusprig.org/research-info/horror-stories/) drawn from public reports, covering financial losses, data exposure and other harm where spreadsheets were used without adequate controls. Many involve exactly this kind of unreviewed logic.

Continuity is the obvious risk: illness, resignation or retirement leaves the business unable to price with confidence. Scalability suffers because hiring more estimators does not add capacity if they cannot use the core tool.

## Common misidentification

The first misreading is that a backup person just needs a training session. Without a written description of the rules and a workbook laid out to be read, training transfers habits rather than understanding.

The second is to lock the workbook down further. Protection may prevent accidental changes, but it deepens the dependency on the one person with the password.

The third is to rush into replacing the workbook with software. Until the rules are written down, any replacement will be built on the same undocumented logic, and the author will still be the only person who can say whether it is right.

## Possibility

The possibility is that the workbook's logic becomes something the business owns rather than something one person remembers. The rules are written in plain language. Inputs, calculations and outputs sit on separate, labelled sheets. Formulas refer to named tables and columns. A second person can make routine changes and understands what they affect, and every significant change is checked by someone other than its author.

Excel already includes some of the tools needed. Its [Trace Precedents and Trace Dependents commands](https://support.microsoft.com/en-us/office/display-the-relationships-between-formulas-and-cells-a59bef2b-3701-46bf-8ff1-d3518771d507) draw arrows from a formula to the cells that feed it, and from a cell to the formulas that rely on it, level by level. Walking through the main results this way, together with the author, is often the fastest route to a written map of the logic.

## Intervention

Begin with a set of recorded walkthrough sessions in which the author explains each sheet to a second person, who writes down the rules in plain language. Treat the written rules, not the workbook, as the reference.

Restructure the workbook gradually: one sheet for inputs and rates, one for calculations, one for results. Convert rate lists to tables and replace cell addresses with structured references where practical.

Build a small set of test cases, such as five past tenders with known correct prices, and rerun them after every change. Agree that changes to rates or rules are made by one person and checked by another.

Once the logic is documented and tested, the business can decide calmly whether it should stay in Excel or move into a pricing or ERP system.

## Practical next actions

1. Identify the workbooks that only one person can safely change.
2. Schedule walkthroughs with each author and write the rules in plain language.
3. Separate inputs, calculations and outputs onto labelled sheets.
4. Convert key ranges to tables and use structured references in core formulas.
5. Create test cases with known answers and rerun them after every change.
6. Have a second person make the next routine update under supervision.

## Common questions

### Is it wrong for one person to build an important workbook?

No. Someone has to build it, and the author's knowledge is valuable. The problem starts when nobody else can understand, change or check it.

### How long does documenting a complex workbook take?

It depends on size and complexity, but it is usually done in a series of short sessions rather than one project. Starting with the results the business relies on most keeps the effort focused.

### Should we replace the workbook with a system?

Perhaps, but not before the rules are written down and tested. A documented workbook gives you a specification for any replacement and a way to check that it gives the same answers.

## Diagnostic questions

- Which workbooks would stop being updated if one person were away for a month?
- Are the rules inside those workbooks written down anywhere else?
- How many changes are waiting for the author right now?
- When were the workbook's results last checked by someone other than the author?
- Could a new hire find which cells are inputs and which are calculations?

## Bottom line

A workbook that only one person can touch is a continuity risk and a daily bottleneck. Writing down its rules, laying it out to be read and testing it against known answers moves the logic from one person's memory into the business, which is where it belongs.

## Article summary

If one employee is the only person who can safely change a workbook your business depends on, pricing or planning decisions are queued behind them and exposed if they leave. Documenting the rules and restructuring the workbook spreads that knowledge and reduces errors. Our pages on [resilience and key-person risk](/topics/resilience-and-key-person-risk/) and our [digital operations](/services/digital-operations/) service explain how we approach this. If it sounds familiar, [explore our solutions](/solutions/) or [start a conversation](/contact/) about the workbooks nobody else can touch.
