---
hub: discovery
record_id: DISC-037
slug: every-department-uses-a-different-purchase-request-form
title: Every department uses its own purchase request form
description: Workshop, IT and marketing each have their own request sheet, and buyers retype them all. How to move to one request with shared core fields and department-specific extras.
lead: Workshop, IT and marketing each have their own request sheet, and buyers retype them all. How to move to one request with shared core fields and department-specific extras.
category: Procurement & Supplier Operations
published_date: 2026-12-24
updated_date: 2026-12-24
eyebrow: Procurement & Supplier Operations
problem_domain: Procurement & Supplier Operations
problem_owner: Procurement lead or financial manager
budget_owner: CFO or COO
sources:
  - Purchasing policies overview - Supply Chain Management - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/purchase-policies
  - Purchase requisition workflow - Supply Chain Management - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/purchase-requisitions-workflow
related:
  - Staff don't know where to submit a purchase request: building one front door | /discovery/staff-do-not-know-where-to-submit-a-purchase-request/
  - Renewal purchases handled as if they were brand-new requests | /discovery/renewal-purchases-treated-as-brand-new-requests/
  - The same supplier set up several times under different names | /discovery/same-supplier-created-several-times-under-different-names/
summary: Workshop, IT and marketing each have their own request sheet, and buyers retype them all. How to move to one request with shared core fields and department-specific extras.
layout: plain
---
The procurement officer at a mining services company in Limpopo keeps a folder of request forms. The workshop uses an Excel sheet with columns for part numbers and machine IDs. IT sends a Word template with a section for licence counts. The training department uses an old PDF that still has the previous financial manager's name in the approval box. Marketing emails a description and a quote. Each form asks for different things in a different order, and none of them asks for the same cost centre code in the same way. Every request has to be read, interpreted and retyped into the finance system before an order can be raised.

When the company introduced a new rule requiring a budget line and a supplier quote on every request over a set amount, it discovered that four of its forms had nowhere to put either.

## The problem in plain language

Each department uses its own form, template or habit for requesting purchases. The forms capture different information, use different labels and arrive in different formats. Procurement and finance must translate each one into a common shape before they can check, approve or order. Any change in policy has to be made in several places, and some forms never get updated.

## What procurement and finance leaders are actually trying to solve

Leaders describe this as "every department does purchasing differently", "we retype every request" or "how do we standardise purchase requisitions". What they want is one request that captures the same core facts for every purchase, while still letting departments add the details they genuinely need, such as a machine number for a spare part or a user count for software.

## How purchasing systems separate shared rules from local variation

Purchasing software tends to solve this with one request document governed by rules that can differ by part of the organisation. Microsoft's article on [purchasing policies](https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/purchase-policies) for Dynamics 365 describes a purchase requisition control rule in which administrators set which fields must be entered on a requisition line before it can be submitted for approval. Policies are associated with organisations, and the same article gives an example of a smaller business that sets policies per legal entity and a larger one that sets them per department, with a defined order of precedence when more than one applies. Category rules decide which procurement categories each organisation can choose from.

The vendor's guidance on the [purchase requisition workflow](https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/purchase-requisitions-workflow) shows what happens to quality at review: a purchasing agent verifies the information on the request and, where required information is missing, either adds it or returns the request to the preparer.

The pattern is the important part: one request structure, a defined set of required core fields, and controlled variations by department or category. Separate forms per department invert that pattern. They put the variation first and leave the shared core to chance.

## Why this becomes urgent

New purchasing controls are the usual trigger. A new requirement, such as a budget line, a quote, a supplier vetting check or a reason for using a non-preferred supplier, has to be added to every form, and some departments do not get the update. Other triggers include the move to a new finance or purchasing system that expects a single structured request, a new procurement lead who cannot process the variety, growth into new sites that each create their own forms, and audit findings about requests that lacked required information.

## The economic consequence

The main cost is rework. Buyers and finance staff spend time reading free-form requests, chasing missing facts and retyping information into the system. That work is described in [the hidden cost of re-entering the same information](/patterns/the-hidden-cost-of-reentering-the-same-information/). Policy changes cost more and take longer, because every form must be updated and some never are. Reporting suffers, because requests from different forms cannot be compared or analysed without manual clean-up. And controls are inconsistent: a rule enforced on one department's form is silently missing from another's.

## The root cause

The root cause is that each department designed its own form to solve its own problem, usually before there was a central procurement function or a requisition module. Nobody owns request design across the business, so the forms drift. Departments resist a single form when they fear it will drop the details they need, so they keep their own.

A second cause is that the official system's request screen is hard to use or not available to everyone, so departments build friendlier forms outside it. The cure is not to ban those forms, but to give people a single request that is at least as easy as the one they built.

## A practical intervention

Collect the forms. Gather every request form, template and email pattern in use. List every field each one asks for.

Define the shared core. Agree five to eight fields that every request must carry: what is needed, quantity, estimated cost, cost centre, requester, needed-by date, preferred supplier if known, and a short reason. Name and format them identically everywhere.

Add controlled extras. For departments or categories that need more detail, add conditional sections that appear only when that category is chosen, such as asset or machine number for spares, or user count for software. Keep the extras owned by procurement, not by each department.

Build one form. Use the requisition screen in your finance or purchasing system, or one online form that feeds it directly, so nobody retypes. The approach in [how to stop the same information being typed into several systems](/insights/how-to-stop-the-same-information-being-typed-into-several-systems/) applies directly.

Retire the old forms. Remove old templates from shared drives and ask buyers to return requests that arrive on retired forms.

## Diagnostic questions

- How many different purchase request forms or templates are in use across the business?
- Do all of them ask for the cost centre in the same way?
- When the purchasing policy last changed, how many forms were updated, and how long did it take?
- How much of a buyer's day goes on retyping or chasing request information?
- Can you report on all purchase requests from last month in one list without manual clean-up?

## What good looks like

One request route serves every department. Every request carries the same core fields in the same format, and category-specific questions appear only when they are needed. Requests enter the purchasing system directly without retyping. When the policy changes, procurement changes one form. Reports compare requests across the whole business.

## Where Mellorca fits

Mellorca helps businesses consolidate request forms, design shared core fields and conditional sections, and connect the result to the purchasing or finance system, through [business automation and AI workflows](/services/business-automation-ai-workflows/). Related reading on removing duplicated admin sits under our [manual work and admin](/topics/manual-work-and-admin/) topic.

## Practical next actions

1. Collect every purchase request form, template and email pattern in use across departments.
2. List all the fields they ask for and mark which appear on every form and which are department-specific.
3. Agree a shared core of five to eight fields with consistent names and formats.
4. Design conditional sections for the categories that need extra detail.
5. Build one request form in, or connected to, the purchasing system and pilot it with two departments.
6. Retire the old forms and ask buyers to return requests submitted on them.

## Common questions

### Won't one form be too long for everyone?

Not if the extras are conditional. Most requesters see only the core fields, and the extra questions appear only when they choose a category that needs them.

### Who should own the request form?

Procurement or finance, with input from departments. One owner keeps the core consistent and makes sure policy changes reach every request.

### Do we need a new system to have one form?

Not necessarily. Many finance systems already have a requisition screen, and an online form that feeds the system directly can serve departments without system licences.

*Method note: the scenario in this article is illustrative and not drawn from a specific client. Policy rules and required-field controls come from one ERP vendor's documentation, and other purchasing systems offer comparable features. No time or savings figures are claimed.*
