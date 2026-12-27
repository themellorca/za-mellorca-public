---
hub: insights
record_id: INS-390
slug: how-to-track-changes-to-business-systems
title: How to Track Changes to Business Systems
description: When something breaks, the first useful question is what changed. A lightweight change log, a few rules about who records what, and how to capture vendor and configuration changes too.
lead: When something breaks, the first useful question is what changed. A lightweight change log, a few rules about who records what, and how to capture vendor and configuration changes too.
category: Change Management
published_date: 2026-12-26
updated_date: 2026-12-26
eyebrow: Change Management
sources:
  - SP 800-128, Guide for Security-Focused Configuration Management of Information Systems - CSRC | https://csrc.nist.gov/pubs/sp/800/128/upd1/final
  - Section 19 Security measures on integrity and confidentiality of personal information - POPIA | https://popia.co.za/section-19-security-measures-on-integrity-and-confidentiality-of-personal-information/
  - Prepare for Microsoft 365 updates with Message center | https://learn.microsoft.com/en-us/microsoft-365/admin/manage/message-center
  - View and manage your Zap history | https://help.zapier.com/hc/en-us/articles/8496291148685-View-and-manage-your-Zap-history
related:
  - How Documentation Reduces Change Risk | /insights/how-documentation-reduces-change-risk/
  - How to Manage Small System Changes Without Creating Chaos | /insights/how-to-manage-small-system-changes-without-creating-chaos/
  - How to Prepare a Team for a New Operating System | /insights/how-to-prepare-a-team-for-a-new-operating-system/
summary: When something breaks, the first useful question is what changed. A lightweight change log, a few rules about who records what, and how to capture vendor and configuration changes too.
layout: plain
---
When a business system starts misbehaving, experienced troubleshooters ask the same question first: what changed? Most failures in a working system follow a change somewhere, whether to a setting, a user permission, an integration, a vendor's software or a business rule. If the business has a record of changes, the answer often takes minutes. If it does not, people spend hours guessing, and sometimes fix the wrong thing.

Tracking changes sounds like bureaucracy, but for a small or mid-sized business it can be very light. The goal is not to slow change down. It is to make sure that every meaningful change leaves a trace that someone else can find later.

## What counts as a change

A change is anything that alters how a system behaves, who can do what in it, or how it connects to other systems. In practice that includes:

- Configuration changes: new fields, altered workflows, changed pipeline stages, edited email templates, new validation rules.
- Access changes: new users, removed users, changed roles or permissions, new API keys or connected apps.
- Integration and automation changes: new connections, edited mappings, altered schedules, paused or retired automations.
- Vendor changes: new versions, retired features, changed limits or pricing tiers announced by a supplier.
- Data changes at scale: bulk imports, mass updates, merges and deletions.

Routine use of the system, such as entering an order or updating a contact, is not a change in this sense. The test is whether the system will behave differently tomorrow because of what was done today.

## Why this matters beyond troubleshooting

The US National Institute of Standards and Technology treats configuration management as a security discipline in its guide to [security-focused configuration management](https://csrc.nist.gov/pubs/sp/800/128/upd1/final), describing it as managing and monitoring system configurations to reduce organisational risk while still supporting business functions. That framing is useful for any business. Untracked changes are how permissions creep, how integrations quietly start sending data somewhere unexpected, and how nobody can explain why a report now shows different numbers.

In South Africa there is a legal angle too. [Section 19 of POPIA](https://popia.co.za/section-19-security-measures-on-integrity-and-confidentiality-of-personal-information/) requires a responsible party to identify foreseeable risks to personal information, maintain safeguards, regularly verify that those safeguards work, and update them as new risks emerge. A record of changes to access and integrations is one of the simplest ways to show that you are doing this.

## A lightweight change log

For most businesses a shared spreadsheet or a simple list in your ticketing or project tool is enough. Each entry needs only a few columns:

- **Date and time** the change was made.
- **System** affected, using the same names as your application inventory.
- **What changed**, in one or two plain sentences.
- **Why**, linking to the request or incident that prompted it.
- **Who made it** and, for anything significant, who approved it.
- **How to undo it**, or a note that it cannot easily be undone.
- **Who was told**, if staff work will be affected.

The "how to undo it" column is the one most often skipped and the one most valuable at 4 p.m. on a Friday when something has gone wrong. Writing it forces the person making the change to think about rollback before they start.

## Use the logs your systems already keep

Many platforms record changes automatically in an audit log or setup history. Accounting packages, CRMs, cloud office suites and automation tools usually keep some history, though retention periods vary and are sometimes short. Find out where these logs are, who can read them, and how long they last. Then decide whether you need to export them regularly. Zapier's help article on [Zap history](https://help.zapier.com/hc/en-us/articles/8496291148685-View-and-manage-your-Zap-history), for example, notes a limited retention window for run data and recommends exporting it if you need longer records.

Automatic logs tell you what changed and who did it. They rarely tell you why. That is why the human change log still matters: it connects each change to a business reason.

## Track vendor changes too

A large share of surprises come from suppliers, not from your own team. Software-as-a-service vendors change features, retire older options and adjust limits on their own schedule. Microsoft, for instance, uses its [Message center](https://learn.microsoft.com/en-us/microsoft-365/admin/manage/message-center) to announce upcoming changes and states that major updates requiring action are communicated at least 30 days in advance. That notice is only useful if someone reads it.

Nominate a person for each important platform who subscribes to the vendor's change announcements, skims them weekly, and logs anything that affects you in the same change log, with a date by which action is needed. Our guide to [reviewing your integrations](/insights/how-often-should-you-review-your-integrations/) covers how to fold this into regular checks.

## Rules that keep the log alive

Change logs die when they depend on goodwill. A few simple rules help:

- **No log, no change.** Agree that any change to a critical system is logged before or immediately after it is made.
- **Named admins only.** Changes are made through individual accounts, not shared logins, so automatic logs show who did what. Our article on [why uncontrolled configuration changes create operational risk](/insights/why-uncontrolled-configuration-changes-create-operational-risk/) explains the cost of skipping this.
- **Batch small changes.** Several minor tweaks can share one entry if they are made together for the same reason.
- **Review monthly.** Look back at the month's changes in your systems review. Patterns such as repeated permission changes or frequent edits to one automation often point to a design problem.

## Linking changes to incidents

The log pays for itself when an incident happens. The first troubleshooting step becomes: filter the change log for the affected system over the last week. If a mapping was edited on Tuesday and the sync started failing on Tuesday, you have a strong lead. When you record the incident, link it back to the change. Over time this shows which kinds of change are risky and deserve more testing, and which are routine.

Change tracking is one of the foundations of [managed digital operations](/services/managed-digital-operations/), and it also supports the controls discussed in our [security, access and compliance](/topics/security-access-and-compliance/) topic.

## Practical next actions

1. Create a simple change log with columns for date, system, what changed, why, who, how to undo and who was told.
2. Agree a short definition of what counts as a change and share it with everyone who has admin access.
3. Find the built-in audit logs for each critical system, note their retention period and schedule exports where needed.
4. Name an owner for each important platform's vendor change announcements and log relevant items with action dates.
5. Replace any shared admin logins with named accounts so that automatic logs are meaningful.
6. Add a review of the month's changes to your regular systems meeting.

## Common questions

### Is a spreadsheet really good enough for a change log?

For most small and mid-sized businesses, yes. What matters is that it is used consistently and is easy to search by system and date.

### Do we need approval for every change?

No. Routine low-risk changes can simply be logged. Reserve approval for changes to critical systems, access rights or anything that is hard to undo.

### How far back should we keep change records?

Keep them at least as long as you might need to explain a past decision or investigate an issue, which for most businesses means a few years. Storage is cheap compared with rediscovery.
