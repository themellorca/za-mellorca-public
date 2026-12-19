---
hub: discovery
record_id: DISC-063
slug: customer-commitments-made-in-the-contract-that-delivery-teams-never-see
title: Customer commitments made in the contract that delivery teams never see
description: Sales agrees extra reporting, named staff or special support hours to close a deal, but the team doing the work only sees the standard service. Why contract commitments get lost at handover and how to carry them into delivery.
lead: Sales agrees extra reporting, named staff or special support hours to close a deal, but the team doing the work only sees the standard service. Why contract commitments get lost at handover and how to carry them into delivery.
category: Contracts & Obligation Management
published_date: 2026-12-18
updated_date: 2026-12-18
eyebrow: Contracts & Obligation Management
problem_domain: Contracts & Obligation Management
problem_owner: Commercial manager or head of service delivery
budget_owner: COO or CFO
sources:
  - Create entitlements to define support terms | https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/create-entitlement-define-support-terms-customer
  - Contract Management Whitepaper - August 2025 | https://info.worldcc.com/contract-management-aug-2025
related:
  - Business users cannot see contract status without asking legal | /discovery/business-users-cannot-see-contract-status-without-asking-legal/
  - Revenue recognition that starts from the invoice instead of the signed contract | /discovery/revenue-recognition-that-starts-from-the-invoice-instead-of-the-signed-contract/
  - Why the non-standard clauses you agreed to vanish after signature | /discovery/why-the-non-standard-clauses-you-agreed-to-vanish-after-signature/
summary: Sales agrees extra reporting, named staff or special support hours to close a deal, but the team doing the work only sees the standard service. Why contract commitments get lost at handover and how to carry them into delivery.
layout: plain
---
A Johannesburg IT services firm wins a three-year support contract with a logistics customer. To close the deal, the account manager agrees to a monthly service report, a named senior engineer for escalations and support until 20:00 on weekdays. These terms are written into a schedule of the signed contract. The service desk sets the customer up on the standard plan: business hours only, no named engineer, quarterly reporting. Two years later, at the renewal meeting, the customer's operations director produces the schedule and asks why none of it happened.

## The problem in plain language

Contracts often contain two kinds of terms. Standard terms describe the product or service as the business normally delivers it. Customer-specific commitments are the extras agreed during negotiation: longer hours, extra reports, named contacts, faster response for certain sites, a quarterly review meeting, a particular way of invoicing. The standard terms are already built into how the delivery team works. The extras are not. If nobody turns them into something the delivery team can see in its own tools, they exist only in a signed document in a folder that the delivery team never opens.

## What the buyer is actually trying to solve

The commercial or service delivery manager facing this wants every promise made during a sale to reach the people who have to keep it. The practical questions are: where are customer-specific commitments recorded today, who checks them at handover, how does the service desk or operations team know that this customer is different, and how can the business show, before renewal, that it did what it agreed? Renewal season often brings the problem to the surface, because customers prepare by comparing the contract with their experience.

## Evidence and system mechanism

### Service systems can hold customer-specific terms if someone puts them there

Microsoft's documentation on [creating entitlements in Dynamics 365 Customer Service](https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/create-entitlement-define-support-terms-customer) shows how a customer's support terms can be recorded as data rather than prose. An entitlement sets the start and end dates of support, the number of hours or cases allowed, the channels the customer can use, the products covered and the contacts who may claim support, and it can be linked to a service level agreement. Active entitlements appear on the customer record and can be applied to each case, so the service representative sees what the customer is entitled to. Other service and project platforms offer similar structures. The point is that the system only knows what has been entered. A commitment that stays in the contract schedule is invisible to the person answering the call.

### Contracts are hard for the people who deliver them to use

World Commerce & Contracting's paper on [contract management as a driver of financial performance](https://info.worldcc.com/contract-management-aug-2025) reports that almost 90 percent of business users say they find contracts difficult or impossible to understand, and that only 39 percent of commercial practitioners believe their contracts are effective in delivering the desired outcome. It lists missed entitlements, delayed delivery and arguments over scope among the causes of value erosion, which it puts at 8.6 percent on average. A delivery team asked to work from the contract itself is being asked to use a document that most business users find hard to read.

## Why this becomes urgent

Renewal season is the common trigger. Customers review the contract and their service history, and unmet commitments become the basis for price reductions or for moving to a competitor. Other triggers include a dispute or service credit claim, a change of account manager who did not attend the negotiation, rapid growth in the number of customers on non-standard terms, and a tender that asks for evidence of contract compliance on existing accounts.

## Economic consequence

Unmet commitments weaken the business at renewal, where they lead to discounts, credits or lost accounts. They can also trigger penalties or service credits during the contract. When delivery teams do discover the commitments, they often do so in a crisis and deliver them at a higher cost than planned. Where extras were priced into the deal, the business has been paid for work it did not do, which creates exposure. Where they were not priced, nobody knows what the account really costs to serve, so the margin on the renewal is guessed.

## Root cause

- **Commitments recorded only as contract text.** Nobody translates the schedule into records the delivery systems can use.
- **No structured handover.** The account is passed from sales to delivery with a welcome email rather than a review of what was agreed.
- **Standard setup by default.** New customers are configured on the standard plan unless someone intervenes.
- **No owner for each commitment.** Extras are agreed by sales but not assigned to anyone in delivery.
- **No check before renewal.** The business does not compare commitments with delivery records until the customer does.

## What good looks like

Every contract with non-standard terms goes through a short handover review where sales, delivery and finance list each customer-specific commitment. Each commitment is entered into the system the delivery team uses, as an entitlement, service level, recurring task or account flag, with a named owner. The service desk sees the customer's specific terms on the account and on each case. A report shows commitments by customer with evidence of delivery, and the account manager reviews it at least six months before renewal. Sales has clear limits on what it can offer without delivery sign-off.

This complements [obligations that start after a contract is signed](/discovery/nobody-owns-the-obligations-that-start-after-a-contract-is-signed/), which covers ownership across all contracts, and [service levels that never become daily work](/discovery/service-levels-promised-in-contracts-that-nobody-turns-into-daily-work/), which covers standard service levels. For the renewal side, see [renewal conversations that start too late](/discovery/why-sales-teams-start-customer-renewal-conversations-too-late/).

## Diagnostic questions

- How many active customers have terms that differ from your standard service?
- For a customer chosen at random, can the delivery team list their specific commitments without opening the contract?
- Who reviews a new contract with delivery before the customer is set up?
- Can you show evidence that each commitment was met over the last year?
- How far ahead of renewal does anyone check commitments against delivery?

## Practical next actions

1. Pull the contracts for customers renewing in the next twelve months and list every non-standard commitment in each.
2. Check each commitment against delivery records and fix gaps before the renewal conversation starts.
3. Introduce a handover review for new contracts where sales, delivery and finance confirm each commitment and its owner.
4. Record commitments in the delivery system as entitlements, service levels, recurring tasks or account flags, not only in the contract file.
5. Build a simple report of commitments by customer with delivery evidence, reviewed by the account manager each quarter.
6. Agree which extras sales can offer freely and which need delivery approval before the contract is signed.

## Where Mellorca fits

Mellorca helps service businesses carry contract commitments into the systems their delivery teams use, from handover workflows to entitlement setup and renewal reporting. This work sits within [business automation and AI workflows](/services/business-automation-ai-workflows/), usually starting with the contracts that renew soonest.

## Method note

This article uses Microsoft Dynamics 365 entitlement documentation as one example of recording customer-specific terms as data. The research figures come from World Commerce & Contracting and describe its surveyed population, not South African businesses specifically. The opening example is illustrative.
