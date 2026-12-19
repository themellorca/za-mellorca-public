---
hub: insights
record_id: INS-143
slug: why-manual-reconciliation-keeps-coming-back
title: Why Manual Reconciliation Keeps Coming Back
description: Businesses automate bank and account matching, then find staff back in spreadsheets within months. The upstream causes that make reconciliation return, and how to fix them at the source.
lead: Businesses automate bank and account matching, then find staff back in spreadsheets within months. The upstream causes that make reconciliation return, and how to fix them at the source.
category: Data Quality
published_date: 2026-12-19
updated_date: 2026-12-19
eyebrow: Data Quality
sources:
  - Bank Reconciliation Software for Small Businesses | https://www.xero.com/uk/accounting-software/bank-reconciliation/
  - 5 Whys - What is it? - Lean Enterprise Institute | https://www.lean.org/lexicon-terms/5-whys/
  - Record keeping - South African Revenue Service | https://www.sars.gov.za/businesses-and-employers/record-keeping/
related:
  - Why More Fields Usually Do Not Fix Data Quality | /insights/why-more-fields-usually-do-not-fix-data-quality/
  - How Manual Data Entry Creates Downstream Problems | /insights/how-one-typing-error-becomes-a-disputed-invoice-and-a-wrong-report/
  - How to Clean Data Without Creating a Never-Ending Cleanup Project | /insights/how-to-clean-data-without-creating-a-never-ending-cleanup-project/
summary: Businesses automate bank and account matching, then find staff back in spreadsheets within months. The upstream causes that make reconciliation return, and how to fix them at the source.
layout: plain
---
Reconciliation is the work of proving that two records of the same thing agree: the bank statement and the ledger, the stock system and the shelf, the sales platform and the accounts, the supplier's statement and your creditors list. When the records agree, reconciliation is quick. When they do not, someone has to investigate each difference, and that investigation is what fills spreadsheets at month end.

Many businesses have already tried to automate this. They switched on bank feeds, set up matching rules, or bought an integration between the online shop and the accounting package. For a while the workload dropped. Then, gradually, the spreadsheets returned. This pattern is common enough to be worth understanding, because the cause is rarely the matching tool. It is almost always something upstream that keeps producing differences faster than any tool can absorb them.

## Reconciliation is a symptom, not a task

A difference between two records means that something happened in one place and was not reflected, or was reflected differently, in another. Every unmatched line has a story: a customer paid two invoices in one transfer, a supplier changed their reference format, a credit note was issued in the shop but not in the accounts, a delivery was short but invoiced in full.

Matching tools are good at the expected cases. Xero's description of its [automatic bank reconciliation](https://www.xero.com/uk/accounting-software/bank-reconciliation/) is a useful illustration: it combines bank rules, matching against existing records and learned patterns, reconciles automatically only when it is highly confident, and otherwise suggests a match and leaves the line for a person to review. That design is sensible. It also means that every transaction that does not fit a rule or a pattern lands back on someone's desk. If the business keeps generating those transactions, manual reconciliation keeps coming back, however good the tool is.

## Six upstream causes

### 1. References that customers and suppliers choose

When customers pay by EFT with whatever reference they like, matching depends on guesswork. A single customer paying three invoices with the reference "March" defeats most rules. The fix sits in how you ask to be paid: unique payment references per invoice, clear instructions on the invoice, and where possible payment methods that carry the reference automatically.

### 2. Transactions created outside the system

Refunds processed directly in a payment gateway, discounts agreed by phone, cash sales recorded on paper. Each one creates an entry on one side with nothing on the other. These are often the result of a reasonable workaround that nobody connected back to the accounts.

### 3. Timing differences treated as errors

Card settlements that arrive two days after the sale, deposits that clear after the month closes, stock received before the invoice. These are expected differences, but if the process does not know to expect them, someone investigates them every month.

### 4. Master data that drifts

Supplier names spelt three ways, duplicate customer accounts, product codes that differ between the shop and the stock system. Each mismatch in master data multiplies into many transaction mismatches. Our article on [how duplicate contacts and companies damage operations](/insights/how-duplicate-contacts-and-companies-damage-operations-costs-and-controls/) explains why this compounds.

### 5. Integrations that changed quietly

An app update, a new payment method on the shop, or a changed field mapping can stop part of the data flowing without any visible error. The integration still runs, but a category of transactions no longer arrives. Reconciliation is often where this is first noticed, weeks later.

### 6. Rules nobody maintains

Matching rules are written for the business as it was. New suppliers, new bank accounts and new products arrive, and the rules do not. The share of transactions that need a person grows slowly until the team is back where it started.

## Ask why until the cause is fixed

The Lean Enterprise Institute's lexicon describes the [5 Whys](https://www.lean.org/lexicon-terms/5-whys/): when a problem appears, keep asking why until you reach the root cause, then remove it so the problem does not return. Apply this to a sample of unmatched items rather than to reconciliation in general.

For example: why is this receipt unmatched? Because the reference was a company name, not an invoice number. Why? Because the customer's accounts team uses their own reference. Why? Because our invoice does not ask for a specific reference. Why? Because the template has not changed since the business started. The fix is a template change, not a better matching rule, and it removes a category of differences for every future month.

## Measure the categories, not just the total

Most teams track whether reconciliation is done. Fewer track why items did not match. A simple tag on each manual match, such as reference missing, timing, refund outside system, duplicate account or integration gap, turns a monthly chore into evidence. After two or three months the largest categories are obvious, and you can fix them in order.

Keep the resulting records. SARS expects businesses to [retain records](https://www.sars.gov.za/businesses-and-employers/record-keeping/) for five years from submission of the relevant return, and longer during an audit or dispute, so the reconciliation trail and the reasons for adjustments are worth keeping in a findable form rather than in personal spreadsheets.

## An illustrative example

Consider a hypothetical online retailer that sells through its own website and two marketplaces. After connecting the platforms to its accounting package, month-end reconciliation fell from four days to one. Eight months later it was back to three days.

Tagging a month of unmatched items showed three main causes: one marketplace had begun paying out in combined settlements with fees deducted, refunds for damaged goods were being processed in the payment gateway by the customer service team, and a new courier's invoices used a different supplier name from the one on the account. None of these was a matching problem. Each needed a change upstream: a settlement-splitting step, a rule that refunds go through the order system, and a merged supplier record. The tool had been working all along; the business had kept changing around it.

## What lasting improvement looks like

- The share of automatically matched items is tracked every month, and a drop triggers investigation rather than overtime.
- Every unmatched item carries a reason code, and the top reasons have an owner and a fix date.
- Changes to payment methods, platforms and integrations include a check on what they do to reconciliation.
- Matching rules are reviewed on a schedule, with someone responsible for them.

For the broader pattern of work that silently returns after automation, see [what happens after the automation goes live](/insights/what-happens-after-the-automation-goes-live/), and for the hidden cost of re-keying between systems, [how manual data transfer becomes a bottleneck](/insights/how-manual-data-transfer-becomes-an-operational-bottleneck/).

## Practical next actions

1. For one month, tag every manually reconciled item with a short reason code.
2. Rank the reasons by volume and pick the top two to trace back with repeated why questions.
3. Fix the upstream cause of each: invoice references, refund routes, master data or integration mapping.
4. Track the automatic match rate monthly and investigate any drop before it becomes routine overtime.
5. Assign an owner for matching rules and review them each quarter or whenever a new platform, bank account or major supplier is added.
