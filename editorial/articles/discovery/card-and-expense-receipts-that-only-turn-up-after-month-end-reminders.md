---
hub: discovery
record_id: DISC-484
slug: card-and-expense-receipts-that-only-turn-up-after-month-end-reminders
title: Card and expense receipts that only turn up after month-end reminders
description: Finance chases card slips every month-end while unsupported spend waits in suspense and VAT goes unclaimed. Capture receipts at purchase, match them to card transactions and show gaps during the month.
lead: Finance chases card slips every month-end while unsupported spend waits in suspense and VAT goes unclaimed. Capture receipts at purchase, match them to card transactions and show gaps during the month.
category: Payments, Expenses & Spend Operations
published_date: 2026-12-21
updated_date: 2026-12-21
eyebrow: Payments, Expenses & Spend Operations
problem_domain: Payments, Expenses & Spend Operations
problem_owner: Finance operations lead or financial controller, with cardholders' managers
budget_owner: CFO
sources:
  - Tax Invoices - South African Revenue Service | https://www.sars.gov.za/businesses-and-employers/tax-invoices/
  - Record keeping - South African Revenue Service | https://www.sars.gov.za/businesses-and-employers/record-keeping/
  - Capture a receipt using OCR | https://learn.microsoft.com/en-us/dynamics365/project-operations/expense/match-receipt-expense-ocr
related:
  - Software subscriptions slip through as expense claims | /discovery/software-subscriptions-slip-through-as-expense-claims/
  - VAT checks done after supplier invoices are already in the workflow | /discovery/vat-checks-done-after-supplier-invoices-are-in-the-workflow/
  - Accounts payable still types supplier invoices into the system by hand | /discovery/accounts-payable-still-types-supplier-invoices-in-by-hand/
summary: Finance chases card slips every month-end while unsupported spend waits in suspense and VAT goes unclaimed. Capture receipts at purchase, match them to card transactions and show gaps during the month.
layout: plain
---
On the twenty-fifth of every month, the finance administrator at an East London engineering firm sends the same email to forty staff: "Please submit your card slips by Friday." By the following Wednesday about half have arrived, some as photographs of crumpled till slips, some as forwarded email confirmations, and a few as nothing at all, because the slip was lost in a vehicle weeks ago. The accountant then decides which card transactions to post without support, which to code to a suspense account, and how much VAT to leave unclaimed.

The company card made spending easy. Getting the evidence for that spending is left to a monthly reminder.

## The problem in plain language

Staff spend on company cards, fuel cards or their own money during the month. The receipt, the document that proves what was bought, from whom and with how much VAT, stays in a wallet, a car or an inbox. Finance only asks for it when the month is closing. By then many receipts are lost, faded or impossible to link to a transaction, and the person who made the purchase cannot remember what it was for.

Month-end becomes a chase. Finance staff match a bank or card statement line by line against whatever has arrived, follow up the gaps, and make judgment calls about unsupported spend. The same thing happens next month.

## What finance teams are actually trying to solve

Finance managers tend to search for expense receipt apps, ways to stop chasing card slips, or how to speed up month-end. The real need is to capture the receipt at the moment of purchase, link it to the card transaction automatically, and see during the month, not after it, which transactions still lack support.

## Why the receipt matters in South Africa

For VAT-registered businesses, a missing receipt is not just an admin gap. The South African Revenue Service's page on [tax invoices](https://www.sars.gov.za/businesses-and-employers/tax-invoices/) states that without a proper tax invoice a business cannot deduct input tax on business expenses. It sets out thresholds: a full tax invoice where the consideration is above R5 000, an abridged tax invoice permitted at R5 000 or less, and, where the consideration is R50 or less, no tax invoice but a document such as a till slip showing the VAT charged. A card statement line alone does not meet these requirements.

The records also have to be kept. SARS's [record-keeping guidance](https://www.sars.gov.za/businesses-and-employers/record-keeping/) says that where a return has been submitted, records must be kept for five years from the date of submission, and longer where an audit, investigation or objection is under way. Records may be kept in electronic form as prescribed by the Commissioner. A receipt photographed and stored against the transaction on the day of purchase is easier to retain properly than a paper slip found in a glove box at month-end.

## How expense systems capture receipts earlier

Expense tools are built around capturing receipts during the month. Microsoft's documentation on [capturing receipts with OCR in Dynamics 365 expense management](https://learn.microsoft.com/en-us/dynamics365/project-operations/expense/match-receipt-expense-ocr) describes extracting the merchant name, date and total amount from an uploaded receipt, and attempting to match unattached receipts to unattached expense transactions, such as card transactions imported from the card provider. The same page lists the regions where that OCR feature is supported and shows Africa as not supported, which is a useful reminder: South African businesses should check what their own expense or card provider supports locally before assuming any feature will work. The principle holds regardless of product. Receipts should arrive as close to the purchase as possible and be matched to the transaction by the system, so finance only handles the exceptions.

## Why this becomes urgent

Triggers include a VAT review in which input tax claims on card spend cannot be supported, an audit finding on unsupported expenditure, and growth in the number of cardholders. Issuing more cards to site managers, sales staff or technicians multiplies the number of receipts to chase. A finance team that is also trying to close the month faster will find that receipt chasing is one of the steps that cannot be shortened by working harder.

## What it costs

The costs are concrete. VAT on purchases without a valid tax invoice cannot be claimed, so it becomes a cost to the business. Finance staff spend days each month chasing and matching. Unsupported spend sits in suspense accounts or is posted with weak evidence, which creates audit questions and makes misuse of cards harder to spot. Staff spend time hunting for slips instead of working. Related manual effort is described in [expense claims checked by hand against a written policy](/discovery/expense-claims-are-checked-by-hand-against-a-written-policy/) and [month-end close that depends on manual reconciliations](/discovery/month-end-close-depends-on-manual-spreadsheet-reconciliations/).

## Root cause

The root cause is that the process asks for evidence at the end of the month instead of at the point of purchase. There is no quick, accepted way for staff to submit a receipt from their phone, no automatic link between card transactions and receipts, and no in-month view of what is missing. Responsibility is also vague: cardholders see receipts as finance's problem, and finance has no lever other than reminders. Unclear rules on what counts as a valid receipt, such as whether an email order confirmation is enough, add rework.

## A practical intervention

Move capture to the moment of purchase. Give cardholders a simple way to photograph or forward receipts as soon as they pay, through the card provider's app, an expense tool or a dedicated mailbox that files receipts automatically.

Import card transactions frequently, ideally daily, and match receipts to them automatically by amount, date and merchant. Show each cardholder and their manager a running list of transactions still missing a receipt.

Set a clear rule and a consequence. For example, receipts are due within five working days of purchase, unmatched transactions are flagged weekly, and repeated gaps lead to a review of card limits. Publish a short guide on what a valid receipt must show, aligned with the SARS thresholds, so staff ask suppliers for a proper tax invoice on larger purchases.

Finally, define how missing receipts are handled: who can approve an unsupported transaction, how it is coded, and when VAT is not claimed. This turns month-end judgment calls into a documented rule.

## Diagnostic questions

- What share of card transactions last month had a receipt attached by the end of the month?
- How many days pass, on average, between a purchase and receipt of its slip by finance?
- How much input VAT was left unclaimed because a valid tax invoice was missing?
- Can a cardholder see today which of their transactions still need a receipt?
- Do staff know when they must ask a supplier for a full tax invoice rather than a till slip?

## What good looks like

Receipts are captured within days of purchase and matched to card transactions automatically. Cardholders and managers see gaps during the month. Month-end begins with almost every transaction supported, and finance only handles a short list of exceptions under a written rule. VAT claims on card spend are backed by valid tax invoices, and records are stored electronically and retained as required.

## Where Mellorca fits

Mellorca's [business automation and AI workflows](/services/business-automation-ai-workflows/) service sets up receipt capture, card transaction imports, automatic matching and in-month exception reporting using the tools you already have or a suitable expense platform. Further reading on finance operations is collected under the [finance and revenue operations topic](/topics/finance-and-revenue-operations/).

## Practical next actions

1. Measure the share of last month's card transactions that had a receipt, and the VAT left unclaimed on the rest.
2. Choose a single channel for cardholders to submit receipts from their phone on the day of purchase.
3. Import card transactions at least weekly and match receipts automatically by amount, date and merchant.
4. Send each cardholder and manager a weekly list of transactions still missing a receipt.
5. Publish a one-page guide on valid receipts and tax invoices, using the SARS thresholds.
6. Write the rule for unsupported transactions: who approves, how they are coded and when VAT is not claimed.

## Common questions

### Is a bank or card statement enough evidence to claim VAT?

No. SARS says a business cannot deduct input tax without a proper tax invoice, and for very small purchases a document such as a till slip showing the VAT is still needed. Confirm the details for your own case with your tax adviser.

### Can we keep receipts as photographs instead of paper?

SARS allows records to be kept in electronic form as prescribed by the Commissioner. Check the prescribed requirements, and any need for authorisation, before discarding originals.

### Will an expense app solve this on its own?

An app makes capture easier, but the improvement comes from a rule on timing, automatic matching and in-month visibility of gaps. Without those, an app simply moves the month-end chase to a new screen.

*Method note: this article draws on SARS guidance on tax invoices and record keeping and on Microsoft documentation about receipt capture. It is general information, not tax advice; confirm your obligations with a registered tax practitioner. The scenario is illustrative.*
