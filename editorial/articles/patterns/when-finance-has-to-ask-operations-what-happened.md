---
hub: patterns
record_id: PAT-173
slug: when-finance-has-to-ask-operations-what-happened
title: When Finance Has to Ask Operations What Happened
description: Finance teams often spend each month sending questions to site and operations staff about costs, usage and variations. Here is why the context goes missing and how to capture it when the work is done.
lead: Finance teams often spend each month sending questions to site and operations staff about costs, usage and variations. Here is why the context goes missing and how to capture it when the work is done.
category: Finance, Billing & Cash Flow
published_date: 2026-12-20
updated_date: 2026-12-20
eyebrow: Finance, Billing & Cash Flow
pattern_family: Finance, Billing & Cash Flow
observable_condition: Each month finance sends lists of questions to site and operations staff about unexplained purchases, fuel, equipment hours, stock shortages and variations, and answers come back late and from memory.
primary_identification: Missing operational context: costs and activity are recorded without project, reason, approval or evidence because capture is separate from the work and happens later in the office.
commercial_value_dimensions: Project margin visibility, billing completeness, audit readiness, decision quality and staff capacity
sources:
  - Create a project sales invoice to invoice a project - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/projects-how-invoice-jobs
  - Record keeping - South African Revenue Service | https://www.sars.gov.za/businesses-and-employers/record-keeping/
related:
  - When finance teams become data clean-up teams | /patterns/when-finance-teams-become-data-clean-up-teams/
  - The Operational Causes of Slow Cash Conversion | /patterns/the-operational-causes-of-slow-cash-conversion/
  - When the Bank Knows a Payment Landed but Operations Does Not | /patterns/when-the-bank-knows-a-payment-landed-but-operations-does-not/
summary: Finance teams often spend each month sending questions to site and operations staff about costs, usage and variations. Here is why the context goes missing and how to capture it when the work is done.
layout: plain
---
## Observable condition

A civil works and plant hire contractor in Polokwane runs several road and township projects at once. The finance team sits at head office. The work happens on site.

Every week the management accountant sends a list of questions to the site managers. Why did diesel on the Seshego job jump in October? What is this supplier invoice for crusher dust with no order number? Was the TLB on the Mankweng site idle for two weeks or working on a variation? Why is the stock count of pipes short? The site managers answer when they can, from memory, a diary or a photo on their phone. Some questions are never fully answered, and the month is closed with a best guess.

The figures are accurate as far as they go. What finance lacks is the story behind them.

## Realisation

The realisation is that the context of a transaction is lost at the moment the work is done. The site manager knows why the diesel was used, which variation the machine was on and where the pipes went. That knowledge is not captured with the cost, so finance later has to reconstruct it through questions.

Every question costs time on both sides, takes people away from their work and still produces a weaker answer than the one that was available on the day. And when nobody can answer, costs are allocated to the wrong project, variations are not billed and losses are written off without a cause.

**Realisation prompt:** look at the questions your finance team sent to operations last month. How many could have been answered automatically if the right detail had been captured when the work happened?

## Identification

This is a pattern of missing operational context in financial records. The visible symptom is a steady flow of queries from finance to operations. The common assumption is that operations staff are poor at admin. The structural cause is that costs and activity are recorded without the project, reason, approval or evidence that explains them, because the capture step is separate from the work and happens later in the office.

It sits beside [when finance cannot see the event that triggers billing](/patterns/when-finance-cannot-see-the-event-that-triggers-billing/), which focuses on revenue. This pattern looks at the wider problem of finance having to investigate costs, stock and activity after the fact.

## Diagnosis

- **Purchases skip the order step.** Goods are bought on account by site staff, so the invoice arrives without a project, purpose or approval.
- **Usage is recorded in bulk.** Fuel, materials and equipment hours are captured as totals at month end rather than against a job when used.
- **Variations live in conversation.** Extra work agreed on site is not logged as a variation, so its costs look like overruns.
- **Evidence stays on phones.** Delivery photos, signed slips and site diaries never reach the financial record.
- **Finance and operations use different references.** Site staff refer to a job by its location; finance uses a project code, so even existing records are hard to connect.

## Commercial impact

The commercial value at stake is margin, billing completeness, decision quality and staff capacity.

Margins are misread. Costs allocated to the wrong project make one job look profitable and another look like a loss, which distorts pricing for the next tender.

Billable work is missed. When variation costs cannot be tied to an instruction, they are absorbed instead of invoiced. [Microsoft's documentation on invoicing projects in Business Central](https://learn.microsoft.com/en-us/dynamics365/business-central/projects-how-invoice-jobs) stresses that all costs should be recorded in the project journal before the customer is invoiced, which is only possible when usage is captured against the project as it happens.

Audits take longer. [SARS guidance on record keeping](https://www.sars.gov.za/businesses-and-employers/record-keeping/) requires records to be kept in their original form, in an orderly fashion and available for inspection, generally for five years. Explanations reconstructed months later from memory are a weak substitute.

Capacity is drained. Site managers spend evenings answering finance questions, and finance staff spend days chasing them.

## Common misidentification

The first misreading is that site staff need admin training. They usually know exactly what happened; the system simply does not ask them at the right time.

The second is to send more detailed questionnaires at month end. That adds to the burden and still relies on memory.

The third is to move a finance clerk to site. It helps briefly but does not change how information is captured.

## Possibility

The possibility is a business where every cost carries its context from the start. Purchases are raised against a project with a reason. Fuel, materials and equipment hours are captured on a phone against the job when they are used, with a photo where it helps. Variations are logged with the instruction that authorised them. Finance then reads the story in the record rather than requesting it.

The test is simple: could someone in finance answer most of last month's questions without phoning anyone?

## Intervention

Analyse the queries first. Collect a month of questions from finance to operations and group them by type: unexplained purchases, usage, variations, stock and so on. The biggest groups point to the missing capture steps.

Agree a shared reference for every job that both site and office use.

Introduce a simple purchase request or order step so that supplier invoices arrive with a project and approval attached.

Give site staff a short mobile form for usage, variations and deliveries that writes directly to the job record, and keep it to the few fields finance actually needs.

Review the query list monthly. As capture improves, the number of questions should fall.

## Practical next actions

1. Collect every query finance sent to operations over the past month and group them by type.
2. Agree one job or project reference that site and office both use.
3. Require a purchase order or request with a project code for site purchases above a set value.
4. Introduce mobile capture for fuel, materials, equipment hours and variations against each job.
5. Attach delivery photos and signed slips to the financial record when goods are received.
6. Track the number of finance-to-operations queries monthly as a measure of progress.

## Common questions

### Will this create more admin for site staff?

It should create less. A short entry at the time of the work replaces the evening spent answering questions weeks later, and the form can be limited to what finance actually needs.

### Do we need a full project management system?

Not necessarily. Many accounting systems support project or job costing, and a simple mobile form linked to it can capture most of the missing context.

### Which costs should we start with?

Start with the cost types that generate the most questions, which are usually unordered purchases, fuel and variations. Fixing those first gives the fastest reduction in queries.

## Diagnostic questions

- How many questions did finance send to operations last month?
- What share of supplier invoices arrive without a project or order reference?
- How are variations recorded when they are agreed on site?
- Could you explain a cost from six months ago using only your records?

## Bottom line

When finance has to ask operations what happened, the context of the work was not captured when it was done. Recording costs and activity against the job, with a reason and evidence at the time, gives finance the story it needs, improves margin visibility and frees operations from month-end questioning. This is part of [data, reporting and visibility](/topics/data-reporting-and-visibility/), and linking site capture to the financial system is typical [systems implementation and integration](/services/systems-implementation-integration/) work.

## Article summary

If your finance team spends each month sending questions to site or operations staff, important context is being lost at the point of work. Capturing it when the work happens improves project margins, billing and audit readiness while reducing interruptions for everyone. [Explore our solutions](/solutions/) or [start a conversation](/contact/) so we can look at where that context drops out in your business.
