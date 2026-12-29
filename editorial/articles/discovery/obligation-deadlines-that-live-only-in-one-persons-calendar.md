---
hub: discovery
record_id: DISC-073
slug: obligation-deadlines-that-live-only-in-one-persons-calendar
title: Obligation deadlines that live only in one person's calendar
description: Renewals, filings and notice dates tracked as private reminders disappear with leave, resignations and closed accounts. How a shared obligations register keeps them in view.
lead: Renewals, filings and notice dates tracked as private reminders disappear with leave, resignations and closed accounts. How a shared obligations register keeps them in view.
category: Contracts & Obligation Management
published_date: 2026-12-29
updated_date: 2026-12-29
eyebrow: Contracts & Obligation Management
problem_domain: Contracts & Obligation Management
problem_owner: Financial controller, office manager or company secretary who tracks renewal and filing dates
budget_owner: Financial director or managing director
sources:
  - Remove a former employee - Overview - Microsoft 365 admin | https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/remove-former-employee
  - Microsoft 365 Groups overview for administrators | https://learn.microsoft.com/en-us/microsoft-365/admin/create-groups/office-365-groups
  - SMME CONNECT #7 – March 2024 EDITION - South African Revenue Service | https://www.sars.gov.za/businesses-and-employers/small-businesses-taxpayers/smme-connect-7-march-2024-edition/
related:
  - Why contract renewals surprise finance and operations | /discovery/why-contract-renewals-surprise-finance-and-operations/
  - Signed agreements are scattered across inboxes and shared drives | /discovery/why-signed-agreements-end-up-scattered-and-how-to-gather-them/
  - When payment terms agreed in a contract never reach the finance system | /discovery/when-payment-terms-agreed-in-a-contract-never-reach-the-finance-system/
summary: Renewals, filings and notice dates tracked as private reminders disappear with leave, resignations and closed accounts. How a shared obligations register keeps them in view.
layout: plain
---
Every year in the same month, the financial controller of a Pretoria engineering firm gets a reminder in Outlook: the company's annual return is due. The reminder works because she set it up herself, four years ago. So did the reminders for the office lease renewal, the professional indemnity insurance, the software licences, the fleet tracking contract and the B-BBEE verification. None of these dates appears anywhere else. When she took three weeks of leave during renewal season, two of the reminders fired into an inbox nobody was reading, and the business found out about one of them when the supplier invoiced for another year.

This is how many South African small and mid-sized businesses keep track of their obligations. The dates are known, but they are known to one person, and they live in that person's calendar.

## The problem in plain language

An obligation deadline is any date by which the business must act: file a return, give notice, renew a policy, pay a deposit, submit a report, renegotiate a rate. When those dates are tracked as personal calendar reminders, the business depends on one person being present, attentive and still employed. Nobody else can see the full list, nobody can check whether it is complete, and nobody knows what has already been done about each date.

The symptoms are familiar. A contract rolls over because notice was not given in time. A policy lapses for a week. A statutory filing is late and a penalty arrives. A colleague covering for someone on leave asks what is coming up, and the honest answer is that nobody knows.

## What the business is actually trying to solve

People who search for this problem tend to describe it as needing a shared compliance calendar, a renewals tracker or a way to stop missing deadlines. Underneath that is a narrower need: one list of obligations that the business owns, with a named owner and a backup for each date, reminders that go to a role rather than a person, and a record of what was done. The calendar is only the alert. The list is what matters.

## Evidence and system mechanism

Personal calendars are tied to a person's account, and accounts end. Microsoft's guidance on [removing a former employee](https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/remove-former-employee) sets out the steps an administrator should take when someone leaves, including saving the contents of their mailbox and giving another employee access to their data. It also states that when a licence is removed or deleted, the former employee's email, contacts and calendar are retained for 30 days and are then deleted permanently. A personal reminder for a renewal that falls in month nine is gone long before the date arrives unless someone has deliberately moved it.

The same platforms already offer a shared alternative. Microsoft's [overview of Microsoft 365 Groups](https://learn.microsoft.com/en-us/microsoft-365/admin/create-groups/office-365-groups) explains that a group gives its members shared resources, including a shared calendar, a shared inbox, Planner and a SharePoint document library, and that adding someone to the group grants them access automatically. It notes that groups are supported in Business Basic, Standard and Premium plans, which many smaller businesses already pay for. A finance or compliance group calendar, backed by a list of obligations in the same group, survives any one person's departure.

Some of the deadlines are statutory. SARS's [SMME Connect guidance on CIPC annual returns](https://www.sars.gov.za/businesses-and-employers/small-businesses-taxpayers/smme-connect-7-march-2024-edition/) reminds businesses that companies and close corporations must file annual returns within 30 business days after the anniversary of incorporation, that the return must include up-to-date beneficial ownership details, and that if no return is received the CIPC may assume the business is inactive and begin to deregister it. That is a date with real consequences, and it should not depend on one person's memory.

## Problem owner and why now

The person who usually holds the dates is the financial controller, the office manager or the company secretary. The person who carries the risk, and the budget, is the financial director or managing director, because missed renewals and late filings show up as unplanned costs and awkward conversations with suppliers and regulators.

The problem becomes urgent in renewal season, when many insurance, lease, licence and service agreements fall due in the same few months, often around the financial year end. It also surfaces when the person holding the dates resigns, goes on extended leave or moves into a different role, and their successor inherits an inbox but not the knowledge of what to look for.

## Economic consequence

The direct costs are easy to recognise: a contract that renews for another year at an outdated price, a penalty for a late filing, a gap in insurance cover, a lost negotiating window. The indirect costs are larger and harder to see. Senior people spend time reconstructing what is due when someone leaves. Renewals are rushed, so they are accepted rather than negotiated. And the business cannot show an auditor, lender or buyer that it manages its obligations, because the evidence is spread across private calendars.

For the contract side of this, see [termination notice windows missed because dates live in spreadsheets](/discovery/termination-notice-windows-missed-because-dates-live-in-spreadsheets/) and [obligations that start after a contract is signed](/discovery/nobody-owns-the-obligations-that-start-after-a-contract-is-signed/).

## Root cause

The root cause is not forgetfulness. It is that the business never decided where obligations are recorded, so each person created a private system that works for them. A calendar reminder holds a date and a title, but not the owner, the backup, the action required, the lead time needed or the evidence that the action was taken. Even a careful person's calendar cannot be reviewed, handed over or reported on.

A second cause is that the dates come from many sources: contracts, policies, statutory calendars, supplier letters. Nobody is responsible for capturing new obligations as they arise, so the list, wherever it lives, is incomplete. This is a classic form of the [key-person dependency](/insights/key-person-dependency-is-a-systems-problem/) that grows quietly in small teams.

## Practical intervention

Create one obligations register owned by the business. A shared list with a small number of fields is enough to start: the obligation, the source document, the due date, the lead time needed to act, the owner, the backup, the status and a link to evidence of completion. It can be a SharePoint list, a table in your finance system or a simple tracker in a shared workspace, as long as it does not belong to one person's account.

Send reminders to roles, not people. Reminders should go to a shared mailbox or a group calendar, and to both the owner and the backup. When someone leaves, the role is reassigned and the reminders keep working.

Work back from the lead time, not the due date. A lease that needs three months' notice should trigger its first reminder four months before the end date, not on the date itself.

Make capture part of signing. When a contract, policy or registration is signed or renewed, its dates go into the register as part of closing the task. Add the register to the leaver checklist, so that nobody leaves with dates that only they know.

## Diagnostic questions

- If your financial controller left tomorrow, could someone else list every deadline in the next six months?
- Do reminders for statutory filings and renewals go to a person or to a role?
- Does each obligation have a named backup?
- Can you show when each recurring obligation was last completed, and by whom?
- Who adds new obligations to the list when a contract or policy is signed?

## What good looks like

The business has one register of obligations that anyone with the right role can see. Each entry has an owner, a backup, a lead time and a status. Reminders go to shared calendars and mailboxes and arrive early enough to act. New obligations are captured when documents are signed. Leave and resignations do not create gaps, and the register can be shown to an auditor as evidence of control.

## Where Mellorca fits

Mellorca helps businesses design the obligations register, set up shared reminders and capture steps in the tools they already use, through [digital operations improvement](/services/digital-operations-improvement/). More on reducing dependence on individuals sits under our [resilience and key-person risk](/topics/resilience-and-key-person-risk/) topic.

## Practical next actions

1. Ask everyone who tracks deadlines to export or list the reminders in their calendars.
2. Combine them into one shared register with owner, backup, lead time and status fields.
3. Move reminders for each obligation to a shared calendar or mailbox, set by lead time.
4. Check the register against your contracts, insurance schedule and statutory calendar to find gaps.
5. Add "update the obligations register" to the steps for signing contracts and renewing policies.
6. Add the register to the leaver checklist and review it quarterly.

## Common questions

### Is a shared Outlook calendar enough on its own?

It solves the visibility problem but not the ownership one. Pair the calendar with a list that records the owner, backup, action required and completion, so that the reminder leads to a clear next step.

### What should happen to a leaver's calendar reminders?

Review them before the account is closed and move any business obligations into the shared register. Once a licence is removed, the calendar is retained only for a limited period before it is deleted.

### Which obligations should go in the register first?

Start with dates where a miss has a direct cost: statutory filings, insurance renewals, leases and contracts with notice periods. Add lower-risk items once the habit of updating the register is established.

*Method note: the scenario is illustrative and not drawn from a specific client. Account retention behaviour comes from Microsoft's guidance on removing a former employee, shared group resources from the Microsoft 365 Groups overview, and the annual return deadline from SARS guidance on CIPC filings. Check current CIPC rules for your own entity. No cost figures are claimed.*
