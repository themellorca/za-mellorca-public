---
hub: insights
record_id: INS-363
slug: why-data-migration-is-more-than-moving-records
title: Why Data Migration Is More Than Moving Records
description: A migration can copy every row and still lose what the data meant. Why meaning, history, relationships and reconciliation decide whether a new system can be trusted on day one.
lead: A migration can copy every row and still lose what the data meant. Why meaning, history, relationships and reconciliation decide whether a new system can be trusted on day one.
category: Data Management
published_date: 2026-12-25
updated_date: 2026-12-25
eyebrow: Data Management
sources:
  - Manage configuration and migration data for Dynamics 365 projects - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/data-management-configuration-data-migration
  - CRM data migration to Dataverse: Key insights and best practices - Power Platform | https://learn.microsoft.com/en-us/power-platform/architecture/key-concepts/data-migration
  - Record keeping - South African Revenue Service | https://www.sars.gov.za/businesses-and-employers/record-keeping/
  - https://www.gov.za/sites/default/files/gcis_document/201409/3706726-11act4of2013protectionofpersonalinforcorrect.pdf | https://www.gov.za/sites/default/files/gcis_document/201409/3706726-11act4of2013protectionofpersonalinforcorrect.pdf
related:
  - How to Clean Data During a System Migration | /insights/how-to-clean-data-during-a-system-migration/
  - Structured vs Unstructured Data: What Matters Operationally? | /insights/structured-vs-unstructured-data-what-matters-operationally/
  - How to Choose Where Business Data Should Live | /insights/how-to-choose-where-business-data-should-live/
summary: A migration can copy every row and still lose what the data meant. Why meaning, history, relationships and reconciliation decide whether a new system can be trusted on day one.
layout: plain
---
A record is only useful because of what surrounds it: what its codes stand for, what happened to it before, what it is linked to, and the totals it adds up to. A data migration that copies rows from the old system to the new one, and checks only that the counts match, can lose all of that while looking like a success. The new system then holds data that is complete on paper and wrong in use.

This applies whatever is being replaced: an accounting package, a practice management system, an inventory tool, a job-costing database or a set of spreadsheets that grew into a system. The four things that are easy to lose are meaning, history, relationships and the ability to prove that nothing changed in transit.

## Meaning: the old system knew things the data does not say

Every long-lived system accumulates meaning that sits outside the data. A customer type of "R" might mean retail in one era and "reseller" after a manager changed the list in 2019. A stock item with a negative cost might be a deliberate workaround for supplier rebates. A blank delivery address might mean "collect from branch", because the old system's screens assumed it. A status of "closed" in one system may be "cancelled" in another, or may include both completed and abandoned jobs.

Microsoft's implementation guidance on [managing configuration and migration data](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/data-management-configuration-data-migration) separates two kinds of data that are easily confused. Configuration data defines how the new system behaves, such as currencies, tax codes and parameters. Migration data is what is moved from the legacy system, such as customers, products and open transactions. The meaning problem lives where the two meet. If the old tax codes, payment terms or price lists are translated into the new configuration without anyone confirming what each one actually meant in practice, the records will load cleanly and behave differently.

The same guidance names a data steward as a project role, responsible for providing definitions and rules for data. In a small business that is usually the finance manager or the longest-serving administrator, and the most valuable hours they spend on a migration are the ones spent explaining what values mean. Writing those answers down as you go produces something like [a practical data dictionary](/insights/what-a-practical-data-dictionary-looks-like/), which stays useful long after go-live.

## History: today's balances are the sum of yesterday's events

Most migrations face a choice between moving full transaction history and moving opening balances plus open items. Microsoft's guidance describes migration data as master data, such as customers and vendors, and open transactions, such as open orders, stock on hand and open balances. Many businesses sensibly migrate only those and keep history elsewhere.

That is a legitimate decision, but it has consequences that need to be decided, not discovered:

- **Can people still answer historical questions?** A customer disputing an invoice from two years ago, or a supplier querying a payment, needs someone to find the original transaction quickly.
- **Are legal records still kept properly?** SARS [record-keeping guidance](https://www.sars.gov.za/businesses-and-employers/record-keeping/) says records generally must be kept for five years from the date a return is submitted, longer where an audit, objection or appeal is under way, and must remain open for inspection by SARS. Switching off an old system does not end that obligation.
- **Do trends and comparisons still work?** Year-on-year sales, customer lifetime value and stock movement analysis all depend on history. If it stays in the old system, someone has to own how it will be reported.
- **Is personal information kept longer than it should be?** Section 14 of the [Protection of Personal Information Act](https://www.gov.za/sites/default/files/gcis_document/201409/3706726-11act4of2013protectionofpersonalinforcorrect.pdf) says records of personal information must not be retained longer than necessary for their purpose, unless an exception such as a legal requirement applies. A migration is a natural moment to decide what history to keep, archive or dispose of.

The practical answer is often a read-only archive of the old system or a controlled export, with a named owner and a retention date, rather than either moving everything or deleting it. Where older history is patchy, [what to do when historical data is incomplete](/insights/what-to-do-when-historical-data-is-incomplete/) covers the options.

## Relationships: records are only correct in context

An invoice is linked to a customer, a sales order, a delivery and a set of stock items. A job card is linked to an asset, a technician and a service contract. A payment is allocated to specific invoices. Microsoft's Power Platform guidance on [data migration](https://learn.microsoft.com/en-us/power-platform/architecture/key-concepts/data-migration) lists relationship dependencies as one of the common challenges, alongside schema mismatches and data quality, and advises carefully managing lookups and table relationships so the target system still works.

Relationships break in quiet ways. Customer numbers are regenerated in the new system, so imported invoices attach to the wrong account or to none. Payment allocations are lost, so customers who paid appear to owe money. Parent and branch accounts are flattened, so group credit limits stop working. Loading order matters too: customers must exist before their invoices, and products before stock levels. A migration plan should include a cross-reference of old and new identifiers, kept after go-live, so anyone can trace a record from one system to the other.

## Reconciliation: proving nothing changed on the way

Matching record counts is necessary but weak evidence. Five thousand customers in and five thousand out says nothing about whether their balances, credit limits, VAT numbers or contact details are right. Reconciliation is the step that proves the new system tells the same story as the old one at the moment of cutover.

A useful reconciliation compares totals that the business already trusts:

- Debtors and creditors control totals, and the age analysis by bucket.
- Stock quantity and value by warehouse or category.
- Trial balance, if the general ledger is moving.
- Open orders, open jobs or open cases by status and value.
- A sample of individual records checked field by field by the people who use them.

Each difference is either explained, such as a deliberate write-off of old balances, or fixed before go-live. The reconciliation is signed off by someone outside the migration team, usually the finance manager or owner, and filed. That signed record is what lets the business stand behind the new system's numbers.

## A hypothetical example

Consider a hypothetical East London plumbing wholesaler moving from a 15-year-old accounting and stock package to a cloud system. The first trial migration loads every customer and stock item, and counts match. Reconciliation shows the debtors total is out by about R180,000. The cause is that the old system held unallocated payments against a suspense account that the migration ignored, so 60 customers appear to owe money they had paid. A second finding is that "item class 9" meant discontinued stock kept for warranty claims; in the new system those items became available for sale. Neither problem was visible in the counts. Both were fixed in the next trial run, and the final cutover reconciled to the cent.

Trustworthy figures after a migration are part of the wider subject of [data, reporting and visibility](/topics/data-reporting-and-visibility/). If you are planning a migration and want help defining scope and reconciliation, our [systems implementation and integration service](/services/systems-implementation-integration/) works through these steps with your team.

## Practical next actions

1. Ask the people who know the old system to explain every code, status and special value that will be mapped, and record the answers as definitions.
2. Decide explicitly how much history to migrate, where the rest will live, who owns it and when it can be disposed of, checking SARS and POPIA obligations.
3. Build and keep a cross-reference of old and new identifiers for every major record type.
4. Agree reconciliation totals in advance with finance, and run them on every trial migration, not only the final one.
5. Have someone outside the migration team sign off the final reconciliation and file it with the project records.

## Common questions

### Is it safe to migrate only opening balances?

It can be, provided the history remains accessible for disputes, analysis and SARS record-keeping, with an owner and a retention date. The risk comes from making that decision by default rather than deliberately.

### Why are matching record counts not enough?

Counts show that rows arrived, not that their values, codes and links are right. Totals such as debtors, stock value and open orders, plus sampled field checks, show whether the data still means the same thing.

### Who should own the meaning of old data during a migration?

A named data steward, usually the person who has worked with the old system longest, should define what each value means and approve how it is mapped. Their answers are worth writing down as definitions the business keeps.
