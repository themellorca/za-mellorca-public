---
hub: patterns
record_id: PAT-265
slug: why-teams-keep-creating-trackers-the-system-should-handle
title: Why Teams Keep Creating Trackers for Things the System Should Track
description: The system holds every job, order and invoice, yet each team keeps its own list of what is waiting. The trackers copy system data and add the one thing missing: a view of stuck work.
lead: The system holds every job, order and invoice, yet each team keeps its own list of what is waiting. The trackers copy system data and add the one thing missing: a view of stuck work.
category: Spreadsheet Dependency & Shadow Operations
published_date: 2026-12-23
updated_date: 2026-12-23
eyebrow: Spreadsheet Dependency & Shadow Operations
pattern_family: Spreadsheet Dependency & Shadow Operations
observable_condition: Teams copy job, order and invoice details from the main system into their own trackers every day to see what is waiting and what needs chasing.
primary_identification: Duplicate tracking for work-in-progress visibility: the system records transactions but has no statuses, follow-up fields or queue views for work in progress, so each team rebuilds them by hand.
commercial_value_dimensions: Capacity, data accuracy, continuity, cash flow and scalability
sources:
  - Create, change, or delete a view of a list or library - Microsoft Support | https://support.microsoft.com/en-us/office/create-change-or-delete-a-view-of-a-list-or-library-27ae65b8-bc5b-4949-b29b-4ee87144a9c9
  - Track information for your business - Microsoft Support | https://support.microsoft.com/en-us/sharepoint/lists/track-information-for-your-business
related:
  - The hidden risk of one file controlling an operation | /patterns/the-hidden-risk-of-one-file-controlling-an-operation/
  - Why teams build spreadsheets after the business buys enterprise software | /patterns/why-teams-build-spreadsheets-after-the-business-buys-enterprise-software/
  - Why People Email Files That Should Be Shared Records | /patterns/why-people-email-files-that-should-be-shared-records/
summary: The system holds every job, order and invoice, yet each team keeps its own list of what is waiting. The trackers copy system data and add the one thing missing: a view of stuck work.
layout: plain
---
## Observable condition

An agricultural equipment dealer in Polokwane employs about forty-five people across sales, parts and a workshop. Its dealer management system records every job card, parts order and invoice. Yet the workshop foreman keeps a tracker of machines waiting for parts. The parts counter keeps another of special orders placed with suppliers. The service administrator keeps a third listing jobs that are finished but not yet invoiced.

Each tracker repeats information the system already holds: the job number, the customer, the part, the date. What the trackers add is a column or two the system does not show in a useful way, such as "waiting on" and "next follow-up". Every morning, three people spend time updating their own list from the system, and every week someone discovers that two lists disagree about the same job.

## Realisation

The realisation is that these trackers are not about missing data. The system already knows the job is open and the part is on order. What it does not show is the state of the work: which items are stuck, who is waiting on whom, and what needs chasing today. The trackers are hand-built work queues laid on top of a system that records transactions but does not present work in progress.

Once that is clear, the trackers stop looking like a staff habit and start looking like a design gap with a specific shape.

**Realisation prompt:** take one tracker your team updates every day. Cross out every column the system already holds. What is left is the information your system is failing to provide.

## Identification

This is a pattern of duplicate tracking for work-in-progress visibility. The visible symptom is a set of team trackers that mostly copy system data and add a status or follow-up column. The common assumption is that people do not trust the system or have not been trained to use it. The structural cause is that the system records what has happened but offers no view of what is waiting, for whom and since when, so each team builds its own.

It is related to [why critical work ends up outside the approved system](/patterns/why-critical-work-ends-up-outside-the-approved-system/), which explains why whole steps of work move into other tools. Here the work stays in the system; only the visibility of its progress has been rebuilt by hand, and the same facts now live in two places.

## Diagnosis

- **No status that matches the real step.** The system has "open" and "closed" but not "waiting for parts" or "awaiting customer approval", so the real state is recorded elsewhere.
- **No queue views.** Records can be searched one at a time, but nobody has a saved list of "my items waiting more than three days".
- **No follow-up field.** There is nowhere to note the next action or date, so people keep it in their own list.
- **Double entry with no reconciliation.** The tracker is updated from the system by hand, so it falls behind, and nobody knows which source is right when they differ.
- **Each team solves it alone.** The workshop, parts and administration each build their own version, so the handoffs between them remain invisible.

## Commercial impact

The commercial value at stake is accuracy, capacity, continuity and the ability to scale.

Capacity is spent copying. Each tracker takes time every day to bring up to date, and that time grows with the number of open jobs.

Accuracy suffers because the same fact is maintained twice. When the tracker says a part has arrived and the system says it has not, someone has to investigate before the customer can be told anything.

Continuity depends on the tracker's owner. When the foreman is on leave, the list of stuck machines goes with him, and jobs wait longer.

Cash flow is often touched too: finished jobs sitting on a personal list rather than in a visible queue are invoiced late.

## Common misidentification

The usual misreading is that staff need to be told to stop using spreadsheets. Removing the trackers without replacing what they provide removes the only view of stuck work.

A second is to assume the system cannot do this and a new one is needed. Many systems already support custom statuses, filtered lists and saved views that nobody has configured.

A third is to merge the three trackers into one big shared spreadsheet. That reduces the number of files but keeps the double entry and creates a new single point of failure.

## Possibility

The possibility is that the system itself shows work in progress. Statuses reflect the real steps. Each role has a saved view of items waiting on them, sorted by age. A follow-up date and a "waiting on" field sit on the record. The trackers then become unnecessary because the system answers the question they were built to answer.

Even simple list tools work this way. Microsoft's guidance on [creating views of a list or library](https://support.microsoft.com/en-us/office/create-change-or-delete-a-view-of-a-list-or-library-27ae65b8-bc5b-4949-b29b-4ee87144a9c9) describes filters that use dynamic values such as the current date or the current user, grouping by column values, and public views that everyone using the list can see. Its walkthrough on [tracking information for your business](https://support.microsoft.com/en-us/sharepoint/lists/track-information-for-your-business) shows items updated as they progress, grouping by customer type, sorting by deadline and rules that notify people when the list changes. Your core system may offer the same features under different names.

## Intervention

Collect every tracker the teams keep alongside the system. For each, mark which columns duplicate system data and which add something new. The new columns are the requirement.

Agree a short set of statuses that match the real steps, and add them to the system if it allows custom statuses. Add a follow-up date and a "waiting on" field where they are needed.

Build saved views or reports for each role: jobs waiting for parts, orders overdue from suppliers, completed jobs not invoiced. Put them where people start their day.

Run the trackers and the views side by side for two weeks, then retire each tracker once its owner agrees the view gives them what they need. Where the system genuinely cannot do this, a simple shared list linked to the record number is a better stopgap than three spreadsheets.

## Practical next actions

1. Gather every tracker kept beside your main system and name its owner.
2. Highlight the columns in each tracker that the system does not already hold.
3. Check whether the system supports custom statuses, follow-up dates and saved filtered views.
4. Agree statuses that reflect the real steps between teams.
5. Build one queue view per role, sorted by how long items have waited.
6. Retire each tracker once its owner confirms the view replaces it.

## Common questions

### Are personal trackers always a bad sign?

No. A short personal to-do list is normal. The warning sign is a tracker that copies system records every day and that others rely on to know what is happening.

### What if our system does not allow custom statuses?

Check with your vendor or partner first, as the setting is often there but switched off. If it is truly unavailable, a shared list keyed to the system's record numbers is a safer interim step than several private files.

### How do we get staff to give up their trackers?

Build the replacement view with them and run both side by side. People give up a tracker when the system answers their question faster than the tracker does.

## Diagnostic questions

- How many trackers are updated from your main system every day?
- Which columns in those trackers does the system not hold?
- Can each role see, in one place, the items waiting on them and for how long?
- When a tracker and the system disagree, how do you find out which is right?
- What happens to a tracker's items when its owner is away?

## Bottom line

Trackers built beside a system are usually not a rejection of it. They are hand-made queues for work in progress that the system does not show. Adding real statuses, follow-up fields and role-based views to the system removes the double entry and makes stuck work visible to everyone, not just to whoever keeps the list.

## Article summary

If your teams copy system records into their own trackers to see what is waiting, the system is recording transactions but not showing the work. That costs time, creates conflicting records and hides stuck jobs. Our pages on [reducing manual work and admin](/topics/manual-work-and-admin/) and our [digital operations improvement](/services/digital-operations-improvement/) service describe how we approach this. If it sounds familiar, [explore our solutions](/solutions/) or [start a conversation](/contact/) about what your trackers are telling you.
