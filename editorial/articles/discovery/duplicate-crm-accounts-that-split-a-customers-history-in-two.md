---
hub: discovery
record_id: DISC-207
slug: duplicate-crm-accounts-that-split-a-customers-history-in-two
title: Duplicate CRM accounts that split a customer's history in two
description: Two salespeople create the same company twice, and each record holds half the story. Why duplicate accounts multiply as sales teams grow, and how to prevent and merge them without losing history.
lead: Two salespeople create the same company twice, and each record holds half the story. Why duplicate accounts multiply as sales teams grow, and how to prevent and merge them without losing history.
category: Sales Operations & CRM
published_date: 2026-12-18
updated_date: 2026-12-18
eyebrow: Sales Operations & CRM
problem_domain: Sales Operations & CRM
problem_owner: Sales operations or revenue operations lead
budget_owner: CRO or COO
sources:
  - Set up duplicate detection rules to keep your data clean - Power Platform | https://learn.microsoft.com/en-us/power-platform/admin/set-up-duplicate-detection-rules-keep-data-clean
  - Merge duplicate records - Power Apps | https://learn.microsoft.com/en-us/power-apps/user/merge-duplicate-records
  - Deduplicate records in HubSpot | https://knowledge.hubspot.com/records/deduplication-of-records
related:
  - Sales cannot see a customer's credit or service problems | /discovery/sales-cannot-see-a-customer-s-credit-or-service-problems/
  - Sales pipeline stages mean different things to different teams | /discovery/sales-pipeline-stages-mean-different-things-to-different-teams/
  - Salespeople update the CRM only before forecast meetings | /discovery/why-crm-updates-happen-only-before-forecast-meetings/
summary: Two salespeople create the same company twice, and each record holds half the story. Why duplicate accounts multiply as sales teams grow, and how to prevent and merge them without losing history.
layout: plain
---
A Johannesburg IT reseller doubles its sales team in a year. A new account executive meets the IT manager of a mining services firm at an event and creates a company record for her. He does not find the existing record, because it was created three years ago under the firm's trading name rather than its registered name. Over the next quarter he logs calls, sends a proposal and opens an opportunity. Meanwhile the original account manager, working on the old record, is negotiating a renewal with the same firm. The customer receives two different quotes in the same week.

## The problem in plain language

A duplicate account is two or more CRM records that represent the same customer. Each one gathers its own contacts, emails, calls, opportunities and notes. Anyone looking at one record sees only part of the relationship. Reports count the customer twice, ownership is unclear, and the history that should guide the next conversation is split. Duplicates arise for ordinary reasons: different spellings, trading names versus registered names, imports from events or marketing lists, and salespeople creating a new record rather than searching for an existing one.

## What the buyer is actually trying to solve

The sales operations lead wants one record per customer, with a single owner and complete history. That breaks into three practical questions. How do we stop new duplicates being created? How do we find the ones we already have? And how do we merge them without losing activities, opportunities or ownership information? People search for "CRM duplicate accounts", "merge duplicate companies" or "duplicate detection rules", often after a customer has complained about conflicting contact.

## Evidence and system mechanism

### Duplicate detection depends on rules you configure

CRM platforms provide duplicate detection, but it is only as good as its matching rules. Microsoft's documentation on [setting up duplicate detection rules](https://learn.microsoft.com/en-us/power-platform/admin/set-up-duplicate-detection-rules-keep-data-clean) for Dynamics 365 and other Power Platform apps notes that default rules exist for accounts and contacts, while other record types need new rules. Rules compare chosen fields using criteria such as exact match or same first characters, can ignore blank values, and are limited in number per record type. Microsoft recommends basing rules on a field with unique values, such as email. A company entered under a different name and with no shared unique field will pass the check.

### Some platforms match on a key field and skip certain routes

HubSpot's article on [deduplication of records](https://knowledge.hubspot.com/records/deduplication-of-records) explains that contacts are matched on email address and companies on the primary company domain. Manual creation of a company with an existing domain triggers an alert, but companies created through the API are not deduplicated by domain. The protection therefore depends on whether records carry a domain and how they enter the system.

### Merging keeps one record, with limits

Microsoft's guidance on [merging duplicate records](https://learn.microsoft.com/en-us/power-apps/user/merge-duplicate-records) shows that the user selects a primary row and chooses which column values to keep, and that related or child rows are also merged. It also lists limits: only two records at a time, only account, contact and lead tables, certain fields such as owner and parent account not offered in the merge dialog, and document libraries not merged. A merge done without checking these details can still lose information or assign the wrong owner.

## Why this becomes urgent

Sales team growth is the common trigger. More people create records, often without knowing the history, and newer staff are less likely to search thoroughly. Territory changes, a CRM migration, a large event list import or a partner channel that registers its own leads can each produce a wave of duplicates. The problem becomes visible when two salespeople approach the same customer, when commission or ownership is disputed, or when management reports show more customers than finance has on its books.

## Economic consequence

Customers who receive conflicting contact from the same supplier question its competence. Sales time is wasted rediscovering history that already exists on another record. Forecasts and pipeline reports double-count or miss opportunities. Disputes over account ownership and commission take management time. Marketing sends duplicate messages and may breach consent preferences recorded on only one of the records. Service and finance teams, if they look at CRM data, see incomplete pictures of the relationship.

## Root cause

- **Weak matching keys.** Company records lack a consistent unique field such as a registration number or web domain.
- **Default rules left unchanged.** Duplicate detection runs on name only, or is switched off for imports.
- **Open record creation.** Anyone can create a company without searching or approval.
- **Imports and integrations bypass checks.** Lists and API connections create records outside the user interface where alerts appear.
- **No regular clean-up.** Existing duplicates are not reviewed or merged, so the problem compounds.

## What good looks like

Each company record carries a reliable unique key, such as company registration number or primary web domain, and naming conventions cover trading versus registered names. Duplicate detection rules use those keys, apply to manual entry, imports and integrations, and are reviewed when new channels are added. Creating a new company requires a search first, and in larger teams new companies go to sales operations for a quick check. A scheduled job identifies likely duplicates, and a named person merges them using a documented checklist that confirms owner, parent account and related records. Ownership rules say which salesperson keeps the account after a merge.

This sits next to [the same customer appearing as several people across systems](/discovery/why-the-same-customer-looks-like-several-people-across-analytics-and-business-systems/), [account hierarchies that miss real relationships](/discovery/why-crm-account-hierarchies-miss-how-customers-are-really-connected/) and [contact roles that go stale after the deal](/discovery/nobody-keeps-customer-contact-roles-current-after-the-deal/). Here the focus is on duplicates created inside the CRM by the sales team itself.

## Diagnostic questions

- How many company records in your CRM share a web domain or registration number with another record?
- Which fields do your duplicate detection rules check, and do they run for imports and integrations?
- Who can create a new company record, and must they search first?
- Has any customer received conflicting contact or quotes from two of your salespeople this year?
- Is there a documented process for merging records, including ownership decisions?

## Practical next actions

1. Choose a unique key for company records, such as web domain or registration number, and make it required for new companies.
2. Run a one-off report of records sharing that key or similar names, and estimate the size of the duplicate problem.
3. Update duplicate detection rules to use the unique key and confirm they apply to imports and integrations.
4. Write a short merge checklist covering primary record choice, owner, parent account, open opportunities and attached documents.
5. Assign a named person to merge duplicates weekly until the backlog is cleared.
6. Agree and publish the ownership rule for merged accounts before the first merges, to avoid disputes.

## Where Mellorca fits

Mellorca helps sales operations teams review CRM data quality, set matching rules and design record creation and merge processes that hold up as the team grows. This often starts with a [digital systems audit](/services/digital-systems-audit/) of how records enter the CRM.

## Method note

This article uses Microsoft and HubSpot documentation to explain how duplicate detection and merging work in common CRM platforms. Other platforms differ in detail. Duplicate estimates should come from your own data. The opening example is illustrative.
