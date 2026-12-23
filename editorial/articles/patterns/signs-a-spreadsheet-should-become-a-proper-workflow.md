---
hub: patterns
record_id: PAT-272
slug: signs-a-spreadsheet-should-become-a-proper-workflow
title: The Signs That a Spreadsheet Should Become a Proper Workflow
description: Five roles update each row in turn, nobody is told when it is their move, and most messages in the office ask whether a step has been done yet. The spreadsheet is carrying a process it cannot run.
lead: Five roles update each row in turn, nobody is told when it is their move, and most messages in the office ask whether a step has been done yet. The spreadsheet is carrying a process it cannot run.
category: Spreadsheet Dependency & Shadow Operations
published_date: 2026-12-23
updated_date: 2026-12-23
eyebrow: Spreadsheet Dependency & Shadow Operations
pattern_family: Spreadsheet Dependency & Shadow Operations
observable_condition: A shared spreadsheet is updated in turn by several roles, nobody is notified when it is their step, and progress is chased by message.
primary_identification: A workflow disguised as a spreadsheet: work is handed between roles in a tool with no concept of steps, owners, notifications or order, so people fill the gaps with chasing.
commercial_value_dimensions: Speed of handoffs, staff capacity, cash flow and customer experience
sources:
  - Collaborate on Excel workbooks at the same time with co-authoring - Microsoft Support | https://support.microsoft.com/en-us/office/collaborate-on-excel-workbooks-at-the-same-time-with-co-authoring-7152aa8b-b791-414c-a3bb-3024e46fb104
  - Track information for your business - Microsoft Support | https://support.microsoft.com/en-us/sharepoint/lists/track-information-for-your-business
  - Manage sequential approvals with Power Automate - Power Automate | https://learn.microsoft.com/en-us/power-automate/sequential-modern-approvals
related:
  - When the Real Problem Is the Process Behind the Spreadsheet | /patterns/when-the-real-problem-is-the-process-behind-the-spreadsheet/
  - Why Spreadsheet-Based Approvals Create Invisible Bottlenecks | /patterns/why-spreadsheet-based-approvals-create-invisible-bottlenecks/
  - When Shared Spreadsheets Become Informal Databases | /patterns/when-shared-spreadsheets-become-informal-databases/
summary: Five roles update each row in turn, nobody is told when it is their move, and most messages in the office ask whether a step has been done yet. The spreadsheet is carrying a process it cannot run.
layout: plain
---
## Observable condition

An engineering consultancy in Bloemfontein with about thirty-five staff tracks drawing issues to clients in a shared workbook. An engineer adds a row when a drawing is ready for checking. The checker changes the status to "checked". The drafting office updates the revision letter. The administrator records the date it was sent to the client, and finance marks the stage as invoiceable.

Five roles touch every row. None of them is told when it is their turn. The engineers send messages asking whether drawings have been checked; the administrator emails the drafting office to ask for revision numbers; finance asks once a month which stages are ready to bill. The workbook is accurate most of the time. It is simply not moving anything.

## Realisation

The realisation is that this spreadsheet is not really holding data. It is holding a process: a sequence of steps passed between people, with a status column standing in for a queue and messages standing in for notifications. Spreadsheets are good at storing and calculating. They are not designed to hand work from one person to the next, remind anyone of what is waiting or enforce the order of steps.

When a spreadsheet's main job is to show whose turn it is, it is doing the job of a workflow without any of a workflow's mechanics.

**Realisation prompt:** look at your busiest shared spreadsheet and count how many different roles change each row before it is finished. Then count the messages people send each week to find out whether those changes have happened.

## Identification

This is a pattern of a workflow disguised as a spreadsheet. The visible symptom is a shared file in which each row passes through several people, surrounded by messages asking about progress. The common assumption is that the team communicates poorly. The structural cause is that work is being handed between roles in a tool that has no concept of steps, owners, notifications or order, so people fill the gaps with chasing.

It complements [why your most important process is running in Excel](/patterns/why-your-most-important-process-is-running-in-excel/), which explains how critical work comes to depend on a workbook. This pattern offers a specific test: the signs that show a spreadsheet has become a workflow and should be treated as one.

## Diagnosis

The clearest signs are these:

- **Several roles change the same row in sequence.** Each role's step depends on the previous one being done.
- **A status column is used as a queue.** People filter by status to find their work, and items wait until someone happens to filter.
- **Progress is chased by message.** Calls, emails and chats exist mainly to ask whether a step has happened.
- **Steps are done out of order.** Nothing prevents a stage being marked invoiceable before the drawing is sent, so mistakes are found later.
- **Nobody can say how long items take.** There is no record of when each step started and ended.

Shared editing does not solve this. Microsoft's guidance on [co-authoring in Excel](https://support.microsoft.com/en-us/office/collaborate-on-excel-workbooks-at-the-same-time-with-co-authoring-7152aa8b-b791-414c-a3bb-3024e46fb104) explains that, with AutoSave on, collaborators see each other's changes within seconds. That helps people edit together. It does not tell the next person that it is their turn.

## Commercial impact

The commercial value at stake is speed, capacity, cash flow and customer experience.

Speed suffers at every handoff. Work waits between steps until someone notices, and the waiting is never measured.

Capacity is spent chasing. Skilled staff send and answer progress messages rather than doing the work itself.

Cash flow is affected when the last step, such as invoicing, depends on someone remembering to check the sheet.

Customers notice when deliverables are late or when nobody can quickly tell them where their item stands. As volumes grow, all of this increases.

## Common misidentification

The first misreading is that the spreadsheet needs more columns or colours to show status better. More detail in a passive file still does not tell anyone it is their turn.

The second is to hold a daily status meeting. Meetings help coordination but add another fixed cost to replace a missing mechanism.

The third is to assume a workflow means a large software project. Many workflows of this size can be run on tools the business already licenses.

## Possibility

The possibility is that each item moves through defined steps, with the next owner notified when a step is completed, a view for each role of what is waiting for them, and timestamps that show where items slow down. The record remains a single row or item, so nothing is lost by leaving the spreadsheet.

A list is often the natural next step. Microsoft's walkthrough on [tracking information for your business with Lists](https://support.microsoft.com/en-us/sharepoint/lists/track-information-for-your-business) shows items updated as they progress and rules that notify chosen people when the list changes. Its guidance on [sequential approvals with Power Automate](https://learn.microsoft.com/en-us/power-automate/sequential-modern-approvals) shows a flow that starts when a list item is created, sends the request to a first approver, then to a final approver, and updates the item with each decision and comment. The same pattern can route a drawing from engineer to checker to drafting to administration.

## Intervention

Draw the steps the spreadsheet actually carries, with the role responsible for each and the information they need. Confirm the order with the people who do the work.

Create a list or form with one item per piece of work and a status for each step. Set up notifications so the next role is told when a step is completed, and give each role a view of items waiting on them.

Add simple rules: a stage cannot be marked invoiceable until it has been sent. Record dates for each step so waiting times can be reviewed.

Run the new workflow alongside the spreadsheet for a short period, then make the spreadsheet read-only.

## Practical next actions

1. Pick the shared spreadsheet where most progress-chasing happens.
2. Map its steps, the role responsible for each and the order they must follow.
3. Move items into a list or form with a status for each step.
4. Notify the next role automatically when a step is completed.
5. Give each role a view of what is waiting for them, with dates.
6. Review waiting times after a month and adjust where work stalls.

## Common questions

### What is the difference between a spreadsheet and a workflow?

A spreadsheet stores and calculates information. A workflow moves work between people in a defined order, telling each person when it is their turn and recording what happened.

### Do we need new software to create a workflow?

Not always. Many businesses already have list and automation tools in their existing subscriptions that can handle workflows of this size.

### Can we keep the spreadsheet for reporting?

Yes. The workflow's items can be exported or connected to a workbook for analysis, so reporting continues without the spreadsheet running the process.

## Diagnostic questions

- How many roles change each row in your shared spreadsheet before it is finished?
- How do people learn that it is their turn?
- How many messages a week ask whether a step has been done?
- Can steps be completed out of order?
- Do you know where items wait longest?

## Bottom line

When a spreadsheet's main job is showing whose turn it is, it has become a workflow without the mechanics of one. Moving it into a tool that notifies, orders and times each step removes the chasing and lets work move at the speed the team is capable of.

## Article summary

If your team chases progress on a shared spreadsheet that several roles update in turn, the spreadsheet is carrying a workflow it cannot run. A simple routed workflow speeds up handoffs, frees staff time and protects cash flow. Our pages on [manual work and admin](/topics/manual-work-and-admin/) and our [systems implementation and integration](/services/systems-implementation-integration/) service explain how we approach this. If it sounds familiar, [explore our solutions](/solutions/) or [start a conversation](/contact/) about the spreadsheets your team chases.
