---
hub: discovery
record_id: DISC-042
slug: purchase-approval-limits-kept-in-peoples-heads
title: Purchase approval limits that live only in people's heads
description: Ask three managers how much they can approve and you get three answers. How to write down approval limits, load them into the system and keep them current as people change roles.
lead: Ask three managers how much they can approve and you get three answers. How to write down approval limits, load them into the system and keep them current as people change roles.
category: Procurement & Supplier Operations
published_date: 2026-12-24
updated_date: 2026-12-24
eyebrow: Procurement & Supplier Operations
problem_domain: Procurement & Supplier Operations
problem_owner: Financial manager or financial director
budget_owner: CFO or managing director
sources:
  - Set up approval users - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/across-how-to-set-up-approval-users
  - Purchase requisition workflow - Supply Chain Management - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/purchase-requisitions-workflow
  - About signing limits | https://learn.microsoft.com/en-us/dynamicsax-2012/appuser-itpro/about-signing-limits
related:
  - Invoice exceptions cannot be traced back to the original request | /discovery/invoice-exceptions-that-cannot-be-traced-to-the-original-request/
  - Purchase approvals go to the wrong people when suppliers multiply | /discovery/purchase-approvals-go-to-the-wrong-people-when-suppliers-multiply/
  - Purchase requests arrive without enough information to evaluate | /discovery/purchase-requests-that-arrive-without-enough-information-to-approve/
summary: Ask three managers how much they can approve and you get three answers. How to write down approval limits, load them into the system and keep them current as people change roles.
layout: plain
---
A food manufacturer in the Eastern Cape had grown to around two hundred staff when its external auditor asked a simple question: what is each manager authorised to approve? The financial director knew the answer for her own team. The production manager believed he could approve anything for the plant. The operations director thought it was R50,000 for most managers and R250,000 for directors, based on a board discussion some years earlier. Nobody could find the board minute. The finance system had an approval workflow, but every manager in it had been set up as able to approve unlimited amounts, because that was the easiest way to stop it blocking orders during go-live.

The limits existed, in a sense. They existed in memory, in old emails and in the habits of the people who had been there longest.

## The problem in plain language

The amounts that each person can approve are not written down in one current place, or not configured in the system that processes approvals. Managers rely on their own understanding, which differs from person to person. New managers learn their limits by asking around. Approvals that exceed what a person was meant to approve go through, because nothing checks them.

The symptoms are disagreement about who can approve what, purchases approved by people who were never meant to commit that much, approvals escalated unnecessarily by cautious managers, and audit findings about undocumented delegations.

## What finance leaders are actually trying to solve

Leaders describe this as "we need a delegation of authority", "our approval limits are not documented" or "how do I set approval limits in our finance system". What they want is a single, approved document that states who can approve what, up to which amounts and for which types of transaction, and a system that enforces it, so that the written rule and the actual approvals match.

## How systems hold approval limits

Finance systems are built to hold limits as data. Microsoft's guide to [setting up approval users](https://learn.microsoft.com/en-us/dynamics365/business-central/across-how-to-set-up-approval-users) in Business Central describes a table in which each user has an approver, a purchase amount approval limit in local currency, and an option for unlimited purchase approval. The same table records a substitute approver and a single approval administrator who can unblock workflows. It also cautions that the same user should not be both requester and approver in a workflow group, because their own requests are then approved automatically.

In larger systems, limits are tied to roles. Microsoft's [purchase requisition workflow guidance](https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/purchase-requisitions-workflow) for Dynamics 365 shows requests routed to a manager when they exceed the requester's spending limit, and to a more senior manager when a line exceeds the department manager's approval limit. Microsoft's archived documentation for Dynamics AX on [signing limits](https://learn.microsoft.com/en-us/dynamicsax-2012/appuser-itpro/about-signing-limits) sets out the underlying concept clearly: a spending limit is what a worker may spend, an approval limit is the most a worker may approve on a given type of document, limits can differ by transaction type, and default limits are assigned by job or compensation level.

The lesson is that limits work best when they are attached to roles and stored where the workflow can read them. When they live in people's heads, the system either blocks everything or, more commonly, is set to approve everything.

## Why this becomes urgent

New purchasing controls are the usual trigger. Introducing a requisition workflow, a new finance system or a purchasing policy forces the question of who approves what, and reveals that nobody has a definitive answer. Other triggers include an auditor asking for the delegation of authority, a large purchase approved by someone who was not expected to have that authority, a new board or investor asking for governance documents, and turnover among senior managers whose knowledge of the limits leaves with them.

## The economic consequence

The direct risk is commitments made without proper authority, which can range from overspending to contracts the business would not have entered if the right person had reviewed them. There is also a time cost in both directions: cautious managers escalate purchases they could approve, slowing work and loading senior approvers, while confident managers approve beyond what was intended. Unlimited approval settings in the system remove any automatic check, so the workflow records signatures without enforcing anything. And for audit, undocumented limits make it difficult to show that approvals were valid at all, which can expand testing and findings.

## The root cause

The root cause is that authority was never formally delegated, or was delegated once and not maintained. In owner-managed businesses, the owner approved everything, and as the business grew, authority was handed out informally to trusted managers. Each handover was a conversation, not a document. When a finance system arrived, limits were configured loosely to avoid blocking orders, and nobody came back to tighten them.

A second cause is that limits are tied to people, not roles. When someone moves or leaves, their limits go with them or linger in the system. A related problem, where manager changes are not reflected in approval routes, is covered in [when a manager change in HR never reaches approvals](/discovery/when-a-manager-change-in-hr-never-reaches-approvals-reviews-and-org-charts/).

## A practical intervention

Write the delegation of authority. Draft a one or two page matrix that lists roles, not names, and for each role states the maximum amount it can approve per transaction type: purchase requests, orders, contracts, payments and expense claims. Include rules for amounts above the top limit.

Get it approved. Have the board or owners approve the matrix, and record the date. Set a review date, usually annually.

Configure the system. Load the limits into the finance or purchasing system against roles or users. Remove unlimited approval settings except where the matrix grants them. Set substitutes for leave periods.

Connect it to role changes. Make updating approval limits part of the process for promotions, transfers and departures, so the system follows the organisation chart.

Publish it. Make the matrix easy for every manager to find, so nobody has to ask. The pattern in [when staff need to ask who approves what](/patterns/when-staff-need-to-ask-who-approves-what/) shows the cost of leaving it hidden.

## Diagnostic questions

- Is there a written, approved document that states each role's approval limits, and when was it last reviewed?
- How many users in your finance system have unlimited approval rights?
- If you asked five managers their approval limit, would their answers match the document?
- When a manager changes roles, who updates their approval limits in the system?
- Can you show an auditor that last month's large purchases were approved within authority?

## What good looks like

A short, approved delegation of authority sets limits by role and transaction type. The same limits are configured in the finance and purchasing systems, with unlimited rights reserved for the few roles that need them. Role changes trigger limit updates. Every manager can find the matrix, approvals within limit flow quickly, and approvals above limit go automatically to the right person.

## Where Mellorca fits

Mellorca helps businesses draft a delegation of authority matrix, configure approval limits in their finance or purchasing system and link limit changes to role changes, through [digital operations improvement](/services/digital-operations-improvement/). Related reading on access and governance sits under our [security, access and compliance](/topics/security-access-and-compliance/) topic.

## Practical next actions

1. Export the current approval settings from your finance system and list every user with unlimited approval rights.
2. Ask each manager to state their understood approval limit and compare the answers.
3. Draft a delegation of authority matrix by role and transaction type, with limits and escalation rules.
4. Have the matrix approved by the board or owners and set an annual review date.
5. Configure the approved limits in the system, removing unlimited rights that the matrix does not grant.
6. Add an approval limit update step to the process for promotions, transfers and departures.

## Common questions

### Should approval limits be set by person or by role?

By role wherever possible. Role-based limits stay correct when people move, and the matrix stays short. Individual exceptions can be recorded separately with a reason.

### What about approvals when a manager is on leave?

Name a substitute approver with the same or higher limit, and record it in the system. Avoid passing approval rights to a junior colleague whose own limit is lower.

### Who should approve the delegation of authority itself?

The board or the owners, because they are delegating their authority to commit the business. Record the approval date and review the matrix at least once a year.

*Method note: the scenario in this article is illustrative and not drawn from a specific client. Approval user and workflow features come from Microsoft documentation; the signing limit definitions come from archived Dynamics AX documentation and are cited for the concept only. Other systems offer comparable features. No savings or loss figures are claimed.*
