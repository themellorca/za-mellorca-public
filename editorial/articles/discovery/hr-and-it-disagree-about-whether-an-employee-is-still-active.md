---
hub: discovery
record_id: DISC-014
slug: hr-and-it-disagree-about-whether-an-employee-is-still-active
title: When HR and IT disagree about whether an employee still works here
description: Leavers keep accounts, returning staff are locked out. Why employment status drifts between HR and the directory, and how to make HR the trigger for access.
lead: Leavers keep accounts, returning staff are locked out. Why employment status drifts between HR and the directory, and how to make HR the trigger for access.
category: Identity & Access Lifecycle
published_date: 2026-12-21
updated_date: 2026-12-21
eyebrow: Identity & Access Lifecycle
problem_domain: Identity & Access Lifecycle
problem_owner: Head of IT or identity lead, jointly with the HR manager who owns the employment record
budget_owner: Chief operating officer or chief information officer
sources:
  - Plan cloud HR application to Microsoft Entra user provisioning - Microsoft Entra ID | https://learn.microsoft.com/en-us/entra/identity/app-provisioning/plan-cloud-hr-provision
  - Identity and access management | https://www.ncsc.gov.uk/collection/10-steps/identity-and-access-management
  - https://www.gov.za/sites/default/files/gcis_document/201409/3706726-11act4of2013protectionofpersonalinforcorrect.pdf | https://www.gov.za/sites/default/files/gcis_document/201409/3706726-11act4of2013protectionofpersonalinforcorrect.pdf
related:
  - Leavers keep their accounts when offboarding is a manual checklist | /discovery/leavers-keep-their-accounts-when-offboarding-is-a-manual-checklist/
  - Dormant user accounts that stay active long after anyone uses them | /discovery/dormant-user-accounts-stay-active-long-after-use-stops/
  - External collaborators keep access to project files after the project ends | /discovery/external-collaborators-keep-project-access-after-the-project-ends/
summary: Leavers keep accounts, returning staff are locked out. Why employment status drifts between HR and the directory, and how to make HR the trigger for access.
layout: plain
---
An IT administrator in a Durban logistics business is cleaning up the directory before a security assessment. She finds an active account for a warehouse supervisor who, according to the payroll export, resigned two months ago. She asks HR. HR replies that the supervisor did resign, but withdrew the resignation a week later and is still working. A few rows down she finds the opposite case: an account that was disabled on the strength of a manager's email, for a driver who turns out to be on extended sick leave and is due back on Monday. The driver will arrive to a login that does not work.

Neither mistake is unusual. HR and IT each hold a view of who works for the business, and each view is built from different events, at different times, by different people. When they disagree, accounts stay open for people who have gone, or close for people who have not.

## The problem in plain language

An employee's status is not a simple yes or no. People are hired with a future start date, work their notice period, go on maternity or long-term sick leave, are suspended pending a disciplinary hearing, move from permanent staff to a fixed-term contract, or leave and are rehired. HR records these changes in the HR or payroll system, often with an effective date in the future or the past.

IT, meanwhile, usually learns about status changes through a form, an email from a line manager or a ticket raised by HR. It acts on the day the message arrives. If a manager forgets to send the message, or HR changes a date after the ticket was closed, the directory and the HR record drift apart. Nobody notices until something goes wrong: a leaver's account is used, a returning employee cannot sign in, or an auditor compares the two lists and finds dozens of differences.

This is related to, but not the same as, [job changes updated in HR but not in downstream systems](/discovery/job-changes-updated-in-hr-but-not-in-downstream-systems/). That problem concerns role and department changes. This one concerns the more basic question of whether a person is active at all, and what their account should do in each state.

## What the business is actually trying to solve

Heads of IT and HR managers rarely search for "employment status synchronisation". They ask why an account was still active after someone left, why a returning employee was locked out, or why the HR headcount and the number of active accounts never match. The underlying need is one agreed source of truth for status, a clear rule for what each status means for access, and a way for changes to flow from HR to IT without depending on someone remembering to send an email.

## Evidence and system mechanism

Identity platforms are designed to take status from HR rather than from messages. Microsoft's guidance on [planning cloud HR to Microsoft Entra user provisioning](https://learn.microsoft.com/en-us/entra/identity/app-provisioning/plan-cloud-hr-provision) describes the HR application as the system of record for the joiners, movers and leavers process. It states that by default the provisioning connector maps the HR profile status to the user account status, and uses it to decide whether to enable or disable the account. It also describes the expected results: when an employee is terminated in the HR app, their account is disabled, and when an employee is rehired, the old account can be reactivated or a new one created.

The same guidance lists the questions a business must answer before this works. It asks how rehires are handled and whether they keep their old employee number, whether future-dated hires get accounts in advance and in what state, how a conversion from employee to contingent worker affects the existing account, which effective date is used to process a termination, and how a rescinded hire is handled. It notes that a conversion between employee and contract worker creates a new account and disables the old one on the effective date. These are exactly the situations in which HR and IT tend to disagree, because each team has made its own assumption.

Security guidance treats this as a basic control. The UK National Cyber Security Centre's guidance on [identity and access management](https://www.ncsc.gov.uk/collection/10-steps/identity-and-access-management) recommends a joiners, movers and leavers policy so that access can be revoked when no longer needed, and says temporary accounts should be removed or suspended when no longer required. A policy like this only works if the trigger, the status change, is reliable.

In South Africa there is a legal edge as well. Section 19 of the [Protection of Personal Information Act](https://www.gov.za/sites/default/files/gcis_document/201409/3706726-11act4of2013protectionofpersonalinforcorrect.pdf) requires a responsible party to take appropriate, reasonable technical and organisational measures to prevent unlawful access to personal information, to identify reasonably foreseeable risks and to regularly verify that its safeguards are effectively implemented. An active account for someone who has left, with access to customer or employee records, is a foreseeable risk.

## Who owns the problem, and why it becomes urgent

The problem sits between two owners. HR owns the employment record, and the head of IT or identity lead owns the accounts. Budget usually sits with the COO or CIO, and in smaller businesses with the financial director. Because both teams own half of it, neither feels responsible for the gap.

Typical triggers are an audit finding that compares HR and directory lists, an incident in which a leaver's account was used, a wave of restructuring or retrenchments in which many status changes happen at once, and complaints from returning staff who cannot work on their first day back. A new HR or payroll system is another common trigger, because it forces the question of which system is authoritative.

## Economic consequence

- **Security exposure.** Accounts that stay active after someone leaves can be used by the former employee or by an attacker who has their password.
- **Lost working time.** Staff returning from leave, or rehired, wait for access to be restored, and IT spends time investigating why.
- **Licence waste.** Paid seats remain assigned to people who no longer work for the business.
- **Reconciliation effort.** HR and IT spend hours each quarter comparing spreadsheets and chasing managers to explain differences, a cost also described in [the cost of employee records that disagree](/impact/employee-records-held-separately-payroll-hr-access-inconsistent-record-cost/).

## Root cause

The root cause is that status reaches IT as a message rather than as data. Messages are sent late, sent to the wrong person or not sent at all, and they cannot express future dates or reversals well. A second cause is that the business has never agreed what each HR status means for access. Should someone on long-term leave keep email but lose the finance system? Should a suspended employee be blocked immediately? Should a contractor whose contract is extended keep the same account? When these rules are not written down, HR and IT each apply their own judgement. A third cause is that non-employees, such as contractors and temporary staff, are often not in the HR system at all, a gap described in [contractor accounts created without a reliable end date](/discovery/contractor-accounts-created-without-a-reliable-end-date/).

## Practical intervention

Start by agreeing which system is authoritative for status, for each population: employees, fixed-term staff, contractors and temporary workers. Where a population is not in the HR system, decide where its status will be recorded instead, and who maintains it.

Then write a short status-to-access table. List each HR status (pre-hire, active, on leave, suspended, notice period, terminated, rehired, converted) and state what should happen to the account and to sensitive access in each case. Have HR and IT sign it off together.

Next, replace messages with a feed. If the identity platform supports HR-driven provisioning, connect it and map status and effective dates to account state. If it does not, schedule a daily export from the HR system and a comparison against the directory, with differences raised as tasks. Either way, the change in HR should create the action, not someone's memory.

Finally, run a one-off reconciliation to clear the backlog, and then a monthly exception report that lists any account whose state does not match the HR record.

Wider context on this kind of control is collected on our [security, access and compliance topic page](/topics/security-access-and-compliance/).

## What good looks like

HR changes an employee's status and the account follows automatically, on the effective date. Rehires and returns from leave work on the first morning. The monthly exception report is short, and each item has a named owner. When an auditor asks for a comparison between active staff and active accounts, the business can produce it in minutes.

## Where Mellorca fits

Mellorca helps businesses agree the status rules, connect their HR or payroll system to their identity platform and build the exception reporting that keeps the two in step. Our [systems implementation and integration](/services/systems-implementation-integration/) work covers the HR-to-directory connection, the status mapping and the testing of edge cases such as rehires and conversions.

## Practical next actions

1. Export active staff from the HR system and active accounts from the directory, and count the differences in each direction.
2. Agree which system is authoritative for status for employees, contractors and temporary staff.
3. Write and sign off a status-to-access table covering pre-hire, leave, suspension, notice, termination, rehire and conversion.
4. Connect the HR system to the identity platform, or set up a daily comparison that raises a task for each mismatch.
5. Clear the current backlog of mismatches, starting with accounts that have access to finance or personal information.
6. Review a monthly exception report jointly between HR and IT.

## Common questions

### Should an employee on long-term leave keep their account?

That is a business decision, and it should be written down rather than decided case by case. Many businesses keep the account but remove sensitive access until the person returns, so that the return is smooth and the risk while they are away is lower.

### What if our contractors are not in the HR system?

Then the HR feed cannot tell IT when their work ends. Record contractors in a separate register with an end date and a sponsor, and treat that register as their source of status.

### Can we fix this without buying new identity software?

Often yes. A scheduled export from HR, compared with the directory and turned into tasks, closes much of the gap. Automated provisioning removes more manual effort, but the status rules and ownership come first either way.

*Method note: the scenario is illustrative. Product documentation is cited to show a common design pattern, not as a recommendation. This article is general information and not legal advice on POPIA.*
