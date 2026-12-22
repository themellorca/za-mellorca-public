---
hub: discovery
record_id: DISC-125
slug: tracing-a-stock-variance-back-to-the-transaction-that-caused-it
title: Why operations cannot explain which transaction caused a stock variance
description: A count shows stock is missing, but adjustments without reasons and summarised warehouse postings break the trail. How to make every variance traceable to its cause.
lead: A count shows stock is missing, but adjustments without reasons and summarised warehouse postings break the trail. How to make every variance traceable to its cause.
category: Inventory & Order Operations
published_date: 2026-12-22
updated_date: 2026-12-22
eyebrow: Inventory & Order Operations
problem_domain: Inventory & Order Operations
problem_owner: Operations or warehouse manager
budget_owner: COO or CFO
sources:
  - Count, adjust, and reclassify inventory - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/inventory-how-count-adjust-reclassify
  - Set Up Codes for Audit Trails - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/finance-setup-trail-codes
related:
  - Warehouse adjustments do not reach ecommerce systems quickly | /discovery/why-stock-corrections-in-the-warehouse-take-hours-to-reach-the-online-shop/
  - Why cycle-count adjustments need a recorded root cause | /discovery/why-cycle-count-adjustments-need-a-recorded-root-cause/
  - Why sales teams cannot check live stock while the customer waits | /discovery/why-sales-teams-cannot-check-live-stock-while-the-customer-waits/
summary: A count shows stock is missing, but adjustments without reasons and summarised warehouse postings break the trail. How to make every variance traceable to its cause.
layout: plain
---
A hardware wholesaler in Bloemfontein finishes its quarterly count and finds 140 fewer boxes of a fast-moving fastener than the system says it has. The operations manager is asked to explain the difference. She opens the item history and finds hundreds of movements since the last count: receipts, picks, transfers to the branch, returns, two write-offs and a dozen manual adjustments, several made by a user account shared by the night shift. Some adjustments have a comment; most do not. The warehouse system holds bin movements that were synchronised to the ERP as one net figure each week. After two days of work she can explain about half of the shortfall. The rest is written off as "count variance".

The business can see that stock is missing. It cannot say which transaction caused it.

## The problem in plain language

A stock variance is the difference between what the system says is on hand and what is physically counted. Finding the size of the variance is easy. Finding its cause means tracing back through the transactions that changed the item's balance and deciding which one was wrong: a receipt booked at the wrong quantity, a pick confirmed but not shipped, a transfer received at the wrong location, or an adjustment that covered up an earlier error.

That trace is only possible when each movement records what happened, who did it, why, and which source document it relates to. When adjustments carry no reason, when users share logins, or when warehouse movements reach the ledger as weekly net totals, the trail breaks and variances can only be written off, not explained.

## What operations leaders are actually trying to solve

Operations and finance managers describe this as "we cannot explain our stock losses" or "the count variance is just a number". What they need is a transaction history detailed enough to identify the movement that caused a variance, a small set of reason codes that separate genuine loss from process error, and a routine that investigates large variances while the trail is still fresh. Where the problem is that different systems hold different stock figures, the earlier article on [why inventory numbers disagree across systems](/discovery/why-inventory-numbers-disagree-across-systems/) applies. This article is about tracing a variance within one stock record.

## How inventory systems record movements

ERP and warehouse systems already record each stock movement as an entry, and they provide the fields needed to explain it. Microsoft's guide to [counting, adjusting and reclassifying inventory](https://learn.microsoft.com/en-us/dynamics365/business-central/inventory-how-count-adjust-reclassify) in Business Central shows how this works and where detail can be lost. Posting a physical count creates item ledger entries and physical inventory ledger entries. The guide advises that differences caused by items posted to the wrong location should be corrected with a reclassification or transfer rather than entered as count differences. It also explains that in warehouses using bins, adjustments are first registered against the bin with a balancing entry in a virtual adjustment bin, and later synchronised to the item ledger, where positive and negative adjustments are totalled for each item. It notes that some companies post these daily and others reconcile less often.

The same vendor's guide to [setting up codes for audit trails](https://learn.microsoft.com/en-us/dynamics365/business-central/finance-setup-trail-codes) explains that every posted entry carries a source code showing where it was created, and that reason codes can be added to show why an entry was created. Reason codes can be set on journal templates, batches or individual lines and are copied to the resulting entries. Together, these features make a traceable history possible. Whether a business actually has one depends on how it uses them.

## Why this becomes urgent

An ERP or WMS replacement is the usual trigger. During a migration, businesses decide how much transaction history to bring across, how to map adjustment types, and whether the new system will post warehouse movements in detail or in summary. Choices made for speed, such as migrating only opening balances or keeping a single generic adjustment type, remove the ability to explain variances for years afterwards. Other triggers include an audit query on stock write-offs, a rise in shrinkage, an insurance claim that needs evidence, and a new warehouse or branch that adds transfers between locations.

## The economic consequence

Unexplained variances are written off, so the loss is real whether or not it is understood. Worse, the cause continues: a receiving error or a picking practice that created this quarter's shortfall will create the next one. Investigation time is the second cost, because managers spend days reconstructing histories by hand. There are also control and reporting costs. Auditors may question stock values and adjustments without clear support, and a variance that is really theft looks the same as one that is really a data-entry error. Catching exceptions during the month rather than at the count reduces the trace needed, as described in [finding stock exceptions during the month instead of at month-end](/discovery/finding-stock-exceptions-during-the-month-instead-of-at-month-end/).

## The root cause

The root cause is that the inventory record was designed to hold balances accurately, not to explain changes. Adjustments are allowed without a reason, or with a single catch-all reason. Users share logins on warehouse devices, so entries cannot be attributed. Warehouse movements are summarised before they reach the ledger. Transfers are posted as one-step movements, so stock in transit has no record of its own. And no one is responsible for investigating variances above a threshold, so the history is never consulted until a count forces the question.

## A practical intervention

Create a short reason code list. Use six to ten codes that separate causes: damage, expiry, theft or loss, receiving error, picking error, location error, system correction. Make the reason mandatory on every adjustment.

Stop shared logins on warehouse devices. Each movement should be attributable to a person, even when devices are shared.

Keep detail in the ledger. Post warehouse adjustments to the item ledger frequently, ideally daily, and avoid weekly net totals that hide individual movements.

Correct location errors as transfers. Use reclassifications or transfers when stock is in the wrong place, so that location errors do not appear as losses.

Investigate above a threshold. Set a value threshold for count variances and require a written explanation, tracing back to the transaction that caused the difference, before any write-off above it is approved.

Protect history during replacement. In an ERP or WMS project, decide explicitly how much movement history to migrate or archive in a searchable form, and map old adjustment types to the new reason codes.

## Diagnostic questions

- For last quarter's largest variance, could you name the transaction that caused it?
- What share of stock adjustments carry a meaningful reason?
- Can every movement on warehouse devices be attributed to an individual user?
- How often are warehouse adjustments posted to the ledger, and are they posted in detail or as totals?
- If you replaced your ERP or WMS next year, how much movement history would you keep?

## What good looks like

Every stock movement shows what happened, who did it, why and which document it relates to. Large variances are investigated within days of the count and traced to a specific cause, which is fixed at source. Write-offs above a threshold carry an explanation. When the business replaces its ERP or WMS, it keeps enough history and reason detail to continue explaining variances from day one.

## Where Mellorca fits

Mellorca helps businesses design reason codes and posting rules, review warehouse and ERP integration settings, and protect inventory history during system replacements, through [systems implementation and integration](/services/systems-implementation-integration/). Related articles are collected under our [inventory and order operations](/topics/inventory-and-order-operations/) topic.

## Practical next actions

1. Take last quarter's three largest count variances and try to trace each to a specific transaction, noting where the trail broke.
2. Draft a reason code list of six to ten codes and make a reason mandatory on all stock adjustments.
3. Remove shared logins on warehouse devices and assign individual user accounts.
4. Check how often warehouse adjustments are posted to the item ledger and move to daily, detailed posting.
5. Set a value threshold above which a variance needs a written cause before write-off approval.
6. If an ERP or WMS replacement is planned, add movement history retention and reason code mapping to the project scope.

## Common questions

### How many reason codes should we use?

Enough to separate the causes you would act on differently, usually six to ten. Too many codes lead to guessing, while one generic code tells you nothing.

### Should every variance be investigated?

No. Set a value or quantity threshold and investigate the variances above it. Small variances can be monitored for patterns instead.

### Do we need to migrate all transaction history to a new system?

Not necessarily, but you need it to be searchable. Many businesses migrate recent history and archive the rest in a form they can still query.

*Method note: this article uses one ERP vendor's documentation to illustrate how stock counts, warehouse adjustments and reason codes are recorded. Warehouse and ERP products differ in detail, so check the documentation for your own systems. The Bloemfontein scenario is illustrative, and no shrinkage or cost figures are claimed.*
