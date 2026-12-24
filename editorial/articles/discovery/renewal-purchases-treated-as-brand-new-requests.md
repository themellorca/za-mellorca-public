---
hub: discovery
record_id: DISC-039
slug: renewal-purchases-treated-as-brand-new-requests
title: Renewal purchases handled as if they were brand-new requests
description: The security contract, the cleaning service and the software licences renew every year, yet each renewal starts from a blank request. How to run renewals as reviews of an existing agreement.
lead: The security contract, the cleaning service and the software licences renew every year, yet each renewal starts from a blank request. How to run renewals as reviews of an existing agreement.
category: Procurement & Supplier Operations
published_date: 2026-12-24
updated_date: 2026-12-24
eyebrow: Procurement & Supplier Operations
problem_domain: Procurement & Supplier Operations
problem_owner: Procurement lead or financial manager
budget_owner: CFO or COO
sources:
  - Purchase agreements - Supply Chain Management - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/purchase-agreements
  - Purchasing policies overview - Supply Chain Management - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/purchase-policies
related:
  - Why procurement requests disappear into email and chat | /discovery/why-procurement-requests-disappear-into-email/
  - Every department uses its own purchase request form | /discovery/every-department-uses-a-different-purchase-request-form/
  - Staff don't know where to submit a purchase request: building one front door | /discovery/staff-do-not-know-where-to-submit-a-purchase-request/
summary: The security contract, the cleaning service and the software licences renew every year, yet each renewal starts from a blank request. How to run renewals as reviews of an existing agreement.
layout: plain
---
Every November, the office manager of an engineering consultancy in Pretoria raises a purchase request for the following year's access control and guarding contract. She fills in a blank form, attaches the supplier's new quote, and sends it for approval. The financial manager approves it because the service is essential. Nobody looks at last year's request, the incidents logged against the supplier, the price increase over three years, or whether the number of guard posts still matches the building since half the staff moved to hybrid work. The same thing happens for cleaning, plant hire, software licences and the coffee machine lease.

The renewal is processed as a brand-new purchase with none of the knowledge the business has built up about the supplier.

## The problem in plain language

Recurring purchases such as service contracts, subscriptions and leases come up for renewal, and each renewal enters the purchasing process as if it were new. The request does not reference the existing agreement, its price history, usage or performance. Approvers see a quote and a deadline, not a decision about whether to continue, change or replace the arrangement.

Two opposite failures follow. Either renewals get a full new-purchase treatment, with fresh quotes and paperwork, every year even when nothing has changed; or, more often, they are approved quickly because the service is needed, without any of the review a renewal should get.

## What procurement and finance leaders are actually trying to solve

Leaders search for "how to manage contract renewals", "renewal approval process" or "how do we stop renewals going through on autopilot". What they want is a renewal route that starts from the existing agreement, shows what has happened under it, and asks a specific set of questions: is the service still needed, at what volume, at what price, and from this supplier or another.

## How purchasing systems model ongoing agreements

Purchasing systems distinguish between a single order and an ongoing agreement. Microsoft's documentation on [purchase agreements](https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/purchase-agreements) in Dynamics 365 describes an agreement as a contract that commits the organisation to buy a quantity or amount through multiple purchase orders over time, in exchange for agreed prices and discounts. Each agreement has a validity period, and commitments can be expressed as a product quantity, a product value, a value within a procurement category, or an overall value. The system tracks fulfilment against each commitment, can name a primary and secondary responsible worker, and stores a version history each time the agreement is confirmed, so earlier versions can be reviewed and shared with the supplier.

The vendor's article on [purchasing policies](https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/purchase-policies) adds two related controls: a requisition rule that flags when a request for quotation is required, and a reapproval rule that defines which changes to an approved purchase order require it to be approved again.

Together these show what a renewal needs from a system: a record of the agreement, its dates, its commitments and what was actually used, a named owner, earlier versions to compare against, and a rule for when a fresh quote is required. A blank request form has none of these.

## Why this becomes urgent

Audit pressure is a common trigger, often in the form of findings that recurring contracts were renewed without competitive quotes, without review of performance, or after expiry. Other triggers include sharp annual increases from service providers, changes in how the business operates, such as hybrid work or a site closure, that make existing volumes wrong, and a cost-reduction drive that starts by asking what the business is renewing each year. For software in particular, the related problem of [contract renewals that surprise finance and operations](/discovery/why-contract-renewals-surprise-finance-and-operations/) often appears at the same time.

## The economic consequence

The main cost is paying for arrangements that no longer fit. Volumes set years ago are renewed unchanged, price increases compound because nobody compares them with the original agreement, and underperforming suppliers keep the work because their performance is not on the renewal form. There is also wasted effort on the other side: where renewals are treated as new purchases, staff collect quotes for services that are working well and are unlikely to change, while the renewals that do deserve a market test get the same light treatment as the rest. And there is risk: renewals raised at the last minute leave no time to negotiate or switch.

## The root cause

The root cause is that recurring arrangements are not recorded as agreements in the purchasing system. They live in signed documents in a filing cabinet or shared drive, and the purchasing process only sees individual orders. When the renewal comes, there is nothing to attach the request to, so it starts from scratch.

A second cause is ownership. Without a named owner for each recurring agreement, nobody collects usage, incidents and price history during the year, so there is nothing to bring to the renewal. A third is timing: renewals are raised when the supplier sends the quote, not on a schedule set by the business.

## A practical intervention

Build an agreements list. Record every recurring supplier arrangement, including services, subscriptions, leases and maintenance contracts, with its supplier, value, start and end dates, notice period and owner.

Load agreements into the system where possible. If your purchasing system supports agreements or blanket orders, record the commitments there so orders are linked and usage is tracked.

Create a renewal route. Make renewals a distinct request type that starts from the existing agreement and asks fixed questions: current usage against commitment, price change since the last term, performance issues, and whether the need has changed.

Set tiers for market testing. Agree which renewals need fresh quotes, for example above a value or every few years, and which can be renegotiated with the incumbent. The approach in [how renewal dates can force better technology decisions](/insights/how-software-renewal-dates-can-force-better-technology-decisions/) applies to any recurring arrangement.

Start early. Schedule renewal reviews well before the notice period ends, not when the supplier's quote arrives.

## Diagnostic questions

- Can you list every recurring supplier agreement, with its end date and notice period, today?
- Does each recurring agreement have a named owner inside the business?
- When an agreement renews, does the request show the previous price, usage and performance?
- How many renewals last year were raised after the notice period had passed?
- Which recurring agreements have not been market tested in the last three years?

## What good looks like

Every recurring arrangement is recorded as an agreement with an owner, dates and commitments. Renewal reviews start on a schedule well before notice periods. The renewal request shows history, usage, price change and performance, and asks whether to continue, change or replace. Larger or older agreements are market tested on a known cycle, while stable, well-performing ones are renewed with less effort.

## Where Mellorca fits

Mellorca helps businesses build a recurring agreements register, set up renewal request types and reminders in the systems they already use, and link orders to agreements, through [digital operations improvement](/services/digital-operations-improvement/). Related reading sits under our [finance and revenue operations](/topics/finance-and-revenue-operations/) topic.

## Practical next actions

1. List every recurring supplier arrangement with its value, end date, notice period and owner.
2. Name an owner for each agreement and ask them to keep a short record of usage and issues during the year.
3. Create a renewal request type that starts from the existing agreement and asks fixed review questions.
4. Agree which renewals need fresh quotes and which can be renegotiated with the current supplier.
5. Schedule renewal reviews to start well before each notice period ends.
6. After one cycle, compare renewal prices and volumes with the previous term.

## Common questions

### Should every renewal go out to quote?

No. Market testing every renewal wastes effort on stable, well-performing arrangements. Set a rule based on value, age of the agreement and performance, and test the ones that meet it.

### Who should own a recurring agreement?

The person who relies on the service day to day, usually a department or facilities manager, supported by procurement for negotiation. Ownership means tracking usage and issues and leading the renewal review.

### Do we need contract management software for this?

Not to start. A maintained agreements list with dates and owners, and a renewal request type in the purchasing route, covers most of the benefit. Dedicated tools help once volume grows.

*Method note: the scenario in this article is illustrative and not drawn from a specific client. Agreement, version history and policy features come from one ERP vendor's documentation, and other systems use names such as blanket orders or framework agreements for similar features. No savings figures are claimed.*
