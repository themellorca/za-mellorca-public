---
hub: impact
record_id: CPS-270
slug: separate-automation-for-every-process-exception-variant-maintenance-cost
title: One Automation per Exception: How Process Variation Multiplies Upkeep Costs
description: Building a new workflow or branch for every special case feels quick at the time. Years later the business is maintaining a dozen versions of one process, and every rule change has to be made in each of them.
lead: Building a new workflow or branch for every special case feels quick at the time. Years later the business is maintaining a dozen versions of one process, and every rule change has to be made in each of them.
category: Automation and Integration
published_date: 2026-12-23
updated_date: 2026-12-23
eyebrow: Automation and Integration
commercial_domain: Automation and Integration
primary_pain: Each process exception is automated as its own workflow or branch, so one business process ends up with many near-identical automations that are hard to test and change
primary_cost_mechanism: Consultant build hours for rarely used variants, maintenance effort multiplied by the number of variants for every system or rule change, customer-facing errors from untested branches, and staff time spent re-checking output they no longer trust
sources:
  - Overview of process mining in Power Automate - Power Automate | https://learn.microsoft.com/en-us/power-automate/process-mining-overview
  - Measure and communicate the business value of Power Platform solutions - Power Platform | https://learn.microsoft.com/en-us/power-platform/guidance/adoption/business-value
related:
  - Export, Fix, Import: The Hidden Cost of Spreadsheets Connecting Core Systems | /impact/spreadsheet-exports-imports-connecting-core-systems-manual-integration-cost/
  - Buying Software Before Asking How It Connects: The Cost of Integration Debt | /impact/new-software-added-without-integration-check-integration-debt-cost/
  - When Automation Replaces Judgement It Still Needs: The Cost of Wrong Decisions | /impact/automation-removing-human-judgement-where-still-required-incorrect-automated-decisions-cost/
summary: Building a new workflow or branch for every special case feels quick at the time. Years later the business is maintaining a dozen versions of one process, and every rule change has to be made in each of them.
layout: plain
---
## Fourteen workflows for one process

A Johannesburg logistics broker automated its customer onboarding three years ago. The first workflow handled the standard case: a new account, a credit check and a welcome pack. Then a large customer wanted different payment terms, so a second workflow was built. Cross-border customers needed extra documents, so a third followed. A key account manager asked for a version that skipped the credit check for referrals from existing clients. Today the business runs fourteen onboarding workflows. Each one answered a real request. Together they cost more to maintain than the manual process they replaced, and nobody can say with confidence which one a new customer will pass through.

## How exception automation grows

The pattern is familiar. The standard path is automated. Each exception is then treated as a new requirement, and because building is quick, the answer is a new branch or a new workflow rather than a question about whether the exception should exist at all. Over time:

- Conditions multiply inside each workflow until the logic is hard to read and harder to test.
- Near-identical copies appear for different customers, branches or product lines, each drifting slightly from the others.
- A rule change has to be made in several places, and one is usually missed.
- Staff stop trusting the automation and check its output by hand, bringing back the work it was meant to remove.

## Standardise first, then automate

The better question for each exception is whether it reflects a real business need or simply a historical habit. Many exceptions exist because one customer asked once, or because two branches developed different ways of working. Tools now exist to see this clearly. Microsoft describes [process mining in Power Automate](https://learn.microsoft.com/en-us/power-automate/process-mining-overview) as a way to extract event data from systems of record and visualise how processes really run, and it lists identifying opportunities for standardisation to reduce rework among its uses. A small business does not need a process mining licence to apply the idea: a month of records from the system that handles the process will usually show that a few paths carry most of the volume and that many exceptions are rare.

Once the real variants are visible, the business can decide which to keep, which to fold into the standard path and which to handle by hand as genuine exceptions. A rare exception handled by a person with a clear checklist is often cheaper than an automation built and maintained for it. The related risk of automating a flawed process is covered in [automating a broken process without simplifying it](/impact/automating-broken-process-without-simplifying-cost/).

## Where the cost comes from

The figures below are illustrative.

### Build cost per exception

If each exception workflow takes a consultant eight hours to build and test at R850 an hour, fourteen workflows represent about R95,000 of build cost, much of it for paths used a few times a year.

### Maintenance multiplied

Every change to the underlying systems, such as a new field in the accounting package or a revised email template, must be applied to every variant. If a typical change takes one hour per workflow, a change that would take one hour on a standard process takes fourteen. Six such changes a year is roughly 80 hours, or about R70,000 at the same rate.

### Testing gaps and errors

Heavily branched logic is hard to test fully, so errors reach customers. A skipped credit check or the wrong payment terms on a large account can cost far more than the automation ever saved.

### Hidden manual checking

When staff stop trusting the output, they re-check it. Two hours a week of checking by an administrator earning R25,000 a month is roughly R15,000 a year of labour spent confirming that the automation did its job.

Microsoft's guidance on [measuring the business value of Power Platform solutions](https://learn.microsoft.com/en-us/power-platform/guidance/adoption/business-value) lists reduced maintenance cost and reduced technical debt among the benefits worth tracking. Exception sprawl works directly against both.

## Why businesses keep adding exceptions

Saying yes to a customer or a senior colleague is easier than challenging the request. Low-code tools make each new branch feel cheap, and the cost of maintaining it is invisible at the moment it is built. In many South African mid-sized businesses, separate branches or acquired companies also brought their own ways of working, and automation simply encoded the differences instead of resolving them.

## The commercial trigger point

Signs that it is time to step back include a rule change that takes days to roll out, repeated errors on unusual cases, a consultant invoice for maintenance that exceeds the original build, or staff who cannot explain which workflow handles a given customer. A planned system change, such as a new accounting or CRM platform, is also a good moment, because every variant would otherwise have to be rebuilt.

## What better looks like

A business that handles exceptions well has one standard process for each activity, with a small number of documented variants that exist for clear commercial reasons. Values that differ between customers, such as payment terms or approval thresholds, live in a settings table or on the customer record rather than in separate workflows. Rare exceptions go to a named person with a checklist instead of getting their own automation. Each new exception request is weighed against its volume and value before anything is built. This kind of redesign is central to [digital operations improvement](/services/digital-operations-improvement/), and it stops the gains from automation being eaten by upkeep, a recurring theme in [manual work and admin](/topics/manual-work-and-admin/).

## Practical next actions

1. **Count your variants.** List every workflow or branch that serves the same business process.
2. **Measure volume per path.** Use a month or a quarter of records to see how often each variant is really used.
3. **Challenge each exception.** Ask the responsible manager whether it is still needed and what it is worth.
4. **Move values into settings.** Replace separate workflows for different terms or thresholds with one workflow that reads from a settings list.
5. **Route rare cases to a person.** Handle low-volume exceptions by hand with a clear checklist.
6. **Add an exception test.** Before building a new branch, record its expected volume, value and maintenance effort.

## Common questions

### Does standardising mean refusing special requests from customers?

No. It means deciding deliberately which requests deserve a permanent variant and handling the rest through a defined manual step. Important customers can still receive different terms, stored as data rather than as separate logic.

### How many variants are too many?

There is no fixed number. A useful warning sign is when a rule change has to be repeated in several places, or when nobody can say which path a given case will follow.

### Should we rebuild everything at once?

Usually not. Start with the process that changes most often or causes the most errors, consolidate it, and apply what you learn to the next one.
