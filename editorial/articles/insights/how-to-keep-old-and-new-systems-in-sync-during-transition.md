---
hub: insights
record_id: INS-366
slug: how-to-keep-old-and-new-systems-in-sync-during-transition
title: How to Keep Old and New Systems in Sync During Transition
description: Running two systems at once is where data quietly diverges. Rules for deciding which system each record is edited in, choosing one-way or two-way sync, and reconciling daily until the old one is off.
lead: Running two systems at once is where data quietly diverges. Rules for deciding which system each record is edited in, choosing one-way or two-way sync, and reconciling daily until the old one is off.
category: Systems Integration
published_date: 2026-12-25
updated_date: 2026-12-25
eyebrow: Systems Integration
sources:
  - Creating tasks for ongoing replication using AWS DMS - AWS Database Migration Service | https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Task.CDC.html
  - Manage configuration and migration data for Dynamics 365 projects - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/data-management-configuration-data-migration
  - Transitional Architecture | https://martinfowler.com/articles/patterns-legacy-displacement/transitional-architecture.html
related:
  - How to integrate a new platform into an existing business | /insights/how-to-integrate-a-new-platform-into-an-existing-business/
  - When an integration platform makes sense—and when it does not | /insights/when-an-integration-platform-is-worth-buying-and-when-it-is-not/
  - How to Plan Integrations During a Platform Replacement | /insights/how-to-plan-integrations-during-a-platform-replacement/
summary: Running two systems at once is where data quietly diverges. Rules for deciding which system each record is edited in, choosing one-way or two-way sync, and reconciling daily until the old one is off.
layout: plain
---
The safest way to keep an old and a new system in step is to make sure each type of record is edited in only one of them at any moment, copy changes in one direction from that system to the other, and reconcile the two every day until the old one is switched off. Two-way sync, where both systems accept edits to the same records, is where most transition problems start, and it should be a deliberate exception rather than the default.

Few businesses can switch systems in a single weekend. Branches move one at a time, new customers go onto the new platform while existing contracts finish on the old one, or finance runs both ledgers for a month to compare. During that period the two systems must agree closely enough that nobody acts on stale or contradictory data. When they drift apart, the symptoms are subtle: a customer's new address appears in one system but not the other, stock shows as available twice, or a payment is allocated in one ledger and outstanding in the other.

## Rule one: one writer per record type

For every type of record, decide which system is the place where it may be created and changed during each phase of the transition. Customers might be maintained in the old system until the end of month one and in the new system after that. Products might move on day one. Open orders might stay with the system they were created in until they close.

Write this down as a simple table: record type, which system is the writer in each phase, and the date it switches. Then enforce it. Remove edit rights in the non-writing system where possible, or at least add a clear banner. The ownership problems that follow when this is skipped are described in [what happens when two systems both think they own the same data](/insights/what-happens-when-two-systems-both-think-they-own-the-same-data/), and a transition creates that situation deliberately unless you prevent it.

## Choose direction, method and frequency per record type

Microsoft's guidance on [migration strategy](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/data-management-configuration-data-migration) asks teams to define, for each data entity, its direction relative to the new system (from, to or both), its mode (full push or incremental) and its frequency (one-time or recurring). Those three choices are the core of a sync design.

- **Direction:** usually from the writer to the other system. If the new system is the writer for products, product changes flow from new to old so the old system can still process its remaining orders.
- **Method:** a full reload copies everything each time, which is simple and self-correcting but slow for large tables. An incremental sync copies only changes, which is faster but needs a reliable way to detect them.
- **Frequency:** match it to how quickly the other system needs the change. Stock levels during trading hours may need minutes; supplier records may be fine overnight. The trade-offs are covered in [batch or real-time sync](/insights/batch-or-real-time-sync-how-fast-does-each-data-flow-need-to-be/).

Where the systems sit on databases you control, change data capture tools can copy changes as they happen. Amazon's documentation for its Database Migration Service describes [ongoing replication](https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Task.CDC.html), which reads changes from the source database's logs during and after an initial full load. It also states that this is not real-time replication and that latency can grow to several minutes or longer. Whatever tool you use, agree how stale each record type is allowed to be, and tell users.

## Treat two-way sync as a special case

Sometimes both systems genuinely need to accept edits, for example when two branches on different systems sell from shared stock. Be cautious. The same AWS documentation notes that its bidirectional replication is not a full multi-master solution, does not include conflict detection or resolution, and is intended for data that is operationally segregated, meaning a given record is only ever changed from one side. It also describes the need for loopback prevention, so a change copied from A to B is not copied straight back to A and corrupts the data.

Those warnings apply to any two-way sync, whatever the tool. If you must allow edits on both sides, decide in advance:

- How a record's origin is marked so changes are not echoed back.
- Which side wins when both change the same field before syncing, and whether conflicts are logged for a person to review.
- Which fields are never synced back, such as balances that each system calculates for itself.

Often the better answer is to segregate the data instead: each branch edits only its own customers, and the other system receives read-only copies.

## Map identifiers once, and keep the map

The old and new systems will give the same customer, product or invoice different identifiers. Every sync depends on a cross-reference table linking them. Create it during the first load, store it somewhere both the sync and people can reach, and never let a record be created in one system without its partner being linked. Most "phantom duplicates" during a transition come from a record created on one side that the sync could not match and so created again.

## Keep the old system's dependants fed

While the old system is still running, other things may rely on it: reports, a partner file, a finance export. Martin Fowler's article on [transitional architecture](https://martinfowler.com/articles/patterns-legacy-displacement/transitional-architecture.html) describes a "legacy mimic", a component that updates the legacy database with the state that critical reports still need, even after the real work has moved to new components. It is temporary by design, and the article stresses that such components must be removed once the target state is reached. If you need one, give it an owner and a removal date.

## Reconcile every day

Sync tools report whether jobs ran, not whether the data agrees. Run a daily comparison of the numbers that matter: customer and product counts by status, debtors and creditors totals, stock on hand by location, open orders by value. Differences go to a named person each morning with a short list of the records involved. Small drifts caught on the day they occur take minutes to fix; the same drifts found at month-end can take days.

## A hypothetical example

Consider a hypothetical Polokwane building supplies group moving three branches from an old ERP to a new one over eight weeks. Products and prices are mastered in the new system from day one and sync one way to the old system every fifteen minutes. Customers stay mastered in the old system until week four, then switch. Each branch's stock is edited only in the system that branch is using, so stock sync is one way per branch, never two. A daily reconciliation compares stock value per branch and debtors per branch. In week two it finds 23 customers created directly in the new system by a branch that had already moved, breaking the writer rule; they are linked to their old records and the branch's create rights are corrected that day.

The wider staging approach is in [how to migrate systems in stages](/insights/how-to-migrate-systems-in-stages/). Our [integration and disconnected systems](/topics/integration-and-disconnected-systems/) topic covers related problems, and our [systems implementation and integration service](/services/systems-implementation-integration/) can design and run transition sync with your team.

## Practical next actions

1. Draw a table of record types showing which system is the writer in each phase and the date each one switches.
2. Remove or restrict edit rights in the non-writing system for each record type.
3. Choose direction, full or incremental method, and frequency for each record type, and agree how stale each may be.
4. Build and protect an identifier cross-reference before the first sync runs.
5. Avoid two-way sync unless the data is segregated; if unavoidable, define loop prevention and conflict rules in writing.
6. Set up a daily reconciliation with a named owner, and give every temporary sync or mimic a removal date.

## Common questions

### Is two-way sync ever a good idea during a transition?

Only when each record is changed from one side only, or when conflicts and loopback are handled explicitly. Even dedicated replication tools state that their two-way options are not full multi-master solutions with conflict resolution.

### How often should data sync between the old and new systems?

As often as the receiving system needs the change, and no more. Stock during trading may need minutes, while reference data such as suppliers may be fine overnight.

### When can we stop syncing and switch the old system off?

When no record type still has the old system as its writer, no process or report depends on it, and daily reconciliations have been clean for an agreed period. Temporary sync jobs and mimics should then be removed as planned.
