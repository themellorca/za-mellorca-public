---
hub: insights
record_id: INS-245
slug: how-to-trace-bad-data-back-to-the-workflow-that-created-it
title: How to Trace Bad Data Back to the Workflow That Created It
description: Cleaning bad data treats the symptom; the workflow that created it keeps producing more. A practical method for tracing wrong, missing and duplicate data back to the step, screen, integration or habit that caused it, and fixing it there.
lead: Cleaning bad data treats the symptom; the workflow that created it keeps producing more. A practical method for tracing wrong, missing and duplicate data back to the step, screen, integration or habit that caused it, and fixing it there.
category: Data Quality
published_date: 2026-12-21
updated_date: 2026-12-21
eyebrow: Data Quality
sources:
  - The Government Data Quality Framework | https://www.gov.uk/government/publications/the-government-data-quality-framework/the-government-data-quality-framework
  - Data lineage in classic Microsoft Purview Data Catalog | https://learn.microsoft.com/en-us/purview/data-gov-classic-lineage
related:
  - Why Manual Reconciliation Keeps Coming Back | /insights/why-manual-reconciliation-keeps-coming-back/
  - What to Do When Historical Data Is Incomplete | /insights/what-to-do-when-historical-data-is-incomplete/
  - How to Automate Documents Without Creating Bad Data | /insights/how-to-automate-documents-without-creating-bad-data-checks-confidence-and-review/
summary: Cleaning bad data treats the symptom; the workflow that created it keeps producing more. A practical method for tracing wrong, missing and duplicate data back to the step, screen, integration or habit that caused it, and fixing it there.
layout: plain
---
Every business has a data problem that keeps coming back. Customer records without email addresses. Invoices with the wrong VAT treatment. Stock items with two codes. Someone cleans them before month-end, and within weeks they are back. The cleaning is real work, but it is treating a symptom. Somewhere in the business, a workflow is producing the bad data, and it will keep doing so until it is found and fixed.

## Why fixing at source matters

The UK Government's [Data Quality Framework](https://www.gov.uk/government/publications/the-government-data-quality-framework/the-government-data-quality-framework) favours treating quality issues at source rather than applying temporary fixes, and recommends root cause analysis to identify the underlying cause of a problem rather than only treating its symptoms. It also advises assessing quality throughout the data lifecycle, from planning and collection through use, sharing and archiving, because problems introduced early are carried into everything downstream.

For a business, the principle is simple: one hour spent finding where bad data comes from is usually worth many hours of cleaning.

## Step one: describe the problem precisely

"Our customer data is bad" cannot be traced. "Around a fifth of new customer records created last month have no email address" can. Pick one specific defect, count how often it occurs and note when it started, if you know. A precise defect statement also gives you a measure to check whether your fix worked.

## Step two: find where the data enters

List every way that type of record can be created or changed: manual entry screens, imports, web forms, integrations from other systems, automations, mobile apps, bulk updates. In many businesses, a customer record can be created in four or five different places, and each has different rules.

Most systems record who created or last changed a record and when. Use that audit information to group the defective records by origin. Often the pattern is immediately clear: nearly all records missing an email address were created by the point-of-sale integration, or by one branch, or after a particular date.

## Step three: follow the data through its journey

Sometimes the data is correct when it enters and becomes wrong later, when an integration overwrites a field, an automation applies a rule, or a report transformation changes a value. This is where lineage helps. Microsoft's documentation on [data lineage](https://learn.microsoft.com/en-us/purview/data-gov-classic-lineage) describes lineage as the lifecycle covering the data's origin and where it moves over time, and lists its uses as troubleshooting, tracing root cause, data quality analysis and impact analysis. It also notes the value of capturing whether processing jobs ran successfully, to support root cause analysis.

A smaller business rarely needs a lineage tool. A simple diagram of the systems and automations that touch the data, with the fields each one reads and writes, is often enough to spot the step where a value changes.

## Step four: watch the step happen

Once you suspect a step, observe it. Sit with the person entering data, test the form yourself, run the integration with a sample record. Ask why the defect happens, not just where. Common causes include:

- a field that is not required, so busy staff skip it;
- a screen that does not show the field at all on mobile;
- a drop-down with an outdated or ambiguous option;
- an integration that maps a field incorrectly or sends blanks that overwrite good values;
- a workaround, such as creating a new customer because searching for the existing one is slow;
- an incentive, such as a target that rewards speed of capture over completeness.

## Step five: fix the workflow, then clean

Fix the cause first: make the field required where it genuinely drives the next step, correct the integration mapping, improve search so duplicates are not created, or change the process. Then clean the existing records once. Cleaning before fixing guarantees that the clean-up will need repeating.

## Step six: confirm and monitor

Measure the defect rate again after a few weeks. If it has fallen, add a simple ongoing check, such as a weekly count of new records missing an email address, so you will know if the problem returns. If it has not fallen, there is another source to find.

## An illustration

Consider a hypothetical Bloemfontein veterinary supplies distributor whose debtors team spent two days a month correcting VAT on invoices to registered customers. Grouping the defective invoices by origin showed that almost all came from orders captured by sales representatives on a mobile app. Watching the step revealed that the app's customer screen did not display the VAT registration field, so new customers captured by representatives were created without it, and their invoices defaulted to the wrong treatment. The distributor added the field to the mobile screen, made it required for business customers, cleaned the affected accounts once, and added a weekly check. VAT corrections at month-end almost disappeared.

## Make tracing a habit

Whenever a data clean-up is requested, require a short note on where the bad data came from and what was changed to stop it. Over time this builds a record of weak points in your workflows and shifts the culture from cleaning to preventing. Our articles on [how bad CRM data gets created](/insights/how-bad-crm-data-gets-created/) and [why reporting problems usually start upstream](/insights/why-reporting-problems-usually-start-upstream/) show common patterns. More reading is under our [data, reporting and visibility topic](/topics/data-reporting-and-visibility/), and our [digital operations improvement service](/services/digital-operations-improvement/) helps businesses trace and fix recurring data problems.

## Practical next actions

1. Choose one recurring data defect and state it precisely with a count and time period.
2. List every way the affected records are created or changed, and group defective records by origin.
3. Draw the systems and automations that touch the data and mark which fields each reads and writes.
4. Observe the suspected step in action and identify why the defect happens.
5. Fix the workflow before cleaning, then measure the defect rate again and add an ongoing check.

## Common questions

### What if the bad data comes from customers or suppliers?

The workflow still belongs to you. Improve the form or document they use, validate what they send on arrival, and route incomplete submissions back before they enter your systems.

### Do we need special software to trace data problems?

Rarely. Audit fields showing who created and changed records, a simple diagram of the systems involved and direct observation are enough for most smaller businesses.

### How do we stop clean-ups from being the default response?

Make every clean-up request include a short cause-and-fix note. When managers see the same causes repeatedly, the case for fixing the workflow becomes obvious.
