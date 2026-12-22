---
hub: insights
record_id: INS-273
slug: what-a-single-source-of-truth-can-and-cannot-solve
title: What a Single Source of Truth Can—and Cannot—Solve
description: An agreed authoritative record removes duplicate entry and conflicting figures, but it will not fix unclear definitions, poor processes or missing ownership. Here is where the line falls.
lead: An agreed authoritative record removes duplicate entry and conflicting figures, but it will not fix unclear definitions, poor processes or missing ownership. Here is where the line falls.
category: Data Management
published_date: 2026-12-22
updated_date: 2026-12-22
eyebrow: Data Management
sources:
  - Master Data Management in Microsoft Purview | https://learn.microsoft.com/en-us/purview/data-governance-master-data-management
  - Implementing a data quality action plan | https://www.gov.uk/government/publications/implementing-a-data-quality-action-plan/data-quality-action-plan-implementation-guide
related:
  - How to Make Business Data Reusable Across Systems | /insights/how-to-make-business-data-reusable-across-systems/
  - How to Choose Where Business Data Should Live | /insights/how-to-choose-where-business-data-should-live/
  - Why Data Governance Does Not Have to Become Bureaucracy | /insights/why-data-governance-does-not-have-to-become-bureaucracy/
summary: An agreed authoritative record removes duplicate entry and conflicting figures, but it will not fix unclear definitions, poor processes or missing ownership. Here is where the line falls.
layout: plain
---
"We need a single source of truth" has become one of the most common phrases in systems conversations. It usually arrives after a painful meeting where sales, finance and operations each brought a different customer count, or after a customer received an invoice at an address they changed six months ago. The phrase captures a real need. It also carries an expectation that one authoritative place for data will make a whole class of problems disappear.

Some of those problems it will genuinely solve. Others it will leave untouched, and a few it can make worse if the project is sold as a cure-all. Knowing the difference before you start saves money and disappointment.

## What the phrase actually means

A single source of truth is an agreement that, for each important fact, one place holds the authoritative version and every other system or report takes its value from there. It does not have to be one system for everything. In most small and mid-sized businesses it ends up as a small set of systems, each authoritative for certain facts: the accounting system for invoices and payments, the CRM for customer contacts and opportunities, the operations platform for jobs and stock.

Microsoft's documentation on [master data management](https://learn.microsoft.com/en-us/purview/data-governance-master-data-management) describes the larger-scale version of the same idea: creating a deduplicated set of master records, a golden standard against which other data can be checked to confirm it is trustworthy. The principle scales down. Even a twenty-person business benefits from knowing which record wins when two disagree. Our article on [what a system of record is](/insights/what-a-system-of-record-is-and-why-it-matters/) covers the basic concept.

## What a single source of truth can solve

### Repeated data entry

When a fact has one home and other systems read from it, people stop typing the same customer details into three applications. That removes effort and the transcription errors that come with it.

### Conflicting versions of the same record

If the billing address lives in one place, the CRM, the invoice and the delivery note cannot disagree, because they all show the same value. Changes made once take effect everywhere.

### Arguments about whose copy is right

Much of the friction in reporting meetings is not about the analysis but about whose spreadsheet to believe. An agreed authoritative source ends that particular argument, because the answer has been decided in advance.

### Faster, safer integration and automation

Automations and integrations need to know where to read and where to write. A clear source for each fact makes them simpler to design and less likely to overwrite good data with stale copies.

## What it cannot solve on its own

### Different definitions of the same word

If sales counts a customer as anyone who has signed a quote, and finance counts only those who have paid an invoice, putting both in one database does not create agreement. You will simply have one database that produces two different numbers depending on the filter. Definitions must be agreed and written down first. Our piece on [what a practical data dictionary looks like](/insights/what-a-practical-data-dictionary-looks-like/) shows how.

### Poor data at the point of capture

A central record holds whatever people put into it. If the process allows staff to skip fields, guess at values or create duplicates, the single source becomes a single source of errors. The UK government's [data quality action plan guide](https://www.gov.uk/government/publications/implementing-a-data-quality-action-plan/data-quality-action-plan-implementation-guide) stresses finding the root cause of each issue and improving quality as early in the data life cycle as possible, because cleaning bad data only pays off if the cause is fixed.

### Processes that work around the system

If the real work happens in WhatsApp groups and side spreadsheets because the official system is too slow or awkward, consolidating the official data will not capture what is actually going on. Our article on [why the official process is often not the real process](/insights/why-the-official-process-is-often-not-the-real-process/) explains why this gap appears and how to find it.

### Missing ownership

Someone has to decide who may change a record, resolve disputes and approve new fields. Without an owner, the authoritative source drifts as different teams add their own variations. A technical consolidation without ownership tends to fragment again within a year or two.

### Judgement and interpretation

Agreed data tells you what happened. It does not tell you what to do about it. Two managers looking at the same accurate figures can still reasonably disagree on the response.

## Where it can make things worse

A single source of truth project can backfire when it is treated as a reason to force every team into one tool regardless of fit. Teams that lose the features they need build side systems, and the business ends up with the old fragmentation plus an expensive central platform. It can also create a single point of failure if the authoritative system has no tested backup or offline fallback. For South African businesses dealing with load-shedding and connectivity interruptions, that risk is practical, not theoretical.

The better aim is narrower: one authoritative home per important fact, with agreed definitions, clear owners and reliable ways for other systems to read from it. That can be achieved with the systems you already have, connected properly, rather than a single platform replacing everything.

## A hypothetical example

Consider a hypothetical Cape Town office supplies distributor with customer records in its accounting package, its e-commerce platform and a sales spreadsheet. It decided the accounting package would own legal names, billing addresses and credit terms, the e-commerce platform would own delivery addresses and online contacts, and the spreadsheet would be retired in favour of a simple CRM that read both. Before building any integration, it agreed what "active customer" meant: an account with an invoice in the past twelve months. Duplicate entry dropped sharply. Disagreements about customer numbers stopped. Late deliveries, however, did not improve, because those were caused by a picking process in the warehouse that no data project would have touched.

For more on how systems should share data, see our [integration and disconnected systems](/topics/integration-and-disconnected-systems/) topic page. If you are deciding which systems should own which facts, our [digital systems architecture and roadmap](/services/digital-systems-architecture-roadmap/) service helps map this out.

## Practical next actions

1. List the ten facts your business disputes or re-captures most often, such as customer name, billing address, price, stock level or job status.
2. For each fact, name the one system that should be authoritative and the person who owns it.
3. Write a one-line definition for each disputed term before you consolidate any data.
4. Find where bad values enter each authoritative source and fix the capture step, not just the record.
5. Check that every authoritative system has a backup and a plan for working during an outage.
6. Separately list problems that are about process or judgement, so they are not wrongly assigned to the data project.

## Common questions

### Does a single source of truth mean we need one system for everything?

No. It means each important fact has one authoritative home. Several systems can each be the source for different facts, as long as everyone knows which one wins for each.

### How do we know which system should be the source for a fact?

Usually it is the system where the fact is first created or where the team responsible for it works. The owner of that fact should agree the choice and approve changes to it.

### Will it fix our reporting disagreements?

It will remove disagreements caused by different copies of the data. Disagreements caused by different definitions or calculation rules need to be settled separately by agreeing what each measure means.
