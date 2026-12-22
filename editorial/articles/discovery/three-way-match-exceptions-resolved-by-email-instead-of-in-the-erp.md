---
hub: discovery
record_id: DISC-482
slug: three-way-match-exceptions-resolved-by-email-instead-of-in-the-erp
title: Three-way match exceptions that get resolved by email instead of in the ERP
description: The ERP catches the mismatch, then the investigation moves to email and a spreadsheet. Build an exception queue with reason codes, operational owners and tracked credits so every outcome is recorded.
lead: The ERP catches the mismatch, then the investigation moves to email and a spreadsheet. Build an exception queue with reason codes, operational owners and tracked credits so every outcome is recorded.
category: Payments, Expenses & Spend Operations
published_date: 2026-12-21
updated_date: 2026-12-21
eyebrow: Payments, Expenses & Spend Operations
problem_domain: Payments, Expenses & Spend Operations
problem_owner: Finance operations or accounts payable lead, with site receiving and purchasing
budget_owner: CFO
sources:
  - Accounts payable invoice matching overview - Finance - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable/accounts-payable-invoice-matching
  - Three-way matching policies - Finance - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable/three-way-matching-policies
related:
  - When coding supplier invoices depends on AP knowing the business | /discovery/why-ap-has-to-guess-how-to-code-supplier-invoices/
  - Expense claims are checked by hand against a written policy | /discovery/expense-claims-are-checked-by-hand-against-a-written-policy/
  - Paying suppliers means approving the same payment twice, in ERP and bank | /discovery/approving-the-same-supplier-payment-twice-in-erp-and-bank/
summary: The ERP catches the mismatch, then the investigation moves to email and a spreadsheet. Build an exception queue with reason codes, operational owners and tracked credits so every outcome is recorded.
layout: plain
---
A supplier invoice for 400 bags of cement arrives at a Bloemfontein building materials distributor. The purchase order says 400 at the agreed price. The goods receipt in the ERP says 360, because one pallet was damaged and refused at the gate. The invoice fails the three-way match and lands in an exceptions list. From there the work leaves the system. An accounts payable clerk emails the warehouse, the warehouse forwards the email to the buyer, the buyer phones the supplier, and a credit note is promised. Three weeks later the clerk overrides the hold to meet the payment run, with a note in a shared spreadsheet that says "credit to follow".

The ERP did its job by catching the mismatch. Everything that happened after that is invisible to it.

## The problem in plain language

Three-way matching compares the supplier invoice with the purchase order and with what was actually received. When they disagree beyond an agreed tolerance, the invoice is held. That is the control working. The problem is what happens next. In many finance teams the investigation and the decision are carried out through email, chat, phone calls and a tracking spreadsheet, and the ERP only learns the outcome when someone overrides the hold, edits the invoice or posts a credit.

As a result, the ERP records that a discrepancy was approved, but not why, by whom on the operational side, or whether the promised correction ever arrived. Exceptions that are resolved this way are hard to audit, slow to close and easy to forget.

## What finance teams are actually trying to solve

Finance operations and accounts payable leads tend to search for ways to reduce invoice matching exceptions, speed up invoice approval or clear an exceptions backlog before month end. The underlying need is a resolution process that happens inside or alongside the ERP, with a named owner, a reason and an outcome recorded against each exception.

## How ERP matching and exceptions work

ERP documentation is explicit about the mechanism. Microsoft's [accounts payable invoice matching overview for Dynamics 365 Finance](https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable/accounts-payable-invoice-matching) describes three-way matching as comparing invoice prices with the purchase order and invoice quantities with the product receipts selected for the invoice. Differences are called matching discrepancies and are compared with configured tolerances; when a discrepancy exceeds the tolerance, it is flagged on the vendor invoice. The documentation lists the legitimate ways forward: save the invoice and match it later to a different product receipt, change the invoiced quantity to match the received quantity, approve a price discrepancy, or hold the invoice until a correction arrives from the vendor.

The companion page on [three-way matching policies](https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable/three-way-matching-policies) walks through examples, including one where a receiving clerk is interrupted and does not post the product receipt, so the invoice fails the quantity match even though the goods arrived. It also shows that where approval is required, a user must set an approval to post with matching discrepancies before the invoice can be posted. The system therefore supports a controlled outcome. What it cannot do is gather the warehouse's explanation or the buyer's agreement with the supplier if those conversations happen in email.

## Why this becomes urgent

Pressure usually builds at month end. The exceptions list grows, suppliers chase payment, and the team overrides holds in bulk to meet the payment run. Other triggers include an audit query asking for evidence behind approved discrepancies, a supplier dispute over short deliveries, and a rise in invoice volume after the business adds sites or suppliers. In South African operations with several branches or depots, a missing goods receipt at one site is a common cause of exceptions that head office cannot resolve alone.

## What it costs

The labour cost is the most visible: clerks chasing warehouses and buyers by email, and re-reading long threads to understand old exceptions. The financial cost is less visible. Credits promised for short or damaged deliveries are never received because nobody tracks them to closure. Invoices that are held too long lose early settlement discounts or strain supplier relationships, while invoices that are overridden in a rush may pay for goods that never arrived. Related problems are described in [duplicate supplier invoices caught after they are paid](/discovery/duplicate-supplier-invoices-are-caught-after-they-are-paid/) and [supplier statements that take days to reconcile](/discovery/supplier-statements-that-take-days-to-reconcile-by-hand/); unresolved exceptions feed both.

## Root cause

The root cause is that the matching control lives in the ERP, but the people who can explain an exception do not. Receiving staff and buyers rarely work in the accounts payable screens, so finance reaches them by email. There is no exception queue with reason codes, owners and due dates, so each exception is a fresh conversation. Upstream causes add volume: goods receipts posted late or not at all, purchase orders not updated when prices change, and tolerances set without reference to real variation. When invoices are typed in by hand, as described in [accounts payable still typing supplier invoices by hand](/discovery/accounts-payable-still-types-supplier-invoices-in-by-hand/), capture errors add more.

## A practical intervention

Begin by classifying three months of exceptions. Group them by cause: receipt not posted, quantity short or damaged, price changed, charges not on the purchase order, or capture error. The mix shows whether the fix sits in receiving, in purchasing or in accounts payable.

Then build an exception queue. Each held invoice becomes a work item with a reason code, an owner on the operational side and a due date. Route receipt problems to the site that received the goods and price problems to the buyer. Let those owners respond in a simple form or in the ERP's workflow, so the explanation is stored with the invoice rather than in an inbox.

Track promised corrections. When a discrepancy is approved on the basis of an expected credit note, record the expected amount and follow it until the credit arrives and is matched.

Fix the upstream causes the classification reveals: same-day goods receipting at sites, purchase order price updates before invoices arrive, and tolerances reviewed against actual variation. Approvals to post with discrepancies should require a reason and come from someone with authority, not from whoever is running the payment batch.

## Diagnostic questions

- How many invoices are currently held for matching discrepancies, and how old is the oldest?
- For a sample of approved discrepancies, can you show who on the operational side confirmed the reason?
- What share of exceptions are caused by goods receipts that were not posted on time?
- How many promised supplier credits from last quarter have actually been received?
- Who approves posting with discrepancies, and is a reason required?

## What good looks like

Every matching exception has a reason code, an owner and a due date, and its resolution is recorded with the invoice. Sites post receipts promptly, so receipt-related exceptions fall. Promised credits are tracked to closure. Month-end payment runs no longer depend on bulk overrides, and an auditor can see why each discrepancy was approved.

## Where Mellorca fits

Mellorca's [business automation and AI workflows](/services/business-automation-ai-workflows/) service builds exception queues and routing around your ERP's matching controls, so operational staff can respond without email and every outcome is recorded. More on finance processes is collected under the [finance and revenue operations topic](/topics/finance-and-revenue-operations/).

## Practical next actions

1. Export three months of matching exceptions and classify each one by cause.
2. Define reason codes and operational owners for each cause, such as site receiving or the responsible buyer.
3. Set up an exception queue with due dates and a way for owners to respond that is stored with the invoice.
4. Require a reason and an authorised approver for every approval to post with discrepancies.
5. Track every expected supplier credit until it is received and matched.
6. Agree a same-day goods receipting target with each site and report against it monthly.

## Common questions

### Should we widen our matching tolerances to reduce exceptions?

Only after you know what is causing them. Widening tolerances hides real price and quantity problems, while fixing late receipts or outdated purchase orders removes exceptions without weakening the control.

### Why not let accounts payable resolve exceptions alone?

Accounts payable can see that a mismatch exists but usually cannot confirm what was received or agreed. The site and the buyer hold that knowledge, so they need a defined role in the resolution.

### Does this need a new accounts payable system?

Not necessarily. Many ERPs already support matching policies, approvals and workflow, and an exception queue can often be built around the existing system.

*Method note: this article uses Microsoft Dynamics 365 Finance documentation to explain how invoice matching and discrepancy approval work. Other ERPs use different terms for similar controls. The scenario is illustrative, and no exception rates or savings are claimed.*
