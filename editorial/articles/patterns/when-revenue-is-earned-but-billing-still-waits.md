---
hub: patterns
record_id: PAT-163
slug: when-revenue-is-earned-but-billing-still-waits
title: When Revenue Is Earned but Billing Still Waits
description: The work is finished and the customer is satisfied, but the invoice goes out days or weeks later. Why the gap between earning and billing opens, and how to close it.
lead: The work is finished and the customer is satisfied, but the invoice goes out days or weeks later. Why the gap between earning and billing opens, and how to close it.
category: Finance, Billing & Cash Flow
published_date: 2026-12-18
updated_date: 2026-12-18
eyebrow: Finance, Billing & Cash Flow
pattern_family: Finance, Billing & Cash Flow
observable_condition: Work is finished and accepted by the customer, but the invoice is raised days or weeks later after paperwork, reconciliation and approvals catch up.
primary_identification: Disconnected billing trigger: the operational event that makes work billable does not reach finance at the moment it happens, with the details needed to invoice.
commercial_value_dimensions: Cash flow and working capital, revenue completeness, dispute reduction and VAT invoicing compliance
sources:
  - IFRS - IFRS 15 Revenue from Contracts with Customers | https://www.ifrs.org/issued-standards/list-of-standards/ifrs-15-revenue-from-contracts-with-customers/
  - Tax Invoices - South African Revenue Service | https://www.sars.gov.za/businesses-and-employers/tax-invoices/
related:
  - Why supplier invoices still need so many hands before they are paid | /patterns/why-supplier-invoices-still-need-so-many-hands-before-they-are-paid/
  - When cash collection depends on someone remembering to follow up | /patterns/when-cash-collection-depends-on-someone-remembering-to-follow-up/
  - When Finance Cannot See the Operational Event That Triggers Billing | /patterns/when-finance-cannot-see-the-event-that-triggers-billing/
summary: The work is finished and the customer is satisfied, but the invoice goes out days or weeks later. Why the gap between earning and billing opens, and how to close it.
layout: plain
---
## Observable condition

The installation was finished on Tuesday. The customer signed off. The team moved on to the next job. Two weeks later, the invoice still has not been sent. Finance is waiting for the job card. The job card is waiting for the project manager to confirm extra materials. The project manager is waiting for the supplier's delivery note to check quantities. Everyone is busy, nobody is negligent, and the business has completed work it has not yet asked to be paid for.

At month end, finance runs a catch-up exercise: chasing job numbers, checking what was delivered, and sending a batch of invoices at once. Some invoices go out a month after the work was done. A few are never sent at all.

An illustrative example: a Durban electrical contractor doing a mix of maintenance call-outs and small projects. Technicians complete jobs daily, but invoices are raised in a weekly batch from paper job cards, and projects are billed only once the project manager has reconciled materials. Debtor days are high, not because customers pay late, but because they are invoiced late.

## Realisation

The realisation is that the delay is not in collections. It happens before the customer is ever asked to pay. Revenue has been earned in an accounting sense, but the business has not converted that event into an invoice.

Accounting standards tie revenue to the delivery of what was promised. The [IFRS Foundation's summary of IFRS 15](https://www.ifrs.org/issued-standards/list-of-standards/ifrs-15-revenue-from-contracts-with-customers/) explains that revenue is recognised when a performance obligation is satisfied, as control of the good or service passes to the customer, either at a point in time or over time. For VAT, SARS states on its [tax invoices page](https://www.sars.gov.za/businesses-and-employers/tax-invoices/) that a tax invoice must be issued within 21 days of the date of supply and must include specific particulars. In other words, both the accounting and the tax framework assume billing follows delivery closely. Many operations are designed as if billing were a separate, later activity.

**Realisation prompt:** for last month's completed work, what was the average number of days between finishing the job and sending the invoice?

## Identification

This is a disconnected billing trigger. The visible symptom is unbilled completed work. The common assumption is that finance is slow or under-resourced. The structural cause is that the operational event that should trigger billing, such as completion, delivery or sign-off, does not reach finance in a usable form at the moment it happens.

Related patterns: [the pattern behind late invoices](/patterns/the-pattern-behind-late-invoices/), [why sending an invoice requires so much work](/patterns/why-sending-an-invoice-requires-so-much-work/) and [when revenue leakage starts with administrative friction](/patterns/when-revenue-leakage-starts-with-administrative-friction/). This article focuses on the gap between the moment revenue is earned and the moment billing can start.

## Diagnosis

- **Completion is recorded on paper or in chat.** Finance learns that work is done when paperwork arrives, not when the work ends.
- **Billable details are incomplete.** Materials, extra hours or variations are not captured at the time, so someone must reconstruct them before invoicing.
- **Billing is batched.** Invoices are raised weekly or monthly as a finance task, regardless of when work finished.
- **Approvals sit in the middle.** A manager must check every job before billing, even routine ones that match the quote.
- **No list of unbilled work exists.** There is no view showing completed jobs that have not been invoiced, so items fall through.

## Commercial impact

The commercial value at stake is cash flow, working capital, revenue completeness and tax compliance.

Every day between completion and invoice is a day added to the cash conversion cycle. If a business completes R2 million of work a month and invoices on average fifteen days late, roughly half a month's revenue is always sitting unbilled. That money has already been spent on wages, materials and fuel, so it must be funded from overdraft or reserves.

Late invoices are also more likely to be disputed. A customer asked to pay for work done a month ago remembers less of it and questions more. Details that were not captured at the time are hard to justify later. Some billable items are never invoiced at all, which is pure margin loss. And where the delay exceeds the period SARS allows for issuing a tax invoice, the business carries avoidable compliance risk.

## Common misidentification

The common response is to push finance harder or to hire another billing clerk. That speeds up the batch but does not change when finance learns about completed work. Another response is to focus on debt collection, which addresses customers who pay late but not invoices that are sent late. The real lever sits in operations, where the triggering event happens.

## Possibility

In a better state, completing a job is a recorded event with the billable details attached: time, materials, variations and customer sign-off. That event places the job on finance's unbilled list immediately, or creates a draft invoice automatically when the job matches its quote. Only exceptions need a manager's review. Finance sees, every day, what has been earned and not yet billed, and invoices go out within a day or two of completion.

## Intervention

Start by measuring the gap. Pull last month's completed jobs, note the completion date and invoice date for each, and look at where the days went.

## Practical next actions

1. **Measure completion-to-invoice days.** Calculate the average and the worst cases for a recent month.
2. **Define the billing trigger.** Agree which operational event (completion, delivery, sign-off or milestone) makes work billable for each type of job.
3. **Capture billable details at the point of work.** Record materials, hours and variations when they happen, not afterwards.
4. **Create an unbilled work list.** Give finance a live view of completed work that has not been invoiced.
5. **Review by exception.** Let jobs that match their quote go straight to invoice, and route only variances for approval.
6. **Check tax invoice timing.** Confirm with your accountant that your invoicing timing meets SARS requirements.

## Diagnostic questions

- How does finance learn that a job is finished?
- How much completed work is unbilled right now?
- Which approvals sit between completion and invoice, and are they all necessary?
- How often are extra materials or hours left off invoices?
- Are invoices issued within the period required for tax invoices?

## Article summary

When billing waits after work is done, the business funds its own customers and risks losing billable detail. The delay usually starts in operations, where completion is recorded late or incompletely. Making completion a recorded billing event shortens the cash cycle and protects margin. If this condition is familiar in your business, [explore our solutions](/solutions/) or [start a conversation](/contact/) so we can examine where the gap between earning and billing opens and how Mellorca may be able to help.
