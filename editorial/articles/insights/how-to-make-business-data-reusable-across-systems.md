---
hub: insights
record_id: INS-242
slug: how-to-make-business-data-reusable-across-systems
title: How to Make Business Data Reusable Across Systems
description: The same customer, product or job is often captured several times in slightly different ways, so no system can safely reuse another's data. How to make business data reusable through shared identifiers, agreed definitions, owners and published formats.
lead: The same customer, product or job is often captured several times in slightly different ways, so no system can safely reuse another's data. How to make business data reusable through shared identifiers, agreed definitions, owners and published formats.
category: Data Management
published_date: 2026-12-21
updated_date: 2026-12-21
eyebrow: Data Management
sources:
  - Data Mesh Principles and Logical Architecture | https://martinfowler.com/articles/data-mesh-principles.html
  - The Government Data Quality Framework | https://www.gov.uk/government/publications/the-government-data-quality-framework/the-government-data-quality-framework
  - Learn about data governance with Microsoft Purview | https://learn.microsoft.com/en-us/purview/data-governance-overview
related:
  - How to Design Data Ownership Across Teams | /insights/how-to-design-data-ownership-across-teams/
  - When a Spreadsheet Should Become a Database | /insights/when-a-spreadsheet-should-become-a-database/
  - How to Choose Where Business Data Should Live | /insights/how-to-choose-where-business-data-should-live/
summary: The same customer, product or job is often captured several times in slightly different ways, so no system can safely reuse another's data. How to make business data reusable through shared identifiers, agreed definitions, owners and published formats.
layout: plain
---
In many growing businesses, each system holds its own version of the same things. The CRM has customers, the accounting package has debtors, the job system has clients and the delivery platform has addresses. They mostly refer to the same organisations, but with different names, different codes and different levels of completeness. When someone wants to connect two systems or build a report across them, the first job is always matching records by hand.

Reusable data is data that one system or team can take from another and use with confidence, without retyping, cleaning or second-guessing it. It does not happen by accident. It comes from a few deliberate practices.

## Why reuse fails

- **No shared identifier.** Each system numbers customers or products its own way, so records can only be matched by name, which breaks on spelling differences.
- **Different definitions.** "Active customer" means bought this year in sales, has an open account in finance and has a current contract in operations.
- **Unclear ownership.** Nobody is responsible for keeping the master version right, so every team maintains its own.
- **Inconsistent formats.** Phone numbers, addresses, dates and units are entered differently in each system.
- **Hidden quality.** Users of the data cannot tell how complete or current it is, so they do not trust it.

## Practice one: agree a system of record and a shared key

For each core type of data, decide which system holds the authoritative version and give every record a stable identifier that other systems store alongside their own. A customer number created in the accounting system, for example, can be carried into the CRM, the job system and the delivery platform. Matching then becomes exact rather than approximate.

## Practice two: define the terms that matter

Write short, agreed definitions for the terms used across teams: customer, active customer, order date, delivered, paid. Microsoft's overview of [data governance in Purview](https://learn.microsoft.com/en-us/purview/data-governance-overview) describes a business glossary as part of governance, and assigns data stewards responsibility for glossary, consistency and lineage. A smaller business does not need a catalogue tool to do this; a shared page of definitions that systems and reports follow is enough to start.

## Practice three: give data an owner who serves others

The data mesh ideas described in Zhamak Dehghani's article on [data mesh principles](https://martinfowler.com/articles/data-mesh-principles.html) were written for large organisations, but two of them apply to any business. The first is that responsibility for data should sit with the people closest to it, along the lines of the business's own structure. The second is that data provided to others should be treated as a product, with its consumers treated as customers. In practice, the team that creates customer data owns its quality and thinks about the needs of the other teams that use it, rather than only its own.

## Practice four: standardise formats at capture

Agree how common values are recorded: South African phone numbers in international format, addresses with a separate postal code field, dates in one format, product units consistent across systems. Enforce these at the point of capture with validation and drop-downs, because converting formats later is where errors creep in.

## Practice five: make quality visible

The UK Government's [Data Quality Framework](https://www.gov.uk/government/publications/the-government-data-quality-framework/the-government-data-quality-framework) includes uniqueness, meaning each entity has one record, and consistency, meaning values do not contradict each other within or across datasets. It also recommends assessing quality throughout the data lifecycle and communicating quality clearly to users. When teams can see how complete and current a dataset is, they are more willing to reuse it rather than build their own.

## Practice six: publish, do not copy by hand

Once the master version is reliable, make it available to other systems through integrations or scheduled exports in an agreed format, rather than through people copying values. Each copy made by hand is a new version that will drift.

## An illustration

Consider a hypothetical Pretoria security services company with a CRM for sales, an accounting package for billing and a scheduling system for guards and sites. Sites were named differently in each: "Main gate, Hatfield office park" in scheduling, "Hatfield OP" in billing. Invoices regularly missed sites or billed the wrong client. The company made the accounting system the record for clients and the scheduling system the record for sites, introduced a site code carried into all three systems, agreed definitions for active site and billable shift, and synchronised client and site lists automatically. Billing errors dropped sharply, and monthly invoicing no longer needed a day of matching.

## Start with one type of data

Trying to make all data reusable at once is overwhelming. Start with the data that causes the most re-keying or reconciliation, usually customers or products, and apply the six practices to it. Once one type is reusable, the approach becomes familiar and the next is easier.

Our articles on [deciding which system owns which data](/insights/how-to-decide-which-system-owns-which-data/) and [what a practical data dictionary looks like](/insights/what-a-practical-data-dictionary-looks-like/) cover two of the practices in more depth. Related reading is gathered under our [integration and disconnected systems topic](/topics/integration-and-disconnected-systems/), and our [systems implementation and integration service](/services/systems-implementation-integration/) helps businesses connect systems around shared data.

## Practical next actions

1. Choose the type of data that causes the most re-keying or matching between systems.
2. Agree its system of record and introduce a shared identifier carried into every other system.
3. Write short definitions for the terms teams use about that data and publish them.
4. Name an owner responsible for its quality and for the needs of other teams that use it.
5. Standardise formats at capture and replace manual copying with integrations or scheduled exports.

## Common questions

### Do we need a master data management system?

Not usually in a small or mid-sized business. Clear systems of record, shared identifiers, definitions and simple integrations achieve most of the benefit without a dedicated platform.

### What if two systems both need to create customers?

Choose one as the record and have the other create customers through it, or synchronise new records back to it immediately with the shared identifier, so duplicates are prevented rather than cleaned up later.

### How do we handle existing mismatched records?

Match them once, carefully, using names, registration numbers, VAT numbers and addresses, then add the shared identifier. After that, the identifier keeps them aligned.
