---
hub: insights
record_id: INS-316
slug: how-to-create-a-single-view-of-work-in-progress
title: How to Create a Single View of Work in Progress
description: Open jobs scattered across inboxes, spreadsheets and apps hide delays until customers complain. How to define work items, states and ages so one shared view shows what is under way.
lead: Open jobs scattered across inboxes, spreadsheets and apps hide delays until customers complain. How to define work items, states and ages so one shared view shows what is under way.
category: Workflow Design
published_date: 2026-12-24
updated_date: 2026-12-24
eyebrow: Workflow Design
sources:
  - The Kanban Guide - May 2025 (latest) - Kanban Guides | https://kanbanguides.org/english/
  - Agile tools and techniques | https://www.gov.uk/service-manual/agile-delivery/agile-tools-techniques
related:
  - How to See Work That Is Stuck Between Teams | /insights/how-to-see-work-that-is-stuck-between-teams/
  - How to Design a Service Delivery Workflow | /insights/how-to-design-a-service-delivery-workflow/
  - How to Design a Workflow Around Outcomes Instead of Departments | /insights/how-to-design-a-workflow-around-outcomes-instead-of-departments/
summary: Open jobs scattered across inboxes, spreadsheets and apps hide delays until customers complain. How to define work items, states and ages so one shared view shows what is under way.
layout: plain
---
Ask the operations manager at a growing Johannesburg installation company how many jobs are currently open, and the honest answer is often a pause followed by "let me check". Sales has quotes accepted in the CRM. The workshop has a whiteboard. Procurement has a spreadsheet of parts on order. Two senior technicians keep their own lists on their phones. Each list is accurate for its owner, but nobody can see the whole picture, so nobody can say which jobs are stuck, which are about to miss a promised date, or whether the team can accept another large order next week.

A single view of work in progress solves that specific problem. It is not a new reporting suite or a company-wide transformation. It is one place where every piece of started-but-unfinished work appears, in a consistent form, with a current state and an age. This article explains how to build one without forcing every team onto the same software on day one.

## Why scattered work lists cost more than they seem

When work in progress is spread across several tools, three things happen. First, delays become invisible until they surface as a complaint, because no one is looking at how long each item has been open. Second, teams start more work than they can finish, because the true load is hidden. Third, managers fill the gap with status meetings and messages asking for updates, which consumes the time of the people doing the work. Our article on [reducing manual status checking](/insights/how-to-reduce-manual-status-checking-across-your-team/) looks at that third cost in detail.

The fix is not more reporting. It is agreeing what counts as work, when it starts, when it finishes and what states it passes through, and then making that visible in one place.

## Step 1: Define what a work item is

A single view only works if everyone counts the same thing. Decide the unit of work you want to see. For a service business it might be a customer job; for a distributor, an order; for an internal finance team, a supplier invoice. If one customer job contains several tasks, decide whether the view shows the job, the tasks or both. Most businesses do best starting with the unit the customer cares about, because that is the unit that can be late.

Write the definition down in a sentence: "A work item is one accepted customer installation, from signed quote to signed completion certificate." That sentence prevents arguments later about whether a site visit or a follow-up call is a separate item.

## Step 2: Agree clear start and finish points

Work in progress is anything that has started and not yet finished, so the start and finish points need to be explicit. [The Kanban Guide](https://kanbanguides.org/english/) defines work in progress in exactly those terms and asks teams to make their definition of workflow visible, including where work is considered started and finished. It also treats the age of each open item, measured from its start to today, as one of the core flow measures, alongside the number of items open, throughput and cycle time.

In practice, the start point should be a recorded event, such as a quote marked accepted or an order confirmed, not a vague moment like "when we begin thinking about it". The finish point should be when the customer has what they need, not when your part of the work is done. Our piece on [why every workflow needs a clear start and end](/insights/why-every-workflow-needs-a-clear-start-and-end/) covers this choice in more depth.

## Step 3: Use a small set of shared states

Each team will have its own detailed steps, but the single view needs a short, shared list of states that mean the same thing everywhere. Five to seven is usually enough, for example: accepted, scheduled, waiting on parts, in progress, waiting on customer, completed. Two of those states matter more than the others. "Waiting on parts" and "waiting on customer" are where work quietly stalls, and making them explicit separates work that is blocked from work that is being done.

Resist adding a state for every internal step. The single view exists for coordination across teams, so it should show where work is and whether it is moving, not replicate each team's detailed procedure.

## Step 4: Show age, not just status

A list of open items sorted by status tells you what exists. Adding the age of each item tells you what needs attention. An installation that has been "waiting on parts" for two days is normal; the same state at eighteen days is a problem. Display age in days on every item and set a simple threshold for each state, beyond which the item is highlighted. This turns the view from a register into an early-warning system without any complicated analytics.

## Step 5: Connect the sources instead of retyping them

You rarely need every team to move into one tool before you can see their work together. The practical options, roughly in order of effort, are:

- **A shared board everyone updates directly.** Suitable for small teams where one board can replace the separate lists.
- **A view fed by existing systems.** The CRM, job system and procurement tool each send a work item's state to a central list or table when it changes.
- **A consolidated operations system.** Over time, the teams move onto one platform designed around the full lifecycle.

The middle option is often the best starting point, because it respects tools that already work for each team. What matters is that the view is updated by the event that changes the work, not by someone remembering to copy it across on Friday. The UK government's service manual describes a team wall as [a shared space that keeps a visual record of work](https://www.gov.uk/service-manual/agile-delivery/agile-tools-techniques), showing what is done, what is under way and what is still to do, so that others in the organisation can see it. That is the behaviour to aim for, whether the wall is physical or digital.

## Step 6: Use the view to limit how much is started

Once work in progress is visible, the next benefit is controlling it. The Kanban Guide recommends explicitly limiting how many items are open at once and pulling new work only when capacity frees up. For a small business this does not need to be rigid. Simply agreeing that a team will not have more than a certain number of jobs "in progress" at a time, and that new work waits in "scheduled", reduces context switching and makes completion dates more reliable.

## A hypothetical example

Consider a hypothetical Durban solar installer with twelve technicians. Accepted quotes live in its CRM, scheduling happens in a shared calendar, and parts orders sit in a spreadsheet. The owner sets up a single table of jobs, fed automatically when a quote is accepted, with five states and an age column. Within two weeks the view shows that a third of open jobs are waiting on inverters from one supplier, several for more than three weeks. That pattern had been invisible because each delay looked like an isolated case. The business changes its ordering process and stops promising installation dates until stock is confirmed.

## Common mistakes

- Building the view before agreeing definitions, so teams argue about the numbers instead of acting on them.
- Including finished work, which buries the open items that need attention.
- Relying on manual updates, which makes the view stale within weeks.
- Using the view to blame individuals, which encourages people to keep work off it.

For broader guidance on making operations visible, see our [data, reporting and visibility topic page](/topics/data-reporting-and-visibility/). If the work spans several systems and teams, our [digital operations improvement service](/services/digital-operations-improvement/) covers mapping and connecting them.

## Practical next actions

1. Write a one-sentence definition of the work item you want to see, based on what the customer experiences.
2. Agree the recorded events that mark the start and finish of each item.
3. Choose five to seven shared states, including explicit waiting states.
4. List every place open work is currently tracked and decide how each will feed the single view.
5. Add age in days to every item and set a threshold per state that highlights stalled work.
6. Review the view weekly with team leads and agree an informal limit on how many items each team has in progress.

## Common questions

### Do we need new software to create a single view of work in progress?

Usually not at first. A shared table or board fed by your existing systems is often enough to start, and it shows whether a larger change is worth making later.

### How is this different from a management dashboard?

A dashboard usually summarises totals and trends. A single view of work in progress lists each open item with its state and age, so people can act on specific jobs rather than read averages.

### How often should the view be updated?

Ideally whenever the state of a work item changes, triggered by the system where the change happens. If updates depend on people remembering, the view will drift from reality quickly.
