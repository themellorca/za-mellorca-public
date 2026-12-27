---
hub: impact
record_id: CPS-373
slug: not-measuring-cost-to-process-an-invoice-transaction-processing-cost
title: What Does One Invoice Cost You? The Price of Never Measuring Transaction Processing
description: Most businesses know their revenue to the rand but have no idea what it costs to receive, check, approve and pay a single supplier invoice. Without that unit cost, inefficient processing hides inside salaries and grows with every new supplier.
lead: Most businesses know their revenue to the rand but have no idea what it costs to receive, check, approve and pay a single supplier invoice. Without that unit cost, inefficient processing hides inside salaries and grows with every new supplier.
category: Finance
published_date: 2026-12-26
updated_date: 2026-12-26
eyebrow: Finance
commercial_domain: Finance
primary_pain: The business never measures how much it costs to receive, capture, match, approve and pay an invoice, so inefficient manual processing stays invisible inside salaries
primary_cost_mechanism: Labour cost of manual capture, matching and exception handling, unrecorded manager approval time, scaling cost as invoice volumes grow and automation decisions made without a baseline
sources:
  - AP Team Productivity: Benchmarks and How Automation Moves Them | https://www.corpay.com/resources/blog/ap-team-productivity-benchmarks
  - Incoming Documents - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/across-income-documents
  - Use OCR to turn PDF into e-invoices - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/across-how-use-ocr-pdf-images-files
related:
  - The Customers Who Cost More Than They Pay: The Hidden Price of Cost-to-Serve | /impact/customers-consume-more-service-than-they-pay-invisible-cost-to-serve-profitability/
  - One Executive, Every Approval: The Cost of Payment and Purchasing Bottlenecks | /impact/financial-approvals-one-executive-available-payment-purchasing-bottleneck-cost/
  - Selling Price Set on Yesterday's Cost: The Margin Lost to Weak Product Cost Data | /impact/pricing-decisions-without-accurate-product-cost-data-landed-cost-margin-loss/
summary: Most businesses know their revenue to the rand but have no idea what it costs to receive, check, approve and pay a single supplier invoice. Without that unit cost, inefficient processing hides inside salaries and grows with every new supplier.
layout: plain
---
## The number nobody has

Ask the owner of a Cape Town building-supplies wholesaler what a supplier invoice costs to process and the answer is usually a shrug, or "nothing, we already pay the creditors clerk". The business receives about 2,000 supplier invoices a month, by email, by courier with the delivery and occasionally by WhatsApp photo. Two clerks open them, match them to orders and goods received notes, chase branch managers for approval, query price differences, capture them, file them and prepare the payment run. A third person spends part of every week resolving supplier statement differences. All of that is salary, software, printing, bank fees and management time. It is a real cost per invoice. The business simply has never divided it out.

## Why the unit cost matters

Transaction processing is one of the few parts of finance where volume rises steadily with growth. When the business doubles its suppliers or its order count, it doubles its invoices. If nobody knows the cost per invoice, nobody can tell whether the process is efficient, whether it is getting worse, or what an improvement would be worth. Hiring another clerk becomes the default answer to growth, and the real cost of each manual step stays hidden inside the payroll.

Benchmarking organisations have measured this for years. The usual definition is the fully loaded cost of the accounts payable process, including labour, software, payment execution and overhead, divided by the number of invoices processed in the same period. Payments provider Corpay's guide to [accounts payable productivity benchmarks](https://www.corpay.com/resources/blog/ap-team-productivity-benchmarks) cites a median of $6.00 per invoice from APQC's Open Standards Benchmarking, and makes two points that matter more than the headline: rework and error correction are often left out of the calculation, and invoices without a purchase order typically cost two to three times more to process than those with one. Those are international figures, not a South African benchmark, but the lesson travels: the same work can cost very different amounts depending on how much of it is manual and how often it goes wrong.

## Where the hidden cost sits

- **Receiving and sorting.** Invoices arriving through several channels must be found, opened, saved and logged.
- **Capturing.** Retyping supplier, date, amounts, VAT and line details into the accounting system.
- **Matching.** Checking invoices against purchase orders and goods received, and resolving differences in price or quantity.
- **Approval chasing.** Emailing and phoning managers who have not approved invoices that are due.
- **Exceptions and queries.** Contacting suppliers about wrong prices, missing order numbers or duplicate invoices.
- **Statement reconciliation and supplier calls.** Answering suppliers who ask why they have not been paid.
- **Payment preparation and filing.** Building the payment run, loading it to the bank and filing the supporting documents.

Exceptions are the expensive part. A clean invoice that matches its order may take a few minutes. One with a price difference, a missing order number or a manager who is away can absorb an hour across several people.

## A simple cost model

The model below uses illustrative assumptions for a business receiving 2,000 supplier invoices a month. Replace each figure with your own.

### Direct labour

Two full-time clerks at an assumed loaded cost of R28,000 a month each, plus 40% of a senior bookkeeper at R40,000, gives about R72,000 a month in direct accounts payable labour.

### Management and approver time

If branch and department managers spend a combined 30 hours a month reviewing, approving and answering queries, at an assumed R450 an hour, that adds R13,500.

### Systems, printing, storage and bank fees

An assumed R9,000 a month for software, scanning, printing, storage and payment fees.

### Cost per invoice

About R94,500 a month divided by 2,000 invoices gives roughly R47 per invoice. If better capture, matching and approval routing brought that down to R25, the saving would be about R44,000 a month, or over R500,000 a year, mostly in capacity that can absorb growth without another hire. The point of the calculation is not precision; it is to turn an invisible overhead into a number that can be managed.

## Why businesses do not measure it

The cost is spread across salaries that are already being paid, so it never appears as a separate line. Managers' approval time is not recorded at all. The work feels like the unavoidable price of being in business, rather than a process with a unit cost. And the most expensive invoices, the exceptions, are handled in email threads that leave no trace of the effort they absorbed. The related pains of [retyping invoices into the accounting system](/impact/retyping-invoices-manual-capture-labour-error-cost/), [invoices scattered across several inboxes](/impact/supplier-invoices-multiple-inboxes-handling-cost/) and [invoice approvals stuck in inboxes](/impact/pain-invoice-approvals-in-inboxes/) all feed this one number.

## The commercial trigger point

Measurement usually becomes urgent when finance asks for another head, when the business plans an acquisition or new branch, when late payments damage supplier relationships, or when a software vendor proposes automation and the owner needs to judge whether the price is worth it. Without a baseline cost per invoice, no automation business case can be tested honestly.

## What better looks like

A business that manages transaction cost knows its monthly invoice volume, its cost per invoice and the share of invoices that need exception handling. Invoices arrive through one channel and are captured automatically where possible. Microsoft's documentation on [incoming documents in Business Central](https://learn.microsoft.com/en-us/dynamics365/business-central/across-income-documents) describes registering supplier files, using an external OCR service to turn PDF and image invoices into electronic documents, and converting them into purchase invoices, with the original file attached to the resulting entries. Its guide to [using OCR to turn PDF and image files into electronic documents](https://learn.microsoft.com/en-us/dynamics365/business-central/across-how-use-ocr-pdf-images-files) adds that corrections can be sent back to the OCR service to improve recognition of a supplier's documents over time. Matching against orders and receipts runs automatically, so people deal only with the exceptions. Approval requests route to the right person with reminders. The cost per invoice and the exception rate are reported quarterly, so improvement is visible. Measuring and reducing invisible admin work is a core theme of [manual work and admin](/topics/manual-work-and-admin/), and a [digital systems audit](/services/digital-systems-audit/) can establish the baseline and show which steps cost the most.

## Practical next actions

1. **Count your invoices.** Record how many supplier invoices, and how many customer invoices, the business processes each month.
2. **Estimate the people time.** Ask each person involved, including approvers, how many hours a month they spend on invoices.
3. **Calculate a cost per invoice.** Add labour, systems and fees, then divide by volume. Repeat each quarter.
4. **Measure the exception rate.** Track what share of invoices need a query, a price correction or chasing for approval.
5. **Map the steps of one invoice.** Follow a typical invoice from arrival to payment and note every handover and retyping step.
6. **Target the most expensive step.** Usually capture or exception handling; fix that first and remeasure.

## Common questions

### Is cost per invoice meaningful for a small business?

Yes. Even with a few hundred invoices a month, the calculation shows how much of a salary goes to processing, and whether growth will require another hire.

### Should we compare ourselves with international benchmarks?

Use them only as a rough reference, because labour costs and industries differ. Your own trend over time, and your exception rate, are more useful.

### Does automation always lower the cost?

Not automatically. Automating capture while exceptions stay high can leave the cost almost unchanged, so fix the causes of exceptions alongside the capture step.
