---
hub: discovery
record_id: DISC-222
slug: product-usage-signals-never-reach-account-teams
title: Account managers cannot see how their customers actually use the product
description: Usage data sits with the product team while renewals and expansion are decided in the CRM. How to choose a few signals and put them where account managers work.
lead: Usage data sits with the product team while renewals and expansion are decided in the CRM. How to choose a few signals and put them where account managers work.
category: Sales Operations & CRM
published_date: 2026-12-20
updated_date: 2026-12-20
eyebrow: Sales Operations & CRM
problem_domain: Sales Operations & CRM
problem_owner: Sales operations or revenue operations lead, with the product owner
budget_owner: Chief revenue officer or COO
sources:
  - Track activation and product usage in the customer success workspace | https://knowledge.hubspot.com/account-management/track-activation-and-product-usage-in-the-customer-success-workspace
  - Reverse ETL - Twilio | https://www.twilio.com/docs/segment/connections/reverse-etl
related:
  - Sales cannot see a customer's credit or service problems | /discovery/sales-cannot-see-a-customer-s-credit-or-service-problems/
  - Sales activity metrics that reward volume instead of deal progress | /discovery/sales-activity-metrics-that-reward-volume-instead-of-deal-progress/
  - Sales tasks are created but not prioritised by commercial importance | /discovery/sales-tasks-created-but-not-ranked-by-commercial-importance/
summary: Usage data sits with the product team while renewals and expansion are decided in the CRM. How to choose a few signals and put them where account managers work.
layout: plain
---
An account manager at a software company in Cape Town prepares for a renewal meeting with a logistics customer. The CRM shows the contract value, the renewal date, the contact names and the notes from last year's meeting. It does not show that the customer's users stopped logging in to the route-planning module three months ago, or that a new depot started using the mobile app heavily last month. The product team knows both facts; they sit in the product's analytics database. The account manager walks into the meeting without them, offers a standard renewal, and learns about the abandoned module only when the customer asks to remove it from the contract.

Product usage data is one of the clearest signals a business has about which customers are at risk and which are ready to buy more. In many growing businesses it never reaches the people who manage the accounts.

## The problem in plain language

Usage signals are things customers do in the product or service: logging in, using a feature, adding users, reaching a limit, stopping activity. They are collected by the product or by operational systems, usually for engineering or analytics purposes. Account teams work in the CRM. Unless someone builds a route between the two, account managers make decisions about renewals, expansion and risk without knowing how the customer actually uses what they bought.

The symptom is surprise. Customers cancel without warning, expansion conversations start late, and account managers ask the product team for usage reports by email before important meetings, which arrive late or not at all.

## What sales and account leaders are actually trying to solve

Sales operations and revenue leaders describe this as "we find out about churn too late" or "we do not know which customers to call". What they need is a small number of meaningful usage signals, defined in business terms, visible on the account record in the CRM, and able to prompt action when they change.

## How usage data can reach the CRM

There are two common routes, and both are documented by the vendors who provide them.

The first is to send usage events straight into the CRM. HubSpot's guide to [tracking activation and product usage in the customer success workspace](https://knowledge.hubspot.com/account-management/track-activation-and-product-usage-in-the-customer-success-workspace) separates two kinds of event: activation, a one-time event showing a customer has started using a product or feature, and usage, an ongoing event that tracks how often a customer engages with it. The data then appears on a card in the workspace that account teams already use. The same page notes a limit of ten activation and usage events per account, which is a useful constraint: it forces the business to choose the signals that matter.

The second route suits businesses whose usage data already lands in a data warehouse. Twilio Segment's documentation on [Reverse ETL](https://www.twilio.com/docs/segment/connections/reverse-etl) describes extracting data from the warehouse using a query you provide and syncing it to third-party destinations, including CRM and marketing tools. In practice, an analyst defines a usage measure once in the warehouse, such as active users in the last thirty days per account, and a scheduled sync writes it to a field on the CRM account.

Either route works. The choice depends on where the usage data lives today and who will maintain the definitions.

## Why this becomes urgent

Sales team growth is the common trigger. A founder or a small team can keep usage in their heads, or ask the product lead directly. Once there are several account managers, each handling dozens of accounts, informal knowledge stops reaching the people who need it. Other triggers include a move to subscription or usage-based pricing, a rise in unexpected cancellations, and the creation of a customer success role whose job depends on knowing how customers use the product. The cost of starting renewal conversations without this context is described in [why sales teams start customer renewal conversations too late](/discovery/why-sales-teams-start-customer-renewal-conversations-too-late/).

## The economic consequence

The cost shows up in revenue. Customers who stop using a product are likely candidates to cancel or reduce their contract, and without a usage signal the account team learns about it too late to help. Customers whose usage is growing are candidates for expansion, and without a signal those conversations are delayed or missed. There is also a labour cost: account managers and analysts spend time requesting, compiling and reformatting usage reports by hand before meetings. And forecasts are less reliable, because renewal risk is judged on relationship feel rather than evidence.

## The root cause

The root cause is that usage data was designed for the product team's needs and nobody owns translating it into account-level signals. Product analytics count events per user or per session; account teams think in customers and contracts. Turning one into the other requires decisions: which events matter, how to roll users up to an account, what counts as "healthy". Without an owner for those decisions, raw data either stays in the warehouse or arrives in the CRM as noise that account managers ignore. Account matching is a further obstacle: if the product identifies customers differently from the CRM, usage cannot be attached to the right account, a problem discussed in [why sales, operations and service need different views of the same customer](/insights/one-customer-record-three-teams-three-useful-views/).

## A practical intervention

Choose a few signals. Agree three to five usage signals with sales and product leaders: for example, active users against licensed users, use of the most valuable feature, a sharp fall in activity, and reaching a plan limit. Write each definition down in plain language.

Match product accounts to CRM accounts. Agree one identifier that both systems share, and fix the mismatches before syncing anything.

Choose the route. If the CRM supports usage events directly and the volume is modest, send events there. If usage data already sits in a warehouse, define the measures there and sync them to account fields on a schedule.

Put signals where account managers work. Show them on the account record and in the views account managers use daily, not in a separate dashboard.

Turn changes into actions. Create a task or alert when a signal crosses a threshold, such as activity falling by half over a month, with a named owner and a suggested next step. Review after a quarter which signals predicted outcomes and drop the ones that did not.

## Diagnostic questions

- Could an account manager see, in the CRM today, how many of a customer's licensed users were active last month?
- Do product and sales use the same identifier for each customer account?
- Who decides what "healthy usage" means for your product?
- How many of last year's cancellations showed falling usage beforehand?
- How long does it take to get a usage report for an account before a renewal meeting?

## What good looks like

Every account record shows a small set of agreed usage signals, refreshed automatically. Account managers see a falling signal weeks before renewal and act on it. Expansion conversations start when usage grows, not when the contract date arrives. Product and sales share one definition of a healthy customer, and the signals are reviewed periodically to keep only those that predict outcomes.

## Where Mellorca fits

Mellorca helps businesses define meaningful usage signals, match product and CRM accounts, and build the sync and alerts that put those signals in front of account teams, through [systems implementation and integration](/services/systems-implementation-integration/). Related reading is collected under our [sales and customer operations](/topics/sales-and-customer-operations/) topic.

## Practical next actions

1. Meet sales and product leaders to agree three to five usage signals and write down each definition.
2. Check how product accounts and CRM accounts are identified and fix mismatches for your top customers.
3. Decide whether to send usage events to the CRM directly or sync measures from your data warehouse.
4. Add the agreed signals to the CRM account record for a pilot group of account managers.
5. Create one alert for a sharp fall in usage, with a named owner and a suggested next step.
6. After one quarter, compare signals with renewal outcomes and keep only those that predicted them.

## Common questions

### How many usage signals should account managers see?

Start with three to five. Too many signals become noise that account managers ignore, while a short list tied to clear actions gets used.

### Do we need a data warehouse to do this?

No. Some CRMs can receive usage events directly from the product. A warehouse helps when usage data comes from several sources or when measures need more complex calculation.

### What if usage data cannot be matched to the right customer?

Fix the identifier first, because mismatched usage misleads account managers. Agree one shared customer identifier between the product and the CRM, and correct the largest accounts by hand before automating.

*Method note: this article uses one CRM vendor's and one data platform vendor's documentation to illustrate two common routes for usage data. Other tools offer similar features. No churn or revenue figures are claimed.*
