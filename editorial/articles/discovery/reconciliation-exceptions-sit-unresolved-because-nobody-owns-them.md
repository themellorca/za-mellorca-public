---
hub: discovery
record_id: DISC-133
slug: reconciliation-exceptions-sit-unresolved-because-nobody-owns-them
title: Reconciliation exceptions that sit unresolved because nobody owns them
description: Unmatched bank lines and suspense balances roll from month to month because no one is assigned to clear them. How to give every exception a type, an owner and an age limit.
lead: Unmatched bank lines and suspense balances roll from month to month because no one is assigned to clear them. How to give every exception a type, an owner and an age limit.
category: Finance Close & Reconciliation
published_date: 2026-12-26
updated_date: 2026-12-26
eyebrow: Finance Close & Reconciliation
problem_domain: Finance Close & Reconciliation
problem_owner: Finance manager or financial controller
budget_owner: CFO or financial director
sources:
  - Rules for automatic application of payments - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/receivables-how-set-up-payment-application-rules
  - Reconcile payments using automatic application - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/receivables-how-reconcile-payments-auto-application
related:
  - Bank reconciliations buried under hundreds of unmatched transactions | /discovery/bank-reconciliations-buried-under-unmatched-transactions/
  - Month-end close tasks that live in personal checklists | /discovery/close-tasks-tracked-in-personal-checklists/
  - Accrual inputs arrive in a different format from every department | /discovery/accrual-inputs-arrive-in-a-different-format-from-every-department/
summary: Unmatched bank lines and suspense balances roll from month to month because no one is assigned to clear them. How to give every exception a type, an owner and an age limit.
layout: plain
---
A group of three hospitality businesses in the Garden Route opened its third company last year, with its own bank accounts, card machines and online booking payments. The bank reconciliations still balance each month. They balance because a line called "unreconciled items" carries the difference. In January it held forty lines. By November it holds over three hundred: deposits nobody can identify, card settlements that do not match bookings, a supplier refund that was never allocated, bank charges for an account nobody recognises. Each month the accountant preparing the reconciliation copies the list forward. Nobody has been asked to clear it, so nobody does.

The reconciliation process is working as designed. It finds the differences. What is missing is the step after that: someone who is responsible for making each difference go away.

## The problem in plain language

Every reconciliation produces exceptions: items on one side that cannot be matched to the other. Some are timing differences that clear on their own. Others need action: a customer payment with no reference must be identified and allocated, a duplicate debit must be queried with the bank, a missing invoice must be requested, a fee must be posted. When there is no rule for who handles which type of exception, the person running the reconciliation records the item and moves on. Exceptions accumulate, age, and become harder to resolve because the people and documents involved are no longer easy to find.

## What finance leaders are actually trying to solve

Finance managers say "the suspense account keeps growing", "our recons balance with a long list of reconciling items" or "the auditors asked about old unreconciled items again". What they want is not a better way to list exceptions, but a way to make sure each exception is assigned, worked and closed within a reasonable time.

## How systems sort matches from exceptions

Modern accounting systems do a good share of the matching. Microsoft's documentation on [rules for automatic application of payments](https://learn.microsoft.com/en-us/dynamics365/business-central/receivables-how-set-up-payment-application-rules) in Business Central explains how bank transaction text, related-party details and amounts are compared with open invoices and credit memos. Each automatic application receives a match confidence of low, medium or high according to the rule used, and a rule can be flagged so that its matches require manual review before posting.

The companion guide on [reconciling payments using automatic application](https://learn.microsoft.com/en-us/dynamics365/business-central/receivables-how-reconcile-payments-auto-application) describes what is left over. Journal lines might have no suggested application because a document is missing or a customer overpaid. Lines with a value in the difference field need review and manual change. There is a transfer difference action for creating the missing general ledger entry, and posting is intended once no lines need review and no differences remain. In other words, the software separates the easy matches from the exceptions and gives tools to resolve them. It does not decide whose job each exception is. That is an operating decision the business has to make.

## Why this becomes urgent

Entity growth is the typical trigger. Each new company, bank account, card acquirer or online payment channel adds a stream of transactions and its own kinds of mismatch. A finance team that could clear exceptions informally with one bank account cannot do it with eight. Other triggers include an audit finding on old reconciling items, a fraud or error that was hidden among unexplained balances, and staff turnover that leaves a long list nobody remembers the history of.

## The economic consequence

Unresolved exceptions are money in the wrong place. Unallocated customer receipts make debtors look overdue, which leads to unnecessary collection calls and annoyed customers. Unexplained debits may be bank errors or fraud that becomes harder to recover with time. Suspense balances distort the balance sheet and can hide misstatements in the income statement. The labour cost grows too: an exception investigated in the week it arises takes minutes, while the same item a year later can take hours of searching. The related piece on [the labour cost of reconciling bank accounts by hand](/impact/bank-accounts-reconciled-by-hand-matchable-transactions-finance-labour-cost/) covers the matching side of that cost.

## The root cause

The root cause is that reconciliation has been defined as a finance preparation task, while resolving exceptions usually needs someone else: a sales administrator who knows the customer, a branch manager who knows the card machine, a buyer who can get the missing invoice. Without exception types, there is no rule for routing. Without an owner, there is no accountability. Without ageing, there is no signal that an item is becoming a problem. The insight on [how exceptions should be designed into a workflow](/insights/how-exceptions-should-be-designed-into-a-workflow/) describes the same gap in other processes.

## A practical intervention

Classify the current backlog. Take the open reconciling items across all accounts and group them into a handful of types, such as unidentified receipts, unallocated refunds, bank charges and fees, card or gateway settlement differences, duplicate or erroneous bank entries, and missing supplier documents.

Assign an owner per type. Decide, for each type, who resolves it. Unidentified receipts might go to the credit controller, card differences to the branch manager, bank errors to the finance manager. Write it down so the rule survives staff changes.

Set age limits. Agree how long each type may stay open before it is escalated, for example one month for receipts and two months for bank queries, and agree what happens at escalation.

Keep one exception register. Record each exception once with its type, amount, date, owner, status and resolution, rather than copying lists between monthly reconciliations.

Reduce the inflow. Use the most common exception types as a guide to upstream fixes: payment references on invoices, text-to-account mapping for recurring fees, cleaner supplier data. Tightening matching rules so fewer items need review is part of the same effort, covered in [how to reduce spreadsheet-based reconciliation](/insights/how-to-reduce-spreadsheet-based-reconciliation/).

## Diagnostic questions

- How many open reconciling items do you carry across all bank accounts, and how old is the oldest?
- For an unidentified customer receipt, who is responsible for finding out who paid?
- Does anyone report the number and age of open exceptions to management each month?
- Which exception type has grown most since you added your last entity or payment channel?
- Could an auditor see, for any old item, who has worked on it and what was done?

## What good looks like

Matching is automated where data allows, and what remains is a short, typed list of exceptions. Each exception has an owner by type, an age limit and a status. Old items are escalated rather than copied forward. Management sees the count and age of open exceptions monthly, and the most common types are being reduced at source.

## Where Mellorca fits

Mellorca helps finance teams classify reconciliation exceptions, design ownership and escalation rules, and set up matching and exception routing in their accounting and banking tools, through [systems implementation and integration](/services/systems-implementation-integration/). Related reading sits under our [finance and revenue operations](/topics/finance-and-revenue-operations/) topic.

## Practical next actions

1. Export all open reconciling items across bank accounts and group them into five to eight exception types.
2. Name an owner for each type and record the rule in your close procedures.
3. Agree an age limit and escalation route for each type.
4. Start a single exception register with owner, status and resolution for every open item.
5. Report the number and age of open exceptions in each month's management pack.
6. Choose the largest exception type and fix one upstream cause, such as missing payment references.

## Common questions

### Should finance clear all reconciliation exceptions itself?

Finance should own the register and the follow-up, but many exceptions need information from sales, branches or buyers. Assigning those types to the people who hold the information is usually faster than finance investigating alone.

### What should happen to very old items nobody can identify?

Agree a documented policy with your auditor for investigating, approving and clearing them. The decision and evidence should be recorded so that the write-off or reallocation can be explained later.

### Does automatic matching remove the need for an exception process?

No. Automatic matching reduces the volume, but some lines will always lack the data to match. Those still need an owner and a deadline.

*Method note: the scenario in this article is illustrative and not drawn from a specific client. The matching and review features described come from one vendor's documentation; other accounting systems offer similar features. No savings or error rates are claimed.*
