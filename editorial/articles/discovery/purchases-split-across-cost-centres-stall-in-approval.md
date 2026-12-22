---
hub: discovery
record_id: DISC-043
slug: purchases-split-across-cost-centres-stall-in-approval
title: Purchases split across cost centres stall because nobody knows who approves
description: Shared contracts wait weeks while budget holders argue over who signs. How to give cost centres owners, capture splits as allocation lines and route each share to its owner.
lead: Shared contracts wait weeks while budget holders argue over who signs. How to give cost centres owners, capture splits as allocation lines and route each share to its owner.
category: Procurement & Supplier Operations
published_date: 2026-12-22
updated_date: 2026-12-22
eyebrow: Procurement & Supplier Operations
problem_domain: Procurement & Supplier Operations
problem_owner: Financial manager or procurement manager
budget_owner: CFO or financial director
sources:
  - Purchase requisition workflow - Supply Chain Management - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/purchase-requisitions-workflow
  - Configure expenditure reviewers - Finance & Operations - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/fin-ops/organization-administration/configure-expenditure-reviewers
  - Purchase requisition overview - Supply Chain Management - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/purchase-requisitions-overview
related:
  - Catalogue purchases follow rules while everything else is bought ad hoc | /discovery/catalogue-and-free-text-purchases-follow-different-approval-rules/
  - Emergency purchases that skip the order process and are never reconciled | /discovery/emergency-purchases-bypass-purchase-orders-and-stay-unreconciled/
  - Purchase requests arrive without enough information to evaluate | /discovery/purchase-requests-that-arrive-without-enough-information-to-approve/
summary: Shared contracts wait weeks while budget holders argue over who signs. How to give cost centres owners, capture splits as allocation lines and route each share to its owner.
layout: plain
---
A property services group in Johannesburg signs up a new security monitoring provider. The cost will be shared: forty percent to the residential division, forty percent to commercial and twenty percent to head office. The facilities coordinator raises one purchase request with the full annual amount and a note explaining the split. The request goes to the facilities manager, who approves it, then sits in the financial manager's inbox because nobody is sure whether the two divisional heads also need to sign. The residential head hears about it in a corridor and says she was never asked. The commercial head approves by email. Three weeks later the provider is still waiting for an order number, and finance is still arguing about which budget the deposit should come from.

The purchase itself is sensible. What failed is the approval route, because it was designed for purchases that belong to one cost centre.

## The problem in plain language

Most approval rules assume one purchase, one budget, one budget holder. In practice many purchases are shared: a software subscription used by several teams, a service contract covering several sites, a marketing campaign funded by two divisions. When the cost is split across cost centres, the business needs an answer to a simple question: who must approve which part? Without one, people guess. Some split purchases are approved only by the requester's own manager, so other budget holders find charges in their reports they never agreed to. Others are sent to everyone, wait for the slowest person, and stall.

The symptoms are shared purchases that take far longer than single-budget ones, budget holders disputing charges at month end, journals moving costs between cost centres after the fact, and requesters who avoid splitting costs at all and charge everything to one budget to get the order through.

## What finance and procurement leads are actually trying to solve

Finance and procurement managers describe this as "shared purchases get stuck" or "nobody knows who approves a split". What they want is a rule that sends each share of the cost to the person responsible for that budget, lets the purchase move once every share is approved, and records who agreed to what.

## How purchasing systems handle split costs

Purchasing systems already have the building blocks. Microsoft's [purchase requisition overview](https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/purchase-requisitions-overview) for Dynamics 365 Supply Chain Management notes that the cost of a product on a requisition can be distributed to multiple financial accounts, including dimensions such as cost centres and departments. The same vendor's article on the [purchase requisition workflow](https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/purchase-requisitions-workflow) describes routing individual requisition lines to different reviewers. In its example, Marketing and Sales split the cost of posters: the Marketing manager reviews both lines, while the Sales manager reviews only the posters, because that is the only cost charged to Sales. A group manager is added only when a line exceeds the department manager's approval limit. Each line must finish its review before the requisition as a whole is approved.

The vendor's guide to [configuring expenditure reviewers](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/fin-ops/organization-administration/configure-expenditure-reviewers) explains how the approver can be chosen from the cost centre itself. Each cost centre value has an owner, and the workflow assigns the approval to whoever owns the cost centre being charged. When ownership changes, only the owner field needs updating, not the workflow. The principle holds in any system: approval follows the budget being charged, and the budget's owner is maintained in one place.

## Why this becomes urgent

An expanding supplier base is a common trigger. As a business adds providers for shared services, such as security, cleaning, connectivity, software and fleet, more contracts span several divisions or sites. Other triggers include a restructure that creates new cost centres, a move to divisional budgets with named holders, a new ERP system that enforces cost centre coding, and an audit finding that charges were made to budgets without the holder's approval.

## The economic consequence

The first cost is delay. A shared purchase that waits weeks for approval holds up a service the business has already decided it needs, and suppliers may withdraw a quoted price. The second cost is rework: when splits are agreed informally, finance spends time at month end moving costs between cost centres and resolving disputes. The third is weaker budget control. If budget holders do not approve their share, their reports include costs they never agreed to, and they stop trusting the reports. And when requesters avoid splits to save time, one budget looks overspent and others look underspent, which distorts decisions about where money is going.

## The root cause

The root cause is that the approval rule was written for single-budget purchases and never extended to shared ones. The approval matrix lists limits by role or department, not by cost centre owner, so there is no rule to apply to a split. Cost centre ownership is often unrecorded or out of date, so even a willing approver cannot be found automatically. And the split itself is often captured in a free-text note rather than as allocation lines, so the system has nothing to route on. This is related to, but different from, the problem of an outdated approval matrix described in [why purchase approvals go to the wrong people when suppliers multiply](/discovery/purchase-approvals-go-to-the-wrong-people-when-suppliers-multiply/): here the matrix may be correct for single purchases and simply silent on shared ones.

## A practical intervention

Record a named owner for every cost centre. Put the owner in the finance system, not a spreadsheet, and update it as part of every restructure and leaver process.

Capture splits as allocation lines. Require shared purchases to carry the split as percentages or amounts per cost centre on the request, rather than in a note. That gives the system something to route on and posts the cost correctly from the start.

Route each share to its owner. Configure approval so that each cost centre owner approves only their share, against their own limit. Decide whether the owners approve in parallel or in sequence; parallel is usually faster.

Set a materiality threshold. For small shares, such as under a set rand value or a small percentage of the total, let the lead budget holder approve on behalf of the others, and send the others a notification instead of an approval task. That stops minor allocations from holding up the whole purchase.

Add an escalation and a timeout. If a share has not been approved within a set number of working days, remind the owner and then escalate to their manager. The guidance on [why approval processes become bottlenecks](/insights/why-approval-processes-become-bottlenecks/) explains why waiting time, not approval itself, is usually the cost.

## Diagnostic questions

- Does every cost centre in your finance system have a named owner today?
- How are cost splits captured on purchase requests: as allocation lines or as notes?
- How long does a shared purchase take to approve compared with a single-budget one?
- How many month-end journals move purchase costs between cost centres?
- Have budget holders disputed charges they did not approve in the last quarter?

## What good looks like

Every shared purchase carries its split as allocation lines. Each cost centre owner approves their own share, in parallel, against their own limit. Small shares are approved by the lead budget holder and notified to the others. Approvals that wait too long escalate automatically. Costs post to the right cost centres from the start, month-end reallocations are rare, and budget holders recognise every charge in their reports.

## Where Mellorca fits

Mellorca helps finance and procurement teams set up cost centre ownership, capture splits as allocation lines and configure approval routing that follows the budget, through [business automation and AI workflows](/services/business-automation-ai-workflows/). Related reading sits under our [finance and revenue operations](/topics/finance-and-revenue-operations/) topic, including [how to automate approvals without losing control](/insights/how-to-automate-approvals-without-losing-control/).

## Practical next actions

1. List every cost centre and record a named owner for each in the finance system.
2. Pull the last three months of shared purchases and measure how long each took to approve.
3. Change the purchase request form so splits are captured as allocation lines per cost centre.
4. Configure approval to route each share to its cost centre owner, in parallel where possible.
5. Agree a materiality threshold below which the lead budget holder approves and others are notified.
6. Add a reminder and escalation for shares that are not approved within a set number of working days.

## Common questions

### Should every budget holder approve their share of a shared purchase?

For material shares, yes, because they are accountable for that budget. For small shares, a threshold that lets the lead budget holder approve and notifies the others keeps purchases moving.

### Is parallel or sequential approval better for split purchases?

Parallel is usually faster because owners do not wait for each other. Sequential approval makes sense when one approver's decision depends on another's, such as a technical sign-off before budget approval.

### What if a cost centre has no owner?

Route the share to a named fallback, such as the financial manager, and treat the missing owner as a data fix. A missing owner should never leave a request waiting indefinitely.

*Method note: the scenario in this article is illustrative and not drawn from a specific client. The routing mechanisms are described using one ERP vendor's documentation; other purchasing and finance systems offer similar line-level and cost centre based approval. No time or cost figures are claimed.*
