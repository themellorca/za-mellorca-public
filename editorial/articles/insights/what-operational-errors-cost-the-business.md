---
hub: insights
record_id: INS-437
slug: what-operational-errors-cost-the-business
title: What Operational Errors Cost the Business
description: An error costs far more than the minute it took to make. The layers of cost, from detection and correction to customer impact, cash delay and compliance exposure, and how to count them for your own business.
lead: An error costs far more than the minute it took to make. The layers of cost, from detection and correction to customer impact, cash delay and compliance exposure, and how to count them for your own business.
category: Process Improvement
published_date: 2026-12-31
updated_date: 2026-12-31
eyebrow: Process Improvement
sources:
  - The Government Data Quality Framework | https://www.gov.uk/government/publications/the-government-data-quality-framework/the-government-data-quality-framework
  - Section 16 Quality of information - POPIA | https://popia.co.za/section-16-quality-of-information/
  - Google SRE - Blameless Postmortem for System Resilience | https://sre.google/sre-book/postmortem-culture/
related:
  - How to Measure the Cost of Operational Friction | /insights/how-to-measure-the-cost-of-operational-friction/
  - How to Prioritise Operational Improvements Month by Month | /insights/how-to-prioritise-operational-improvements-month-by-month/
  - How to Reduce Operational Work Without Cutting Necessary Controls | /insights/how-to-reduce-operational-work-without-cutting-necessary-controls/
summary: An error costs far more than the minute it took to make. The layers of cost, from detection and correction to customer impact, cash delay and compliance exposure, and how to count them for your own business.
layout: plain
---
An operational error looks small at the moment it happens. A wrong price typed into an order. An address field left blank. A payment allocated to the wrong customer. An automation that ran with an outdated rule. The mistake took a second. Its cost, however, spreads outward: into the time spent finding it, the work of fixing it, the customer who received the wrong thing, the delayed payment, the incorrect report and, sometimes, a compliance problem.

Most businesses never count these costs, so they consistently underinvest in preventing errors. This article sets out the layers of cost and how to estimate them for your own business without inventing figures.

## Layer 1: detection

Before an error can be fixed, someone has to notice it. That might happen at once, through a validation check, or weeks later when a customer complains or a reconciliation fails to balance. The longer an error goes unnoticed, the more it costs, because more downstream work is built on it. An incorrect price caught at order entry costs a moment. The same price caught after delivery, invoicing and payment costs a credit note, a conversation and possibly the customer's trust.

Detection also has a direct cost: the time people spend checking, reconciling and investigating. In many businesses a significant share of administrative effort is spent looking for errors rather than doing productive work.

## Layer 2: correction

Fixing an error usually takes far longer than making it. The record must be corrected in the system where it started and in every system it flowed into. Documents may need reissuing. Approvals may need repeating. The UK Government's [Data Quality Framework](https://www.gov.uk/government/publications/the-government-data-quality-framework/the-government-data-quality-framework) warns that treating symptoms rather than root causes leads to ineffective improvements and wasted resources, which is exactly what happens when the same kind of error is corrected repeatedly without changing the process that produces it.

Our article on [how one typing error becomes a disputed invoice and a wrong report](/insights/how-one-typing-error-becomes-a-disputed-invoice-and-a-wrong-report/) traces one example through several systems.

## Layer 3: customer impact

Errors that reach customers carry costs beyond the fix: goods sent to the wrong place, missed delivery windows, incorrect invoices, repeated questions. Some customers absorb the inconvenience. Some ask for compensation. Some quietly move to a competitor. These costs are hard to measure precisely, but they are real, and they are usually larger than the internal correction cost.

## Layer 4: cash and revenue

Errors in quoting, invoicing and payment allocation delay cash. A disputed invoice is not paid until the dispute is resolved. A missing purchase order number can hold up payment for a month. Pricing errors can leak margin silently for months if nobody checks. For smaller businesses where cash flow is tight, these delays have a real financing cost.

## Layer 5: decision quality

Errors flow into reports. Management decisions about stock, staffing, pricing and investment are then made on wrong numbers. The Data Quality Framework notes that poor quality data makes organisations less efficient and impedes effective decision-making. This is perhaps the least visible cost of all, because a decision made on bad data does not announce itself as an error.

## Layer 6: compliance and legal exposure

Some errors create regulatory risk. In South Africa, [section 16 of POPIA](https://popia.co.za/section-16-quality-of-information/) requires a responsible party to take reasonably practicable steps to ensure personal information is complete, accurate, not misleading and updated where necessary. Errors in customer or employee records are therefore not only operational problems. Sending personal information to the wrong recipient can raise further obligations. Tax and payroll errors carry their own penalties.

## Layer 7: people and morale

Constant error correction is draining. Staff who spend their days fixing mistakes, often other people's or the system's, become frustrated and disengaged. Blame cultures make it worse, because people hide errors rather than report them. Google's SRE chapter on [postmortem culture](https://sre.google/sre-book/postmortem-culture/) makes the case for blameless review: you cannot fix people, but you can fix systems and processes, and blame discourages the reporting that makes fixing possible.

## How to count the cost in your business

You do not need precise figures. A rough, honest estimate is enough to make better decisions.

1. **Pick one error type.** For example, incorrect delivery addresses or invoice errors.
2. **Count occurrences.** Log every instance for a month.
3. **Time the correction.** For a sample, record how long detection and correction took, across all the people involved.
4. **Note the knock-on effects.** Credit notes issued, deliveries repeated, payments delayed, customer complaints.
5. **Estimate the monthly total.** Multiply internal time by a loaded hourly cost, add direct costs such as redelivery and credit notes, and list the harder-to-value effects separately rather than guessing a number for them.

Our guide to [where operational errors really come from](/insights/where-operational-errors-really-come-from/) helps with the next step: finding the cause.

## Prevention is usually cheaper

Once you see the full cost, prevention measures that looked like overhead often look cheap: validation at the point of capture, picklists instead of free text, a single source for prices, an automated check before invoices are sent. The aim is not zero errors, which is unrealistic, but catching them early, where they are cheapest to fix.

## A hypothetical example

Consider a hypothetical Polokwane wholesale business that logged delivery address errors for a month. There were 31. Each took on average 40 minutes of combined staff time to resolve, nine required a second delivery, and three customers complained formally. The business added address validation and a required delivery-contact field at order entry. The following month there were six errors.

Reducing the cost of errors is a core outcome of [digital operations improvement](/services/digital-operations-improvement/). For more, see our [manual work and admin](/topics/manual-work-and-admin/) topic.

## Practical next actions

1. Choose one common error type and log every occurrence for a month.
2. Time detection and correction for a sample of cases across everyone involved.
3. Record knock-on effects such as credit notes, redeliveries, payment delays and complaints.
4. Estimate the monthly cost, keeping hard-to-value effects listed separately.
5. Investigate the root cause in the process or system rather than the individual.
6. Introduce one prevention measure at the point of capture and remeasure the following month.

## Common questions

### Why do small errors become expensive?

Because their cost grows as they travel through connected systems and processes. The later an error is found, the more work must be redone.

### How can we estimate the cost of errors without precise data?

Log one error type for a month, time a sample of corrections and note knock-on effects. A rough estimate is enough to compare against prevention costs.

### Should we blame individuals for operational errors?

Generally not. Most errors come from process and system design. Blame discourages reporting, which makes errors harder to find and fix.
