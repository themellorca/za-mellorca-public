---
hub: discovery
record_id: DISC-167
slug: bad-debt-write-offs-approved-by-email-outside-the-receivables-system
title: Bad debt write-offs approved by email, outside the receivables system
description: A director replies 'OK to write off' and someone posts a journal. Why write-off decisions made outside the ledger weaken control, complicate VAT relief and hide patterns, and how to bring approval and posting together.
lead: A director replies 'OK to write off' and someone posts a journal. Why write-off decisions made outside the ledger weaken control, complicate VAT relief and hide patterns, and how to bring approval and posting together.
category: Accounts Receivable & Collections
published_date: 2026-12-19
updated_date: 2026-12-19
eyebrow: Accounts Receivable & Collections
problem_domain: Accounts Receivable & Collections
problem_owner: Credit manager or financial controller
budget_owner: Financial director
sources:
  - Create a write-off journal for a customer - Finance - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/tasks/create-write-off-journal-customer
  - Collections management key concepts - Finance - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/cm-collections-concepts
  - Value-Added Tax Act, 1991 (Act No. 89 of 1991) - 22. Irrecoverable debts - Acts Online | https://www.acts.co.za/value-added-tax-act-1991/22__irrecoverable_debts
related:
  - Customer contact details that disagree between the CRM and the finance system | /discovery/customer-contact-details-disagree-between-crm-and-finance-system/
  - Payment reminders are still sent by hand from individual inboxes | /discovery/payment-reminders-sent-manually-from-individual-inboxes/
  - Customer payment plans kept in a spreadsheet beside the ledger | /discovery/customer-payment-plans-kept-in-a-spreadsheet-beside-the-ledger/
summary: A director replies 'OK to write off' and someone posts a journal. Why write-off decisions made outside the ledger weaken control, complicate VAT relief and hide patterns, and how to bring approval and posting together.
layout: plain
---
The credit controller sends the financial director a list of twelve customer balances that will not be collected: a few small leftovers from short payments, two customers that have closed down, and one long-running dispute the business has decided to concede. The director replies to the email with "Fine, write them off." A week later the accountant posts a journal against bad debts for the total. Six months on, the auditors ask for support for one of the larger amounts. The email is in someone's inbox. Nobody is sure which version of the list the director approved, or whether one of the closed customers later paid part of the balance.

Writing off a receivable is a decision to stop collecting money the business is owed. In many small and mid-sized businesses that decision happens in an email, a WhatsApp message or a meeting, while the posting happens later and separately in the ledger. The two are connected only by whoever remembers to make the journal match.

## Why write-offs drift out of the system

Write-offs are infrequent enough that nobody designs a process for them, and uncomfortable enough that people prefer to discuss them rather than record them. The person who knows the history of the account is usually the credit controller. The person who can approve the loss is a director or the financial director. The person who posts the journal may be an external bookkeeper. Each step happens in that person's own tool. The ledger shows the result, a credit to the customer and a debit to bad debts, but not the reason, the approver or the date of the decision.

The gap grows when the business writes off more. Under cash-flow pressure, collections teams clear out small and doubtful balances to focus on what can be recovered, and the number of write-offs rises at exactly the time when finance needs to understand why money is being lost.

## How receivables systems expect write-offs to work

Collections modules generally treat a write-off as an action taken on specific transactions, from the same screen where the account is managed. Microsoft's task guide for [creating a write-off journal for a customer](https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/tasks/create-write-off-journal-customer) in Dynamics 365 Finance shows a write-off started from the aged balances page, the collections page or an open invoice, with a reason code that can be attached by default and overridden at the time of the write-off. The result is a general journal in which one line reverses the customer balance and other lines post to the write-off account.

The same vendor's overview of [collections management concepts](https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/cm-collections-concepts) adds that the write-off can separate sales tax onto its own journal line when that option is set. That detail matters in South Africa, where the VAT on a written-off invoice may be recoverable.

You do not need this particular product to follow the logic. What matters is that the write-off starts from the transaction, carries a reason and an approver, and produces the journal, rather than the journal being typed up later from an email.

## The VAT link

Section 22 of the Value-Added Tax Act, reproduced on [Acts Online](https://www.acts.co.za/value-added-tax-act-1991/22__irrecoverable_debts), allows a vendor to deduct the VAT portion of consideration it has written off as irrecoverable, provided it made the taxable supply and accounted for the output tax. If the debt is later recovered, the corresponding share of that deduction has to be accounted for again in the period of recovery. There are exclusions, for example for most vendors on the payments basis and for receivables transferred to others. The details belong with your tax adviser, but the practical implication is simple: to claim correctly you need to know which invoices were written off, when, for how much, and whether anything was later received. A write-off recorded as a single lump journal from an email makes that hard to prove and easy to get wrong.

## The economic consequence

The direct cost is the loss itself, which the business has already accepted. The avoidable costs sit around it:

- **Weaker control.** Without a recorded approver and limit, write-offs can be used to hide errors, unapplied receipts or worse. The approval-trail risks on the payments side are discussed in [supplier payments with no trail](/impact/supplier-payments-without-clear-approval-trail-fraud-audit-cost/); customer write-offs carry the same exposure in reverse.
- **Audit and tax effort.** Reconstructing support months later takes far longer than recording it at the time.
- **Lost learning.** If reasons are not captured, the business cannot see that most write-offs come from short payments on one product, or from customers onboarded without a credit check.

## Root cause

The root cause is that write-off authority has never been defined as part of the receivables process. There is no written limit, no reason code list and no rule that says the approval must be attached to the transaction. Small balances and large losses go through the same informal route. A useful companion read is [why small overdue balances take more time than they are worth](/discovery/why-small-overdue-balances-take-more-collections-time-than-they-are-worth/), since a clear small-balance rule removes much of the volume from the approval route entirely.

## Diagnostic questions

- For the last ten write-offs, can you show who approved each one, when, and why, without searching email?
- Is there a written limit below which the credit controller may write off and above which a director must approve?
- Are write-offs posted against the original invoices or as a single journal to bad debts?
- Can your tax adviser identify which written-off invoices included VAT and whether any were later recovered?
- Do you know the top three reasons for write-offs over the last year?

## What good looks like

Write-offs are proposed from the customer account in the receivables system, against specific invoices, with a reason code from a short list. Balances under an agreed limit are approved by the credit manager; larger amounts route to the financial director. The approval is recorded on the transaction or attached to it, the journal is produced from it, and VAT is separated where applicable. A quarterly report shows write-offs by reason and by approver, and anything later recovered is matched back to the original write-off. Earlier warning on accounts heading this way is covered in [the cost of acting late on overdue accounts](/impact/customers-becoming-payment-risks-late-action-overdue-accounts-cost/).

## Where Mellorca fits

Mellorca helps finance teams design the write-off policy, reason codes and approval limits, configure them in the accounting or collections system already in use, and build the approval step so that decisions and postings stay together. Where write-offs currently feed into a heavy month-end spreadsheet routine, we also look at how that routine can be simplified, as discussed in [month-end close depending on manual reconciliations](/discovery/month-end-close-depends-on-manual-spreadsheet-reconciliations/).

## Practical next actions

1. Pull every customer write-off from the last twelve months and record, for each, the approver, the date of approval, the reason and whether VAT was involved.
2. Agree a short list of write-off reason codes, such as short payment, customer insolvent, conceded dispute and small balance.
3. Set written approval limits, for example a level the credit manager may approve and a level that requires the financial director.
4. Require every write-off to be posted against specific invoices with its reason code and approval attached, rather than as a lump journal.
5. Ask your tax adviser to confirm how VAT on written-off invoices should be claimed and how later recoveries are to be treated, and build that into the posting routine.
6. Review write-offs by reason every quarter and assign an owner to fix the most common upstream cause.
