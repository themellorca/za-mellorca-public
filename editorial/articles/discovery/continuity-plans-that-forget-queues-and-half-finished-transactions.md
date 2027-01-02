---
hub: discovery
record_id: DISC-395
slug: continuity-plans-that-forget-queues-and-half-finished-transactions
title: The orders caught halfway: what continuity plans forget about queues
description: Systems come back, yet some payments, orders and stock updates are missing or doubled. How to plan for work that was between systems when they failed.
lead: Systems come back, yet some payments, orders and stock updates are missing or doubled. How to plan for work that was between systems when they failed.
category: Business Continuity & Resilience
published_date: 2027-01-02
updated_date: 2027-01-02
eyebrow: Business Continuity & Resilience
problem_domain: Business Continuity & Resilience
problem_owner: IT or integration lead, with finance and operations managers confirming completeness
budget_owner: Operations director or CIO
sources:
  - https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-geo-dr | https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-geo-dr
  - https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-dead-letter-queues | https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-dead-letter-queues
  - https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html | https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html
  - https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-34r1.pdf | https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-34r1.pdf
summary: Systems come back, yet some payments, orders and stock updates are missing or doubled. How to plan for work that was between systems when they failed.
layout: plain
---
When a system stops, some work is always in the middle of something. A card has been charged but the order has not been created. A delivery has been booked and the invoice has not. Most continuity plans describe how to bring each system back. Few say what to do with the items that were travelling between them.

Take an online retailer in Cape Town. Its shop sends orders to a warehouse system through a message queue, and the warehouse sends stock changes back. The warehouse provider goes down at noon and returns at four. Both dashboards turn green. The next morning, nineteen customers have paid for orders the warehouse has never heard of, and six have been sent two parcels. No backup failed and every system recovered. The gap was in the space between.

## Where unfinished work hides

If you connect two systems, there are at least five places where an item can be resting when the lights go out:

- **The outgoing side.** Saved in the first system, never sent.
- **The queue.** Sent, and waiting for the other side to collect it.
- **The failed pile.** Tried several times and set aside.
- **The receiving side.** Processed, but the confirmation never got back, so the sender will try again.
- **The scheduled file.** Half written or half imported when the job stopped.

A restored backup adds a sixth. If one system is taken back to 02:00 and its neighbour is not, they now disagree about everything that happened since.

## What managers are really asking

The search is often for lost transactions after an outage, or duplicate orders after a system came back. The underlying question is broader: how do we know that every piece of work that started before the failure has finished exactly once?

## How queues behave in a failure

It is easy to assume that a cloud messaging service looks after all this. Read the detail for the one you use. Microsoft's page on [geo-disaster recovery for Azure Service Bus](https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-geo-dr) states that the feature copies the configuration to a second region but does not copy the messages held in queues, subscriptions or dead-letter queues. After a failover you are told to pull messages from the former primary once it is available again. A separate geo-replication feature does copy the data. The two names are close enough to be confused in a planning meeting, and the difference is every order in the queue.

Failed items need attention of their own. Microsoft's explanation of [dead-letter queues](https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-dead-letter-queues) says that messages which exceed the delivery limit, ten attempts by default, are moved aside, and that there is no automatic cleanup. They stay until somebody retrieves them. If the receiving program keeps trying while the system behind it is down, a few hours can push a large number of good orders into that pile, and nothing in the shop will show it.

Repeats are the opposite risk. Amazon's guidance on the [transactional outbox pattern](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html) describes how an application that writes to a database and sends a message can succeed at one and fail at the other. It also warns that duplicate messages may be sent, and recommends that the receiving service track what it has already processed so that a repeat does no harm.

## Why the plan has a hole

Continuity plans are organised by system, and each system has an owner. A queue belongs to neither neighbour. The integration was perhaps built by a contractor, and the plan's author may not know it exists. The systems diagram shows a neat arrow, and nobody asks what is inside the arrow.

Recovery tests share the blind spot. They restore one application, open a screen and pass. No test begins with fifty transactions deliberately stuck in the middle.

## Who has to act

The IT or integration lead owns the queues and the replay. The finance and operations managers own the comparison, because they know what a complete order or payment looks like. The operations director owns the decision to reopen before the comparison is finished, along with the budget to make it faster.

A supplier outage is the common trigger. A failover test, a move to a new hosting region or a first restore from backup will expose the same gap in calmer conditions.

## What it costs to find out late

Each stranded item costs little to fix within the hour and a good deal more after a week. By then the customer has complained, the bank has settled, the stock has been sold to someone else and month end has closed. Duplicates cost twice, once in goods and again in recovery. The time spent by finance and support staff untangling it is seldom recorded against the outage.

## Add a page on unfinished work

The continuity plan needs one extra page per important connection. It should say:

1. **What travels.** Orders, payments, stock updates, and roughly how many per hour.
2. **Where it can stop.** Name the queue, the failed pile, the folder or the log.
3. **How to see it.** The screen or query that shows waiting and failed items, and who has access.
4. **Whether repeats are safe.** If the receiving system recognises an order number it has seen, replay freely. If not, check each item first. Our article on [retries that create duplicates](/discovery/retry-logic-creates-duplicate-transactions-at-the-receiving-end/) explains the difference.
5. **In what order to restart.** Usually the receiver first, then the queue, then the sender, so that work flows into something ready to take it.
6. **How to prove it is complete.** A count and value comparison between both ends for the outage window.

NIST's [contingency planning guide](https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-34r1.pdf) supports the last step. Its example for a moderate-impact system compares an audit log with the recovered database to make sure all transactions were properly updated. A reconciliation between two systems applies the same idea to the link between them.

## Five questions for your next review

- Which connections would hold unfinished work if a supplier went down now?
- Can anybody see the number of waiting and failed items without calling a developer?
- Do messages survive a failover in the service you use, or only the settings?
- What happens if the same order is received twice?
- Who signs off that both sides agree before normal work resumes?

## What good looks like

When the supplier returns, the integration lead opens a list of 312 waiting items and 40 failed ones. The receiver starts first and the queue drains. Failed items are replayed, and repeats are recognised and ignored. Finance runs one report comparing orders and payments for the four-hour window. Two differences are found and corrected, and the incident is closed the same afternoon.

## Where Mellorca fits

We map the connections, add visibility and safe replay, and write the recovery page for each one through [systems implementation and integration](/services/systems-implementation-integration/). Our topic on [integration and disconnected systems](/topics/integration-and-disconnected-systems/) covers related problems, including [failed messages that sit unnoticed](/discovery/why-failed-integration-messages-sit-unnoticed/).

## Practical next actions

1. List your five most important connections and what each one carries.
2. For each, find where waiting and failed items are held and how long they are kept.
3. Read your provider's failover page and note whether message contents are copied.
4. Send the same test order twice and see what the receiving system does.
5. Write a comparison report for one connection that can be run for any time window.
6. In your next recovery test, stop the receiver for an hour first, then recover it and count.

## Common questions

### We do not have message queues. Does this still apply?

Yes. Nightly file imports, emailed orders and direct connections between applications all leave work half finished when they are interrupted. Look for the folder, inbox or log where it stops.

### Is it safe to resend everything after an outage?

Only if the receiving system recognises items it has already processed. Otherwise compare both sides first and resend what is missing.

### Should trading wait until the comparison is finished?

It depends on the risk. Many businesses can reopen while checking, provided they stop dispatch or payment for items in the affected window until those have been cleared.

*Method note: the retailer and all quantities are illustrative. Service behaviour comes from the vendor pages linked above and varies by product, tier and version, so confirm it for your own set-up.*
