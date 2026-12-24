---
hub: discovery
record_id: DISC-027
slug: staff-do-not-know-where-to-submit-a-purchase-request
title: Staff don't know where to submit a purchase request: building one front door
description: New purchasing controls mean nothing if staff cannot find the start. How to give every request one entry point, one owner and a status people can check.
lead: New purchasing controls mean nothing if staff cannot find the start. How to give every request one entry point, one owner and a status people can check.
category: Procurement & Supplier Operations
published_date: 2026-12-24
updated_date: 2026-12-24
eyebrow: Procurement & Supplier Operations
problem_domain: Procurement & Supplier Operations
problem_owner: Financial manager or procurement lead
budget_owner: CFO or COO
sources:
  - Purchase requisition overview - Supply Chain Management - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/purchase-requisitions-overview
  - Purchasing policies overview - Supply Chain Management - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/purchase-policies
  - Purchase requisition workflow - Supply Chain Management - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/purchase-requisitions-workflow
related:
  - Every department uses its own purchase request form | /discovery/every-department-uses-a-different-purchase-request-form/
  - Invoice exceptions cannot be traced back to the original request | /discovery/invoice-exceptions-that-cannot-be-traced-to-the-original-request/
  - Catalogue purchases follow rules while everything else is bought ad hoc | /discovery/catalogue-and-free-text-purchases-follow-different-approval-rules/
summary: New purchasing controls mean nothing if staff cannot find the start. How to give every request one entry point, one owner and a status people can check.
layout: plain
---
A logistics company in Gauteng announced a new purchasing policy in March. From the first of the month, every purchase above a small amount needed a request and an approval before any supplier was contacted. The policy was sent by email as a seven-page PDF. Three weeks later the financial manager found that half the orders placed that month had no request at all. When she asked why, the answers were consistent: the warehouse supervisor had emailed his manager as before, the IT lead had asked the buyer on WhatsApp, and the receptionist had no idea the policy applied to printer toner. Nobody had ignored the rule on purpose. They simply did not know where a request was supposed to go.

That gap between a policy and a usable starting point is one of the most common reasons new purchasing controls fail in growing businesses.

## The problem in plain language

Employees who need to buy something cannot tell where to submit the request. Some send an email to a manager, some message a buyer, some fill in an old spreadsheet form, and some simply buy and claim later. Each route might work for the person using it, but finance sees a scattered mix of requests in different places, with no way to tell what is pending, what was approved and what was bought without anyone asking.

The symptom shows up as confusion rather than defiance: questions like "who do I send this to?", requests that sit in an inbox of someone on leave, and the same request sent to two people "just in case".

## What finance and procurement leads are actually trying to solve

Leaders rarely search for "intake design". They describe the problem as "people do not follow the purchasing process", "requests come in from everywhere" or "how do I get staff to use purchase requisitions". What they want is a single, obvious place where any employee can start a request, see what to fill in and later check what happened to it, so the controls they have written actually apply to the purchases being made.

## How a requisition system defines the starting point

Purchasing software treats the request as a document of its own, separate from the order sent to a supplier. Microsoft's [purchase requisition overview](https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/purchase-requisitions-overview) for Dynamics 365 Supply Chain Management describes the requisition as an internal document that authorises the purchasing department to buy goods or services, and it is created on a single page called My purchase requisitions. The requester either picks items from a procurement catalogue or, for anything not in the catalogue, selects a procurement category and describes what is needed. Only after approval does the requisition become a purchase order, the external document sent to the supplier.

The same vendor's article on [purchasing policies](https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/purchase-policies) shows how that one entry point can still respect differences between parts of the business. Policy rules decide which catalogue employees of a given organisation see when they create a request and which procurement categories they can choose. A policy only takes effect once it is associated with an organisation. In other words, the front door is shared, but what sits behind it can be tailored per company or department.

The [requisition workflow guidance](https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/purchase-requisitions-workflow) adds a detail that matters for intake: a request can be prepared on someone else's behalf, but only by a worker who has been given that permission, and the preparer is responsible for the request throughout review. That gives the business a clean answer to "who submits for staff who never use the system?" without sending everyone back to email.

The point is not that every business needs this particular product. It is that well-designed purchasing tools assume one known starting place, a small set of choices at the start, and a status that follows the request. When the starting place is unclear, the controls behind it are bypassed before they can work.

## Why this becomes urgent

The trigger is usually the introduction of new purchasing controls: a new approval policy, a new finance system, an audit finding about orders placed without approval, or a decision to centralise buying after a period of growth. Controls change what must happen before a purchase, but if the entry point is not equally clear, staff fall back on the routes they already know. Other triggers include a new branch or site where nobody knows the head office process, a change of financial manager, and a supplier dispute in which nobody can show who asked for the goods.

## The economic consequence

The direct cost is purchases made outside the controls the business has decided it needs. Orders placed without a request cannot be checked against budget, preferred suppliers or agreed prices, so the business pays whatever the supplier charges. There is also labour cost: finance and buyers spend time chasing requesters for missing context, matching invoices to purchases they never saw requested, and answering the same "where do I send this?" question repeatedly. And there is audit risk, because a control that most purchases skip is, in practice, not a control.

## The root cause

The root cause is rarely the policy itself. It is that the policy describes rules without giving people a single, findable place to act on them. Often the business has several partial channels: a shared mailbox, a form on the intranet that nobody maintains, and a requisition module in the finance system that only finance staff can access. Each department picked a channel at some point, and nobody retired the others. A related pattern is described in [why procurement requests disappear into email](/discovery/why-procurement-requests-disappear-into-email/): once requests live in personal inboxes, nobody else can see them or pick them up.

A second cause is access. If the official route needs a licence, a login or training that most staff do not have, they will use whatever they can reach. The front door has to be reachable by the people who actually need things.

## A practical intervention

Choose one entry point and name it. Decide where every purchase request starts, whether that is a requisition page in the finance system, a simple online form that feeds it, or a request portal. Write that one location at the top of the purchasing policy, not on page six.

Make it reachable. Give every employee who may need to buy something access to the request route, or nominate preparers who can submit on behalf of others, such as a site administrator for a warehouse team.

Keep the first screen short. Ask for what is needed, roughly what it costs, which cost centre pays and why. Use a catalogue or a short list of categories so requesters do not have to guess the right code. The guidance on [designing an intake that collects once and starts right](/insights/how-to-design-a-new-customer-intake-that-collects-once-and-starts-right/) applies just as well to internal requests.

Close the old doors. Set an auto-reply on the old purchasing mailbox that points to the new route, remove outdated forms from shared drives, and ask buyers to redirect requests that arrive by chat rather than processing them.

Show status. Let requesters see whether their request is in review, approved, ordered or rejected, so they stop sending follow-up emails, a problem covered in [when nobody knows the status of a purchase request](/patterns/when-nobody-knows-the-status-of-a-purchase-request/).

## Diagnostic questions

- If you asked ten staff members where to submit a purchase request, how many different answers would you get?
- How many channels currently receive purchase requests, including mailboxes, chat groups and old forms?
- Can staff who do not use the finance system still start a request without emailing someone?
- What share of last month's purchase orders can be traced back to a request in the official route?
- Can a requester see the status of their request without asking a buyer?

## What good looks like

Every employee knows the one place to start a request, and can reach it from a phone or laptop. The first screen asks for a few clear facts and offers a catalogue or category list. Requests flow into review automatically, preparers can submit for colleagues who need help, and requesters can see status at any time. Old channels redirect to the new one. Finance can show that nearly every order started as a request.

## Where Mellorca fits

Mellorca helps businesses design a single purchase request route, connect it to the finance or purchasing system they already run and retire the side channels, through [digital operations improvement](/services/digital-operations-improvement/). More on how requests, approvals and payments fit together sits under our [finance and revenue operations](/topics/finance-and-revenue-operations/) topic.

## Practical next actions

1. List every channel through which purchase requests arrived in the last month, including emails, chat messages and forms.
2. Pick one official entry point and put its location in the first paragraph of the purchasing policy.
3. Give access to everyone who may need to buy, or nominate preparers for teams without system access.
4. Reduce the request to a short set of required facts and a catalogue or category list.
5. Redirect the old mailbox and remove outdated forms from shared drives.
6. After one month, check what share of purchase orders started as a request in the new route.

## Common questions

### Do we need a new system to give staff one place to submit requests?

Not always. Many finance and purchasing systems already include a requisition page; the work is often making it reachable and retiring the alternatives. A simple form that feeds the existing system can also serve as the front door.

### What about staff who never log in to business systems?

Nominate preparers who can submit on their behalf, such as a site administrator or team leader. The request still enters the same route, so finance sees it in the same place.

### How do we stop people emailing buyers directly?

Ask buyers to redirect every emailed request to the official route instead of processing it, and set an auto-reply on old mailboxes. Within a few weeks most people learn the new habit.

*Method note: the scenario in this article is illustrative and not drawn from a specific client. The description of requisition pages, purchasing policies and preparers comes from one ERP vendor's documentation, and other purchasing systems offer similar features. No adoption or savings figures are claimed.*
