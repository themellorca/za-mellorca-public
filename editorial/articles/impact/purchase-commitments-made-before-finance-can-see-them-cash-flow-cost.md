---
hub: impact
record_id: CPS-370
slug: purchase-commitments-made-before-finance-can-see-them-cash-flow-cost
title: Committed Before Finance Knows: The Cash-Flow Cost of Late Spending Visibility
description: Orders placed by phone, quotes accepted by email and subcontractors instructed on site all commit cash long before an invoice arrives. When finance learns about them only at invoice stage, the cash-flow forecast is wrong exactly when it matters.
lead: Orders placed by phone, quotes accepted by email and subcontractors instructed on site all commit cash long before an invoice arrives. When finance learns about them only at invoice stage, the cash-flow forecast is wrong exactly when it matters.
category: Finance
published_date: 2026-12-26
updated_date: 2026-12-26
eyebrow: Finance
commercial_domain: Finance
primary_pain: Purchase commitments are made by phone, email or on site and finance sees them only when supplier invoices arrive
primary_cost_mechanism: Unplanned overdraft and bridging costs, lost settlement discounts and late-payment penalties, investment decisions made on an incomplete cash picture and budget overruns discovered after the money is committed
sources:
  - Budget control overview - Finance - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/finance/budgeting/budget-control-overview-configuration
  - Analyze cash flows - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/finance-analyze-cash-flow
related:
  - Fixing Mistakes Made Elsewhere: The Finance Cost of Credit Notes and Corrections | /impact/credit-notes-billing-corrections-upstream-errors-finance-time-cost/
  - Recurring Charges Nobody Reviews: The Cost of Passive Business Spending | /impact/recurring-supplier-charges-debit-orders-subscriptions-not-reviewed-passive-expenditure-cost/
  - Cash Trouble You See Too Late: What Delayed Warning Costs | /impact/not-seeing-cash-flow-problems-until-urgent-cost-of-delayed-financial-warning/
summary: Orders placed by phone, quotes accepted by email and subcontractors instructed on site all commit cash long before an invoice arrives. When finance learns about them only at invoice stage, the cash-flow forecast is wrong exactly when it matters.
layout: plain
---
## The invoices that all arrived in March

An East Rand engineering firm wins two large fabrication contracts in January. To meet the deadlines, the production manager phones in steel orders with three suppliers, the projects lead accepts a galvanising quote by email, and a site supervisor tells a crane-hire company to book weekly visits until the end of April. None of these commitments goes through the accounting system, because the firm only records purchases when supplier invoices arrive. In February the cash-flow forecast looks comfortable, so the owner approves a deposit on a new press brake. In March more than R1.8 million in supplier invoices arrive within three weeks, two of them on seven-day terms. The firm has to stretch suppliers, draw heavily on its overdraft and delay the press-brake purchase it has already paid a deposit on. Every one of those invoices was for something someone in the business had agreed to weeks earlier.

## Where invisible commitments come from

A commitment is created the moment the business agrees to buy, not when the invoice arrives. In many small and mid-sized businesses the first record finance sees is the invoice, sometimes weeks or months after the decision. Commitments slip past finance in predictable ways:

- **Verbal and WhatsApp orders** to regular suppliers, with no purchase order raised.
- **Quotes accepted by email** by project or operations staff who are not copied to finance.
- **Call-off and recurring arrangements** such as equipment hire, transport or contract labour that run until someone stops them.
- **Subcontractor instructions on site** for variations or extra work, agreed in person and invoiced later.
- **Imported goods with deposits and balances,** where the deposit is paid but the larger balance, freight and duties are not recorded anywhere.
- **Purchase orders raised but not tracked,** so nobody adds up what is still open and when it will be invoiced.

## Why this differs from an approval problem

Businesses often focus on who approves spending. That matters, but this pain is different: even when the spending is sensible and properly authorised, finance cannot plan cash around commitments it cannot see. The issue is timing and visibility, not only permission. Systems that support commitment visibility treat the order, not the invoice, as the first financial event. Microsoft's documentation on [budget control in Dynamics 365 Finance](https://learn.microsoft.com/en-us/dynamics365/finance/budgeting/budget-control-overview-configuration) describes calculating available funds that can include purchase requisitions as pre-encumbrances and purchase orders as encumbrances, so that planned as well as actual purchases are counted. In smaller systems, the same principle shows up in cash-flow forecasting. Business Central's guide to [analysing cash flows](https://learn.microsoft.com/en-us/dynamics365/business-central/finance-analyze-cash-flow) describes a forecast that handles confirmed sales and purchases and can be examined line by line in a cash-flow worksheet. A forecast of that kind can only include purchase orders that exist in the system.

## How late visibility becomes a cash cost

The figures below are illustrative, for a business with about R40 million annual turnover and R2.5 million a month in supplier spend. They are assumptions, not benchmarks.

### Unplanned borrowing

If invisible commitments push the business R1.5 million deeper into its overdraft for two months each year, at an illustrative 13% interest rate, the direct interest cost is about R32,500. Arranging emergency facilities or bridging finance can cost considerably more.

### Lost early-payment discounts and penalties

When cash is short, the business pays late and loses settlement discounts. Missing a 2% discount on R3 million of annual purchases from suppliers that offer one costs R60,000. Late-payment interest, account holds and suppliers switching the business to cash on delivery add further cost.

### Investment decisions made on a false picture

Capital purchases, hiring and dividends are approved against a forecast that leaves out what is already committed. Reversing or delaying those decisions wastes deposits, management time and credibility with suppliers and staff.

### Budget overruns found after the fact

Project and departmental budgets look on track until invoices arrive, by which time the money has been committed and cannot be recovered.

## Why it is tolerated

Raising purchase orders feels like paperwork that slows down people trying to get work done, especially in project, production and site roles. Many accounting set-ups record purchases only at invoice stage, so there is nowhere obvious to put a commitment. The cash-flow forecast is usually built by finance from the bank balance, debtors and known invoices, which looks complete but leaves out what operations has already agreed to buy. Related controls are covered in [approving expenses without seeing the budget](/impact/expenses-approved-without-budget-visibility-uncontrolled-spending-financial-cost/), and the invoice end of the problem in [scattered supplier invoices](/impact/supplier-invoices-multiple-inboxes-handling-cost/).

## The commercial trigger point

The urgency usually arrives with a cash squeeze that nobody saw coming, a bank asking for a reliable cash-flow forecast, rapid growth or a large contract that multiplies purchasing, or an auditor querying unrecorded liabilities at year-end. Recurring arrangements that roll on unnoticed are a related risk, as with [supplier contracts that renew without review](/impact/supplier-contracts-renewing-without-review/).

## What better looks like

A business that sees its commitments records every purchase above a small threshold as an order when it is agreed, with an expected invoice date and payment terms. Quick ordering is still allowed, but the order is captured on a phone or tablet at the time, not reconstructed later. Open orders, hire agreements and deposits with outstanding balances appear in one list that finance reviews weekly. The cash-flow forecast includes open purchase orders and recurring commitments, not only received invoices. Project and departmental budgets show spent, committed and remaining. Designing a quick, mobile-friendly ordering step that people will actually use is a practical piece of [digital operations improvement](/services/digital-operations-improvement/), and it sits at the heart of [finance and revenue operations](/topics/finance-and-revenue-operations/).

## Practical next actions

1. **Trace last quarter's largest invoices.** For each, find when the commitment was actually made and how long before the invoice finance learned of it.
2. **Set a purchase order threshold.** Require an order record for every purchase above a set amount, including phone and email orders.
3. **Make ordering quick.** Allow staff to raise orders from a phone or tablet at the moment they commit.
4. **List recurring and open commitments.** Record hire agreements, call-offs, deposits and balances with expected dates.
5. **Add commitments to the cash-flow forecast.** Include open purchase orders and recurring arrangements alongside invoices.
6. **Review committed spend weekly.** Have finance and operations check the open-order list together before cash decisions are made.

## Common questions

### Will requiring purchase orders slow down operations?

It can if the process is heavy. A quick mobile order form with a sensible value threshold usually takes a minute and saves far more time later in matching invoices and chasing approvals.

### What counts as a commitment?

Any agreement to buy that the business would find hard to cancel, including verbal orders, accepted quotes, hire bookings, subcontractor instructions and import orders with balances still to pay.

### Can a small business forecast cash with commitments without new software?

Yes. A shared list of open orders with expected amounts and dates, added to a simple cash-flow spreadsheet each week, already closes most of the gap.
