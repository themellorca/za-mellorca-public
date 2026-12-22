---
hub: discovery
record_id: DISC-018
slug: privileged-access-granted-through-informal-chat-messages
title: Admin rights granted over chat: why privileged access needs a request trail
description: A quick message gets someone admin rights on the server, and nobody removes them. How to give urgent privileged access a fast, time-limited route with approval and a record.
lead: A quick message gets someone admin rights on the server, and nobody removes them. How to give urgent privileged access a fast, time-limited route with approval and a record.
category: Identity & Access Lifecycle
published_date: 2026-12-22
updated_date: 2026-12-22
eyebrow: Identity & Access Lifecycle
problem_domain: Identity & Access Lifecycle
problem_owner: Head of IT or IT security lead
budget_owner: Chief information officer, or managing or financial director in smaller businesses
sources:
  - Use privileged access management | https://www.ncsc.gov.uk/collection/secure-system-administration/use-privileged-access-management
  - What is Privileged Identity Management? - Microsoft Entra ID Governance | https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-configure
  - https://www.gov.za/sites/default/files/gcis_document/201409/3706726-11act4of2013protectionofpersonalinforcorrect.pdf | https://www.gov.za/sites/default/files/gcis_document/201409/3706726-11act4of2013protectionofpersonalinforcorrect.pdf
related:
  - Temporary elevated access that quietly becomes permanent | /discovery/temporary-elevated-access-that-quietly-becomes-permanent/
  - Application access requests are approved differently by every department | /discovery/why-every-department-approves-application-access-differently/
  - Service accounts nobody owns: who answers for the logins your systems use? | /discovery/service-accounts-with-no-business-owner/
summary: A quick message gets someone admin rights on the server, and nobody removes them. How to give urgent privileged access a fast, time-limited route with approval and a record.
layout: plain
---
It is Friday afternoon at a Pretoria financial services firm. The ERP support consultant sends a message on the team's chat group: "Can you make me admin on the finance server quickly? Need to fix the month-end job." The IT officer, keen to help, adds the consultant's account to the server administrators group and replies with a thumbs-up. The job is fixed. Nobody removes the rights. Six months later, an external auditor asks for evidence of approval for every member of the administrators group. The only record is a chat thread on someone's phone, and the consultant is still an administrator.

This is how privileged access is often granted in growing businesses: through a chat message, a phone call or a corridor conversation, by whoever has the rights to grant it. It is quick and it feels practical. It also means the business cannot show who approved the most powerful access it has, or when that access should have ended.

## The problem in plain language

Privileged access is the access that can change systems rather than just use them: administrator rights on servers and the directory, global admin in the cloud tenant, the right to change payment details or user permissions in the ERP, database owner rights. Most businesses have some formal process for ordinary access, even if it is just a form. Privileged access is often the exception, because the people who grant it are the same people who hold it, and requests come from colleagues and trusted suppliers who need it urgently.

So the request arrives in WhatsApp, Teams or email. The rights are granted permanently, because there is no simple way to grant them for an afternoon. Nobody records a reason, nobody else approves and nothing removes the access when the task is done. Over time the administrator groups fill with people who once needed them for a single job.

Two related issues already have their own articles. [Access requests that depend on messages and memory](/patterns/when-system-access-is-granted-through-chat-messages-and-memory/) describes the same habit for everyday access. [Anyone can become a SaaS admin](/discovery/anyone-can-become-a-saas-admin-and-nobody-keeps-a-record/) covers admin roles inside individual cloud tools. This article focuses on the core platforms, such as servers, directory, cloud tenant and ERP, and on the missing time limit.

## What the business is actually trying to solve

IT managers describe it as "we cannot prove who approved admin access", "too many people are domain admins" or "the auditor wants a log of privileged changes". The need behind those phrases is a way to grant elevated rights quickly when there is a real task, with a recorded reason and approval, for a limited time, and to take them away automatically afterwards.

## Evidence and system mechanism

The UK National Cyber Security Centre's guidance on [using privileged access management](https://www.ncsc.gov.uk/collection/secure-system-administration/use-privileged-access-management) describes this model directly. It explains that a privileged access management service forces an individual to request and justify their intended actions each time administration access is required. It describes just-in-time access, in which a standing credential is replaced by a request and an approved request receives a temporary credential that only works for a short period, and just-enough access, in which administrators select a predefined role with only the permissions the task needs. It says full, system-wide access should be the exception, not the norm, and suggests linking requests to a support ticket. It also discusses approval options such as a second authorised person, and recording actions so that logs can feed an audit function.

Vendor tools implement the same ideas. Microsoft's overview of [Privileged Identity Management](https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-configure) lists just-in-time privileged access, time-bound access with start and end dates, approval to activate privileged roles, multifactor authentication on activation, justification so the business understands why users activate, notifications when privileged roles are activated, access reviews and downloadable audit history. It distinguishes eligible assignments, where a person must activate a role before using it, from active assignments that work all the time, and notes that the access is the same; the difference is that some people do not need it all the time.

The legal angle in South Africa comes from section 19 of the [Protection of Personal Information Act](https://www.gov.za/sites/default/files/gcis_document/201409/3706726-11act4of2013protectionofpersonalinforcorrect.pdf), which requires reasonable technical and organisational measures to prevent unlawful access to personal information and regular verification that safeguards are effectively implemented. Administrator rights open every record on a system. A chat message is weak evidence that those rights were controlled.

## Who owns the problem, and why it becomes urgent

The head of IT or IT security lead owns the problem. Budget usually sits with the CIO, or in smaller businesses with the managing or financial director, often prompted by the auditor or insurer.

The usual triggers are an audit request for approval evidence, a cyber insurance questionnaire asking how privileged access is controlled, an incident in which an over-privileged account was misused or compromised, and the arrival of new support suppliers who all ask for admin rights. Each makes the same point: the business cannot say who holds privileged access, who approved it and why.

## Economic consequence

- **Breach impact.** A compromised account with standing admin rights gives an attacker control of the system, not just access to it, which increases the cost of any incident.
- **Audit effort and findings.** Reconstructing approvals from chat threads and inboxes is slow, and gaps become findings that management must answer.
- **Accidental damage.** People with admin rights they rarely use make configuration changes they did not intend, and outages follow.
- **Insurance terms.** Weak answers on privileged access can affect cover or premiums, depending on the insurer.

## Root cause

The root cause is that there is no fast, legitimate route for urgent privileged access, so the informal route becomes the real process. A second cause is that the only option the systems offer is permanent assignment, so temporary needs become permanent rights. A third is that the people who grant the access also hold it, so there is no separation between requester, approver and implementer. Even where reviews happen, they often lack context, as described in [administrator access reviews without application context](/discovery/why-administrator-access-reviews-fail-when-reviewers-cannot-see-the-application/).

## Practical intervention

First, list who holds privileged access on each core platform today and remove what is not needed. Keep a small number of break-glass accounts for emergencies, stored securely and monitored.

Second, create a fast request route. A short form or ticket type should capture who needs access, to which system, for what task, for how long and with which ticket reference. Approval should come from someone other than the requester, normally the system owner or IT lead, and should be possible from a phone so that urgency is not an excuse to bypass it.

Third, make elevation temporary by default. Where the platform supports eligible roles or time-bound assignments, use them. Where it does not, schedule removal at the time of granting, and check removals daily.

Fourth, give suppliers their own named accounts, never shared logins, and grant them access per job rather than permanently. Log privileged activity and review it monthly. More on related controls sits on our [security, access and compliance topic page](/topics/security-access-and-compliance/).

## What good looks like

Nobody holds standing admin rights they do not use every day. When a colleague or supplier needs elevated access, they raise a request with a reason, a second person approves it within minutes, the access expires on its own and the record is kept. The administrators group is short enough to explain line by line, and an auditor's request for approval evidence takes minutes to answer.

## Where Mellorca fits

Mellorca helps businesses design the request and approval route for privileged access and automate the grant and removal steps across the tools they already use, through our [business automation and AI workflows](/services/business-automation-ai-workflows/) service. That includes request forms, approval routing, timed removal and the evidence trail auditors ask for.

## Practical next actions

1. Export the members of every administrator group and role on your directory, cloud tenant, servers and ERP.
2. Remove privileged access that is not needed every day, keeping a small number of monitored emergency accounts.
3. Introduce a short privileged access request with task, duration, ticket reference and a second approver.
4. Switch to time-bound or eligible assignments where your platforms support them, and schedule removal where they do not.
5. Issue named accounts to every support supplier and stop sharing administrator logins.
6. Review privileged activity logs and open elevations once a month.

## Common questions

### Is a chat message enough evidence of approval?

It is better than nothing, but it is hard to find, easy to lose and rarely states a reason or an end date. A short request in a ticketing system or form gives auditors what they need and takes about the same time.

### What if there is a real emergency at night?

Plan for it with break-glass accounts kept securely and monitored, and a mobile approval route for urgent requests. Emergencies are the reason to design a fast route, not the reason to skip one.

### Do we need a privileged access management product?

Not always. Many identity platforms already include time-bound roles and approvals, and a disciplined request form with scheduled removal covers much of the gap. Dedicated tools add credential vaulting and session recording for larger or higher-risk estates.

*Method note: the scenario is illustrative. Vendor documentation is cited as an example of a common design pattern, not as a recommendation. This article is not legal advice on POPIA.*
