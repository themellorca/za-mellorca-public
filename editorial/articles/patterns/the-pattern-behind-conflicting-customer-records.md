---
hub: patterns
record_id: PAT-237
slug: the-pattern-behind-conflicting-customer-records
title: The Pattern Behind Conflicting Customer Records
description: One system says the customer is on 30-day terms, another says cash on delivery. Two delivery addresses, two contact people. Why customer facts contradict each other.
lead: One system says the customer is on 30-day terms, another says cash on delivery. Two delivery addresses, two contact people. Why customer facts contradict each other.
category: Data Quality, Ownership & Governance
published_date: 2026-12-18
updated_date: 2026-12-18
eyebrow: Data Quality, Ownership & Governance
pattern_family: Data Quality, Ownership & Governance
observable_condition: The same customer has different payment terms, addresses or contacts in the accounting, order and CRM systems, and staff cannot tell which value is correct.
primary_identification: Attribute authority gap: no system or team is named as the authority for each customer attribute, so changes are made wherever they are heard and never propagated.
commercial_value_dimensions: Order flow, credit control, delivery accuracy, customer trust, reporting reliability and POPIA data quality
sources:
  - Section 16 Quality of information - POPIA | https://popia.co.za/section-16-quality-of-information/
  - Set up duplicate detection rules to keep your data clean - Power Platform | https://learn.microsoft.com/en-us/power-platform/admin/set-up-duplicate-detection-rules-keep-data-clean
related:
  - Why Staff Create Their Own Lists Because They Distrust the System | /patterns/why-staff-create-their-own-lists-because-they-distrust-the-system/
  - When poor data quality becomes an automation failure | /patterns/when-poor-data-quality-becomes-an-automation-failure/
  - When nobody owns the definition of a business metric | /patterns/when-nobody-owns-the-definition-of-a-business-metric/
summary: One system says the customer is on 30-day terms, another says cash on delivery. Two delivery addresses, two contact people. Why customer facts contradict each other.
layout: plain
---
## Observable condition

A customer phones to ask why their order was held. The accounts system shows them on 30-day terms with a healthy limit. The order system flagged them as cash on delivery. Sales has a third view: a note in the CRM saying the terms were renegotiated last month. The delivery address on the order is the old warehouse; the invoice went to the new one. The contact person in one system left the company a year ago.

Nobody created a duplicate customer. There is one customer, with one account number. The problem is that different systems hold different answers to the same question about that customer, and none of them is clearly the right one.

An illustrative example: a Port Elizabeth (Gqeberha) wholesaler of automotive parts with around 1,500 trade accounts. Customer details are captured in the accounting package, the order system and a CRM used by reps. When a customer moves premises or changes terms, the change is made wherever the person who hears about it has access. Within a year, a significant share of accounts carry at least one conflicting fact.

## Realisation

The realisation is that conflicting records are a different problem from duplicate records. Duplicates are two records for one customer. Conflicts are one customer whose attributes, such as address, terms, contacts or status, disagree across systems. Merging duplicates does not fix conflicts, because each system may still believe something different about the same field.

The root question is: for each important customer fact, which system is the authority? Without that answer, every update is applied wherever it happens to be entered, and the systems drift apart. Data protection law raises the stakes. [Section 16 of POPIA](https://popia.co.za/section-16-quality-of-information/) requires a responsible party to take reasonably practicable steps to keep personal information complete, accurate, not misleading and updated where necessary. Contradictory records make it hard to show that standard is met.

**Realisation prompt:** if a customer's payment terms change today, how many systems need updating, and who makes sure they all are?

## Identification

This is an attribute authority gap. The visible symptom is customer facts that contradict each other. The common assumption is that staff are entering data carelessly. The structural cause is that no system or person has been named as the authority for each customer attribute, and changes are not propagated from that authority to everywhere else.

Related patterns: [why one customer exists differently in three systems](/patterns/why-does-one-customer-exist-differently-in-three-systems/), [when duplicate records start causing operational problems](/patterns/when-duplicate-records-start-causing-operational-problems/) and [when nobody knows which system holds the correct data](/patterns/when-nobody-knows-which-system-holds-the-correct-data/). This article focuses on conflicting values inside a single customer's record set and on deciding which value wins.

## Diagnosis

- **Every system accepts edits to every field.** Terms can be changed in the order system, addresses in the CRM, contacts anywhere.
- **No field-level authority is defined.** Nobody has decided, for example, that payment terms are owned by finance in the accounting system.
- **Changes are not propagated.** An update in one system stays there; other systems keep the old value.
- **Changes arrive informally.** Customers tell whoever they speak to, and that person updates whichever system they use.
- **No conflict reporting exists.** Nobody compares systems to find where they disagree.

## Commercial impact

The commercial value at stake is order flow, credit control, delivery accuracy, customer trust and compliance.

Conflicting credit terms hold orders that should flow, or release orders that should be held. Conflicting addresses send goods and invoices to the wrong place, causing failed deliveries, extra transport cost and delayed payment. Outdated contacts mean statements and quotes reach people who have left. Each incident costs staff time to investigate, and the customer experiences the business as disorganised.

There is also a reporting cost. When systems disagree, reports drawn from different systems disagree too, and management decisions about credit, territory or service levels rest on unreliable inputs.

## Common misidentification

The usual response is a data clean-up project. Clean-ups correct today's conflicts but do not stop new ones, because the rules that created them are unchanged. Another response is deduplication software. [Microsoft's documentation on duplicate detection rules](https://learn.microsoft.com/en-us/power-platform/admin/set-up-duplicate-detection-rules-keep-data-clean) shows how platforms can flag records that match on fields such as email. That is useful for duplicates, but it does not decide which of two conflicting addresses is correct. Authority rules do that.

## Possibility

In a better state, each key customer attribute has a named home and owner: legal name and payment terms in the accounting system, owned by finance; delivery addresses in the order system, owned by operations; contacts and relationship notes in the CRM, owned by sales. Other systems receive those values rather than editing them. When a customer reports a change, it is routed to the owner, updated once and pushed to the other systems. A regular comparison report highlights any remaining conflicts for correction.

## Intervention

Start by listing the five customer facts that cause the most operational trouble when they are wrong, and decide which system and team owns each one.

## Practical next actions

1. **Pick the critical attributes.** Typically payment terms, credit limit, delivery address, billing address and primary contact.
2. **Name an authority for each.** Decide which system holds the true value and which team is responsible for it.
3. **Restrict editing elsewhere.** Make those fields read-only in systems that are not the authority, where your software allows.
4. **Route customer changes to the owner.** Give staff a simple way to submit a change request rather than editing locally.
5. **Propagate changes.** Use integration or a scheduled sync so the authoritative value reaches every system.
6. **Report conflicts.** Compare key fields across systems monthly and track the number of disagreements over time.

## Diagnostic questions

- For payment terms, which system is the authority, and do all staff know that?
- How many systems can change a customer's delivery address?
- How often are orders held or released because of conflicting credit information?
- How does a customer's change of details reach every system?
- Could you show that your customer records meet POPIA's accuracy requirement?

## Article summary

Conflicting customer records are not the same as duplicates. They arise when every system can edit every customer fact and no system is named as the authority. Deciding who owns each attribute, and pushing changes from there, stops held orders, misdirected deliveries and unreliable reports at their source. If this condition is familiar in your business, [explore our solutions](/solutions/) or [start a conversation](/contact/) so we can examine which customer facts conflict across your systems and how Mellorca may be able to help.
