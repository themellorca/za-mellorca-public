---
hub: patterns
record_id: PAT-166
slug: the-cost-of-manual-reconciliation-across-platforms
title: The Cost of Manual Reconciliation Across Platforms
description: Card machines, online payment gateways, marketplaces and the bank all report the same sales differently. Why matching them by hand never ends, and how to design the matching in.
lead: Card machines, online payment gateways, marketplaces and the bank all report the same sales differently. Why matching them by hand never ends, and how to design the matching in.
category: Finance, Billing & Cash Flow
published_date: 2026-12-20
updated_date: 2026-12-20
eyebrow: Finance, Billing & Cash Flow
pattern_family: Finance, Billing & Cash Flow
observable_condition: Every week finance matches batched, net-of-fee payouts from card machines, gateways and marketplaces to bank deposits and invoices by hand, and the unexplained difference grows in suspense.
primary_identification: Unmapped settlement flows: the business never defined how each platform's sales, fees, refunds and payouts link to its own records, so the translation is redone manually every period.
commercial_value_dimensions: Finance capacity, channel margin visibility, cash flow, control and compliance
sources:
  - Reconcile bank statements by using advanced bank reconciliation - Finance - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/finance/cash-bank-management/reconcile-bank-statements-advanced-bank-reconciliation
  - Record keeping - South African Revenue Service | https://www.sars.gov.za/businesses-and-employers/record-keeping/
related:
  - When the Bank Knows a Payment Landed but Operations Does Not | /patterns/when-the-bank-knows-a-payment-landed-but-operations-does-not/
  - Why supplier invoices still need so many hands before they are paid | /patterns/why-supplier-invoices-still-need-so-many-hands-before-they-are-paid/
  - Why Better Operations Often Improve Cash Flow Before Revenue | /patterns/why-better-operations-often-improve-cash-flow-before-revenue/
summary: Card machines, online payment gateways, marketplaces and the bank all report the same sales differently. Why matching them by hand never ends, and how to design the matching in.
layout: plain
---
## Observable condition

A Durban homeware retailer sells in three places: two shops with card machines, its own online store with a payment gateway, and a national online marketplace. Each channel works. Customers pay, orders ship, and money arrives in the bank. Yet every Monday a bookkeeper spends most of the day with four browser tabs and a spreadsheet, trying to prove that last week's sales actually turned into last week's deposits.

The card machine provider pays out one lump sum per day, after fees. The payment gateway settles every few days, net of its own fees and any refunds. The marketplace pays fortnightly, after commission, courier charges and returns. The bank statement shows only the totals. The accounting system holds the invoices. Nothing carries a common reference, so the bookkeeper rebuilds the link by hand: dates, amounts, fee percentages and educated guesses.

When the numbers do not tie, which is most weeks, the difference is parked in a suspense account to be investigated later. Later rarely comes.

## Realisation

The realisation is that the work is not really reconciliation. It is translation. Each platform describes the same sale in its own language: a different identifier, a different timing, a different treatment of fees and refunds. Someone has to translate between them every week because nobody designed the translation once.

The effort grows with every new channel, payment method or provider, not with the number of sales. A business that adds a second marketplace or a buy-now-pay-later option often adds a day of matching each month without noticing, because the extra work lands on one person in finance.

**Realisation prompt:** list every platform that collects or pays out money for your business. For each, can you trace a single customer order from the platform to the bank deposit without opening a spreadsheet?

## Identification

This is a pattern of unmapped settlement flows. The visible symptom is a weekly matching exercise and a growing suspense balance. The common assumption is that finance needs a better spreadsheet or another pair of hands. The structural cause is that the business never defined how a sale on each platform maps to a payout, a fee, a refund and a bank line, so the mapping is redone by memory every period.

It differs from the related pattern on [why finance reconciles information that systems already hold](/patterns/why-finance-reconciles-information-that-systems-already-hold/), which looks at internal systems repeating each other. Here the problem sits at the boundary with external platforms, where the business does not control the data format, the timing or the fee logic.

## Diagnosis

- **Payouts are netted and batched.** Providers pay one amount covering many sales, after deducting fees, chargebacks and refunds, so no bank line matches any single invoice.
- **References do not survive the journey.** The order number in the online store is not the transaction ID in the gateway, which is not the reference on the bank statement.
- **Timing differs by platform.** Daily, every few days and fortnightly settlements mean the same week's sales arrive across several weeks of bank statements.
- **Fees are not posted as they happen.** Commissions, card fees and courier charges are worked out backwards from the difference rather than recorded from the provider's settlement report.
- **Settlement reports are downloaded, not connected.** Each provider offers a detailed report, but it is pulled manually, reformatted and pasted into the workbook.
- **The rules live in one head.** Which fee rate applies, how returns are netted and which suspense items are safe to clear are known by the bookkeeper, not written down.

## Commercial impact

The commercial value at stake is finance capacity, margin visibility, cash flow and control.

Capacity is the obvious cost. Skilled finance time goes on matching rather than on credit control, pricing analysis or cash forecasting. The Impact note on [the labour cost of manual reconciliation between systems](/impact/manual-reconciliation-between-systems-labour-cost/) sets out how that time adds up.

Margin is the less obvious one. When platform fees, commissions and refunds are only discovered as an unexplained difference, the business cannot see the true margin of each channel. A marketplace that looks busy may earn less per sale than the shop down the road once its deductions are counted.

Cash flow suffers because missing payouts are found late. A settlement that never arrived, or arrived short, is only noticed when someone gets round to that week, which may be after the provider's dispute window has closed.

Control and compliance are affected too. The South African Revenue Service requires businesses to keep records in an orderly fashion and available for inspection, generally for five years from the date a return is submitted, as its [record-keeping guidance](https://www.sars.gov.za/businesses-and-employers/record-keeping/) explains. A reconciliation that exists only in a weekly spreadsheet, with a suspense balance nobody can explain, is a weak foundation for that.

## Common misidentification

The usual response is to hire a junior to do the matching, or to build a more elaborate spreadsheet with lookups and colour codes. Both keep the translation manual. The junior learns the same unwritten rules, and the spreadsheet breaks when a provider changes its report layout.

Another misreading is to blame the platforms. Their reports are usually detailed and accurate. The gap is that the business never connected those reports to its own records in a defined way.

## Possibility

The possibility is a finance function where each platform's settlement is imported as data, split into sales, fees, refunds and the net payout, and matched to the bank automatically by rule. People handle only the exceptions: a missing payout, a chargeback, a fee that does not match the agreed rate.

Accounting systems are built to do this. [Microsoft's guide to advanced bank reconciliation in Dynamics 365 Finance](https://learn.microsoft.com/en-us/dynamics365/finance/cash-bank-management/reconcile-bank-statements-advanced-bank-reconciliation) describes importing electronic bank statements, validating them, and running matching rules automatically, with manual matching reserved for what the rules cannot place. Unmatched lines carry forward to the next reconciliation rather than disappearing into a spreadsheet tab. Smaller accounting packages offer similar bank rules and feeds. The principle is the same whatever the tool: define the matching once, then let the system apply it.

## Intervention

Start by mapping, not by buying. For each platform, write down what a settlement contains, how often it arrives, which identifier links it to your sales records and how fees and refunds are shown. Then record fees and refunds from the settlement report as their own entries, so the payout becomes a known amount rather than a puzzle.

Once the mapping is written, carry the platform's transaction ID into your sales records, set matching rules in your accounting system and move the weekly effort to exceptions only.

## Practical next actions

1. **List every money-moving platform.** Include card machines, gateways, marketplaces, courier cash-on-delivery services and instant payment providers.
2. **Document each settlement format.** For one recent payout per platform, note what it contains, its timing and the reference that links it to your sales.
3. **Post fees and refunds from the source.** Record platform fees, commissions and refunds from settlement reports instead of deriving them from the difference.
4. **Carry one reference end to end.** Store the platform's transaction or payout ID on the invoice or order in your own system.
5. **Set matching rules.** Use your accounting system's bank rules or reconciliation feature so routine payouts match without manual work.
6. **Review the suspense balance monthly.** Give every unmatched item an owner and a deadline, and track how the balance changes over time.

## Diagnostic questions

- How many hours a month does your team spend matching platform payouts to the bank?
- Do you know the true margin of each sales channel after all platform deductions?
- How quickly would you notice a payout that arrived short or not at all?
- If your bookkeeper were away for a month, could someone else clear the suspense account?
- When you add a new sales channel, who designs how its money will be reconciled?

## Article summary

Manual reconciliation across platforms is rarely a sign of a careless finance team. It is the result of adding sales channels without deciding how their settlements map to your own records. Defining that mapping, recording fees at source and letting the accounting system match routine payouts returns finance capacity, shows the real margin of each channel and catches missing money sooner. If this condition is familiar in your business, [explore our solutions](/solutions/) or [start a conversation](/contact/) so we can examine where your matching effort sits and how Mellorca may be able to help.
