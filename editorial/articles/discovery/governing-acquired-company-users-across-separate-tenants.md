---
hub: discovery
record_id: DISC-022
slug: governing-acquired-company-users-across-separate-tenants
title: After an acquisition: governing staff who still sit in a separate tenant
description: The deal closes but the acquired company keeps its own tenant, rules and leavers. How to apply minimum controls fast and link cross-tenant access to employment.
lead: The deal closes but the acquired company keeps its own tenant, rules and leavers. How to apply minimum controls fast and link cross-tenant access to employment.
category: Identity & Access Lifecycle
published_date: 2026-12-22
updated_date: 2026-12-22
eyebrow: Identity & Access Lifecycle
problem_domain: Identity & Access Lifecycle
problem_owner: Group CIO or head of IT, with the acquisition integration lead
budget_owner: Group chief financial officer or chief executive, through the integration budget
sources:
  - Configuring multitenant user management in Microsoft Entra ID - Microsoft Entra | https://learn.microsoft.com/en-us/entra/architecture/multi-tenant-user-management-introduction
  - Common considerations for multitenant user management in Microsoft Entra ID - Microsoft Entra | https://learn.microsoft.com/en-us/entra/architecture/multi-tenant-common-considerations
  - What is cross-tenant synchronization in Microsoft Entra ID? - Microsoft Entra ID | https://learn.microsoft.com/en-us/entra/identity/multi-tenant-organizations/cross-tenant-synchronization-overview
  - https://www.gov.za/sites/default/files/gcis_document/201409/3706726-11act4of2013protectionofpersonalinforcorrect.pdf | https://www.gov.za/sites/default/files/gcis_document/201409/3706726-11act4of2013protectionofpersonalinforcorrect.pdf
related:
  - When HR and IT disagree about whether an employee still works here | /discovery/hr-and-it-disagree-about-whether-an-employee-is-still-active/
  - Staff keep old application access after they change roles | /discovery/staff-keep-old-application-access-after-they-change-roles/
  - Dormant user accounts that stay active long after anyone uses them | /discovery/dormant-user-accounts-stay-active-long-after-use-stops/
summary: The deal closes but the acquired company keeps its own tenant, rules and leavers. How to apply minimum controls fast and link cross-tenant access to employment.
layout: plain
---
Eight months after a Gauteng logistics group bought a smaller courier company, the two businesses still run on separate Microsoft 365 tenants. The courier's staff have their own email domain, their own administrator, their own password rules and no multifactor authentication on half the accounts. Group staff who need the courier's systems were invited in as guests one at a time. Courier managers who need the group's finance reports were sent copies by email because nobody could agree how to give them access. When the group's auditor asks for a list of everyone who can reach the finance system, the answer covers only one tenant. Nobody is sure who the courier's leavers were, because the courier's HR records sit in a different payroll system.

Acquisitions bring people, customers and systems. They also bring a second identity estate, with its own accounts, rules and gaps. Until the two are brought under one set of controls, the group cannot govern access consistently, however good its own processes are.

## The problem in plain language

An acquired company usually arrives with its own directory or cloud tenant. Moving everyone across immediately is rarely practical: email, files, devices and line-of-business systems all depend on the existing setup, and the deal team wants the business to keep trading on day one. So the tenants stay separate, sometimes for years.

In the meantime, collaboration happens through workarounds. Staff are invited into each other's tenants as guests, often by whoever needs them, and those guest accounts are not linked to the person's real employment status. Policies differ: one tenant requires multifactor authentication and managed devices, the other does not. Access reviews, leaver processes and privileged access controls run in the parent tenant but not in the acquired one, or run differently. The group ends up with two standards of control and no single view of who has access to what.

## What the business is actually trying to solve

CIOs and integration leads describe this as "we cannot see the acquired company's users", "leavers in the subsidiary keep access to group systems" or "our security policies do not apply to the new business yet". The underlying need is a deliberate identity plan for the period before full integration: which tenant is authoritative for each person, how cross-tenant accounts are created and removed automatically, and which minimum controls apply everywhere from the start.

## Evidence and system mechanism

Microsoft's guidance on [multitenant user management](https://learn.microsoft.com/en-us/entra/architecture/multi-tenant-user-management-introduction) states that it recommends a single tenant when possible, because provisioning users into one tenant gives a unified view of resources and a single set of policies and controls, which enables consistent lifecycle management. It acknowledges that organisations may span two or more tenants for reasons including mergers, acquisitions and divestitures, and describes three patterns for creating cross-tenant accounts: end-user-initiated invitations, scripted provisioning and automated provisioning.

The same series, in its [common considerations for multitenant user management](https://learn.microsoft.com/en-us/entra/architecture/multi-tenant-common-considerations), explains why controls drift apart. It notes that the state of the user, device or network in the user's home tenant does not carry over to the resource tenant, so an external user may not satisfy Conditional Access policies that require multifactor authentication or a compliant device unless cross-tenant access settings are configured to trust the home tenant. It recommends deny-by-default settings, requiring user assignment for applications, limiting who can invite guests, monitoring changes to cross-tenant access policies, and governing cross-tenant access with entitlement management, access reviews and lifecycle workflows.

Automation can close the lifecycle gap. Microsoft's [cross-tenant synchronization overview](https://learn.microsoft.com/en-us/entra/identity/multi-tenant-organizations/cross-tenant-synchronization-overview) describes a feature that automates creating, updating and deleting collaboration users across tenants in one organisation, with the stated goal of automatically removing accounts when a user leaves. It explains that when a user is deleted or removed from scope in the source tenant, the matching account is soft deleted in the target tenant, and that blocking sign-in at the source also blocks it at the target. It also cautions that the feature is not a migration tool, and that the source tenant remains authoritative for the user and their attributes.

For South African groups, section 19 of the [Protection of Personal Information Act](https://www.gov.za/sites/default/files/gcis_document/201409/3706726-11act4of2013protectionofpersonalinforcorrect.pdf) requires reasonable technical and organisational measures to prevent unlawful access to personal information and regular verification that safeguards work. Weaker controls in an acquired tenant that holds customer or employee data are a foreseeable risk the group now carries.

## Who owns the problem, and why it becomes urgent

The group CIO or head of IT owns the problem, usually with an integration lead from the deal team. Budget often comes from the integration budget rather than normal IT spend, which makes it important to raise the identity work early.

Triggers include the first group audit after the deal, a security incident in the acquired business, a cyber insurance renewal that asks about subsidiaries, and the moment the acquired staff need access to group finance, HR or customer systems. A slow integration often leaves cloud environments arranged around history rather than ownership, a related pattern described in [cloud accounts that reflect history instead of who owns what](/discovery/cloud-accounts-structured-by-history-not-ownership/).

## Economic consequence

- **Inherited risk.** Weaker sign-in, device and leaver controls in the acquired tenant become the group's exposure.
- **Audit and reporting gaps.** The group cannot produce one list of who can access its systems, which turns into findings and management time, as set out in [the cost of having no central record of access](/impact/no-central-record-who-has-access-to-what-access-register-audit-uncertainty-cost/).
- **Productivity loss.** Staff wait for guest invitations, sign in repeatedly across tenants or receive reports by email instead of live access.
- **Duplicated cost.** Two sets of licences, tools and administrators run in parallel for longer than planned.

## Root cause

The root cause is that identity is treated as part of the later technical migration, not as a day-one control. A second cause is that cross-tenant access is created by individual invitations rather than by an automated link to each person's home tenant, so it does not follow joiners and leavers. A third is that nobody has set the minimum controls that must apply in every tenant regardless of how long integration takes.

## Practical intervention

Begin with a baseline of the acquired tenant: users, guests, administrators, sign-in policies, multifactor coverage, devices and connected applications. Compare it with the group standard and list the gaps.

Agree a small set of minimum controls to apply in every tenant within weeks, not months: multifactor authentication for all users, protected administrator accounts, a leaver process linked to the acquired company's HR or payroll records, and a review of guests and privileged roles.

Decide the target structure: a single tenant after migration, or a long-term multitenant setup. In either case, replace ad hoc invitations with automated provisioning from each person's home tenant so that cross-tenant accounts appear and disappear with employment. Configure cross-tenant trust settings deliberately, and only with tenants the group controls.

Finally, include the acquired tenant in every group access review, audit report and privileged access process from the first cycle after the deal. Wider guidance sits on our [systems strategy and growth topic page](/topics/systems-strategy-and-growth/).

## What good looks like

Within weeks of the deal, the same minimum controls apply in both tenants. People who need access across tenants get it automatically from their home record, and lose it automatically when they leave. The group can produce one report of who has access to its key systems, whichever tenant they sit in. Full consolidation can then follow on a sensible timetable rather than under pressure.

## Where Mellorca fits

Mellorca's [digital systems architecture and roadmap](/services/digital-systems-architecture-roadmap/) service helps groups baseline an acquired company's identity estate, set the minimum controls for the interim period and plan the target structure, whether that is a single tenant or a governed multitenant setup.

## Practical next actions

1. Export users, guests, administrators and sign-in policies from the acquired tenant and compare them with the group standard.
2. Enforce multifactor authentication and protect administrator accounts in the acquired tenant first.
3. Link the acquired company's HR or payroll leavers to account removal in both tenants.
4. Replace one-off guest invitations between the companies with automated provisioning from each person's home tenant.
5. Add the acquired tenant to group access reviews, privileged access reviews and audit reports.
6. Decide and document whether the end state is one tenant or a governed multitenant structure, with a timetable.

## Common questions

### Should we merge tenants immediately after an acquisition?

Usually not on day one, because email, files and devices all depend on the existing setup. Apply minimum controls first and plan consolidation as a separate project with its own timetable.

### Are guest invitations between the two companies good enough in the meantime?

They work for a handful of people but do not follow joiners and leavers. For anything beyond a small group, automated provisioning from the home tenant is safer and less work to maintain.

### Who should own identity during integration?

The group CIO or head of IT, with a named integration lead. Identity should appear on the integration plan from the start, not wait for the technical migration.

*Method note: the scenario is illustrative. Microsoft documentation is cited because many South African groups use Microsoft 365; similar considerations apply on other platforms. This article is not legal advice on POPIA.*
