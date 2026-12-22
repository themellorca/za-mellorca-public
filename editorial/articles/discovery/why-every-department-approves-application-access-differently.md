---
hub: discovery
record_id: DISC-006
slug: why-every-department-approves-application-access-differently
title: Application access requests are approved differently by every department
description: Finance approves by email, operations by form, sales not at all. Why access approval needs one rule per bundle of access, and a record you can produce on request.
lead: Finance approves by email, operations by form, sales not at all. Why access approval needs one rule per bundle of access, and a record you can produce on request.
category: Identity & Access Lifecycle
published_date: 2026-12-21
updated_date: 2026-12-21
eyebrow: Identity & Access Lifecycle
problem_domain: Identity & Access Lifecycle
problem_owner: Head of IT or identity and access lead, with business system owners approving sensitive access
budget_owner: Chief information officer, chief operating officer or managing director
sources:
  - Identity and access management | https://www.ncsc.gov.uk/collection/10-steps/identity-and-access-management
  - https://www.gov.za/sites/default/files/gcis_document/201409/3706726-11act4of2013protectionofpersonalinforcorrect.pdf | https://www.gov.za/sites/default/files/gcis_document/201409/3706726-11act4of2013protectionofpersonalinforcorrect.pdf
  - What is entitlement management? - Microsoft Entra ID Governance | https://learn.microsoft.com/en-us/entra/id-governance/entitlement-management-overview
  - Change approval settings for an access package in entitlement management - Microsoft Entra - Microsoft Entra ID Governance | https://learn.microsoft.com/en-us/entra/id-governance/entitlement-management-access-package-approval-policy
related:
  - Contractor accounts are created without a reliable end date | /discovery/contractor-accounts-created-without-a-reliable-end-date/
  - Access reviews that run on spreadsheets and email attestations | /discovery/access-reviews-run-on-spreadsheets-and-email-attestations/
  - Service accounts nobody owns: who answers for the logins your systems use? | /discovery/service-accounts-with-no-business-owner/
summary: Finance approves by email, operations by form, sales not at all. Why access approval needs one rule per bundle of access, and a record you can produce on request.
layout: plain
---
In the finance department, a new analyst gets access to the accounting system after an email to the financial controller. In operations, access to the warehouse system needs a form signed by the operations manager and a ticket to IT. In sales, anyone already on the CRM can ask the CRM administrator directly, and the administrator usually just adds them. Marketing has its own tools and grants access itself. Every route works. None of them matches the others, and nobody can say afterwards who approved what.

This is how access approval tends to look in a growing business. Each department set up its own habit when it adopted its systems, and the habits were never brought together.

## What the inconsistency looks like

The symptoms are easy to recognise once you look for them:

- Some requests are approved by a line manager, some by a system owner, some by IT and some by nobody.
- Approvals are recorded in email, chat, paper forms or not at all.
- Requesters do not know where to ask, so they ask whoever they know.
- Access to the same level of sensitive data is guarded tightly in one department and loosely in another.
- When an auditor or a client asks who approved a person's access, the answer takes days to assemble.

The underlying need behind searches for this problem is a single, explainable rule for who approves access to what, applied the same way across the business, with a record that can be produced on request.

## What good practice expects

The UK National Cyber Security Centre's guidance on [identity and access management](https://www.ncsc.gov.uk/collection/10-steps/identity-and-access-management) recommends a policy that defines who should have access to which systems, data or functions, why, and under what circumstances. It also suggests identifying actions that need more than one person to perform or authorise, and maintaining a joiners, movers and leavers process so access changes when people's roles do. Department-by-department habits make all of these hard, because there is no single policy to apply.

In South Africa there is a legal dimension too. Section 19 of the [Protection of Personal Information Act](https://www.gov.za/sites/default/files/gcis_document/201409/3706726-11act4of2013protectionofpersonalinforcorrect.pdf) requires a responsible party to secure the integrity and confidentiality of personal information by taking appropriate, reasonable technical and organisational measures to prevent unlawful access. Controlling who is allowed into systems that hold customer and employee information is one of the most basic of those measures, and it is hard to show that the control is reasonable if every department applies a different one.

## How identity platforms approach it

Identity platforms already support a consistent model. Microsoft's overview of [entitlement management](https://learn.microsoft.com/en-us/entra/id-governance/entitlement-management-overview) describes the same challenge: people often do not know what access they should have, and have difficulty finding the right person to approve it. Its answer is an access package, a bundle of the groups, applications and sites a role needs, governed by a policy that states who can request it, who must approve and when access expires. The documentation on [access package approval settings](https://learn.microsoft.com/en-us/entra/id-governance/entitlement-management-access-package-approval-policy) shows single-stage and multi-stage approval, approvers such as the requester's manager or a named resource owner, fallback and alternate approvers, a time limit after which unanswered requests are denied, and optional justification from both requester and approver.

You do not need this particular product to apply the idea. The useful lesson is the structure: approval rules are attached to a defined bundle of access, written down once and applied the same way whoever asks.

## Who owns the problem, and why headcount growth exposes it

The head of IT or whoever looks after identity and access usually owns the problem. The budget sits with the chief information officer or chief operating officer, and in smaller businesses with the managing director.

Headcount growth is the usual trigger. With ten new people a year, informal routes cope. With ten a month, IT is answering the same questions repeatedly, new starters wait, and managers start granting access themselves wherever they can, which widens the inconsistency further. For the waiting side of the problem, see [why new employees wait days for system access](/discovery/why-new-employees-wait-for-system-access/).

## What it costs

Inconsistent approval costs time in three places: requesters chasing the right person, approvers being asked about systems they do not understand, and IT reconstructing approval history for audits and client security questionnaires. It also creates risk. Access approved loosely is rarely reviewed, and it tends to accumulate, which is how people end up with [more access than the job needs](/impact/employees-more-system-access-than-job-requires-excess-permissions-cost/). When someone changes role, old access is easier to leave in place than to unpick, as described in [staff keeping old access after role changes](/discovery/staff-keep-old-application-access-after-they-change-roles/).

## Root cause

The root cause is that approval rules are attached to departments' habits rather than to the access being requested. Nobody has decided, for each system or bundle of access, who is accountable for saying yes. Without that decision, each department fills the gap in its own way.

## A practical intervention

1. **List the systems and their owners.** For each business application, name a business owner who understands what the access allows.
2. **Group access into a few standard bundles per role.** Most people in a role need the same set. Bundles reduce the number of individual decisions.
3. **Write one approval rule per bundle.** Typically the line manager approves standard role access, and the system owner adds a second approval for sensitive data or administrator rights.
4. **Use one front door.** All requests go through one form or portal that records who asked, who approved, when and why.
5. **Add expiry and review.** Time-limit non-standard access and review it on a schedule.

## Diagnostic questions

- Could you produce, within an hour, a record of who approved a particular employee's access to your finance system?
- Does every business application have a named owner outside IT?
- Do two departments approve access to similarly sensitive data in different ways?
- How do new starters find out where to request access?

## What good looks like

Every request follows the same route and leaves the same record. Approvers are asked only about access they are accountable for. Standard role access is granted quickly, and sensitive access gets a second look. When a client or auditor asks how access is controlled, the business can show one written rule and the records that prove it is applied.

## Where Mellorca fits

Mellorca helps businesses map their applications and owners, design role-based access bundles and approval rules, and implement a single request and approval route using the identity tools they already have.

## Practical next actions

1. List your business applications and name a business owner for each one.
2. Collect the current approval route for each application, including where approvals are recorded.
3. Define standard access bundles for your five most common roles.
4. Write a single approval rule per bundle, with a second approver for sensitive data and administrator access.
5. Route all access requests through one form or portal that keeps a record of requester, approver, date and reason.
6. Schedule a quarterly review of non-standard access, starting with systems that hold personal information.

## Method note

Product references illustrate a common design pattern and are not recommendations. This article is not legal advice on POPIA compliance.
