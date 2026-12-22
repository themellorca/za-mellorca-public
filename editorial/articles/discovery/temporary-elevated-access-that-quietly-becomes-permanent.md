---
hub: discovery
record_id: DISC-007
slug: temporary-elevated-access-that-quietly-becomes-permanent
title: Temporary elevated access that quietly becomes permanent
description: Admin and approval rights granted for a few days often stay for years. Why short-term elevation never ends, and how to give every grant an end date that enforces itself.
lead: Admin and approval rights granted for a few days often stay for years. Why short-term elevation never ends, and how to give every grant an end date that enforces itself.
category: Identity & Access Lifecycle
published_date: 2026-12-21
updated_date: 2026-12-21
eyebrow: Identity & Access Lifecycle
problem_domain: Identity & Access Lifecycle
problem_owner: Head of IT or security lead, with application owners for business approval rights
budget_owner: CIO, COO or managing director
sources:
  - https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf | https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf
  - What is Privileged Identity Management? - Microsoft Entra ID Governance | https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-configure
  - https://www.gov.za/sites/default/files/gcis_document/201409/3706726-11act4of2013protectionofpersonalinforcorrect.pdf | https://www.gov.za/sites/default/files/gcis_document/201409/3706726-11act4of2013protectionofpersonalinforcorrect.pdf
related:
  - Contractor accounts are created without a reliable end date | /discovery/contractor-accounts-created-without-a-reliable-end-date/
  - Service accounts nobody owns: who answers for the logins your systems use? | /discovery/service-accounts-with-no-business-owner/
  - Application access requests are approved differently by every department | /discovery/why-every-department-approves-application-access-differently/
summary: Admin and approval rights granted for a few days often stay for years. Why short-term elevation never ends, and how to give every grant an end date that enforces itself.
layout: plain
---
In March, the payroll officer at a Durban logistics firm needed administrator rights on the payroll system for two days to fix a tax table after a software update. IT granted the rights, the fix went through, and everyone moved on. In November, an external auditor lists the users who can change pay rates and bank details. The payroll officer is still on the list, alongside a consultant who needed server access during a migration last year and a branch manager who was given approval rights while a colleague was on maternity leave. Each grant was meant to last days. None of them ended.

The pattern is common in growing South African businesses. Elevated rights are handed out quickly to solve a real problem, and then nothing takes them away, because removing them was never part of the request.

## The problem in plain language

Elevated access means rights beyond what a person normally needs: administrator roles, approval limits, the ability to change master data such as supplier bank details, or access to a server or a production database. Businesses grant it temporarily for good reasons. A system needs fixing, a colleague is away, a year-end needs extra hands, an outside specialist is called in.

The grant is easy because there is a person asking for it with a deadline. The removal is hard because nobody is asking. The person who needed the access has finished and has no reason to raise a ticket. The approver assumes IT will remember. IT has no end date in the request, so the change looks permanent in the system. Months later, the temporary arrangement is indistinguishable from a normal permission.

This is different from staff who change role and keep their old access. That problem starts with an HR event. This one starts with a deliberate, short-term exception that had no expiry attached.

## What the business is actually trying to solve

Heads of IT and security leads tend to phrase it as practical questions. How do we give someone admin rights for a day without them keeping it for a year? Can we prove to the auditor that emergency access was removed? Why do we have so many administrators? The underlying need is simple to state: every grant of elevated access should carry an end date, and the end should happen without anyone having to remember it.

## Evidence and system mechanism

### Standards expect temporary access to end automatically

NIST's [Security and Privacy Controls for Information Systems and Organizations (SP 800-53 Revision 5)](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf) treats this directly. Its account management control, AC-2, has an enhancement for automated temporary and emergency account management, which says such accounts should be removed or disabled automatically after a defined period. The discussion explains why: automatic removal happens after a predefined time rather than at the convenience of the system administrator, which gives more consistent results. The same publication's least privilege control includes a periodic review of user privileges to confirm that the reasons for them are still valid, and to remove them if they are not.

The point for a business is that a temporary grant without a mechanism to end it is, in practice, a permanent grant with a story attached.

### Identity platforms can make elevation time-bound

Most identity platforms now offer a way to separate being allowed to use a powerful role from holding it all the time. Microsoft's overview of [Privileged Identity Management](https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-configure) describes this model. A person can be made eligible for a role rather than permanently active in it. To use the role, they activate it for a limited period, and the activation can require multifactor authentication, a written justification and approval from a named person. Assignments themselves can be time-bound, with start and end dates. The service also sends notifications when roles are activated, supports access reviews of who still needs each role, and keeps an audit history that can be downloaded for internal or external audit.

The documentation is careful to say that the eligible person ends up with the same access as a permanent holder while the role is active. The difference is that the access exists only when it is needed. That is exactly the gap that temporary grants fall into. You do not need this particular product to apply the idea, and many business applications have no such feature, but the design pattern of eligibility, activation, expiry and a record carries over.

### The South African legal angle

Where the systems concerned hold personal information, the [Protection of Personal Information Act](https://www.gov.za/sites/default/files/gcis_document/201409/3706726-11act4of2013protectionofpersonalinforcorrect.pdf) applies. Section 19 requires a responsible party to take appropriate, reasonable technical and organisational measures to prevent unlawful access to personal information, to identify foreseeable internal risks, and to regularly verify that its safeguards are effectively implemented. Administrator rights on an HR, payroll or customer system that outlived their purpose are a foreseeable internal risk, and a business that cannot show when they were removed will struggle to show its safeguards are working.

## Why this becomes urgent

The usual trigger is an audit or security finding: a list of administrators that is far longer than anyone expected, or a sample of emergency grants with no evidence of removal. Other triggers include an incident in which a forgotten administrator account was used, a cyber insurance questionnaire asking how privileged access is controlled, and a client security review that asks for the number of people with administrative rights to the systems that hold the client's data.

## Economic consequence

The costs are real but rarely visible on one line:

- **Exposure.** Every extra person with administrator or approval rights is another account whose compromise or misuse could change bank details, delete records or switch off controls.
- **Audit time.** Each finding means reconstructing why a grant was made, who approved it and whether it is still needed, often from old emails.
- **Weakened segregation of duties.** A person who keeps approval rights from a cover period may be able to both create and approve the same payment.
- **Licence spend.** Some platforms charge more for administrator or power-user seats, so leftover elevation can carry a cost of its own.

## Root cause

The root cause is that the request process records who gets access and who approved it, but not when it ends. Without an end date in the request, nothing downstream can act on it. A second cause is that elevated rights are granted as permanent role assignments because that is the fastest option in the system, even when the platform supports time-limited assignment. A third is that nobody owns the list of privileged users as a whole, so growth in that list goes unnoticed. Where many applications sit outside the central directory, as described in [why administrator access reviews fail without application context](/discovery/why-administrator-access-reviews-fail-when-reviewers-cannot-see-the-application/), the problem multiplies.

## Practical intervention

Make the end date compulsory. Every request for elevated access, whether through a form, a ticket or a chat message, should state when it ends. A request without an end date is returned, not approved.

Prefer eligibility to standing assignment. Where your identity platform supports it, make administrators eligible for their roles and require activation for a few hours at a time. Reserve permanent assignment for a small, named group, including break-glass accounts kept for emergencies and monitored closely.

Handle applications without that feature by schedule. For business applications that cannot expire access themselves, put the removal date into the ticket system as a scheduled task assigned to the application owner, and check it was done.

Clean up what already exists. Produce a list of everyone with elevated rights in your main systems and ask each person's manager to confirm whether the rights are still needed. The broader cost of leaving this alone is covered in [the cost of staff holding more access than the job needs](/impact/employees-more-system-access-than-job-requires-excess-permissions-cost/).

## Diagnostic questions

- How many people hold administrator rights on your email, finance and payroll systems today, and how many did you expect?
- Does your access request form have a mandatory end date for elevated access?
- For the last five emergency grants, can you show when each one was removed?
- Who owns the overall list of privileged users, and when did they last look at it?

## What good looks like

Elevated access is requested with a reason and an end date, approved by a named person, and removed automatically or by a scheduled task when the date arrives. Most administrators are eligible rather than permanently active. The list of privileged users is short, reviewed on a set schedule and can be produced in minutes. When an auditor asks about emergency access, the answer is a report, not a search through email. This sits within the wider work on [security, access control and compliance operations](/topics/security-access-and-compliance/).

## Where Mellorca fits

A [digital systems audit](/services/digital-systems-audit/) can list who holds elevated rights across your main systems, show which grants have no end date and identify which applications can enforce time limits themselves. From there, Mellorca can help set up time-bound assignment in the identity tools you already use and a scheduled removal process for the applications that cannot.

## Practical next actions

1. Export the current list of administrators and approvers for your email, finance, payroll and customer systems.
2. Ask each holder's manager to confirm, within two weeks, which rights are still needed, and remove the rest.
3. Add a mandatory end date and reason to every request for elevated access.
4. Switch standing administrator roles to time-limited or activation-based assignment where your platform supports it.
5. For applications without expiry features, create scheduled removal tasks owned by the application owner.
6. Review the privileged user list every quarter and report the count to the head of IT.

## Common questions

### Is time-limited admin access practical for a small IT team?

Yes, if it is applied to the few roles that matter most first. Activation adds a short step for the administrator, and in return the team no longer has to remember to remove rights afterwards.

### What about emergency access when the approver is unavailable?

Keep one or two break-glass accounts with strong protection, store their credentials securely and alert on every use. Review each use afterwards so emergency access stays an exception rather than a habit.

### Does this apply to business approval rights as well as IT admin roles?

It does. Cover arrangements for payment approvals or supplier master data changes are elevated access too, and they need the same end date and removal step as a server administrator role.

*Method note: this article draws on NIST SP 800-53 Revision 5, Microsoft's documentation on Privileged Identity Management and section 19 of the Protection of Personal Information Act. The opening scenario is illustrative. Product references show a design pattern and are not recommendations, and this is general information rather than legal advice.*
