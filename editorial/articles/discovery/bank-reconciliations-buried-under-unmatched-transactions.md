---
hub: discovery
record_id: DISC-143
slug: bank-reconciliations-buried-under-unmatched-transactions
title: Bank reconciliations buried under hundreds of unmatched transactions
description: As branches, accounts and payment channels multiply, unmatched bank lines end up in a suspense account nobody can explain. How to raise the automatic match rate and control what is left.
lead: As branches, accounts and payment channels multiply, unmatched bank lines end up in a suspense account nobody can explain. How to raise the automatic match rate and control what is left.
category: Finance Close & Reconciliation
published_date: 2026-12-26
updated_date: 2026-12-26
eyebrow: Finance Close & Reconciliation
problem_domain: Finance Close & Reconciliation
problem_owner: Financial manager or financial controller
budget_owner: CFO or owner-manager
sources:
  - Reconcile bank accounts - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/bank-how-reconcile-bank-accounts-separately
  - Rules for automatic application of payments - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/receivables-how-set-up-payment-application-rules
  - Setting up Text-to-Account mapping for recurring payments - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/receivables-how-map-text-recurring-payments-accounts-auto-reconcilliation
related:
  - Reconciliation exceptions that sit unresolved because nobody owns them | /discovery/reconciliation-exceptions-sit-unresolved-because-nobody-owns-them/
  - When journal entries are prepared in spreadsheets nobody controls | /discovery/when-journal-entries-are-prepared-in-spreadsheets-nobody-controls/
  - Payment gateway payouts that finance still matches by hand | /discovery/payment-gateway-payouts-that-finance-matches-by-hand/
summary: As branches, accounts and payment channels multiply, unmatched bank lines end up in a suspense account nobody can explain. How to raise the automatic match rate and control what is left.
layout: plain
---
A Pretoria wholesaler with three branches and a growing online shop processes a few thousand bank transactions a month across two business accounts. The bookkeeper downloads statements each week and reconciles them in the accounting system. The automatic matching catches the easy lines: supplier payments made from the system and customer EFTs that quote an invoice number. The rest pile up. Card settlements arrive as daily lumps. Bank charges, cash deposits from the branches, debit orders, refunds and customer payments with a name but no reference sit as unmatched lines. By the end of the month there are several hundred of them. The bookkeeper clears the obvious ones, parks the rest in a suspense account and promises to come back to them. The suspense balance has grown every quarter for two years.

The bookkeeper is not slow. The volume of transactions has outgrown a reconciliation routine that was designed for a business a quarter of the size.

## The problem in plain language

Bank reconciliation is supposed to confirm that every transaction on the bank statement is in the books and every bank entry in the books is on the statement. When volumes grow, a large share of statement lines cannot be matched automatically. They sit unmatched, are cleared slowly by hand, or are posted to a suspense account to get the reconciliation to balance. The bank account balances, but nobody can explain what is inside the suspense balance or which customer receipts are still unallocated.

## What finance teams are actually trying to solve

The searches are direct: "too many unmatched bank transactions", "bank reconciliation taking too long", "how to clear suspense account". What finance wants is a higher automatic match rate, a clear routine for the lines that will never match automatically, and a suspense account that is small, explained and cleared every month.

## Evidence and system mechanism

Accounting systems reconcile by matching statement lines to ledger entries, and the quality of the match depends on the data each side carries. Microsoft's guide to [reconciling bank accounts in Business Central](https://learn.microsoft.com/en-us/dynamics365/business-central/bank-how-reconcile-bank-accounts-separately) describes an automatic match that compares text on the statement line with text on bank ledger entries, with a date tolerance setting, and a manual match for the rest. Lines that cannot be matched stay on the page with a difference. The article lists the typical causes: a posting in the books that has not reached the bank, a bank transaction with no posting in the books, such as interest or fees, and a pair where the amount or name was entered differently. For bank-originated lines such as fees and interest, it describes transferring the lines to a general journal to create the missing entries. It also warns against posting directly to the bank's general ledger account, because those entries break the link to bank ledger entries and make reconciliation hard to complete.

For customer and supplier payments, matching rules do the work. The article on [rules for automatic application of payments](https://learn.microsoft.com/en-us/dynamics365/business-central/receivables-how-set-up-payment-application-rules) explains that the system first tries to match related-party details such as bank account and name, then transaction text against document numbers, then the amount, with each rule graded high, medium or low confidence and flagged for review where needed. Text matching only works for text longer than four characters. A further article on [text-to-account mapping](https://learn.microsoft.com/en-us/dynamics365/business-central/receivables-how-map-text-recurring-payments-accounts-auto-reconcilliation) shows how recurring lines with no business document, such as bank fees, can be posted to a fixed account whenever their text appears.

The lesson applies to any system: unmatched volume is mostly a data problem. Lines fail to match because they lack a reference, a recognisable name or a rule that tells the system what to do with them.

## Problem owner and why it becomes urgent

The owner is the financial manager or financial controller, with the bookkeeper or creditors and debtors team doing the work; the CFO or owner-manager holds the budget. Entity growth is the usual trigger: a new branch, a second bank account, an online shop or a new legal entity multiplies the lines. Others include a new payment method, an auditor's finding on unexplained suspense balances, and a close deadline that the reconciliation keeps missing.

## The economic consequence

Unmatched customer receipts mean customers appear to owe money they have paid, which leads to wrong statements, awkward collection calls and unreliable debtors reports. Unmatched bank charges understate costs until someone clears them. A growing suspense balance hides errors and, at worst, fraud. And the reconciliation work itself consumes bookkeeping time that grows with every new channel. The specific case of customer payments without references is covered in [customer payments that arrive without the references needed to match them](/discovery/customer-payments-arrive-without-the-references-needed-to-match-them/).

## The root cause

The root cause is that the reconciliation routine never evolved with the business. Matching rules are left at their defaults. Recurring bank lines are cleared by hand every month instead of mapped once. Customers are not given a reference to use, and the reference is not printed clearly on invoices and statements. Card and online settlements arrive net and bundled, so one bank line represents many sales. Reconciliation happens monthly rather than daily, so lines age before anyone looks at them. And the suspense account has no owner and no rule for how long an item may stay there. The wider pattern is described in [why manual reconciliation keeps coming back](/insights/why-manual-reconciliation-keeps-coming-back/).

## A practical intervention

Measure first. Take one month of statements and group the unmatched lines by type: customer receipts without reference, card or online settlements, bank charges, branch cash deposits, debit orders, refunds and others. The biggest groups tell you where to start.

Map the recurring lines. Set up text-to-account rules for bank charges, interest and regular debit orders so they post themselves.

Tune the matching rules. Review your system's application rules and date tolerance against the data your bank actually sends. Add customer bank account details to customer records where the bank provides them.

Fix references at the source. Give every customer a fixed payment reference, print it prominently on invoices and statements, and ask branches to deposit cash with a branch code.

Reconcile more often. Daily or twice-weekly matching keeps the unmatched list short and lets queries go to customers while the payment is still fresh.

Put rules on suspense. Give the suspense account an owner, an ageing report and a maximum age, and review it at every close.

## Diagnostic questions

- What share of last month's bank lines matched automatically?
- What is the balance of your bank suspense account, and how old is its oldest item?
- Are bank charges and regular debit orders still cleared by hand every month?
- Do your invoices and statements show customers a single, clear payment reference?
- How often is the bank reconciled: daily, weekly or monthly?

## What good looks like

Most bank lines match automatically. Recurring lines post themselves through mapping rules. Customers pay with a reference that the system recognises. Reconciliation runs daily or several times a week, so the unmatched list is short and current. The suspense account is small, owned, aged and cleared at each close, and the debtors ledger reflects what customers have actually paid.

## Where Mellorca fits

Mellorca helps finance teams analyse their unmatched volume, tune the matching rules and bank feeds in the systems they already run, and automate the routine work around them, through [business automation](/services/business-automation/). Related reading sits under our [finance and revenue operations](/topics/finance-and-revenue-operations/) topic, alongside [month-end closes that depend on manual spreadsheet reconciliations](/discovery/month-end-close-depends-on-manual-spreadsheet-reconciliations/).

## Practical next actions

1. Group one month of unmatched bank lines by type and count each group.
2. Create text-to-account mapping rules for bank charges, interest and regular debit orders.
3. Review the automatic matching rules and date tolerance against your bank's actual data.
4. Assign every customer a fixed payment reference and show it clearly on invoices and statements.
5. Move to daily or twice-weekly reconciliation for the busiest account.
6. Give the suspense account an owner, an ageing report and a maximum age for items.

## Common questions

### Should we aim for every bank line to match automatically?

No. Some lines will always need a person, such as unusual refunds or payments covering several invoices. The aim is to make the routine lines match themselves so people spend their time on the exceptions.

### Is a suspense account always a bad sign?

Not on its own. A suspense account is useful for genuinely unidentified items for a short time. It becomes a problem when it has no owner, no ageing and keeps growing.

### Will a bank feed solve the problem?

A bank feed removes the download step and makes daily reconciliation practical. It does not add missing references or set up matching rules, so the data and rule work is still needed.

*Method note: the wholesaler in this article is illustrative and not drawn from a specific client. The matching mechanisms are taken from one accounting vendor's documentation, and other systems offer comparable matching rules and mappings. No match-rate or time-saving figures are claimed.*
