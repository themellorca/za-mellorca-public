---
hub: insights
record_id: INS-410
slug: why-identity-and-access-design-matters-to-operations
title: Why Identity and Access Design Matters to Operations
description: Access design decides whether new staff can start, whether automations survive resignations, whether changes can be traced and whether anyone can recover the system on a bad day.
lead: Access design decides whether new staff can start, whether automations survive resignations, whether changes can be traced and whether anyone can recover the system on a bad day.
category: Systems and Data
published_date: 2026-12-28
updated_date: 2026-12-28
eyebrow: Systems and Data
sources:
  - Best practices for Microsoft Entra roles - Microsoft Entra ID | https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/best-practices
  - Manage emergency access admin accounts - Microsoft Entra ID | https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/security-emergency-access
  - Section 19 Security measures on integrity and confidentiality of personal information - POPIA | https://popia.co.za/section-19-security-measures-on-integrity-and-confidentiality-of-personal-information/
related:
  - How to Eliminate Repeated Data Entry | /insights/how-to-eliminate-repeated-data-entry-one-source-of-truth-per-fact/
  - How to tell whether you have a people problem or a systems problem | /insights/how-to-tell-whether-you-have-a-people-problem-or-a-systems-problem/
  - What to decide before configuring a new platform | /insights/what-to-decide-before-configuring-a-new-platform/
summary: Access design decides whether new staff can start, whether automations survive resignations, whether changes can be traced and whether anyone can recover the system on a bad day.
layout: plain
---
Identity and access are usually filed under security: passwords, multi-factor prompts, the IT person's worries. Yet the most common access problems a small or mid-sized business experiences are not breaches. They are a new salesperson who cannot quote for her first three days because nobody set up her CRM licence; a monthly report that stops running because it was scheduled under the account of someone who resigned; an invoice approved by "admin" when five people share that login and nobody knows which one clicked; a weekend outage that cannot be fixed because the only administrator is on leave with the only authenticator app on their phone.

Each of these is an operations failure caused by how identities and permissions were designed, or not designed. This article looks at access from that angle: how it decides whether work can start, continue, be traced and recover.

## Joiners: work cannot start without access

A new employee's first productive day depends on several accounts being ready: email, the line-of-business system, the CRM, file shares, perhaps a banking or payroll portal with restricted rights. When these are created by request, one at a time, by whoever remembers, new staff lose days and borrow colleagues' logins to get by. That borrowing becomes habit.

The fix is to define access by role rather than by person. Write down, for each job in the business, which systems and which permission levels it needs. When someone joins as an "accounts clerk" or "field technician", the role defines their starting access and can be set up before day one. Our article on [CRM roles, decisions and permissions](/insights/how-crm-ownership-should-work-roles-decisions-and-permissions/) applies the same thinking within a single system.

## Movers: access piles up quietly

When people change jobs inside the business, they typically gain the access of the new role and keep the old one. After a few moves, a long-serving employee can approve payments, edit price lists and export the whole customer database, none of which their current job needs. Microsoft's [best practices for Entra roles](https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/best-practices) make this point about administrators: people move teams, and without regular review they can amass unnecessary access over time. The same guidance recommends least privilege, which it describes as granting exactly the permissions needed, over a specific scope, for a specific period.

Operationally, excess access is a problem even with trustworthy staff. It makes mistakes larger, because the wrong person can change the wrong thing, and it muddies accountability, because many people could have made any given change.

## Leavers: two opposite failures

When someone leaves, businesses tend to fail in one of two ways. Either access is not removed, leaving a former employee able to sign in to email or cloud systems for months, or access is removed abruptly and things break. The second failure surprises people. Reports, scheduled exports, integrations and automated workflows are often set up under the personal account of whoever built them. Disable that account and the automation stops, sometimes without any alert.

Automations and integrations should run under dedicated service identities owned by the business, documented with their purpose and an internal owner, not under a person's login. Our guide to [designing workflows that survive staff changes](/insights/how-to-design-workflows-that-can-survive-staff-changes/) covers the broader version of this risk.

## Shared logins destroy the record

Shared accounts feel efficient. In practice they remove the ability to answer basic operational questions: who approved this refund, who changed this customer's bank details, who deleted that file? When something goes wrong, the business cannot tell whether it was a training issue, a process gap or misconduct, so it cannot fix the right thing. Named individual accounts are a precondition for any useful audit trail; our article on [what audit trails should exist](/insights/what-audit-trails-should-exist-for-automated-decisions/) explains what that record should contain.

There is also a legal dimension. Section 19 of the Protection of Personal Information Act, published on [popia.co.za](https://popia.co.za/section-19-security-measures-on-integrity-and-confidentiality-of-personal-information/), requires a responsible party to secure personal information through appropriate, reasonable technical and organisational measures, to identify foreseeable risks, maintain safeguards, verify that they are effective and update them. Shared logins and stale accounts make it hard to show that any of this is happening.

## Single points of access are single points of failure

Many small businesses have exactly one administrator for their email and cloud platform, often the owner or one technically minded employee, with multi-factor authentication tied to one phone. If that phone is lost, or that person is unavailable, nobody can reset passwords, unlock accounts or restore access during an outage.

Microsoft's guidance on [emergency access accounts](https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/security-emergency-access) describes the scenarios plainly: an administrator leaving the organisation, a lost device or unavailable phone network preventing multi-factor sign-in, or a configuration that leaves nobody able to approve administrative access. It recommends at least two emergency accounts not tied to any individual, with strong authentication, stored securely, monitored for use and tested at least every ninety days. The same best-practice page recommends keeping full administrators to fewer than five people. Between "one" and "everyone" there is a sensible middle: two or three named administrators, plus emergency access that is tested.

## Designing access as part of operations

None of this requires an enterprise identity programme. A small business can get most of the benefit from a handful of decisions:

- **A role catalogue.** A one-page table of jobs and the systems and permission levels each needs.
- **A joiner, mover and leaver checklist** triggered by HR events, not by someone remembering, covering every system in the catalogue.
- **Named accounts for everyone** and an end to shared logins for anything that changes data or money.
- **Service identities for automations**, owned by the business and documented.
- **Two or more administrators** for critical platforms, plus tested emergency access.
- **A periodic access review**, quarterly for sensitive systems, where each manager confirms who should still have what.

## A hypothetical example

Consider a hypothetical Johannesburg logistics company with sixty staff. Its weekly customer-billing export failed one Monday, and it took two days to discover that the export ran under the account of an operations manager who had left the previous Friday. The investigation also found four shared logins in the transport system, eleven active accounts for former employees and one administrator for email. The company built a role catalogue, moved scheduled jobs to service accounts, issued named logins, appointed a second administrator and added access steps to the HR exit checklist. The aim was not tighter security for its own sake, but fewer surprises in daily operations.

## Practical next actions

1. List every system that holds business data or moves money, and who currently has access and at what level.
2. Write a one-page role catalogue describing the access each job needs.
3. Identify every report, export, integration and automation running under a personal account and move it to a documented service identity.
4. Replace shared logins with named accounts wherever data or money can be changed.
5. Make sure each critical platform has at least two administrators and tested emergency access.
6. Tie joiner, mover and leaver access steps to HR events and review sensitive access every quarter.
