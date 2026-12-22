---
hub: patterns
record_id: PAT-198
slug: when-hr-technology-exists-but-work-still-happens-in-email
title: When HR Technology Exists but Work Still Happens in Email
description: The HR system holds the records, but requests, approvals and reviews still travel by email around it. Here is why the workflow never moved, and how to finish the job with the system you already have.
lead: The HR system holds the records, but requests, approvals and reviews still travel by email around it. Here is why the workflow never moved, and how to finish the job with the system you already have.
category: People Operations & Internal Service
published_date: 2026-12-21
updated_date: 2026-12-21
eyebrow: People Operations & Internal Service
pattern_family: People Operations & Internal Service
observable_condition: Despite an HR system, new post requests, pay changes, overtime authorisations and reviews are emailed, forwarded and later retyped into the system.
primary_identification: HR technology without workflow adoption: implementation stopped at records, so request types, approval rules and routes were never configured and email remains the working path.
commercial_value_dimensions: Return on HR technology spend, HR capacity, audit and dispute evidence, and speed of people decisions
sources:
  - What is Approvals? - Microsoft Support | https://support.microsoft.com/en-us/office/what-is-approvals-a9a01c95-e0bf-4d20-9ada-f7be3fc283d3
  - Get started with Power Automate approvals - Power Automate | https://learn.microsoft.com/en-us/power-automate/get-started-approvals
related:
  - Why Better Internal Operations Improve Employee Capacity | /patterns/why-better-internal-operations-improve-employee-capacity/
  - The Cost of Repetitive Internal Requests | /patterns/the-cost-of-repetitive-internal-requests/
  - When staff need to ask who approves what | /patterns/when-staff-need-to-ask-who-approves-what/
summary: The HR system holds the records, but requests, approvals and reviews still travel by email around it. Here is why the workflow never moved, and how to finish the job with the system you already have.
layout: plain
---
## Observable condition

An East London motor components manufacturer bought a cloud HR and payroll package two years ago. It holds employee records, leave, payslips and a performance module. On paper, people operations are digital.

In practice, most of the work still runs through email. A supervisor emails HR to say a contract worker should become permanent. HR emails the finance manager for approval, then forwards the reply to payroll. Overtime authorisations arrive as scanned sheets attached to emails. Recruitment requests start as an email to the plant manager with a job description pasted in. Performance reviews are sent as Word documents and returned by email, then someone types the scores into the HR system. When an auditor asks who approved a pay increase, HR searches three mailboxes to find the thread.

The HR system is accurate about what has been finished. It knows almost nothing about how decisions were reached.

## Realisation

The realisation is that buying HR technology digitises records, but it does not automatically move the workflow. The system stores the outcome; email carries the request, the discussion and the approval. The organisation is therefore paying for a system while its real process remains invisible, unmeasured and dependent on who is copied on which message.

Email persists because it is the path of least resistance. Every manager has it, and the HR system's request and approval features were never configured, introduced or required.

**Realisation prompt:** take your last five HR changes, such as a promotion, a new hire request or an overtime authorisation. How many steps happened in the HR system and how many in email?

## Identification

This is a pattern of HR technology without workflow adoption. The visible symptom is email threads, attachments and forwarded approvals surrounding a system that should hold them. The common assumption is that managers are simply set in their ways. The structural cause is that the implementation stopped at records: request types, approval routes and notifications were not designed or switched on, so email remains the only working path for the process steps.

The general cost of email-run processes is covered in [the cost of running business processes through email threads](/patterns/the-cost-of-running-business-processes-through-email-threads/). This article focuses on the specific situation where the HR system is already paid for and could carry the work.

## Diagnosis

- **The implementation stopped at data.** Employee records were migrated, but request and approval features were left for later.
- **Managers were never onboarded.** HR uses the system; line managers do not have accounts, training or a reason to log in.
- **Approval rules are unwritten.** Who must approve a pay change or a new post depends on habit, so it cannot be configured.
- **Email is still accepted.** Because HR processes emailed requests, there is no incentive to use the system.
- **Information is retyped.** Outcomes are typed into the system after the email process ends, adding work and errors.

## Commercial impact

The commercial value at stake is the return on the HR technology spend, HR capacity, audit readiness and the speed of people decisions.

The investment is only partly used. The business pays licence fees for capability that sits idle while staff do the same work by hand.

HR becomes a relay station. Forwarding, chasing and retyping consume time that could go to recruitment, training or employee relations.

Evidence is hard to find. Approvals buried in personal mailboxes are difficult to produce for auditors, disputes or CCMA matters, and they leave with the person who holds the mailbox.

Decisions slow down. Without visible queues, requests wait unseen, and candidates or employees wait with them.

## Common misidentification

The usual misreading is that the HR system was the wrong choice. Many such systems already include requests and approvals that were never set up.

Another is to mandate the system without making it easier than email. People will keep using email if the system route is slower.

A third is to assume this is an IT problem. Configuring routes is simple once HR and management have agreed who approves what.

## Possibility

The possibility is a business where people requests start in a structured form, route automatically to the right approvers and finish in the HR record without retyping. Managers approve from their phone or the tools they already use. HR sees every open request in one place. Auditors find the decision and its history with the record.

Approval tooling already supports this pattern. [Microsoft's overview of the Approvals app in Teams](https://support.microsoft.com/en-us/office/what-is-approvals-a9a01c95-e0bf-4d20-9ada-f7be3fc283d3) describes a hub showing approvals sent and received, with real-time status of who has responded and who is pending, and templates for standard requests. [Power Automate's approvals guide](https://learn.microsoft.com/en-us/power-automate/get-started-approvals) explains how approvers can respond from Outlook, a Teams card or the action center, with the response recorded. Many HR packages have similar features built in; the work is in deciding the routes and switching them on.

## Intervention

Start with the people requests that most often travel by email, such as new post requests, permanent appointments, pay changes and overtime authorisations.

For each, write the approval rule: who approves, in what order and above what value. Get management agreement before configuring anything.

Check what the existing HR system can already do. Configure request forms and approval routes for the first two request types, and give line managers access and a short walk-through.

Set a date after which HR will no longer process those requests from email, and redirect senders politely to the form.

After three months, measure how long requests take and how many arrive outside the system, then extend to the next request types.

## Practical next actions

1. List the HR requests that currently arrive by email and count them for one month.
2. Write down the approval rule for the two most frequent request types.
3. Check which request and approval features your current HR system already includes.
4. Configure those two routes and give line managers access and brief training.
5. Announce a date after which emailed requests of those types will be redirected.
6. Track turnaround time and out-of-system requests and extend to further request types.

## Common questions

### Why do managers keep emailing HR when we have a system?

Usually because email is easier for them and the system route was never set up or explained. Making the system route quick and stopping email processing changes behaviour more than reminders.

### Do we need a new HR system to fix this?

Often not. Many HR packages already include request forms and approvals that were left unconfigured during implementation. Check what you already pay for first.

### What should we move out of email first?

Start with requests that affect pay or headcount, because they need clear approval evidence and cause the most rework when they go wrong.

## Diagnostic questions

- What share of last month's HR requests started outside the HR system?
- Do line managers have accounts in the HR system, and do they use them?
- How long would it take to produce the approval for the last pay increase?
- Which HR system features are licensed but not configured?

## Bottom line

An HR system that holds records while the work runs in email is half implemented. The missing half is the workflow: request types, approval rules and routes that make the system the easiest path. Finish that design and the investment starts paying back in capacity, speed and evidence.

## Article summary

If your people requests still travel by email around an HR system you already pay for, the gap is workflow adoption rather than software. Designing and switching on request routes recovers HR capacity, speeds decisions and keeps approval evidence with the record. [Explore our solutions](/solutions/), or [start a conversation](/contact/) so we can examine where your HR work escapes into email. More related reading is on the [manual work and admin topic page](/topics/manual-work-and-admin/), and our [systems implementation and integration service](/services/systems-implementation-integration/) covers finishing this kind of rollout.
