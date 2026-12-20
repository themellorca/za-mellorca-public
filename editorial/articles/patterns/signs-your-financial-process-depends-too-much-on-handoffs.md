---
hub: patterns
record_id: PAT-174
slug: signs-your-financial-process-depends-too-much-on-handoffs
title: Signs Your Financial Process Depends Too Much on Handoffs
description: When invoices, credit applications and refunds pass through many people, the waiting outweighs the work. Here are the signs, the cause and how to redesign the route.
lead: When invoices, credit applications and refunds pass through many people, the waiting outweighs the work. Here are the signs, the cause and how to redesign the route.
category: Finance, Billing & Cash Flow
published_date: 2026-12-20
updated_date: 2026-12-20
eyebrow: Finance, Billing & Cash Flow
pattern_family: Finance, Billing & Cash Flow
observable_condition: Supplier invoices, credit applications, refunds and journals pass through several people by email, paper and verbal approval, so they wait for weeks and nobody can say quickly where an item is or who approved it.
primary_identification: Handoff-dependent financial processing: the route financial documents travel is undesigned, relies on people forwarding items, and leaves no shared queue or recorded approval.
commercial_value_dimensions: Cash conversion, supplier terms, finance capacity, approval evidence and audit readiness
sources:
  - Approve or reject documents in workflows - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/across-how-use-approval-workflows
  - Record keeping - South African Revenue Service | https://www.sars.gov.za/businesses-and-employers/record-keeping/
related:
  - Why Revenue Leakage Hides Inside Billing Exceptions | /patterns/why-revenue-leakage-hides-inside-billing-exceptions/
  - Why does sending an invoice require so much work? | /patterns/why-sending-an-invoice-requires-so-much-work/
  - When Pricing Rules Live in People's Heads | /patterns/when-pricing-rules-live-in-peoples-heads/
summary: When invoices, credit applications and refunds pass through many people, the waiting outweighs the work. Here are the signs, the cause and how to redesign the route.
layout: plain
---
## Observable condition

An agricultural supplies distributor in Polokwane receives a supplier invoice for fertiliser. The receiving clerk checks the delivery note and passes the invoice to the buyer. The buyer confirms the price and emails it to the branch manager. The branch manager signs a printout and leaves it in the accountant's tray. The accountant captures it, adds it to the payment list and sends the list to the owner, who releases payments on Thursdays.

Six people touch one invoice. None of them spends more than a few minutes on it. Yet the invoice regularly takes two or three weeks to be paid, the supplier phones twice, and when it is finally paid nobody can say who approved the price difference on line four.

The same shape appears elsewhere in the business. A new customer's credit application moves from the sales representative to the credit controller to the managing director and back. A customer refund waits for a manager who is on the road. Month-end journals sit until the one person who knows the cost allocation returns from leave.

## Realisation

The realisation is that the work in these processes is small and the waiting between people is large. Each handoff is a point where a document can stall, be misplaced, or lose the context the next person needs. The more people a financial process passes through, the more its speed depends on the slowest inbox, not on the effort of the team.

Handoffs also weaken the evidence. When approval happens in an email reply, a signature on paper or a verbal "go ahead", the record of who agreed to what is scattered across places nobody will search later.

**Realisation prompt:** pick one supplier invoice paid last month. Trace every person who handled it and how long it sat with each. Which part of the elapsed time was actual work?

## Identification

This is a pattern of handoff-dependent financial processing. The visible symptom is slow payments, slow credit decisions and a month-end that depends on chasing. The common assumption is that the finance team is too small or too slow. The structural cause is that the route a financial document must travel is undesigned: it relies on people noticing, remembering and forwarding, with no shared view of where each item is.

It sits close to [why waiting between people takes longer than the work](/patterns/why-waiting-between-people-takes-longer-than-the-work/), which looks at waiting across the whole business. This article focuses on the signs that money-related processes specifically have too many handoffs.

## Diagnosis

The signs that a financial process depends too heavily on handoffs are usually visible to anyone who looks:

- **Status questions outnumber decisions.** People spend more time asking where an invoice or refund is than approving it.
- **Approval lives outside the record.** Sign-off is given by email, chat or a pen signature that never reaches the accounting system.
- **One absence stops the flow.** When a single approver is away, items pile up because there is no substitute or delegation rule.
- **Every handoff re-checks the same thing.** The buyer, the manager and the accountant each compare the invoice to the order, because nobody trusts the previous check.
- **Thresholds are unwritten.** A R900 invoice and a R90,000 invoice follow the same route to the same senior person.
- **Nobody can see the queue.** There is no list of items waiting, with dates, so the oldest item is found only when a supplier complains.

## Commercial impact

The commercial value at stake is cash conversion, supplier terms, finance capacity and control.

Slow outgoing approvals strain supplier relationships and can cost early-payment discounts or favourable terms. Slow incoming processes, such as credit applications and customer refunds, delay the first order from a new customer and frustrate existing ones.

Finance capacity is consumed by chasing rather than analysing. A capable accountant who spends half of month-end following up on signatures is not reviewing margins or cash forecasts.

Control also suffers. SARS expects records to be kept in an orderly fashion, in a safe place and open for inspection, generally for five years from the date a return is submitted, as its [record-keeping guidance](https://www.sars.gov.za/businesses-and-employers/record-keeping/) explains. An approval trail spread across inboxes and paper trays is hard to produce when a query or audit arrives, and harder still once the person who gave the approval has left.

## Common misidentification

The usual response is to add another check. A payment was wrong, so a second signature is introduced. That adds one more handoff and one more place to wait, often without improving accuracy, because the new checker has the same incomplete information as the old ones.

A second misreading is to blame individuals for slowness. The approver who takes a week is usually receiving requests in five channels without the information needed to decide.

A third is to assume that buying accounting software solves the problem. If approvals still happen in email around the system, the software only records the end result.

## Possibility

The possibility is a financial process where each document type has a designed route: who checks, who approves, at what value, and who substitutes when someone is away. Items wait in a visible queue rather than in inboxes, and the approval is recorded on the transaction itself.

Most accounting platforms already support this. [Microsoft's Business Central documentation on approval workflows](https://learn.microsoft.com/en-us/dynamics365/business-central/across-how-use-approval-workflows), for example, describes records moving from Open to Pending Approval to Released, approvers acting on a single Requests to Approve page, delegation to a substitute when an approver is unavailable, and notifications for overdue requests. Other platforms offer comparable features. The point is not a particular product but that the route, the status and the evidence live in one place.

## Intervention

Begin with the three financial processes that generate the most chasing, typically supplier invoice approval, customer credit and refunds or credit notes. Map each handoff as it happens today, including the informal ones.

Remove handoffs that only repeat an earlier check. Where a check genuinely adds control, keep it and make it happen inside the system of record. Set value thresholds so low-value items need fewer approvers, and name a substitute for each approver.

Then make the queue visible. A list of items waiting, with the date each arrived and who holds it, changes behaviour quickly because the oldest item becomes obvious. Integration between purchasing, receiving and accounting can remove some handoffs entirely by matching orders, deliveries and invoices automatically.

If you want an outside view of where the handoffs sit, a [digital systems audit](/services/digital-systems-audit/) maps the routes and the systems they cross.

## Practical next actions

1. Trace five recently paid supplier invoices and record every handoff and the days spent at each.
2. Identify checks that duplicate an earlier check and remove or merge them.
3. Set written value thresholds for each financial approval and name a substitute for every approver.
4. Move approvals into the accounting or purchasing system so the decision is recorded on the transaction.
5. Publish a single list of items awaiting approval, with dates, and review it weekly.
6. Repeat the trace after two months and compare elapsed time and the number of handoffs.

## Common questions

### How many handoffs are too many for a supplier invoice?

There is no fixed number. A useful test is whether each handoff adds a check that nobody else performs. If two people are confirming the same thing, one of those handoffs is waiting time without added control.

### Does removing approvals weaken financial control?

Not if the remaining approvals are designed well. A recorded approval by the right person at the right threshold usually gives stronger control than several informal sign-offs that leave no reliable trail.

### Can a small finance team do this without new software?

Yes, to start. Many accounting packages already include approval features that are switched off, and a shared list of waiting items can work for a few weeks while the routes are redesigned.

## Diagnostic questions

- How many people handle a typical supplier invoice before it is paid?
- Where is the evidence of approval kept, and could you find it for an invoice paid two years ago?
- What happens to waiting items when your main approver is on leave?
- Which financial process generates the most "where is it?" messages?

## Bottom line

When financial processes depend on many handoffs, speed is set by the slowest inbox and evidence is scattered across email and paper. The fix is not more effort or more checks but a designed route: fewer, meaningful approvals, clear thresholds, named substitutes and a visible queue inside the system that holds the transaction.

## Article summary

If invoices, credit applications and refunds in your business spend more time waiting between people than being worked on, the constraint is the route, not the team. Redesigning that route can release cash, finance capacity and audit evidence at the same time. This is part of our wider work on [finance and revenue operations](/topics/finance-and-revenue-operations/). If the condition is familiar, [explore our solutions](/solutions/) or [start a conversation](/contact/) so we can examine where the handoffs sit in your own business and how Mellorca may be able to help.
