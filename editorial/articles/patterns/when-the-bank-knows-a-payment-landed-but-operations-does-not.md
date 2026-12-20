---
hub: patterns
record_id: PAT-168
slug: when-the-bank-knows-a-payment-landed-but-operations-does-not
title: When the Bank Knows a Payment Landed but Operations Does Not
description: Dispatch, sales and credit control keep phoning accounts to ask whether a customer has paid. Here is why payment status gets stuck at the bank and how to make it visible where decisions are made.
lead: Dispatch, sales and credit control keep phoning accounts to ask whether a customer has paid. Here is why payment status gets stuck at the bank and how to make it visible where decisions are made.
category: Finance, Billing & Cash Flow
published_date: 2026-12-20
updated_date: 2026-12-20
eyebrow: Finance, Billing & Cash Flow
pattern_family: Finance, Billing & Cash Flow
observable_condition: Dispatch, sales and credit control repeatedly ask accounts whether a customer has paid, and goods are released or held on proof-of-payment screenshots while the bank already shows what landed.
primary_identification: Payment status latency: bank transactions are matched to customer accounts late and by hand, so payment status is not visible where operational decisions are made.
commercial_value_dimensions: Cash flow, credit risk, staff capacity and customer experience
sources:
  - Reconcile payments using automatic application - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/receivables-how-reconcile-payments-auto-application
  - Collect outstanding balances - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/receivables-collect-outstanding-balances
related:
  - The Cost of Manual Reconciliation Across Platforms | /patterns/the-cost-of-manual-reconciliation-across-platforms/
  - When Finance Has to Ask Operations What Happened | /patterns/when-finance-has-to-ask-operations-what-happened/
  - Signs Your Financial Process Depends Too Much on Handoffs | /patterns/signs-your-financial-process-depends-too-much-on-handoffs/
summary: Dispatch, sales and credit control keep phoning accounts to ask whether a customer has paid. Here is why payment status gets stuck at the bank and how to make it visible where decisions are made.
layout: plain
---
## Observable condition

A building supplies wholesaler in Pietermaritzburg sells to contractors on a mix of credit accounts and cash-before-delivery terms. Every morning the dispatch supervisor phones or messages the accounts office with the same question: has this customer paid, and can the load go out? The accounts clerk opens the banking app, scrolls through the overnight deposits, tries to match a reference like "INV 4471 JS" or "Thabo plumbing" to a customer, and replies when she has a moment.

Meanwhile a contractor stands at the counter holding a proof of payment on his phone. The sales rep has already promised delivery for the afternoon. A driver waits. Some days the money arrived yesterday and nobody told dispatch. Other days a customer on stop is released because a screenshot looked convincing, and the deposit never clears.

The bank knows, to the minute, which payments have landed. The people who decide whether to release stock, restart a service or escalate a debtor do not.

## Realisation

The realisation is that payment status is operational information, not only accounting information. Dispatch, credit control, sales and customer service all make decisions every day that depend on whether money has arrived. When that fact lives only in the bank and in one clerk's head, each of those decisions waits for a person to look it up.

It also means the business is making credit decisions on weaker evidence than it already holds. A proof of payment shows that someone instructed a transfer. The bank statement shows what actually arrived. Using the first because the second is hard to reach is a design choice, even if nobody made it deliberately.

**Realisation prompt:** count how many times in a normal week someone outside finance asks whether a customer has paid. Each of those questions is a decision waiting on information the bank already has.

## Identification

This is a pattern of payment status latency. The visible symptom is staff phoning accounts to ask about payments. The common assumption is that the accounts team is slow or understaffed. The structural cause is that bank transactions are not matched to customer accounts quickly and consistently enough for the result to be visible where operational decisions are made.

It sits next to [why finance reconciles information that systems already hold](/patterns/why-finance-reconciles-information-that-systems-already-hold/), which looks at the effort of reconciliation itself. This pattern is about the people outside finance who are waiting for the answer.

## Diagnosis

- **Bank data arrives late or by hand.** Statements are downloaded once a day, or only at month end, instead of flowing into the accounting system as transactions occur.
- **References are inconsistent.** Customers type whatever they like in the payment reference, so matching depends on someone recognising a name or an amount.
- **Allocation is a batch job.** Payments are allocated to invoices when the clerk has time, often days after they land, so customer balances in the system are stale.
- **Status is not exposed.** Even when a payment is allocated, dispatch and sales cannot see the customer's balance or credit status without asking.
- **Exceptions have no owner.** Unidentified deposits, short payments and overpayments sit in a suspense list nobody is responsible for clearing.

## Commercial impact

The commercial value at stake is cash flow, credit risk, staff capacity and customer experience.

Credit risk rises when the business releases goods on a screenshot rather than a confirmed receipt. One reversed or fraudulent proof of payment can cost more than the margin on many ordinary orders.

Revenue slows in the opposite case. A customer who has paid but is still shown as outstanding waits for stock, and the business delays a sale it has already been paid for.

Collections become clumsy. When allocations lag, statements and reminders go to customers who have already paid, which damages goodwill and creates more calls to the accounts office. [Microsoft's guidance on collecting outstanding balances](https://learn.microsoft.com/en-us/dynamics365/business-central/receivables-collect-outstanding-balances) describes reminder levels with a grace period for exactly this reason: so a reminder is not sent for a bill the customer has already paid. That safeguard only works if payments are allocated promptly.

Capacity is lost on both sides. The clerk is interrupted all day, and the people asking are idle while they wait.

## Common misidentification

The first misreading is that the accounts clerk needs to respond faster. That makes one person the switchboard for every payment question and does not change how the information moves.

The second is to rely more on proof of payment documents. They are easy to share and easy to fake, and they do not prove funds have cleared.

The third is to treat it as a banking problem. The bank already provides the data; the gap is between the bank data and the customer account.

## Possibility

The possibility is a business where bank transactions flow into the accounting system several times a day, are matched to customer invoices automatically where the evidence is strong, and are flagged for review where it is not. Customer balances and credit status are then current, and dispatch, sales and service can see them without asking.

Accounting platforms already support this. [Microsoft's documentation on reconciling payments with automatic application in Business Central](https://learn.microsoft.com/en-us/dynamics365/business-central/receivables-how-reconcile-payments-auto-application) describes importing bank transactions as a file or bank feed, matching them to open customer entries by rules, showing a match confidence for each suggestion and sending low-confidence lines for review. It also notes that a bank account can be set to import new feed transactions every hour. Other accounting systems used in South Africa have comparable bank feed and matching features; the principle matters more than the product.

## Intervention

Start with references. Give every customer a unique reference, such as their account number, and put it prominently on invoices, statements and quotes. Better references make every matching method more accurate.

Then shorten the delay between the bank and the ledger. Connect a bank feed if your accounting system supports one, or at minimum import transactions every morning and early afternoon rather than weekly.

Set matching rules so that payments with a clear reference and exact amount are allocated automatically, and everything else goes into a short review list with a named owner and a same-day target.

Finally, publish the result. Give dispatch and sales a read-only view of customer balance and credit status, or a simple released or on-hold flag on the order. Agree that goods leave on confirmed receipt, not on a document from the customer.

## Practical next actions

1. Log every payment status query raised outside finance for two weeks, noting who asked and how long the answer took.
2. Issue unique payment references to all customers and print them on every invoice and statement.
3. Check whether your accounting system offers a bank feed or scheduled statement import, and switch it on.
4. Define matching rules for exact-reference, exact-amount payments and name an owner for the exceptions list.
5. Give dispatch and sales a live view of customer credit status instead of a phone line to accounts.
6. Write a release rule that goods leave on confirmed receipt, and train counter staff to apply it.

## Common questions

### Is a proof of payment good enough to release goods?

A proof of payment only shows that a transfer was instructed, and it can be edited or reversed. Confirming the deposit on the bank statement or in a matched ledger entry is the safer basis for releasing stock to new or high-risk customers.

### Do we need new accounting software to fix this?

Often not. Many accounting platforms already include bank statement import and matching rules that are not switched on or not configured well, so start by checking what your current system can do.

### What should happen to payments that cannot be matched?

They should go into a short exceptions list with one named owner and a target to clear them the same day. Unmatched deposits that sit for weeks are the main reason customer balances stop being trusted.

## Diagnostic questions

- How long after a payment lands is it allocated to the right customer?
- Who outside finance needs to know a customer has paid, and how do they find out today?
- How many unidentified deposits are sitting unallocated right now?
- Have you released goods on a proof of payment that later turned out to be wrong?

## Bottom line

When the bank knows a payment has landed but operations does not, the business pays twice: once in delayed or risky decisions, and again in the staff time spent asking. Better references, frequent bank imports, rule-based matching and a visible credit status turn payment information into something the whole business can act on. This sits within the wider [finance and revenue operations](/topics/finance-and-revenue-operations/) picture, and connecting the bank, accounting and order systems is typical [systems implementation and integration](/services/systems-implementation-integration/) work.

## Article summary

If your dispatch or sales team has to phone accounts to find out whether a customer has paid, payment information is stuck between your bank and your operations. Closing that gap protects you from releasing goods on weak evidence and stops paid customers waiting. [Explore our solutions](/solutions/) or [start a conversation](/contact/) so we can look at where payment status gets stuck in your business and how to make it visible.
