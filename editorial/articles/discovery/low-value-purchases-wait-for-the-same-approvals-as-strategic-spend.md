---
hub: discovery
record_id: DISC-029
slug: low-value-purchases-wait-for-the-same-approvals-as-strategic-spend
title: Low-value purchases stuck behind the same approvals as strategic spend
description: A R600 toner order and a R2 million contract climb the same approval ladder. How tiered routes by value and risk free up approvers without weakening audit evidence.
lead: A R600 toner order and a R2 million contract climb the same approval ladder. How tiered routes by value and risk free up approvers without weakening audit evidence.
category: Procurement & Supplier Operations
published_date: 2026-12-24
updated_date: 2026-12-24
eyebrow: Procurement & Supplier Operations
problem_domain: Procurement & Supplier Operations
problem_owner: Financial manager or procurement lead
budget_owner: CFO or financial director
sources:
  - Purchase requisition workflow - Supply Chain Management - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/purchase-requisitions-workflow
  - https://archive.treasury.gov.za/divisions/ocpo/sc/PracticeNotes/Practice%20note%20SCM%208%20of%202007_8.pdf | https://archive.treasury.gov.za/divisions/ocpo/sc/PracticeNotes/Practice%20note%20SCM%208%20of%202007_8.pdf
  - Purchasing policies overview - Supply Chain Management - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/purchase-policies
related:
  - Purchase approvals go to the wrong people when suppliers multiply | /discovery/purchase-approvals-go-to-the-wrong-people-when-suppliers-multiply/
  - When procurement treats strategic sourcing and routine buying the same | /discovery/strategic-sourcing-and-routine-buying-run-through-the-same-process/
  - Budget owners only see purchases after the money is already committed | /discovery/budget-owners-see-purchases-only-after-commitments-are-made/
summary: A R600 toner order and a R2 million contract climb the same approval ladder. How tiered routes by value and risk free up approvers without weakening audit evidence.
layout: plain
---
After a difficult audit, a property management company in the Western Cape tightened its purchasing rules. Every purchase now needs the requester's manager, the financial manager and a director to sign off. The rule was meant for large maintenance contracts. In practice it also applies to a box of light bulbs for a lobby, a replacement padlock and a R450 courier booking. The director now has eighty small approvals waiting each week, the caretakers wait days for basic supplies, and the large contracts get the same thirty-second glance as the light bulbs because there is no time for anything more.

The business wanted more control. What it got was the same thin control everywhere and long delays for the purchases that carry the least risk.

## The problem in plain language

Low-value, routine purchases go through the same approval chain as large, strategic commitments. Every request, regardless of amount or risk, waits for the same people. Senior approvers spend their time on trivial items, staff wait for basics, and the purchases that genuinely need careful review do not get it because approvers are overloaded.

The symptoms are long approval queues, approvers who approve in bulk without reading, frustrated operational staff who start buying with their own money and claiming later, and an audit trail full of signatures that prove little.

## What finance leaders are actually trying to solve

Finance leaders describe this as "our approval process is too slow", "directors are approving toner" or "we need controls but everything is stuck". What they are trying to find is a defensible way to treat purchases differently by value and risk: quick routes for small, routine items, and proper review for large or unusual ones, with evidence an auditor will accept for both.

## How approval workflows support different routes

Purchasing systems are built to treat requests differently. Microsoft's guidance on the [purchase requisition workflow](https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/purchase-requisitions-workflow) in Dynamics 365 explains that the workflow can include one or more review steps, and that it can also be configured to skip review and approve a requisition automatically. It suggests starting with a short set of design questions, including which expenditures must be reviewed, which can be approved automatically, and who must review the rest. Its examples route a request to a manager only when the amount exceeds the requester's spending limit, and to a more senior manager only when a line exceeds the department manager's approval limit.

The vendor's article on [purchasing policies](https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/purchase-policies) adds another lever: approved requests can turn into purchase orders automatically, with only specified procurement categories or vendors held back for a buyer to handle manually. That lets a business keep human attention for the categories that need it.

Tiering by value is also a long-standing public sector principle in South Africa. National Treasury's [2007 practice note on threshold values](https://archive.treasury.gov.za/divisions/ocpo/sc/PracticeNotes/Practice%20note%20SCM%208%20of%202007_8.pdf) set out different procurement routes depending on transaction value: petty cash for the smallest purchases, quotations in the middle bands, and competitive bidding for the largest, while still requiring internal procedures for sound management of petty cash. The specific amounts in that note have since been replaced by later instructions, and public sector rules do not bind private companies, but the principle carries over: the effort spent on a purchase should match its value and risk.

## Why this becomes urgent

Audit pressure is the most common trigger. After a finding about unapproved spending, the quickest fix is to add approvers to everything. That satisfies the immediate finding but creates queues. Other triggers include rapid growth that multiplies the number of small purchases, a new director who wants sight of all spend, and the move to a new finance system where a single default workflow is switched on for every request.

## The economic consequence

The visible cost is waiting time. Operational staff wait for low-risk items they need to do their jobs, and some of that work stops. Senior approvers spend hours on items that do not merit their attention. The less visible cost is weaker control where it matters: when approvers face long queues, they approve in batches and stop reading, so a large or unusual request gets no more scrutiny than a small one. There is also leakage: staff who cannot wait buy on personal cards or petty cash and claim later, which moves spending outside the purchasing system entirely. The pattern is examined in [when waiting for approval costs more than the approval protects](/patterns/when-waiting-for-approval-costs-more-than-the-approval-protects/).

## The root cause

The root cause is a single approval route designed around the riskiest purchase and applied to all of them. This usually happens for understandable reasons: it is the simplest rule to write, the simplest workflow to configure and the easiest to explain after an audit. But it treats approval as the only control, when for small routine purchases other controls work better, such as catalogues with agreed prices, spending limits per person, monthly budget reports and after-the-fact sampling.

A second cause is that nobody has defined what "low risk" means. Without written tiers based on value, category and supplier, every approver defaults to caution.

## A practical intervention

Define tiers. Set three or four bands by amount, for example small, medium, large and strategic, and agree for each band who approves and what evidence is needed. Treat certain categories, such as new suppliers, software, or anything involving personal information, as higher risk regardless of amount.

Use spending limits for the smallest band. Give requesters a personal limit for routine items, ideally through a catalogue with agreed suppliers and prices, so those requests approve automatically.

Replace some approvals with detective controls. For low-value purchases, a monthly review of spending by requester and a small random sample checked by finance can give better assurance than a signature on every line. The guidance on [reducing unnecessary approvals](/insights/how-to-reduce-unnecessary-approvals/) sets out how to decide which checks to keep.

Concentrate senior attention. Route only the large and strategic bands to directors, and give them the context they need: budget position, alternatives considered and contract terms.

Explain the design to the auditor. Write down the tiers, the reasoning and the detective controls, so the next audit sees a deliberate design rather than missing approvals.

## Diagnostic questions

- How many purchase approvals did your most senior approver handle last month, and how many were below a few thousand rand?
- How long does a routine purchase take from request to order?
- Do any staff regularly buy with their own money because the approval takes too long?
- Is there a written definition of which purchases are low risk?
- Could you show an auditor how small purchases are monitored if they were not individually approved?

## What good looks like

Routine, low-value purchases from agreed suppliers approve automatically within personal limits and are monitored through monthly reports and sampling. Medium purchases go to the budget holder. Large and strategic purchases go to senior approvers with enough context to make a real decision. Approval time for small items is measured in hours, not days, and the audit file explains the design.

## Where Mellorca fits

Mellorca helps finance teams design tiered approval rules, configure them in the purchasing or finance system and set up the reports that replace low-value approvals, through [business automation and AI workflows](/services/business-automation-ai-workflows/). Related reading sits under our [finance and revenue operations](/topics/finance-and-revenue-operations/) topic.

## Practical next actions

1. Export last quarter's purchase approvals and count how many fell into each value band.
2. Draft three or four approval tiers by value, plus a list of categories that are always treated as higher risk.
3. Agree personal spending limits and an approved catalogue or supplier list for routine items.
4. Configure the workflow so the smallest tier approves automatically and only large tiers reach directors.
5. Set up a monthly spend report by requester and a small random sample review for low-value purchases.
6. Write a one-page note explaining the tiers and detective controls for the next audit.

## Common questions

### Will removing approvals for small purchases worry our auditors?

Not if the design is written down and backed by other controls. Auditors look for controls that suit the risk, and spending limits, agreed catalogues and regular review are recognised controls for low-value spending.

### How do we choose the value bands?

Start from your own purchase history: look at how many requests fall under different amounts and where the large, unusual items begin. Adjust the bands after a quarter if queues or exceptions suggest they are wrong.

### What stops people splitting a large purchase into small ones?

A monthly report that groups purchases by requester, supplier and date will show repeated small orders that add up. Make splitting an explicit breach of policy and check for it in the sample review.

*Method note: the scenario in this article is illustrative and not drawn from a specific client. Workflow features come from one ERP vendor's documentation, and other systems offer similar options. The National Treasury practice note is cited for its tiering principle only; its amounts have been superseded and it applies to the public sector. No savings figures are claimed.*
