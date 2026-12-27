---
hub: impact
record_id: CPS-372
slug: small-billing-errors-tolerated-cumulative-revenue-leakage-cost
title: R140 Here, R85 There: How Tolerated Small Billing Errors Become Lost Revenue
description: A missed escalation, an omitted call-out fee or an outdated price is easy to shrug off on one invoice. Repeated across hundreds of invoices and many months, these small slips quietly remove margin the business has already earned.
lead: A missed escalation, an omitted call-out fee or an outdated price is easy to shrug off on one invoice. Repeated across hundreds of invoices and many months, these small slips quietly remove margin the business has already earned.
category: Finance
published_date: 2026-12-26
updated_date: 2026-12-26
eyebrow: Finance
commercial_domain: Finance
primary_pain: Small billing errors such as missed escalations, omitted fees and outdated prices are tolerated because each looks insignificant, so nobody totals them or fixes their causes
primary_cost_mechanism: Cumulative revenue leakage from under-billing that repeats every month, margin lost on work already delivered, compounding loss from escalations applied to the wrong base and informal write-offs that never reach management reports
sources:
  - Achieving Rapid Topline Growth with Revenue Assurance | https://www.bcg.com/en-pt/capabilities/pricing-revenue-management/achieving-rapid-topline-growth-with-revenue-assurance
  - Revenue Leakage in Consulting Firms: How to Measure | https://www.deltek.com/resources/articles/revenue-leakage-in-consulting-firms/
  - Record special sales prices and discounts - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/sales-how-record-sales-price-discount-payment-agreements
related:
  - Selling Price Set on Yesterday's Cost: The Margin Lost to Weak Product Cost Data | /impact/pricing-decisions-without-accurate-product-cost-data-landed-cost-margin-loss/
  - What Does One Invoice Cost You? The Price of Never Measuring Transaction Processing | /impact/not-measuring-cost-to-process-an-invoice-transaction-processing-cost/
  - Reconciling Bank Accounts by Hand: The Labour Cost of Matchable Lines | /impact/bank-accounts-reconciled-by-hand-matchable-transactions-finance-labour-cost/
summary: A missed escalation, an omitted call-out fee or an outdated price is easy to shrug off on one invoice. Repeated across hundreds of invoices and many months, these small slips quietly remove margin the business has already earned.
layout: plain
---
## R85 here, R140 there

A Pretoria facilities-services company bills about 300 clients a month for cleaning contracts, call-outs and consumables. Its billing clerk knows the invoices are not perfect. A call-out fee gets left off because the technician's job card arrived late. An annual escalation is applied in March for most clients but missed for a few. A consumables top-up is invoiced at the old price because the price list was updated in one spreadsheet but not the other. Each slip is worth R85, R140, perhaps R400. Nobody would hold a meeting about R140. That is exactly why the business never adds them up, and why, when an outside reviewer finally does, the total for the year is well over R300,000.

## The arithmetic of insignificance

Small billing errors survive because they are judged one at a time. Each one is below any threshold that would trigger attention: too small to escalate, too small to chase, too awkward to raise with a long-standing client. But billing errors are not random accidents spread evenly across the year. They come from the same weak points over and over, so they repeat. A missed escalation is missed every month for the rest of the contract. An omitted fee type is omitted on every job of that type. A price that was not updated stays wrong on every invoice until someone notices.

The result is revenue leakage: revenue the business earned but never billed or never collected. Research firms that study it consistently find that it is material. Boston Consulting Group's work on [revenue assurance](https://www.bcg.com/en-pt/capabilities/pricing-revenue-management/achieving-rapid-topline-growth-with-revenue-assurance) reports that standalone programmes typically lift revenue by about 3% to 5%, and lists outdated prices on invoices, untracked contract changes, unapplied fees and discounts given outside contract terms among the common failures. It also notes that companies with contract-based billing, manual invoicing or large service revenue tend to lose the most. In professional services, Deltek's summary of SPI Research's benchmark on [revenue leakage in consulting firms](https://www.deltek.com/resources/articles/revenue-leakage-in-consulting-firms/) puts average leakage at about 4.5% of revenue in 2025, with leading firms below 3%. These are international figures, not a measure of your business, but they show why small errors deserve to be counted.

## Why the errors are tolerated

- **No one owns the total.** Billing staff see individual invoices, sales staff see clients, and finance sees the ledger. Nobody is responsible for the gap between what was earned and what was billed.
- **Undercharging produces no complaints.** Customers query overcharges immediately. They almost never phone to say they were billed too little, so undercharges are invisible.
- **Correcting feels petty.** Raising a R140 supplementary invoice with a valued client feels like more trouble than it is worth, so the error is written off informally.
- **Prices and terms live in several places.** When quotes, contracts and the billing system each hold their own version of a price, small differences are guaranteed.
- **Billing depends on information arriving from operations.** Job cards, delivery notes and timesheets that arrive late or incomplete lead to items being left off.

## How small errors compound into real money

The model below uses assumptions for a service business with R30 million annual revenue and 3,600 invoices a year. It is illustrative, not a benchmark.

### Missed escalations

If 15 contracts worth an average of R12,000 a month miss a 6% annual escalation, the business loses R10,800 a month, about R130,000 a year, and the loss continues into following years because the next escalation is applied to the wrong base.

### Omitted fees and items

If 4% of invoices leave off a call-out fee, delivery charge or consumable averaging R250, that is 144 omissions and R36,000 a year.

### Outdated prices

If price updates reach the billing system six weeks late for products making up R8 million of sales, and the average increase is 5%, the delay costs about R46,000 in a single price cycle.

### Informal write-offs

Small disputed amounts that are quietly written off rather than resolved add up too. Even R5,000 a month is R60,000 a year.

Together these illustrative items exceed R270,000 a year, close to 1% of revenue, all of it margin, because the cost of delivering the work has already been paid. The pattern is related to [customers who consume more service than they pay for](/impact/customers-consume-more-service-than-they-pay-invisible-cost-to-serve-profitability/) and to [late invoicing from manual billing](/impact/late-invoicing-manual-billing-cash-flow-cost/).

## The commercial trigger point

The issue usually surfaces when margins fall while volumes hold steady, when an audit or due-diligence review samples invoices against contracts, when a new finance manager reconciles job cards to billing, or when a price increase fails to show up in revenue. A simple test is to take twenty contracts and compare what the contract says should be billed with what was actually billed last month. Most businesses that try this find at least one difference.

## What better looks like

In a business that controls leakage, there is one maintained source for prices, escalation dates and customer-specific terms, and invoices draw from it automatically. Business systems can do much of this work: Microsoft's documentation on [recording special sales prices and discounts in Business Central](https://learn.microsoft.com/en-us/dynamics365/business-central/sales-how-record-sales-price-discount-payment-agreements) describes price lists with validity dates and customer-specific agreements that the system applies to sales lines, so the invoice does not depend on a clerk remembering. Operational events such as call-outs and deliveries create billable lines automatically, rather than waiting for paperwork. A monthly exception report compares billed amounts with contracted amounts and flags differences, however small. Someone owns the leakage number and reports it alongside revenue. Designing that link between operations, contracts and billing is central to [finance and revenue operations](/topics/finance-and-revenue-operations/), and a [digital systems audit](/services/digital-systems-audit/) is a practical way to find where prices and terms are duplicated and where billable events go missing.

## Practical next actions

1. **Run a contract-to-invoice comparison.** Check twenty contracts against last month's invoices for rates, escalations and fees.
2. **Trace one month of job cards or delivery notes.** Confirm that every billable event became an invoice line.
3. **List every place prices are stored.** Quotes, spreadsheets, the billing system and contracts; then choose one source of truth.
4. **Diarise escalations and price changes.** Record every contract escalation date and assign an owner to apply it.
5. **Stop informal write-offs.** Require a reason and approval for any adjustment, however small, so the total becomes visible.
6. **Report leakage monthly.** Add a line for identified under-billing to the management pack so it has an owner.

## Common questions

### Is it worth chasing customers for small undercharges?

Sometimes not for a single past invoice, but the underlying cause must still be fixed. The real value lies in correcting future invoices, because the same error usually repeats every month.

### How do we estimate our own leakage?

Sample invoices against contracts, price lists and job records for one or two months, then project the differences found over a year. A sample of a few hundred invoices is usually enough to see the pattern.

### Which businesses are most exposed?

Businesses with contract-based or recurring billing, many price changes, customer-specific terms or billing that depends on paperwork from field staff tend to leak the most.
