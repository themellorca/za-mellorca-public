---
hub: discovery
record_id: DISC-009
slug: dormant-user-accounts-stay-active-long-after-use-stops
title: Dormant user accounts that stay active long after anyone uses them
description: Accounts from ended projects, old trials and quiet leavers keep working and keep costing licences. How to find inactive accounts, confirm them safely and disable them on a timetable.
lead: Accounts from ended projects, old trials and quiet leavers keep working and keep costing licences. How to find inactive accounts, confirm them safely and disable them on a timetable.
category: Identity & Access Lifecycle
published_date: 2026-12-21
updated_date: 2026-12-21
eyebrow: Identity & Access Lifecycle
problem_domain: Identity & Access Lifecycle
problem_owner: Head of IT or IT manager, with line managers confirming need
budget_owner: CIO, COO or managing director
sources:
  - https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf | https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf
  - How to manage inactive user accounts - Microsoft Entra ID | https://learn.microsoft.com/en-us/entra/identity/monitoring-health/howto-manage-inactive-user-accounts
  - https://www.gov.za/sites/default/files/gcis_document/201409/3706726-11act4of2013protectionofpersonalinforcorrect.pdf | https://www.gov.za/sites/default/files/gcis_document/201409/3706726-11act4of2013protectionofpersonalinforcorrect.pdf
related:
  - When HR and IT disagree about whether an employee still works here | /discovery/hr-and-it-disagree-about-whether-an-employee-is-still-active/
  - Staff keep old application access after they change roles | /discovery/staff-keep-old-application-access-after-they-change-roles/
  - External collaborators keep access to project files after the project ends | /discovery/external-collaborators-keep-project-access-after-the-project-ends/
summary: Accounts from ended projects, old trials and quiet leavers keep working and keep costing licences. How to find inactive accounts, confirm them safely and disable them on a timetable.
layout: plain
---
An IT manager at a Cape Town professional services firm runs a report of last sign-in dates for the first time. Out of roughly two hundred active accounts, more than thirty have not signed in for six months or longer. Some belong to people who left and were never fully offboarded. Others belong to staff on long leave, a seasonal team that only works in tax season, a test account from a software rollout, a former intern, and a mailbox set up for a client project that ended last year. Every one of them can still sign in, and several are still paid for.

Nobody decided to keep these accounts. They simply stopped being used, and nothing in the business notices when an account goes quiet.

## The problem in plain language

A dormant account is one that remains active long after anyone uses it. It differs from the leaver problem, although leavers are one source. Accounts also go dormant when a project ends, when a role changes so a system is no longer needed, when a trial or test account is forgotten, when a temporary worker finishes, or when someone moves to another system and the old one is never switched off for them.

Because the account works and nobody complains, it stays. The business pays for the licence, the account keeps whatever access it had, and if its password is weak, reused elsewhere or already leaked, an attacker can use it without anyone noticing, because there is no real user to spot unusual activity.

## What the business is actually trying to solve

Heads of IT usually reach this problem through one of three questions. How many of our accounts are actually in use? Why are we paying for licences nobody uses? How do we disable inactive accounts without locking out someone who is on leave? The need is a regular, safe routine that finds inactive accounts, checks them with someone who knows, and disables or removes them on a predictable timetable.

## Evidence and system mechanism

### What the standards expect

NIST's [Security and Privacy Controls for Information Systems and Organizations (SP 800-53 Revision 5)](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf) includes, in its account management control, an enhancement on disabling accounts. It says accounts should be disabled within a defined period when they have expired, are no longer associated with a user, violate policy, or have been inactive for a defined period. The discussion explains that disabling expired, inactive or otherwise anomalous accounts supports least privilege and reduces the attack surface. The base control also asks organisations to monitor the use of accounts and to review accounts at a defined frequency.

The standard leaves the inactivity period to the organisation. That is deliberate. The right threshold depends on how people work.

### How the data is found

Identity platforms record when each account last signed in, which is the main signal for dormancy. Microsoft's guide on [how to manage inactive user accounts in Microsoft Entra ID](https://learn.microsoft.com/en-us/entra/identity/monitoring-health/howto-manage-inactive-user-accounts) explains that there is no built-in inactive-user report, but administrators can add a last interactive sign-in column to the user list and filter by date, or query sign-in activity through Microsoft Graph. It separates the last interactive sign-in, the last non-interactive sign-in and the last successful sign-in, and notes that the last sign-in value can take up to 24 hours to update and may be blank for accounts that have never signed in.

The guide is also useful on judgement. It says the challenge is defining what "for a while" means, because people may legitimately not sign in during leave, and suggests that in many organisations a reasonable window is between 90 and 180 days. It recommends asking three questions of each inactive account: is the person still employed, do they still need the access, and is the account needed for any other reason.

Two practical points follow. Business applications that do not use single sign-on keep their own last-login data, so a directory report alone will miss them. And an account that has never signed in is often the clearest candidate of all: created for someone who never started, or for a purpose that never happened.

### Why POPIA matters here

Under section 19 of the [Protection of Personal Information Act](https://www.gov.za/sites/default/files/gcis_document/201409/3706726-11act4of2013protectionofpersonalinforcorrect.pdf), a responsible party must take reasonable measures to prevent unlawful access to personal information, identify foreseeable internal and external risks, and regularly verify that its safeguards are effectively implemented. An active account with nobody behind it, still able to open systems that hold customer or employee data, is a foreseeable risk. A regular dormancy routine is a straightforward way to show safeguards are being checked.

## Why this becomes urgent

Common triggers include a licence true-up or renewal that reveals paid seats nobody uses, a security incident that began with a forgotten account, an audit sample that finds active accounts for people who left, and a cyber insurance or client questionnaire asking how inactive accounts are handled. A move to a new platform also forces the question, because nobody wants to migrate accounts that are not needed.

## Economic consequence

- **Licence waste.** Each dormant account on a per-user subscription is spend with no return, repeated every month.
- **Exposure.** Unused accounts are attractive to attackers because nobody is watching them, and they often have older passwords.
- **Audit effort.** Explaining each active account that belongs to a former employee or an ended project takes time from IT and HR.
- **Muddled data.** Directories full of stale accounts make distribution lists, permissions and reports harder to trust.

## Root cause

The underlying cause is that account creation has a trigger and account retirement mostly does not. Leavers are handled, at least partly, by HR notifications. Everything else, from ended projects to unused trial accounts, depends on someone noticing. Where offboarding itself is still manual, as covered in [leavers keeping accounts when offboarding is a manual checklist](/discovery/leavers-keep-their-accounts-when-offboarding-is-a-manual-checklist/), dormant accounts accumulate faster. A second cause is fear: IT hesitates to disable an account because it might break an integration or lock out someone on leave, so it leaves everything alone.

## Practical intervention

Set the thresholds. Agree an inactivity period with HR and department heads, for example 90 days for most staff, with documented exceptions for seasonal workers and people on long leave.

Run the report on a schedule. Pull last sign-in data monthly from your directory and from the main applications that keep their own logins. Include accounts that have never signed in.

Confirm before acting. Send each inactive account to its manager or system owner with a simple question: still needed, yes or no? No answer within a set time means the account is disabled, not deleted.

Disable first, delete later. A disabled account can be restored if a mistake is made. Remove licences at the point of disabling, and delete after a further holding period agreed with HR and legal, keeping any data you must retain.

Watch for hidden dependencies. Before disabling, check whether an automation, scheduled report or integration runs under the account. The risk of automations tied to personal logins is covered in [automations running on employee accounts](/impact/automations-running-on-employee-accounts-not-service-identities-staff-change-failure-cost/).

## Diagnostic questions

- How many active accounts in your directory have not signed in for 90 days?
- How many have never signed in at all?
- Which business applications keep their own user lists and last-login data?
- Who decides whether an inactive account can be disabled, and how long does that decision take?

## What good looks like

Inactive accounts are found every month, confirmed with a named person and disabled on a predictable timetable, with licences reclaimed at the same time. Exceptions are recorded with a reason and a review date. Accounts that run automations are converted to properly managed service identities. The number of dormant accounts stays close to zero, and the routine itself is evidence for auditors and insurers. This is part of the wider work on [security, access control and compliance operations](/topics/security-access-and-compliance/).

## Where Mellorca fits

Through [managed digital operations](/services/managed-digital-operations/), Mellorca can run the monthly dormancy routine for you: pulling sign-in data from your directory and key applications, chasing confirmations, disabling and reclaiming licences, and reporting the results. Where a one-off clean-up is needed first, we can carry out the initial review and set the thresholds with your HR and department heads.

## Practical next actions

1. Export last sign-in dates for every account in your directory, including accounts that have never signed in.
2. Agree an inactivity threshold and a list of legitimate exceptions with HR and department heads.
3. Send each inactive account to its manager or system owner for a yes or no decision with a deadline.
4. Disable unconfirmed accounts, reclaim their licences, and schedule deletion after a holding period.
5. Check each account for automations or integrations before disabling it.
6. Repeat the review monthly and report the count of dormant accounts to the head of IT.

## Common questions

### Will disabling inactive accounts lock out staff on leave?

Not if exceptions are agreed with HR in advance and accounts are disabled rather than deleted. A disabled account can be re-enabled quickly when the person returns.

### What inactivity period should a small business use?

Microsoft's guidance suggests many organisations use between 90 and 180 days. Choose a period that fits how your staff work, and use a shorter one for accounts with administrator rights.

### Is a last sign-in report enough on its own?

It is a good start but not complete. Applications that do not use your directory for sign-in keep their own login records, and those need to be checked separately.

*Method note: this article draws on NIST SP 800-53 Revision 5, Microsoft's documentation on managing inactive user accounts and section 19 of the Protection of Personal Information Act. The opening scenario and its figures are illustrative, not measured. Product references show a design pattern and are not recommendations, and this is general information rather than legal advice.*
