---
hub: discovery
record_id: DISC-217
slug: why-sales-handoffs-to-implementation-differ-from-one-deal-to-the-next
title: Why sales handoffs to implementation differ from one deal to the next
description: Some won deals arrive with a full brief, others with a two-line note. Define a handoff standard per deal type, capture it in fields and let delivery accept it before kick-off.
lead: Some won deals arrive with a full brief, others with a two-line note. Define a handoff standard per deal type, capture it in fields and let delivery accept it before kick-off.
category: Sales Operations & CRM
published_date: 2026-12-20
updated_date: 2026-12-20
eyebrow: Sales Operations & CRM
problem_domain: Sales Operations & CRM
problem_owner: Sales operations lead, with the implementation or delivery lead
budget_owner: COO or chief revenue officer
sources:
  - Create records with workflows | https://knowledge.hubspot.com/workflows/create-records-with-workflows
  - Close project-based quotes | https://learn.microsoft.com/dynamics365/project-operations/sales/win-quote
related:
  - Salespeople update the CRM only before forecast meetings | /discovery/why-crm-updates-happen-only-before-forecast-meetings/
  - Sales activity metrics that reward volume instead of deal progress | /discovery/sales-activity-metrics-that-reward-volume-instead-of-deal-progress/
  - CRM required fields create admin without improving decisions | /discovery/why-crm-required-fields-add-admin-without-better-sales-decisions/
summary: Some won deals arrive with a full brief, others with a two-line note. Define a handoff standard per deal type, capture it in fields and let delivery accept it before kick-off.
layout: plain
---
The implementation lead at a Pretoria payroll software company opens a new project and finds a deal won last week, a signed quote and a two-line note from the salesperson: "Big client, keen to go live by month end, see emails." For the previous client, a different salesperson sent a detailed brief, a recorded call and a list of integrations. For the one before that, nothing arrived at all; the client phoned to ask when the work would start.

That variation is the problem. Some handoffs are excellent and some are empty, and the implementation team cannot tell in advance which kind it will get.

## The problem in plain language

When a deal is won, responsibility for the customer moves from the people who sold the work to the people who deliver it. In many businesses that move happens through whatever each salesperson thinks is enough: an email, a meeting, a forwarded quote or a note in the CRM. There is no agreed set of information that must travel with the deal, no point at which the delivery team confirms it has what it needs, and no record of what was promised.

The result is rework at the start of every implementation. Delivery staff go back to the customer to ask questions the customer already answered during the sale. Scope surprises appear in week two. Promises made verbally during negotiation, such as a free training day or a go-live date, are discovered only when the customer mentions them.

## What delivery and sales leaders are actually trying to solve

Operations directors and implementation leads describe this as slow project starts, scope creep or poor customer onboarding. Sales leaders describe it as delivery complaining about their deals. Both are looking for the same thing: a consistent handoff in which the same core information arrives for every won deal, in the same place, with someone on the delivery side accepting it before the project starts.

## How systems can carry the handoff

Most CRMs and project tools can create the delivery record automatically when a deal is won, which removes the question of whether a handoff happens at all. HubSpot's guide to [creating records with workflows](https://knowledge.hubspot.com/workflows/create-records-with-workflows) describes a workflow action that creates a new record, such as a ticket or project, associates it with the deal that triggered it, can copy property values from the deal to the new record where field types are compatible, and by default assigns it to the owner of the enrolled record unless another user is chosen. That default is worth noticing: unless the workflow names a delivery owner, the new record lands with the salesperson.

In project-based businesses, the quote itself can become the starting point for delivery. Microsoft's documentation on [closing project-based quotes in Dynamics 365 Project Operations](https://learn.microsoft.com/dynamics365/project-operations/sales/win-quote) explains that closing a quote as won makes it read-only and creates a draft project contract containing the quote information, with options for how quoted price lists carry over to the contract. The same page notes that closing the quote does not change the opportunity, which stays open until someone closes it manually. Automation moves the data; it does not decide which data matters or confirm that the delivery team understands it.

## Why this becomes urgent

Inconsistent handoffs are tolerable when the founder sells and delivers. They break when a business adds a dedicated sales team, starts selling larger or more customised work, or opens a second delivery team. Common triggers include a customer escalation in the first month of a project, a write-off on work that was promised but never scoped, and a backlog of won deals waiting for a project manager. For South African businesses selling to larger corporates or the public sector, a slow or confused start can also put a reference customer at risk.

## What it costs

The cost shows up in delivery margin and in customer confidence. Implementation staff spend time rediscovering requirements. Unscoped promises are delivered at no charge or argued over. Billing setup misses items that were agreed in the deal, a problem explored in [why one-off implementation fees never reach the first invoice](/discovery/why-one-off-implementation-fees-never-reach-the-first-invoice/). Time to value for the customer stretches, which matters most in the first months when the relationship is new and renewals or expansions are still to be won.

## Root cause

The root cause is that nobody owns the definition of a complete handoff. Sales is measured on closing the deal, delivery is measured on running the project, and the moment in between belongs to neither. Without a definition, each salesperson applies their own standard. A second cause is that key deal information is captured as free text or email rather than structured fields, so it cannot be copied into the delivery record automatically. A third is the absence of an acceptance step: the delivery team cannot send an incomplete handoff back, so gaps are discovered with the customer rather than before the kick-off.

## A practical intervention

Define a handoff standard per type of deal. A simple licence sale needs less than a multi-site implementation. For each type, list the information that must travel: the customer's objectives in their own words, scope and exclusions, commercial terms and anything promised outside the quote, key contacts and decision makers, integrations and data sources, and the target date with the reason for it.

Turn the standard into fields. Capture the core items as structured deal properties, required before a deal can move to won for that deal type. Then create the delivery record automatically when the deal closes, copy the fields across, and assign it to a named delivery owner or queue rather than to the salesperson.

Add an acceptance step. The delivery lead reviews the handoff within an agreed time and either accepts it or returns it with specific gaps. For larger deals, hold a short internal handoff call before anyone speaks to the customer. Track how often handoffs are returned and why; the pattern shows which parts of the sales process need attention. For a fuller view of handoff design, see [how to design better CRM handoffs](/insights/how-to-design-better-crm-handoffs-ownership-records-and-acceptance/) and [how to stop sales-to-delivery handoffs from breaking](/insights/how-to-stop-sales-to-delivery-handoffs-from-breaking/).

## Diagnostic questions

- For your last ten won deals, what information did the delivery team receive, and how much did it differ?
- Is there a written list of what a complete handoff contains for each type of deal?
- When a deal is won, who owns the delivery record that is created, if one is created at all?
- Can the delivery team send back an incomplete handoff before the project starts?
- How often do customers report promises that delivery did not know about?

## What good looks like

Every won deal produces a delivery record with the same core fields, owned by a named delivery lead. Off-quote promises are written down before the deal closes. The delivery team accepts the handoff before kick-off, and returned handoffs fall over time. Customers are not asked to repeat what they told the salesperson, and the first invoice reflects everything that was agreed.

## Where Mellorca fits

Mellorca helps businesses define handoff standards, build the required deal fields and automate the creation of delivery records with the right owner. Where the CRM, project tool and billing system are separate, our [systems implementation and integration](/services/systems-implementation-integration/) service connects them so handoff data flows into delivery and invoicing. Related material sits under the [sales, CRM and customer operations topic](/topics/sales-and-customer-operations/).

## Practical next actions

1. Collect the handoff material for your last ten won deals and list what each one included and missed.
2. Agree with sales and delivery leads a handoff standard for each main deal type.
3. Add the core handoff items as structured, required deal fields before the won stage.
4. Automate creation of the delivery record on deal won, copying the fields and assigning a named delivery owner.
5. Introduce a delivery acceptance step with a time limit and a reason code for returned handoffs.
6. Review returned handoffs monthly with sales leadership and adjust the standard or training.

## Common questions

### Will required handoff fields slow down closing deals?

They add a few minutes per deal if the list is kept short and matched to the deal type. That time is usually much less than the rework delivery spends rediscovering the same information later.

### Who should own the handoff, sales or delivery?

Sales should own completing it and delivery should own accepting it. Writing down both responsibilities removes the gap in which neither side feels accountable.

### Is an automatic project record enough on its own?

No. Automation guarantees that a record exists and carries the fields across, but only a defined standard and an acceptance step make sure the content is complete.

*Method note: this article uses HubSpot and Microsoft Dynamics 365 Project Operations documentation to show how won deals can create delivery records. Product names illustrate a pattern and are not recommendations. The scenario is illustrative, and no margin or time figures are claimed.*
