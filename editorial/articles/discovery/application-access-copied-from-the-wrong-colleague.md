---
hub: discovery
record_id: DISC-019
slug: application-access-copied-from-the-wrong-colleague
title: “Same access as Thandi”: when entitlements are copied from the wrong colleague
description: Cloning a peer's access copies their accumulated extras and misses what the role really needs. Why role baselines beat colleague templates, and how to set them up.
lead: Cloning a peer's access copies their accumulated extras and misses what the role really needs. Why role baselines beat colleague templates, and how to set them up.
category: Identity & Access Lifecycle
published_date: 2026-12-22
updated_date: 2026-12-22
eyebrow: Identity & Access Lifecycle
problem_domain: Identity & Access Lifecycle
problem_owner: Head of IT or identity lead, with line managers and application owners defining role baselines
budget_owner: Chief operating officer or chief information officer
sources:
  - Govern access with an organizational role model - Microsoft Entra ID Governance | https://learn.microsoft.com/en-us/entra/id-governance/identity-governance-organizational-roles
  - What is entitlement management? - Microsoft Entra ID Governance | https://learn.microsoft.com/en-us/entra/id-governance/entitlement-management-overview
  - Identity and access management | https://www.ncsc.gov.uk/collection/10-steps/identity-and-access-management
related:
  - Application access requests are approved differently by every department | /discovery/why-every-department-approves-application-access-differently/
  - Admin rights granted over chat: why privileged access needs a request trail | /discovery/privileged-access-granted-through-informal-chat-messages/
  - Service accounts nobody owns: who answers for the logins your systems use? | /discovery/service-accounts-with-no-business-owner/
summary: Cloning a peer's access copies their accumulated extras and misses what the role really needs. Why role baselines beat colleague templates, and how to set them up.
layout: plain
---
A new credit controller starts at a Johannesburg distribution business. The onboarding form has one line under system access: "Same as Thandi." Thandi is the obvious model, because she sits at the next desk and does similar work. What nobody remembers is that Thandi spent a year covering for the accounts payable clerk, and still holds the right to capture and release supplier payments. The new credit controller now has it too, on her first day, without anyone deciding she should.

In another branch the opposite happens. A sales coordinator is set up "like the other coordinators", but the colleague chosen as the template works in a different region with a different price list, so the newcomer spends her first week unable to quote for her own customers while tickets go back and forth.

Copying access from a colleague is one of the most common ways businesses set up application access. It is fast and it usually gets people working. Its weakness is that it copies whatever the colleague happens to hold, including access that was never meant for the role, and misses access that the colleague's slightly different job never needed.

## The problem in plain language

When nobody has written down what each role should have, the easiest reference is a person. Managers name a peer, and IT clones that person's groups, application roles and permissions. The clone is only as good as the template. If the template has accumulated extra rights from earlier roles, projects or cover arrangements, the new person inherits them. If the template is in a slightly different job, the new person gets the wrong set.

The result is two failures at once. Some people have too much access, which is a control and privacy risk. Others have too little, which shows up as delays, repeated tickets and workarounds such as borrowing a colleague's login. Because every case starts from a different template, no two people in the same role end up with the same access.

This differs from [staff keeping old access after a role change](/discovery/staff-keep-old-application-access-after-they-change-roles/), which is about removal when someone moves. Here the problem starts at the moment access is granted, because the reference point is a person rather than a role.

## What the business is actually trying to solve

Heads of IT and operations managers describe this as "new starters never get the right access first time", "two people in the same job have completely different permissions" or "the auditor found a creditors clerk who can release payments". What they need is a written definition of access for each common role, applied the same way to everyone in that role, so that the template is the role and not whoever sits nearby.

## Evidence and system mechanism

Role-based access control is the established answer. Microsoft's guidance on [governing access with an organisational role model](https://learn.microsoft.com/en-us/entra/id-governance/identity-governance-organizational-roles) explains that by assigning a user attributes such as job title and project assignments, the user can be granted the tools and data their job needs, and that when those attributes change, access only required for the previous position is automatically blocked. It describes representing an organisational role, such as sales representative, as a bundle that includes the access rights that role typically needs across multiple resources, with automatic assignment based on attributes like department, request-based assignment with manager approval for optional extras, recurring reviews, and rules that mark two roles as incompatible for separation of duties.

Microsoft's overview of [entitlement management](https://learn.microsoft.com/en-us/entra/id-governance/entitlement-management-overview) sets out the problems this is meant to solve: people may not know what access they or their direct reports should have, may struggle to find the right person to approve it, and once access is assigned they could hold on to it longer than their business needs require. It describes access packages as bundles of the resources an identity needs to perform a task, governed by policies that say who can request, who must approve and when access expires.

The UK National Cyber Security Centre's guidance on [identity and access management](https://www.ncsc.gov.uk/collection/10-steps/identity-and-access-management) makes the same point in general terms. It recommends a policy defining who should have access to which systems and why, and advises reviewing user accounts and systems for unnecessary privileges on a regular basis. A role definition is the practical form of that policy; a copied colleague is not.

## Who owns the problem, and why it becomes urgent

The head of IT or identity lead usually owns the access process, while line managers and system owners own the decision about what a role needs. Budget for fixing it typically sits with the COO or CIO.

The trigger is often an audit sample that finds a segregation of duties conflict, such as someone who can both create suppliers and pay them. Other triggers are a hiring wave, opening a new branch, a complaint that new starters cannot work in their first week, or a licence review that shows seats assigned to people who never use the application. The wider pattern is described in [when everyone has more system access than their job needs](/patterns/when-everyone-has-more-system-access-than-their-job-needs/).

## Economic consequence

- **Fraud and error exposure.** Inherited rights can break segregation of duties in finance, payroll and procurement, which raises the chance and size of a loss.
- **Lost productive time.** New starters wait for access their template did not have, and IT handles repeat tickets for the same role.
- **Licence waste.** Paid seats are cloned onto people whose job never uses the application.
- **Audit effort.** Every inconsistent case has to be explained one person at a time.

## Root cause

The root cause is the absence of written role definitions for access. Without them, a person becomes the template by default. A second cause is that the onboarding form asks the manager to name a colleague, which invites the shortcut. A third cause is that access accumulates on the template over time and nobody reviews it, so every copy spreads the accumulated extras further.

## Practical intervention

Start with the roles that matter most: the five or ten most common jobs, and any role that touches payments, payroll, supplier records or personal information. For each, ask the line manager and system owners to list the access the role needs, and record it as a baseline. Use the access people in that role actually hold as input, but question every difference rather than accepting the largest set.

Change the onboarding form so that managers choose a role, not a colleague. Allow optional extras as separate requests with their own approval, and record which access is baseline and which is an exception.

Mark conflicting combinations, such as supplier maintenance and payment release, so that they cannot be granted to the same person without a specific approval.

Finally, compare current staff against the baselines, clean up what is wrong and repeat the comparison on a schedule. Our [security, access and compliance topic page](/topics/security-access-and-compliance/) covers related controls.

## What good looks like

A new starter's access is set from a role definition, and they can work on day one. Two people in the same role hold the same baseline access, and any extra is recorded with an approval. Conflicting rights are blocked by default. Nobody asks for access "the same as" a colleague, because the role makes that unnecessary.

## Where Mellorca fits

Mellorca's [digital systems audit](/services/digital-systems-audit/) compares the access people actually hold with what their roles need, highlights segregation of duties conflicts and helps managers agree baseline access for each role, which then becomes the template for onboarding.

## Practical next actions

1. Count how many access requests in the last quarter named a colleague as the template.
2. Pick your five most common roles and one high-risk finance role, and write down the baseline access for each with the manager and system owners.
3. Change the onboarding form so that managers select a role and request extras separately.
4. List the combinations of rights that must not be held by one person, starting with supplier, payment and payroll functions.
5. Compare current staff in those roles against the baselines and remove access that does not fit.
6. Review role baselines with system owners twice a year.

## Common questions

### Is copying a colleague's access always wrong?

Not always, but it is only safe when the colleague's access has been checked against a role definition. Without that check, you copy whatever has accumulated on their account.

### How detailed should a role definition be?

Detailed enough to name each application and the permission level within it. Start with the main business applications and refine over time, rather than trying to capture every shared folder on the first pass.

### What if two people in the same job genuinely need different access?

Give them the same baseline and handle the difference as a recorded extra with its own approval. That keeps the role clean and makes exceptions visible.

*Method note: the scenarios are illustrative. Vendor documentation is cited to show a common role-based design pattern, not as a product recommendation.*
