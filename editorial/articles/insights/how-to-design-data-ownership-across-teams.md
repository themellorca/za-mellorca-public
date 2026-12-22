---
hub: insights
record_id: INS-248
slug: how-to-design-data-ownership-across-teams
title: How to Design Data Ownership Across Teams
description: When every team edits the same customer, product and job data, nobody owns its quality. How to assign data ownership across teams by data type and field, separate owners from users, and handle the shared data that sits between departments.
lead: When every team edits the same customer, product and job data, nobody owns its quality. How to assign data ownership across teams by data type and field, separate owners from users, and handle the shared data that sits between departments.
category: Data Management
published_date: 2026-12-21
updated_date: 2026-12-21
eyebrow: Data Management
sources:
  - Data Mesh Principles and Logical Architecture | https://martinfowler.com/articles/data-mesh-principles.html
  - Learn about data governance with Microsoft Purview | https://learn.microsoft.com/en-us/purview/data-governance-overview
  - The Government Data Quality Framework | https://www.gov.uk/government/publications/the-government-data-quality-framework/the-government-data-quality-framework
related:
  - How to Make Business Data Reusable Across Systems | /insights/how-to-make-business-data-reusable-across-systems/
  - How to Design a Simple Business Database | /insights/how-to-design-a-simple-business-database/
  - How to Choose Where Business Data Should Live | /insights/how-to-choose-where-business-data-should-live/
summary: When every team edits the same customer, product and job data, nobody owns its quality. How to assign data ownership across teams by data type and field, separate owners from users, and handle the shared data that sits between departments.
layout: plain
---
Ask who owns customer data in a typical growing business and you will hear several answers. Sales says it is theirs because they create the customers. Finance says it is theirs because they manage accounts and credit. Operations says it is theirs because they hold delivery addresses and site contacts. Some will say it belongs to IT, because it sits in a system. In practice, this means nobody owns it, and its quality reflects that.

Data ownership is not about control or territory. It is about accountability: one named role responsible for making sure a particular piece of data is correct, complete and fit for everyone who uses it.

## Ownership belongs with the business, not IT

The UK Government's [Data Quality Framework](https://www.gov.uk/government/publications/the-government-data-quality-framework/the-government-data-quality-framework) lists committing to data quality as its first principle, which means establishing accountability, governance and continuous improvement. Accountability works best with the people who understand what the data means and how it is created.

Zhamak Dehghani's article on [data mesh principles](https://martinfowler.com/articles/data-mesh-principles.html) argues that responsibility for data should be distributed to the people closest to it, following the business's own organisational lines, rather than concentrated in a central technical team. It also proposes that data provided to others be treated as a product, with the teams that use it treated as customers. Those ideas were developed for large organisations, but the core is useful at any size: the team that creates the data should own its quality and should care about the needs of everyone who depends on it.

## Separate the roles

Microsoft's overview of [data governance in Purview](https://learn.microsoft.com/en-us/purview/data-governance-overview) describes distinct roles: a central data office that sets policies, data owners who register data, manage access and ensure quality standards, data stewards who look after quality, definitions, consistency and lineage, and data consumers who find and use trusted data. It calls the combination a federated approach, with central rules and local accountability.

In a smaller business, these collapse into three practical roles:

- **Data owner.** A manager accountable for a type of data: its definitions, quality standards, who may change it and how disputes are resolved.
- **Data steward.** The person who does the day-to-day work: checking quality, fixing errors, maintaining reference lists.
- **Data users.** Everyone who relies on the data, with a clear route to report problems.

The owner and steward may be the same person in a small team. What matters is that both jobs are done by someone named.

## Assign ownership by data type and field

Whole-record ownership often fails because different teams legitimately maintain different parts of the same record. A customer record, for example, might be divided like this:

- company name, registration and VAT number: finance, because they drive invoicing and compliance;
- contacts, segment and account manager: sales, because they manage the relationship;
- delivery addresses and site instructions: operations, because they fulfil the work;
- credit limit and payment terms: finance, because they carry the risk.

Record this in a simple ownership table listing each data type, its key fields, the owning team, the steward and the system of record. Then configure permissions so that only the owning team can change its fields, while others can view them and request changes.

## Handle shared and disputed data

Some data sits genuinely between teams: product descriptions used by sales and operations, job statuses updated by several departments, pricing set by management and applied by sales. For these, agree a single owner for the definition and rules, even if several teams update values. Define each status or category precisely and agree who may move a record from one state to the next.

Disputes will happen. Name a tie-breaker, usually a senior operations or finance manager, and agree that disputes are settled within a set time rather than left to fester in parallel spreadsheets.

## Make ownership operational

An ownership table that nobody uses changes nothing. Make ownership show up in daily work:

- route data quality issues to the owning team automatically or through a simple request form;
- give each owner a short monthly quality check for their data, such as missing fields or duplicates;
- include data responsibilities in role descriptions and onboarding;
- review the ownership table when teams or systems change.

## An illustration

Consider a hypothetical Pinetown packaging manufacturer where sales, finance and production all edited customer and product records in a shared ERP. Product specifications were changed by whoever noticed an issue, and production sometimes ran orders against outdated specifications. The company assigned product specifications to the technical manager, pricing to the commercial manager, and customer financial fields to finance, restricted edit rights accordingly, and created a change request form for everyone else. Specification errors on the production floor dropped markedly within a quarter, and arguments about whose figures were right became rare.

Our articles on [what happens when two systems both think they own the same data](/insights/what-happens-when-two-systems-both-think-they-own-the-same-data/) and [how CRM ownership should work](/insights/how-crm-ownership-should-work-roles-decisions-and-permissions/) look at related issues. More reading is under our [data, reporting and visibility topic](/topics/data-reporting-and-visibility/), and our [digital operations service](/services/digital-operations/) helps businesses put ownership into practice.

## Practical next actions

1. List your core data types, such as customers, products, suppliers, jobs and employees.
2. For each, identify the key fields and assign an owning team, a steward and a system of record.
3. Restrict edit permissions so only owning teams change their fields, with a request route for others.
4. Agree precise definitions for shared statuses and categories, and name a tie-breaker for disputes.
5. Give each owner a monthly quality check and review the ownership table when teams or systems change.

## Common questions

### Should IT own business data?

IT or a systems administrator should look after the platforms, access and backups, but the meaning and quality of the data should be owned by the business teams that create and use it.

### What if a team refuses to take ownership?

Ownership needs to be assigned by leadership, not volunteered. Explain the time involved, which is usually modest, and connect it to the problems the team already suffers from poor data.

### Does field-level ownership make the system harder to use?

Slightly, for people who used to edit everything. In return, errors drop and fewer people need to double-check data before using it, which usually saves more time than it costs.
