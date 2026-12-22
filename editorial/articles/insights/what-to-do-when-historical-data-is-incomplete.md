---
hub: insights
record_id: INS-247
slug: what-to-do-when-historical-data-is-incomplete
title: What to Do When Historical Data Is Incomplete
description: Old records with missing fields, inconsistent codes and gaps from previous systems can undermine reporting, migrations and AI projects. How to assess what is missing, decide what is worth fixing, label what is not, and stop the gaps from growing.
lead: Old records with missing fields, inconsistent codes and gaps from previous systems can undermine reporting, migrations and AI projects. How to assess what is missing, decide what is worth fixing, label what is not, and stop the gaps from growing.
category: Data Quality
published_date: 2026-12-21
updated_date: 2026-12-21
eyebrow: Data Quality
sources:
  - The Government Data Quality Framework | https://www.gov.uk/government/publications/the-government-data-quality-framework/the-government-data-quality-framework
  - Record keeping - South African Revenue Service | https://www.sars.gov.za/businesses-and-employers/record-keeping/
  - Section 16 Quality of information - POPIA | https://popia.co.za/section-16-quality-of-information/
related:
  - How to Trace Bad Data Back to the Workflow That Created It | /insights/how-to-trace-bad-data-back-to-the-workflow-that-created-it/
  - Why More Fields Usually Do Not Fix Data Quality | /insights/why-more-fields-usually-do-not-fix-data-quality/
  - What Data Should Be Required at the Point of Capture? | /insights/what-data-should-be-required-at-the-point-of-capture-and-what-can-wait/
summary: Old records with missing fields, inconsistent codes and gaps from previous systems can undermine reporting, migrations and AI projects. How to assess what is missing, decide what is worth fixing, label what is not, and stop the gaps from growing.
layout: plain
---
Sooner or later, most businesses look back at their own history and find it patchy. Sales records from before the CRM was introduced have no industry or region. Customer files migrated from an old system lost their contact history. Product codes changed twice, so three years of sales cannot be compared like for like. Job records from the busiest year are missing completion dates because the field was optional.

These gaps usually surface at awkward moments: during a system migration, when a director asks for a five-year trend, or when an AI project needs historical examples. The temptation is either to launch a large clean-up or to ignore the problem. Neither is usually right.

## Start with what the data is for

The UK Government's [Data Quality Framework](https://www.gov.uk/government/publications/the-government-data-quality-framework/the-government-data-quality-framework) describes data quality as fitness for purpose, asking whether a dataset is good enough for what you want to use it for. It defines completeness as the degree to which records are present, and notes that trade-offs between quality dimensions are common. Historical data does not need to be perfect. It needs to be good enough for specific uses.

List the uses that matter: comparing sales trends, understanding customer lifetime value, training an AI model, meeting legal retention obligations, answering customer queries about past work. Each has different requirements. A sales trend may only need totals by month; a customer query needs the specific record.

## Know your legal baseline

Some history must be kept regardless of its usefulness. SARS's guidance on [record keeping](https://www.sars.gov.za/businesses-and-employers/record-keeping/) says records must generally be kept for five years from the date a return is submitted, in their original form, and that electronic records are acceptable in the form the Commissioner prescribes. Before cleaning, migrating or discarding historical data, confirm that the records you are obliged to keep remain intact and accessible. Never "fix" historical financial records in a way that alters what was originally recorded; add corrections alongside them instead.

For personal information, [section 16 of POPIA](https://popia.co.za/section-16-quality-of-information/) requires reasonably practicable steps to keep it complete, accurate, not misleading and updated where necessary, having regard to the purpose. That obligation applies to data you are still using about people, which is another reason to be clear about which historical records are in active use.

## Assess the gaps

For each important dataset, measure rather than guess. Count records by year and check the percentage with each key field filled. A simple table showing, for example, that region is recorded for ninety-five percent of customers since 2022 but only thirty percent before, tells you exactly where the limitation lies and when it started.

## Decide what to do with each gap

There are four sensible responses:

- **Fill it,** where the information can be recovered cheaply from another source, such as invoices, emails or an old system export, and the use justifies the effort.
- **Derive it,** where a reasonable value can be calculated, such as region from postal code, and label it as derived.
- **Accept and label it,** where the gap cannot be filled economically, by marking the affected period or records as incomplete so that reports and users know.
- **Exclude it,** where incomplete records would mislead, such as training an AI model only on years with complete data.

The important thing is not to fill gaps with guesses that then look like real data. A blank field labelled as unknown is honest; a field filled with a plausible default is misleading.

## Communicate limitations clearly

The Data Quality Framework recommends communicating data quality clearly, in plain language, with transparent trade-offs. In practice, add a short note to reports that use historical data: "Customer region available from March 2022; earlier figures shown as unallocated." People make better decisions with honest limitations than with apparently complete figures they later discover were partly invented.

## Stop the gaps growing

Historical gaps usually started with a workflow that did not capture something. Check that the same weakness is not still creating gaps today. If completion dates were optional then, are they required now? If product codes changed without a mapping, is there a mapping now? Fixing today's capture is worth more than fixing yesterday's records.

## An illustration

Consider a hypothetical Durban industrial cleaning company planning to move to a new job management system. Its six years of job history had missing site types before 2021, inconsistent service codes before a price-list change and no completion times for about a quarter of jobs. Rather than clean everything, the company identified its uses: retention for tax purposes, answering client queries and analysing job duration by service. It kept the full original export for retention, migrated three years of jobs into the new system, mapped old service codes to new ones with a lookup table, labelled pre-2021 site types as unknown, and excluded jobs without completion times from duration analysis. It also made completion time a required field in the new system.

Our articles on [what makes data good enough to operate with](/insights/what-makes-data-good-enough-to-operate-with/) and [cleaning data without a never-ending clean-up project](/insights/how-to-clean-data-without-creating-a-never-ending-cleanup-project/) cover related decisions. More reading is under our [data, reporting and visibility topic](/topics/data-reporting-and-visibility/), and a [digital systems audit](/services/digital-systems-audit/) can assess historical data before a migration or AI project.

## Practical next actions

1. List the uses that depend on historical data and what each needs.
2. Confirm which records must be retained for legal reasons and keep them intact in their original form.
3. Measure completeness of key fields by year to see exactly where the gaps lie.
4. For each gap, decide whether to fill, derive, accept and label, or exclude.
5. Add plain-language notes about limitations to reports, and make sure today's capture no longer creates the same gaps.

## Common questions

### Should we migrate all historical data to a new system?

Not always. Many businesses migrate a few recent years with good quality and keep the full history in an accessible archive for retention and occasional reference.

### Is it acceptable to estimate missing values?

Only when the estimate is reasonable and clearly labelled as derived. Unlabelled estimates become indistinguishable from real data and can mislead later analysis.

### Can AI fill gaps in historical data?

It can suggest values, for example by reading old documents, but the results should be checked and labelled. Using AI-generated values as if they were original records carries the same risk as any guess.
