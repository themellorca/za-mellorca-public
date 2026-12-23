---
hub: patterns
record_id: PAT-274
slug: when-the-real-problem-is-the-process-behind-the-spreadsheet
title: When the Real Problem Is the Process Behind the Spreadsheet
description: Claims arrive by email, phone and driver, and whoever hears first adds a row. The file is blamed for slow outcomes, but nobody agrees who decides, what evidence is needed or when a claim is done.
lead: Claims arrive by email, phone and driver, and whoever hears first adds a row. The file is blamed for slow outcomes, but nobody agrees who decides, what evidence is needed or when a claim is done.
category: Spreadsheet Dependency & Shadow Operations
published_date: 2026-12-23
updated_date: 2026-12-23
eyebrow: Spreadsheet Dependency & Shadow Operations
pattern_family: Spreadsheet Dependency & Shadow Operations
observable_condition: A shared spreadsheet used to handle claims or requests is chaotic and blamed for slow outcomes, but users disagree on owners, decisions and when items are complete.
primary_identification: An undefined process expressed through a spreadsheet: the work has no agreed entry point, owner, decision rules, required information or time standard, so the file records each person's improvisation.
commercial_value_dimensions: Customer experience, cost, accuracy and protection of future system investment
sources:
  - Overview of process mining in Power Automate - Power Automate | https://learn.microsoft.com/en-us/power-automate/process-mining-overview
  - Horror Stories - European Spreadsheet Risk Interest Group | https://eusprig.org/research-info/horror-stories/
related:
  - The Signs That a Spreadsheet Should Become a Proper Workflow | /patterns/signs-a-spreadsheet-should-become-a-proper-workflow/
  - Why Spreadsheet-Based Approvals Create Invisible Bottlenecks | /patterns/why-spreadsheet-based-approvals-create-invisible-bottlenecks/
  - When Spreadsheet Access Becomes a Governance Problem | /patterns/when-spreadsheet-access-becomes-a-governance-problem/
summary: Claims arrive by email, phone and driver, and whoever hears first adds a row. The file is blamed for slow outcomes, but nobody agrees who decides, what evidence is needed or when a claim is done.
layout: plain
---
## Observable condition

A courier company in Kempton Park with about sixty drivers handles damage and loss claims in a spreadsheet. Some claims arrive by email to the customer service inbox, some through drivers, some through account managers who hear about them on a call. Whoever receives a claim adds a row. Columns have been added over time for "photos received", "driver statement", "insurer notified", "credit approved" and "notes", and different people fill them in differently.

Customers complain that claims take weeks. Management blames the spreadsheet and asks for a claims module in the new courier software. When the operations manager tries to describe what the module should do, he finds that nobody agrees on when a claim is complete, who decides on a credit, what evidence is required or how quickly the customer should hear back. Each person has been doing it their own way, and the spreadsheet has faithfully recorded the result.

## Realisation

The realisation is that the spreadsheet is a mirror. Its messy columns, inconsistent entries and stalled rows reflect a process that was never defined: no single entry point, no owner, no decision rules and no time standard. Replacing the spreadsheet with software would replace the mirror, not what it reflects.

This is a common sequence. A spreadsheet is blamed because it is where the confusion becomes visible, while the cause sits upstream in how the work is organised.

**Realisation prompt:** ask three people who use your problem spreadsheet to describe, separately, when an item is finished and who decides. If their answers differ, the process needs attention before the tool does.

## Identification

This is a pattern of an undefined process expressed through a spreadsheet. The visible symptom is a chaotic shared file with inconsistent entries and items that stall. The common assumption is that the spreadsheet is the problem and a system will fix it. The structural cause is that the process the spreadsheet supports has no agreed entry point, owner, decision rules, required information or time standard, so each person improvises and the file records the improvisation.

It is related to [when manual exceptions become the normal process](/patterns/when-manual-exceptions-become-the-normal-process/), where an unofficial way of working grows beside the official one. Here there is no official way at all, and the spreadsheet is where that absence becomes visible.

## Diagnosis

- **Many entry points.** Work arrives through several channels with no single place to log it, so some items are recorded late or twice.
- **No owner.** Nobody is accountable for each item from start to finish, so it waits whenever a step falls between roles.
- **No decision rules.** Who approves what, and on what basis, is decided case by case.
- **No required information.** What evidence or details are needed is not defined, so items bounce back and forth.
- **No time standard.** Nobody knows how long a step should take, so nothing is overdue and nothing is escalated.

## Commercial impact

The commercial value at stake is customer experience, cost, accuracy and the success of any future system investment.

Customer experience suffers first. Slow, inconsistent handling of a complaint or claim can cost more goodwill than the original problem.

Cost rises through rework and inconsistent decisions. Similar claims may be settled differently depending on who handled them, and evidence is requested repeatedly.

Accuracy suffers because the record reflects individual habits rather than a standard. Reporting on volumes, timing and causes becomes unreliable.

The biggest risk is to investment. Software configured around an undefined process either forces an arbitrary process on staff or is customised to reflect the confusion, and in both cases the spreadsheet tends to reappear.

## Common misidentification

The first misreading is that the spreadsheet needs a better template. A tidier layout helps, but if people disagree about the steps, they will fill in the tidier template inconsistently too.

The second is that staff need retraining. Training needs something to train on. Without an agreed process, training spreads one person's version.

The third is that the vendor will define the process during implementation. Vendors can offer good practice, but only the business can decide its decision rules and service standards.

## Possibility

The possibility is to define the process first, in plain terms, and then choose the tool. A one-page process description covering entry point, required information, owner, decision rules, steps and time standards gives everyone the same picture. The spreadsheet can often run that defined process for a while, which tests it cheaply before software is chosen.

Evidence about how work currently flows helps. Microsoft describes [process mining](https://learn.microsoft.com/en-us/power-automate/process-mining-overview) as a way to understand real processes by extracting event data from systems of record, visualising how processes are actually executed and finding bottlenecks and root causes. A small business can apply the same idea by hand: take the dates already in the spreadsheet and look at where items wait. The European Spreadsheet Risks Interest Group's [horror stories collection](https://eusprig.org/research-info/horror-stories/) is a reminder that spreadsheet failures are usually analysed in terms of the risk involved and how the problem might have been avoided, which often points to controls and practices around the file as much as the file itself.

## Intervention

Gather the people who handle the work and agree the process on a page: where items enter, what information is required, who owns each item, who decides and on what basis, and how quickly each step should happen.

Set up a single entry point, such as one form or one inbox. Assign an owner to each item. Simplify the spreadsheet to match the agreed steps, removing columns nobody uses.

Run the defined process for a month and measure how long items take at each step. Adjust the rules where items stall. Only then specify the system, using the process page and the measured bottlenecks as the brief.

## Practical next actions

1. Ask each user of the spreadsheet to describe the process, and compare the answers.
2. Agree a one-page process with entry point, owner, decision rules, required information and time standards.
3. Create a single entry point for new items.
4. Simplify the spreadsheet to match the agreed steps.
5. Measure how long items wait at each step for a month.
6. Use the process page and measurements to specify any system replacement.

## Common questions

### How do we know if the problem is the process or the spreadsheet?

Ask several users how the work should be done. If their answers differ on owners, decisions or completion, the process is undefined, and no tool will fix that alone.

### Does defining a process take a long time?

For most small-business processes, a few working sessions with the people involved are enough to agree a one-page version. It can be refined once it is in use.

### Should we stop using the spreadsheet while we define the process?

No. Keep using it, then simplify it to match the agreed process. It becomes a cheap way to test the process before investing in software.

## Diagnostic questions

- How many different ways does work enter this spreadsheet?
- Who owns each item from start to finish?
- Are decisions made by rule or case by case?
- Do users agree on when an item is complete?
- Do you know how long items should take, and which are overdue?

## Bottom line

A chaotic spreadsheet is often an accurate record of an undefined process. Agreeing the entry point, owner, rules and time standards fixes the cause, improves results with the tools you already have and gives any future system a clear brief.

## Article summary

If a spreadsheet is blamed for slow, inconsistent work, check whether the process behind it has ever been agreed. Defining it improves customer experience and protects future system investment. Our pages on [sales and customer operations](/topics/sales-and-customer-operations/) and our [digital operations improvement](/services/digital-operations-improvement/) service explain how we approach this. If it sounds familiar, [explore our solutions](/solutions/) or [start a conversation](/contact/) about the process behind your spreadsheet.
