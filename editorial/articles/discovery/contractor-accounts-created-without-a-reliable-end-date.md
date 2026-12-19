---
hub: discovery
record_id: DISC-004
slug: contractor-accounts-created-without-a-reliable-end-date
title: Contractor accounts are created without a reliable end date
description: Contractors get network, email and application access on day one, but the date their engagement ends is never recorded where the access systems can use it. Why that happens and how to make every contractor account expire on time.
lead: Contractors get network, email and application access on day one, but the date their engagement ends is never recorded where the access systems can use it. Why that happens and how to make every contractor account expire on time.
category: Identity & Access Lifecycle
published_date: 2026-12-18
updated_date: 2026-12-18
eyebrow: Identity & Access Lifecycle
problem_domain: Identity & Access Lifecycle
problem_owner: Head of IT or identity and access lead
budget_owner: CIO or COO
sources:
  - Set-ADAccountExpiration (ActiveDirectory) | https://learn.microsoft.com/powershell/module/activedirectory/set-adaccountexpiration
  - What are lifecycle workflows? - Microsoft Entra ID Governance | https://learn.microsoft.com/en-us/entra/id-governance/what-are-lifecycle-workflows
  - What is entitlement management? - Microsoft Entra ID Governance | https://learn.microsoft.com/en-us/entra/id-governance/entitlement-management-overview
related:
  - Why new employees wait days for access to the systems they need | /discovery/why-new-employees-wait-for-system-access/
  - Why system timestamps put transactions in the wrong reporting period | /discovery/source-system-timestamps-create-inconsistent-period-reporting/
  - Risk acceptances expire without reassessment | /discovery/why-accepted-risks-need-expiry-dates-and-reassessment/
summary: Contractors get network, email and application access on day one, but the date their engagement ends is never recorded where the access systems can use it. Why that happens and how to make every contractor account expire on time.
layout: plain
---
A Pretoria financial services firm brings in eight contractors for a six-month systems project. IT creates their accounts from a ticket that lists names, a cost centre and the applications they need. The end date is in the purchase order and in the project plan, but not in the directory. The project runs late, two contractors leave early, three are extended by email and one moves to another project. A year later, an access review finds four contractor accounts still active, one of them with administrator rights, and nobody can say with confidence which engagements are still running.

## The problem in plain language

Employees have a reliable start and end in the HR or payroll system, and most businesses at least try to link account removal to that record. Contractors, consultants, temporary staff and agency workers usually sit outside it. They are engaged through procurement, a project budget or a manager's request, and their identity is created from a ticket. The end date, if it exists anywhere, lives in a contract or purchase order that the access systems never see. Extensions are agreed informally. Early departures are mentioned to the manager but not to IT. The result is a population of accounts whose expected end is unknown.

## What the buyer is actually trying to solve

The head of IT or identity and access lead looking at this problem wants a simple guarantee: every non-employee account has an owner and an end date, and the account stops working on that date unless someone with authority extends it. The related questions are where the authoritative end date should come from, who should be asked to confirm extensions, and how to clean up the accounts that already exist without breaking work in progress.

## Evidence and system mechanism

### Directories can enforce an expiry, but only if someone sets it

Active Directory has supported account expiry for a long time. Microsoft's reference for the [Set-ADAccountExpiration](https://learn.microsoft.com/powershell/module/activedirectory/set-adaccountexpiration) command describes setting an expiration time for a user, computer or service account, either as an exact date or as a period from now, and shows an example of applying a 60-day expiry to every member of a group. The mechanism is simple and widely available. The gap in most businesses is not the feature but the absence of a trusted date to put into it at the moment the account is created.

### Lifecycle tools are built around joiner, mover and leaver events

Microsoft's overview of [lifecycle workflows](https://learn.microsoft.com/en-us/entra/id-governance/what-are-lifecycle-workflows) in Entra ID Governance describes managing users through joiner, mover and leaver phases, with tasks triggered by user attributes such as a hire date. It names timely revocation of access for people no longer tied to the organisation as a core goal, and describes automating the disabling and removal of accounts. These workflows depend on lifecycle dates being present on the user record. If a contractor's leave date is never captured, there is nothing for the workflow to trigger on.

### Time-limited assignments shift the default from keep to expire

The same platform's [entitlement management](https://learn.microsoft.com/en-us/entra/id-governance/entitlement-management-overview) documentation describes access packages whose policies define who can request access, who approves it, and how long the assignment lasts before it expires, with recurring access reviews. It notes that people can hold on to access longer than required and that this is compounded for identities from partner organisations. Time-limited assignment reverses the default: access ends unless someone renews it, rather than continuing unless someone remembers to remove it.

## Why this becomes urgent

Mergers and restructures are the classic trigger. Contractors are brought in to integrate systems, extend capacity or cover vacancies, often in large numbers and under time pressure. Entities with different processes are combined, and nobody has a single list of who is a contractor and when they finish. Other triggers include an access review or audit finding of active accounts for people who have left, a security incident involving a dormant account, and software licence true-ups that reveal paid seats assigned to people who no longer work there.

## Economic consequence

Accounts that outlive their purpose carry risk and cost. They are an entry point for misuse, either by the former contractor or by someone who obtains their credentials, and they are less likely to be watched. Each one may hold paid licences for email, collaboration and business applications. Access reviews take longer because reviewers must investigate each unfamiliar name. Audit findings require remediation projects. On the other side, when IT cleans up aggressively without good data, contractors who are still working lose access mid-task, which stops project work and generates urgent support calls.

## Root cause

- **No authoritative source for non-employees.** HR systems often exclude contractors, so there is no record that access systems can follow.
- **End dates captured in the wrong place.** The date sits in a purchase order, contract or project plan, not on the identity.
- **Extensions agreed informally.** Managers extend engagements by email or verbally, and the change never reaches IT.
- **No accountable sponsor.** Accounts are not tied to a named internal person responsible for confirming the engagement continues.
- **Expiry treated as optional.** Account creation allows a blank end date, so it stays blank.

## What good looks like

Every non-employee identity is created from a single intake record that requires a sponsor, an organisation, an engagement reference and an end date. The end date is set on the account and on each application assignment at creation. Before the date arrives, the sponsor is asked to confirm an extension, and if they do not respond, access ends as planned. Early departures are recorded by the sponsor in the same place. Access reviews show non-employees separately with their sponsor and end date. The business can produce, on request, a list of all active contractors and when each is due to finish.

This problem is closely related to [supplier access that survives after engagements end](/discovery/why-supplier-access-survives-after-engagements-end/), [leavers keeping their accounts when offboarding is a manual checklist](/discovery/leavers-keep-their-accounts-when-offboarding-is-a-manual-checklist/) and [staff keeping old access after changing roles](/discovery/staff-keep-old-application-access-after-they-change-roles/). The focus here is the moment of creation: whether a contractor's account is born with an end date the systems can act on.

## Diagnostic questions

- How many active accounts belong to contractors, consultants or temporary staff, and how do you know?
- What share of those accounts has an expiry date set in the directory?
- Does every contractor account have a named internal sponsor?
- How are extensions and early departures communicated to IT today?
- When did your last access review find accounts for contractors who had already left?

## Practical next actions

1. Produce a list of all non-employee accounts with sponsor, organisation and any recorded end date, and mark the gaps.
2. Ask each sponsor to confirm or end every account on the list within a fixed period, and set an expiry date on those confirmed.
3. Make end date and sponsor mandatory fields on the contractor account request, with a maximum default duration.
4. Configure the directory and key applications to expire access on that date, using time-limited assignments where available.
5. Send sponsors an automatic reminder before expiry with a simple extend or end option.
6. Report monthly on contractor accounts without end dates, overdue expiries and extensions granted.

## Where Mellorca fits

Mellorca helps IT teams design the contractor intake, connect it to the directory and applications, and set up expiry and sponsor confirmation. This work sits within [systems implementation and integration](/services/systems-implementation-integration/), often starting with a clean-up of existing non-employee accounts.

## Method note

This article draws on Microsoft documentation for Active Directory account expiry and Entra ID Governance lifecycle workflows and entitlement management. Similar capabilities exist in other identity platforms; the principle of setting an end date at creation applies regardless of tool. The opening example is illustrative.
