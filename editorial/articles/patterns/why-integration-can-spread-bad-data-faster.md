---
hub: patterns
record_id: PAT-242
slug: why-integration-can-spread-bad-data-faster
title: Why Integration Can Spread Bad Data Faster
description: Connecting systems removes retyping, but it also removes the human pause that caught mistakes. Without checks at the source, one error lands in every connected system within seconds.
lead: Connecting systems removes retyping, but it also removes the human pause that caught mistakes. Without checks at the source, one error lands in every connected system within seconds.
category: Data Quality, Ownership & Governance
published_date: 2026-12-22
updated_date: 2026-12-22
eyebrow: Data Quality, Ownership & Governance
pattern_family: Data Quality, Ownership & Governance
observable_condition: After systems are connected, a single capture error appears in every linked system within seconds, often first noticed by a customer.
primary_identification: Integration without quality gates: records travel between systems with no agreed minimum standard, no exception handling and no owner of the connection.
commercial_value_dimensions: Reliability, customer experience, cash flow and risk
sources:
  - Anti-Corruption Layer Pattern - Azure Architecture Center | https://learn.microsoft.com/en-us/azure/architecture/patterns/anti-corruption-layer
  - Employ robust error handling - Power Automate | https://learn.microsoft.com/en-us/power-automate/guidance/coding-guidelines/error-handling
  - Set up duplicate detection rules to keep your data clean - Power Platform | https://learn.microsoft.com/en-us/power-platform/admin/set-up-duplicate-detection-rules-keep-data-clean
related:
  - When nobody knows which system holds the correct data | /patterns/when-nobody-knows-which-system-holds-the-correct-data/
  - The Pattern Behind Conflicting Customer Records | /patterns/the-pattern-behind-conflicting-customer-records/
  - When Manual Data Cleaning Becomes a Permanent Role | /patterns/when-manual-data-cleaning-becomes-a-permanent-role/
summary: Connecting systems removes retyping, but it also removes the human pause that caught mistakes. Without checks at the source, one error lands in every connected system within seconds.
layout: plain
---
## Observable condition

A Pretoria office-furniture distributor with about forty-five staff finally connected its online quote tool to its accounting package and its delivery scheduling app. Before the connection, a sales administrator retyped every accepted quote into the other two systems. The integration removed that work, and for the first few weeks everyone was pleased.

Then the problems began to multiply. A customer captured twice in the quote tool became two debtor accounts in accounting and two delivery contacts in the scheduling app. A delivery address typed with the suburb in the wrong field produced a failed delivery and an invoice sent to an address that did not exist. A sales rep who entered a price without VAT created an invoice that was wrong in the same way, automatically, within seconds.

The retyping used to catch some of these errors, because the administrator noticed when something looked odd. Now nobody looks. The data simply moves.

## Realisation

The realisation is that integration copies whatever it is given. It does not improve the data it moves, and it removes the human pause in which some errors used to be noticed. A mistake that once stayed in one system, and was sometimes corrected on the way to the next, now appears in three places before anyone sees it.

Integration is usually the right decision. But it changes where quality has to be controlled. If the source is not checked, the connection becomes a fast and efficient way of distributing errors.

**Realisation prompt:** think of the last data error that reached a customer. Trace how many systems it passed through first, and whether any of them could have stopped it.

## Identification

This is a pattern of integration without quality gates. The visible symptom is an error that appears in several systems at once, often discovered by a customer or a supplier. The common assumption is that the integration is faulty. The structural cause is that nobody decided what a record must contain, or look like, before it is allowed to travel, so the integration faithfully passes along whatever the first system accepted.

It is related to [why customer data gets worse with every system you add](/patterns/why-customer-data-gets-worse-with-every-system-you-add/), which explains how records drift apart when systems hold separate copies. This pattern is the opposite risk: once systems are connected, records stay in step, including the errors.

## Diagnosis

- **The removed human check.** Manual re-entry was slow, but it included an informal review that no one replaced when the integration went live.
- **Weak validation at the source.** The first system accepts incomplete or inconsistent records because it was never designed to feed anything else.
- **Mapping without rules.** Fields are matched from one system to another, but nobody defined what should happen when a value is missing, malformed or duplicated.
- **Silent failure handling.** When a record fails to sync, or syncs partly, nobody is told, so the systems quietly fall out of agreement.
- **No owner for the connection.** The integration was a project, and when the project ended, nobody was left responsible for the quality of what flows through it.

## Commercial impact

The commercial value at stake is reliability, customer experience, cash flow and risk.

Reliability drops in a way that is hard to see. Because systems now agree with each other, there is no mismatch to raise suspicion. A wrong address looks correct everywhere.

Customers feel the errors directly: duplicate invoices, statements for accounts they do not recognise, deliveries to the wrong place. Each one costs goodwill and staff time to put right.

Cash flow is affected when invoices go to the wrong contact or carry the wrong amount, because payment waits until the error is found and corrected in every connected system.

Correction is also harder. Fixing a record in one system may not flow back to the others, or may be overwritten by the next sync, so the same error returns.

## Common misidentification

The usual misreading is that the integration should be switched off and manual capture restored. That brings back the labour and delays the integration was meant to remove, and the source errors remain.

A second is to treat each error as a one-off and fix it in place. Without changing the rules at the source, the same kind of error keeps arriving.

A third is to assume that a more expensive integration platform would prevent the problem. Any platform will move bad data efficiently if nobody has defined what good data looks like.

## Possibility

The possibility is an integration that checks before it copies. Records that fail basic rules are held back and flagged for a person to fix, while good records flow through without delay.

Established design guidance supports this. Microsoft's description of the [anti-corruption layer pattern](https://learn.microsoft.com/en-us/azure/architecture/patterns/anti-corruption-layer) recommends placing a translation layer between systems that do not share the same data model, and advises considering input validation at that boundary and maintaining data consistency. For low-code workflows, Microsoft's guidance on [error handling in Power Automate](https://learn.microsoft.com/en-us/power-automate/guidance/coding-guidelines/error-handling) describes using "Run after" settings and try-and-catch scopes so that a failed step logs the error and notifies someone rather than failing silently. At the source, platforms such as Dataverse let administrators set [duplicate detection rules](https://learn.microsoft.com/en-us/power-platform/admin/set-up-duplicate-detection-rules-keep-data-clean) to reduce duplicate records before they spread.

## Intervention

Begin with the records that cross system boundaries most often, typically customers, products, orders and invoices. For each, agree the minimum a record must have before it travels: required fields, formats and a check for an existing match.

Apply those checks as close to the source as possible, ideally in the form where the record is first captured. Then add a second check in the integration itself, so that anything that slips through is held in an exceptions list rather than passed on.

Give one person ownership of that exceptions list and of the connection as a whole. Review the exceptions weekly to find the source habits that keep producing them.

## Practical next actions

1. List every integration in the business and the record types each one moves.
2. For each record type, write down the minimum required fields and formats before it may be sent.
3. Add validation and duplicate checks in the source system where it first captures the record.
4. Configure the integration to hold failing records in an exceptions list and notify a named person.
5. Agree which system is allowed to correct each field, so fixes are not overwritten by the next sync.
6. Review the exceptions list weekly and fix the capture habits behind repeat failures.

## Common questions

### Does this mean we should not have integrated?

No. Integration removes rework and delay, which is valuable. It simply moves the responsibility for quality to the point where data enters, and that point needs attention.

### Will holding records back slow down orders?

Only the records that fail the checks are held, and those would have caused problems later anyway. Good records flow as before, and the exceptions list shows exactly what needs fixing.

### Who should own an integration after it goes live?

Someone in operations who understands the records, not only the person who built the connection. They need authority to change capture rules and a regular slot to review exceptions.

## Diagnostic questions

- When an error reaches a customer, how many connected systems does it appear in?
- What checks happen before a record leaves the first system?
- Who is told when a record fails to sync, and how quickly?
- If you correct a record in one system, does the correction survive the next sync?
- Who owns each integration today, by name?

## Bottom line

Integration multiplies whatever it carries. Connected systems need agreed rules for what a good record looks like, checks at the source and at the boundary, and an owner who watches the exceptions. With those in place, integration spreads good data quickly instead of bad data quickly.

## Article summary

If errors now appear in several systems at once since you connected them, the integration is working as designed but quality is not being controlled where data enters. Adding source validation, exception handling and clear ownership protects customers, cash flow and the value of the integration itself. Our page on [integration and disconnected systems](/topics/integration-and-disconnected-systems/) and our [systems implementation and integration](/services/systems-implementation-integration/) service explain how we approach this. If it sounds familiar, [explore our solutions](/solutions/) or [start a conversation](/contact/) about how data moves between your systems.
