---
hub: discovery
record_id: DISC-041
slug: strategic-sourcing-and-routine-buying-run-through-the-same-process
title: When procurement treats strategic sourcing and routine buying the same
description: Buyers chase quotes for cleaning stock while critical single-source contracts renew unreviewed. How to classify spend, pick strategic categories and lighten routine buying.
lead: Buyers chase quotes for cleaning stock while critical single-source contracts renew unreviewed. How to classify spend, pick strategic categories and lighten routine buying.
category: Procurement & Supplier Operations
published_date: 2026-12-22
updated_date: 2026-12-22
eyebrow: Procurement & Supplier Operations
problem_domain: Procurement & Supplier Operations
problem_owner: Procurement manager or financial manager
budget_owner: CFO or COO
sources:
  - https://archive.treasury.gov.za/espf/LinkedDocuments/S1%281.1.3%29%20SPF%20GPG%20-%20Prioritisation.pdf | https://archive.treasury.gov.za/espf/LinkedDocuments/S1%281.1.3%29%20SPF%20GPG%20-%20Prioritisation.pdf
  - Set up a procurement category hierarchy - Supply Chain Management - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/tasks/set-up-procurement-category-hierarchy
  - Procurement catalogs overview - Supply Chain Management - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/procurement-catalogs
related:
  - Supplier performance problems never reach the buyer placing the order | /discovery/supplier-performance-records-never-reach-the-buyer-at-order-time/
  - Catalogue purchases follow rules while everything else is bought ad hoc | /discovery/catalogue-and-free-text-purchases-follow-different-approval-rules/
  - Suppliers start work before onboarding checks are finished | /discovery/suppliers-start-work-before-onboarding-checks-are-finished/
summary: Buyers chase quotes for cleaning stock while critical single-source contracts renew unreviewed. How to classify spend, pick strategic categories and lighten routine buying.
layout: plain
---
A packaging manufacturer in KwaZulu-Natal has grown from one plant to three in four years. Its two buyers handle everything that comes through the purchasing inbox: a request for cleaning materials, a quote for a new forklift battery, a reorder of the specialised film that every production line depends on, and a renewal of the logistics contract that moves finished goods to customers in Gauteng. Each request gets the same treatment. The buyer collects quotes, picks the cheapest compliant one and raises an order. The film supplier, the only approved source for that grade in the country, has raised prices twice this year. Nobody has looked at whether a second source exists, because the buyers spend their week chasing three quotes for mop heads.

Nothing in this picture is unusual. The buyers are busy and diligent. The problem is that the business has no way to tell which of its purchases deserve strategic attention and which should flow through with as little effort as possible.

## The problem in plain language

Every business buys two very different kinds of thing. Some purchases are routine: low value, many suppliers to choose from, little harm if one supplier lets you down. Others are strategic: high spend, a big effect on product cost or service quality, or a supply market with few alternatives. Routine buying should be fast, cheap to process and largely self-service. Strategic buying needs planning, market research, negotiation and a relationship with the supplier.

When procurement cannot tell the two apart, both are handled the same way. Routine requests get more effort than they need, and strategic categories get less. The symptoms are buyers who are always busy but never ahead, price increases on critical inputs that are simply accepted, contracts that renew without review, and a finance team that cannot say where most of the money actually goes.

## What procurement leaders are actually trying to solve

Procurement and finance leads describe this as "we treat every purchase the same" or "we never have time for the big contracts". What they want is a simple way to sort spend into categories, decide which categories deserve a sourcing plan, and route everything else through a lighter process so buyers have time for the work that matters.

## How a spend classification makes the difference visible

The first step is a category structure. Business software that supports purchasing usually asks for one. Microsoft's guide to [setting up a procurement category hierarchy](https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/tasks/set-up-procurement-category-hierarchy) in Dynamics 365 Supply Chain Management describes creating category nodes and associating products with them, and its companion article on [procurement catalogs](https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/procurement-catalogs) explains that the hierarchy classifies items and transactions for reporting and analysis, so that categories, products and vendors can be managed strategically from one place. Without that classification, spend is just a list of invoices by supplier, and nobody can see that five departments are buying the same service from four different providers.

The second step is deciding which categories come first. South Africa's National Treasury publishes good practice guides alongside its Strategic Procurement Framework for the public sector. Its [guide to commodity prioritisation](https://archive.treasury.gov.za/espf/LinkedDocuments/S1%281.1.3%29%20SPF%20GPG%20-%20Prioritisation.pdf) treats prioritisation as one of the first steps in understanding an organisation's spending profile. It says prioritisation can be based on the relative importance of purchase categories, the complexity of the supply market and how common a spend area is across the organisation, and it lists criteria such as the size of the savings opportunity, ease of implementation and the difficulty of the commodity. The output is a plan that schedules sourcing work in waves over three to five years. The guide is written for government, but the logic transfers directly to a private business: classify spend, score the categories, and decide which ones get attention first.

## Why this becomes urgent

Spend growth is the usual trigger. When a business is small, the owner or financial manager knows the big suppliers personally and negotiates with them directly. As spend grows across more sites, products and departments, that informal knowledge stops covering everything. Other triggers include a sharp price increase from a key supplier, a supply interruption that exposes how dependent the business is on one source, a new financial director asking where the money goes, and the move to a new ERP system that forces the question of how purchases should be categorised.

## The economic consequence

The largest cost is missed value in strategic categories. Contracts that renew automatically, single-source inputs that are never challenged and fragmented spend that could have been consolidated all cost money year after year. There is also a labour cost on the routine side: experienced buyers spend hours on small purchases that could be handled through a catalogue, a purchasing card or a pre-approved supplier list. And there is risk: a critical input with only one supplier is a continuity exposure, and if nobody has classified it as critical, nobody is preparing for the day that supplier fails.

## The root cause

The root cause is usually missing data rather than missing skill. Spend is recorded by supplier and general ledger account, not by what was bought, so nobody can see total spend per category. Purchase requests arrive through one channel and are processed in one way, so the process itself does not separate routine from strategic. And procurement is measured on throughput or on savings per order, which rewards working through the queue rather than stepping back to plan a category. A secondary cause is that departments buy for themselves, a pattern described in [why departments buy overlapping software for the same capability](/discovery/departments-buy-overlapping-software-for-the-same-capability/), which scatters strategic spend across many small orders that look routine on their own.

## A practical intervention

Build a first spend view. Export twelve months of supplier payments and purchase orders. Group them into fifteen to thirty categories that make sense to the business, such as raw materials by type, logistics, facilities, IT, professional services and consumables. Accept that the first pass will be rough.

Score each category. For each one, note the annual spend, how much it affects product cost or customer service, and how many credible suppliers exist. A simple high or low on value and on supply risk is enough to start. High value and high risk categories are strategic. Low value and low risk categories are routine.

Write a short plan for the strategic few. Pick two or three categories for the first wave. For each, record the current suppliers, contract terms, renewal dates and an objective, such as finding a second source or consolidating spend with fewer providers.

Simplify the routine many. Move routine categories to catalogues, framework agreements or purchasing cards with clear limits, so requests flow without a buyer touching each one. The guidance on [reducing unnecessary approvals](/insights/how-to-reduce-unnecessary-approvals/) helps decide where checks can safely be removed.

Make the category part of every purchase. Require a category on each request and order from now on, so the spend view stays current without another export exercise.

## Diagnostic questions

- Can you name your five largest spend categories and their annual value without running a special report?
- Which of your inputs has only one realistic supplier, and when was that last reviewed?
- How much of your buyers' time goes on orders under a few thousand rand?
- Which contracts renewed last year without anyone reviewing price or terms?
- Does every purchase order carry a spend category, or only a supplier and an account code?

## What good looks like

Spend is classified by category, and the classification is maintained on every new order. A short list of strategic categories each has an owner, a plan and a review date. Routine purchases move through catalogues and pre-approved suppliers with minimal buyer effort. Buyers spend most of their time on the categories that drive cost and risk, and management can see where the money goes.

## Where Mellorca fits

Mellorca helps businesses build a first spend view from their existing finance and purchasing data, design a category structure that the ERP can carry, and set up lighter routes for routine buying, through [digital operations improvement](/services/digital-operations-improvement/). Related reading sits under our [finance and revenue operations](/topics/finance-and-revenue-operations/) topic.

## Practical next actions

1. Export twelve months of purchase orders and supplier payments and group them into a first set of spend categories.
2. Mark each category high or low on annual value and on supply risk, and list the strategic ones.
3. Choose two or three strategic categories and write a one-page sourcing plan for each, with an owner and a date.
4. Move one routine category to a catalogue, framework agreement or purchasing card with clear limits.
5. Make the spend category a required field on every new purchase request and order.
6. Review the category scores every six months and adjust the plan as spend and supply markets change.

## Common questions

### How many spend categories should a mid-sized business start with?

Fifteen to thirty is usually enough for a first pass. The aim is to see where the money goes and which areas are strategic, not to build a perfect taxonomy on day one.

### Does routine buying still need controls?

Yes, but lighter ones. Limits, pre-approved suppliers and regular spot checks usually give enough control without a buyer handling every small order.

### Who should own a strategic category?

A named person who understands both the business need and the supply market, usually a senior buyer working with the department that uses the goods or services. Ownership means keeping the plan current and leading supplier reviews.

*Method note: the scenario in this article is illustrative and not drawn from a specific client. The prioritisation criteria come from National Treasury guidance written for the public sector and are applied here by analogy; the category set-up steps come from one ERP vendor's documentation, and other systems offer similar features. No savings figures are claimed.*
