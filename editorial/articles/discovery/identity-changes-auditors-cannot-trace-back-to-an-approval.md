---
hub: discovery
record_id: DISC-023
slug: identity-changes-auditors-cannot-trace-back-to-an-approval
title: Identity changes auditors cannot trace back to an approval
description: The directory shows who changed an account and when, but not who approved it. Why access changes need a request reference, and how to make them traceable after a rollout.
lead: The directory shows who changed an account and when, but not who approved it. Why access changes need a request reference, and how to make them traceable after a rollout.
category: Identity & Access Lifecycle
published_date: 2026-12-29
updated_date: 2026-12-29
eyebrow: Identity & Access Lifecycle
problem_domain: Identity & Access Lifecycle
problem_owner: Head of IT or systems administrator, with the risk and compliance manager
budget_owner: Financial director, COO or chief risk officer
sources:
  - Learn about the audit logs in Microsoft Entra ID - Microsoft Entra ID | https://learn.microsoft.com/en-us/entra/identity/monitoring-health/concept-audit-logs
  - View audit log report for Microsoft Entra roles in Microsoft Entra PIM - Microsoft Entra ID Governance | https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-how-to-use-audit-log
  - Section 19 Security measures on integrity and confidentiality of personal information - POPIA | https://popia.co.za/section-19-security-measures-on-integrity-and-confidentiality-of-personal-information/
related:
  - Application access requests are approved differently by every department | /discovery/why-every-department-approves-application-access-differently/
  - Shared logins hide who actually performed a business action | /discovery/shared-logins-hide-who-performed-a-business-action/
  - When HR and IT disagree about whether an employee still works here | /discovery/hr-and-it-disagree-about-whether-an-employee-is-still-active/
summary: The directory shows who changed an account and when, but not who approved it. Why access changes need a request reference, and how to make them traceable after a rollout.
layout: plain
---
An auditor at a Durban logistics company picks a sample of twenty user accounts and asks a simple question about each: when did this person get access to the new warehouse management application, who approved it, and when was their access changed when they moved from dispatch to finance? The IT manager can show the current state of every account. What he cannot show, for most of the sample, is how each account got there. Some changes were made in the admin console, some by a contractor during rollout, some by a script that copied group memberships, and the approvals sit in email threads and chat messages that nobody has linked to the change.

The changes happened. They were probably right. But nobody can prove it, and to an auditor that amounts to the same thing as a control that does not exist.

## The problem in plain language

Identity changes are the events that alter who can do what: creating an account, adding someone to a group, assigning an administrator role, resetting a password, changing a manager, disabling a leaver. A traceable record of each change needs four things together: what changed, who made the change, when, and on whose authority. In many businesses the system records the first three, the approval lives somewhere else, and nothing connects them. Where changes are made in individual applications rather than a central directory, even the first three may be missing.

## What the business is actually trying to solve

People searching for this describe it in audit terms: access change evidence, user provisioning audit trail, proving access approvals. The real need is to answer a sample question quickly and completely, for any account, without reconstructing history from inboxes. It is not a need for more logging. It is a need for the logs that exist to be linked to the requests that justified them, and kept long enough to be asked about.

## Evidence and system mechanism

The directory usually records more than people realise. Microsoft's documentation on [audit logs in Microsoft Entra ID](https://learn.microsoft.com/en-us/entra/identity/monitoring-health/concept-audit-logs) explains that changes to applications, groups, users and licences are captured, and that each entry shows the date and time, the service, the category and name of the activity, and its status. Selecting an entry shows the actor and target, and where applicable the old and new values of the changed properties. The same page notes that audit log entries are system generated and cannot be changed or deleted. That is the "what, who and when" half of the evidence.

For privileged roles, the record can include the approval. Microsoft's guidance on the [Privileged Identity Management audit log](https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-how-to-use-audit-log) describes how role assignment changes, activations and policy changes are recorded, and how an approval-gated activation is a two-step process in which an eligible user makes a request and a designated approver approves it. It also states that this audit data is available for the past 30 days, and that longer retention requires routing logs to storage or Log Analytics. An auditor's question usually arrives months after the change.

In South Africa there is also a legal reason to care. [Section 19 of POPIA](https://popia.co.za/section-19-security-measures-on-integrity-and-confidentiality-of-personal-information/) requires a responsible party to take appropriate, reasonable technical and organisational measures to prevent unlawful access to personal information, to identify foreseeable risks, to establish and maintain safeguards, and to regularly verify that those safeguards are effectively implemented. Verifying that access to personal information is controlled is hard to do if you cannot show how access was granted.

## Problem owner and why now

The practical owner is the head of IT or the systems administrator who makes the changes. The person who answers for the result is usually the financial director, the risk and compliance manager or the chief operating officer, and they also own the budget for fixing it.

A new application rollout is the most common trigger. During a rollout, many accounts are created quickly, often by a vendor or contractor, with bulk imports and temporary administrator roles. The rollout is judged on whether people can sign in on day one, not on whether each grant can be traced. The first audit after go-live then discovers that the starting state of the new system has no history.

## Economic consequence

An untraceable change is a finding even when the access is correct. Findings mean extra audit work, management time spent pulling evidence together, and sometimes a qualified view of controls that lenders, insurers and larger customers ask about. The more serious cost appears after an incident: if the business cannot show who gave an account its access, it cannot quickly show whether the access was legitimate, and investigations take longer. Related failures are covered in [access logs that disappear before the auditor asks](/discovery/access-logs-that-disappear-before-the-auditor-asks/) and [privileged access granted through informal chat messages](/discovery/privileged-access-granted-through-informal-chat-messages/).

## Root cause

The first cause is that requests and changes live in different places. Approvals are given by email or chat, and the change is made in an admin console with no reference back to the request. Neither record is wrong; they are simply never joined.

The second cause is that applications manage their own users. When a new application keeps its own user list instead of relying on the central directory, its changes are recorded, if at all, in that application's own log, in its own format, with its own retention.

The third cause is retention. Default log retention periods are short compared with audit cycles, so even well-recorded changes have often aged out by the time someone asks. The general principle that evidence should come straight from the source system is set out in [why audit evidence must be reproducible from the source system](/discovery/why-audit-evidence-must-be-reproducible-from-the-source-system/).

## Practical intervention

Give every change a request reference. Route access requests through one channel, such as a service desk form or a simple request list, so each has a number, a requester and a recorded approver. Administrators enter that reference in the change, or in a change note, every time.

Connect new applications to the central directory. During any new rollout, make single sign-on and group-based access a condition of go-live, so access changes are made and recorded in one place.

Use approval workflows for privileged roles. Where the directory supports approval before a role is activated, turn it on, so the approval sits in the same record as the change.

Keep logs as long as audits need them. Export directory audit logs to storage the business controls, with retention set to cover at least one full audit cycle plus a margin.

Test with a sample. Each quarter, pick a handful of recent changes and try to trace each one from log entry to request and approval. Fix whatever breaks.

## Diagnostic questions

- For a random account, can you show when each of its group memberships was granted and who approved it?
- Do your administrators record a request reference when they make a change?
- Which of your applications manage users outside your central directory?
- How long are directory audit logs kept, and does that cover your audit period?
- Who made the accounts in your most recent application rollout, and where is that recorded?

## What good looks like

Every identity change carries a request reference. Approvals for privileged roles are captured in the same system as the change. New applications use the central directory from day one. Audit logs are retained for longer than the audit cycle, in storage the business controls. A sample request from an auditor can be answered in minutes from records that already exist.

## Where Mellorca fits

Mellorca helps businesses find where identity changes are made and recorded, close the gap between requests and changes, and set retention that matches their audit needs, starting with a [digital systems audit](/services/digital-systems-audit/). More on access control and compliance sits under our [security, access and compliance](/topics/security-access-and-compliance/) topic.

## Practical next actions

1. Pick five accounts and try to trace each of their recent access changes to an approval.
2. Set up one request channel for access changes, with a reference number for each request.
3. Ask administrators to record the request reference with every change.
4. Check how long your directory and application audit logs are kept, and extend retention to cover your audit cycle.
5. Make central sign-on and group-based access a go-live requirement for your next application.
6. Repeat the sample test each quarter and record the results.

## Common questions

### Are directory audit logs enough on their own for an auditor?

They show what changed, who changed it and when, but usually not why. Auditors also want to see the approval, so the change needs to point to the request that authorised it.

### What about changes made by a vendor during rollout?

Treat the vendor's changes like any other: they should be requested, approved and referenced. Agree this with the vendor before the rollout starts, and keep a record of the bulk imports they run.

### How long should identity logs be kept?

At least long enough to cover the period an auditor might sample, plus a margin. Set the period with your auditor and risk owner, and make sure the logs are held in storage the business controls.

*Method note: the scenario is illustrative and not drawn from a specific client. Audit log contents come from Microsoft's Entra ID audit log documentation, approval and retention details from its Privileged Identity Management audit log guidance, and the legal duty from section 19 of POPIA. This article is not legal advice. No cost figures are claimed.*
