---
hub: insights
record_id: INS-170
slug: how-to-version-and-change-live-automations-safely
title: How to Version and Change Live Automations Safely
description: Editing a live automation in place is how small changes become outages. A lightweight approach to versions, change records, testing copies and rollback that fits a small or mid-sized business.
lead: Editing a live automation in place is how small changes become outages. A lightweight approach to versions, change records, testing copies and rollback that fits a small or mid-sized business.
category: Automation
published_date: 2026-12-19
updated_date: 2026-12-19
eyebrow: Automation
sources:
  - View change history - Build - n8n Docs | https://docs.n8n.io/workflows/history/
  - Application lifecycle management (ALM) with Microsoft Power Platform - Power Platform | https://learn.microsoft.com/en-us/power-platform/alm/overview-alm
  - Google SRE - Operational Simplicity: Stability and Agility | https://sre.google/sre-book/simplicity/
related:
  - Why automation projects fail after the demo | /insights/why-automations-that-worked-in-the-demo-stop-working-in-production/
  - How to Test a Business Automation Before It Goes Live | /insights/how-to-test-a-business-automation-before-it-goes-live/
  - How to Measure Whether an Automation Is Still Valuable | /insights/how-to-measure-whether-an-automation-is-still-valuable/
summary: Editing a live automation in place is how small changes become outages. A lightweight approach to versions, change records, testing copies and rollback that fits a small or mid-sized business.
layout: plain
---
The riskiest moment in an automation's life is often not its launch. It is the Tuesday afternoon, months later, when someone opens the live workflow to "just add one field" and saves it. The change works for the record they tested. It breaks the records nobody thought about, and because the previous version was overwritten, nobody can say exactly what it used to do.

Software teams solved this problem long ago with version control, separate environments and release discipline. Small businesses running automations on no-code and low-code platforms rarely apply the same habits, even though the platforms increasingly support them. This article describes a proportionate way to do it.

## Treat every live automation as a versioned asset

The starting principle is that you should always be able to answer three questions about a live automation: what version is running now, what changed from the previous version, and how do I go back.

Many platforms keep some history for you, but the retention varies. The n8n documentation on [workflow history](https://docs.n8n.io/workflows/history/) explains that a version is saved each time a workflow is saved, that you can compare, restore, clone or download earlier versions, and that changing workflow settings does not create a version. It also sets out retention by plan: all users get the last 24 hours, the Cloud Pro plan keeps five days, and Enterprise plans keep full history, with named versions never pruned automatically on the plans that support them. A business on a lower tier therefore cannot rely on the platform to recover last month's version.

Check what your own platform keeps. If history is short or absent, export a copy of the automation definition before each change and store it with a date and a one-line description, in a shared location that does not belong to one person.

## Separate building from running

Editing the live version directly means every half-finished change is immediately in production. The alternative is to make changes in a copy and promote the copy when it is ready.

Microsoft describes the fuller version of this in its overview of [application lifecycle management with Power Platform](https://learn.microsoft.com/en-us/power-platform/alm/overview-alm). Solutions are the mechanism for moving components such as flows between environments through export and import; source control should be the source of truth for components; and governance includes change tracking, review, audit, deployment control and rollback. Larger organisations run separate development, test and production environments and automate deployment between them.

A small business can apply the same idea with less machinery:

- Duplicate the live automation, rename it clearly as a draft, and switch off its trigger or point it at test data.
- Make and test the change in the draft.
- When it is ready, switch off the live version, switch on the new one, and keep the old one disabled for a period as an immediate fallback.

The important thing is that the change goes live at a moment you choose, with a way back.

## Keep a short change record

A change record does not need a ticketing system. A shared log with one line per change is enough: date, automation, what changed, why, who approved it, how it was tested, and the version identifier or export file. This log answers the questions that come up during every incident: "did anything change recently?" and "who knows why it was done this way?"

Our article on [managing small system changes without creating chaos](/insights/how-to-manage-small-system-changes-without-creating-chaos/) describes how to keep this kind of record light enough that people actually use it.

## Classify changes by risk

Not every change needs the same care. A useful split:

- **Low risk:** wording in an internal notification, a new recipient on an internal alert. Change in place, log it.
- **Medium risk:** a new field mapped, a condition adjusted, a new step added at the end. Change in a draft copy, test with a handful of real examples, then promote.
- **High risk:** anything that changes which records are selected, what is created or deleted, what customers receive, or how money moves. Draft copy, written test cases, a second person reviews, promote at a quiet time, watch the first runs.

Uncontrolled changes to configuration are a common source of operational incidents, a point developed in our piece on [why uncontrolled configuration changes create operational risk](/insights/why-uncontrolled-configuration-changes-create-operational-risk/).

## Watch out for changes you did not make

Automations also change because the systems around them change. A supplier renames a field, the CRM adds a mandatory property, or an accounting package updates its connector. These changes do not appear in your change log, but they alter how your automation behaves. When you review run history after an unexplained failure, check the connected applications' release notes as well as your own log.

Likewise, platform settings may sit outside the versioned definition. As the n8n documentation notes, changing workflow settings does not create a version, so a change to error handling or time zones in settings may not be recoverable from history. Record those changes in your log too.

## Remove old versions deliberately

Disabled copies are useful for a short time and become clutter after that. Google's Site Reliability Engineering book, in its chapter on [simplicity](https://sre.google/sre-book/simplicity/), argues against leaving dormant code commented out or hidden behind flags, because version control already allows changes to be reversed and dormant code adds clutter and risk. The automation equivalent is a list of disabled flows that nobody dares delete. Once a new version has run cleanly for an agreed period, archive the export of the old one and remove it from the live platform.

This also reduces the chance that someone switches the wrong version back on during an incident.

## Make rollback a rehearsed step

A rollback plan that has never been tried is a hope. For your most important automations, test once that you can restore the previous version: import it, reconnect it, switch it on and confirm it runs. Note how long it took and any steps that were not obvious, such as reauthorising connections. Add those notes to the automation's runbook. Our [maintenance plan for the automations you already run](/insights/a-maintenance-plan-for-the-automations-you-already-run/) includes this as a periodic check.

## Practical next actions

1. Find out how much version history your automation platform keeps on your current plan.
2. Export the current definition of each business-critical automation and store it with a date in a shared location.
3. Start a one-line-per-change log for automations, including who approved and how each change was tested.
4. Agree a low, medium and high risk classification and require a draft copy and second reviewer for high-risk changes.
5. Rehearse a rollback on one important automation and record the steps in its runbook.
