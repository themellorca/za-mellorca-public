---
hub: insights
record_id: INS-313
slug: how-to-design-a-service-delivery-workflow
title: How to Design a Service Delivery Workflow
description: A service delivery workflow turns a sold promise into delivered work. How to define start and finish, stages, ownership, work limits, service expectations and the measures that keep it honest.
lead: A service delivery workflow turns a sold promise into delivered work. How to define start and finish, stages, ownership, work limits, service expectations and the measures that keep it honest.
category: Workflow Design
published_date: 2026-12-18
updated_date: 2026-12-18
eyebrow: Workflow Design
sources:
  - The Kanban Guide - May 2025 (latest) - Kanban Guides | https://kanbanguides.org/english/
  - Configure service-level agreements in Dynamics 365 Customer Service | https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/define-service-level-agreements
  - Business process flows overview - Power Automate | https://learn.microsoft.com/en-us/power-automate/business-process-flows-overview
related:
  - How to Route Work to the Right Person Automatically | /insights/how-to-route-work-to-the-right-person-automatically/
  - What an Operationally Mature Workflow Looks Like | /insights/what-an-operationally-mature-workflow-looks-like/
  - How to Design a Workflow Around Outcomes Instead of Departments | /insights/how-to-design-a-workflow-around-outcomes-instead-of-departments/
summary: A service delivery workflow turns a sold promise into delivered work. How to define start and finish, stages, ownership, work limits, service expectations and the measures that keep it honest.
layout: plain
---
A Cape Town IT support company sold three kinds of service: monthly managed support, once-off projects and ad hoc call-outs. Each was delivered differently depending on which engineer picked it up. Some engineers logged everything in the ticket system; others worked from email. Projects had no defined stages. Clients on the same contract received very different experiences, and the directors could not tell which work was late until a client complained.

A service delivery workflow is the defined path that sold work follows from the moment it is accepted to the moment it is complete and confirmed. Designing it well is how a service business makes its promise repeatable, rather than dependent on which person happens to do the work.

## Define the unit of work

Start by deciding what one item of work is. For the IT company, a support request, a project milestone and a call-out were different units with different shapes. Mixing them in one undifferentiated queue made everything harder to manage.

The [Kanban Guide](https://kanbanguides.org/english/) calls the shared understanding of flow a "definition of workflow". At minimum it includes the units of work, where work starts and finishes, the states it passes through, how work in progress is controlled, and a service level expectation. That list is a good skeleton for any service delivery design, whether or not you use a Kanban board.

## Set clear start and finish points

Ambiguous boundaries are the source of most measurement arguments. Does work start when the client emails, when the request is logged, or when an engineer picks it up? Does it finish when the engineer closes the ticket, or when the client confirms the problem is solved? Choose definitions that reflect the client's experience, and write them down. Our article on [why every workflow needs a clear start and end](/insights/why-every-workflow-needs-a-clear-start-and-end/) explains the consequences of leaving this vague.

## Design stages around what changes, not who is busy

Stages should describe the state of the work, not the department holding it. A useful set for many service businesses is:

1. **Received:** the request exists and has been logged with the minimum information needed.
2. **Ready:** it has been assessed, prioritised and has everything needed to start.
3. **In progress:** someone is actively working on it.
4. **Waiting:** it cannot proceed until something outside the team happens, with a reason.
5. **Delivered:** the work is done from the team's point of view.
6. **Confirmed:** the client has accepted it, or the acceptance window has passed.

The split between "received" and "ready" matters. Many delays come from work starting before it is properly understood. A short readiness check, covering scope, access, priority and who the client contact is, prevents rework. Microsoft's guidance on [business process flows](https://learn.microsoft.com/en-us/power-automate/business-process-flows-overview) describes making specific steps required before work can move to the next stage; use that for the few items that genuinely must be in place.

## Make ownership explicit at every stage

Every item should have one named owner at all times. Ownership can change as work moves between stages, but it should never be blank or shared by a group. When work moves to "waiting", the owner remains responsible for chasing it. Our piece on [making ownership clear at every stage](/insights/how-to-make-ownership-clear-at-every-stage/) offers patterns for handovers.

## Limit work in progress

The Kanban Guide is direct on this point: the people in the system must explicitly control how many items are in progress at once. When engineers juggle fifteen open items each, everything moves slowly and context-switching eats time. Setting a limit, for example no more than four active items per engineer, or no more than three projects in delivery at once, forces finishing before starting and makes bottlenecks obvious. Exceptions, such as a genuine emergency, should be explicit and rare.

## Set service expectations and track them

Clients care most about two things: how quickly you respond and how quickly you finish. Decide realistic targets for each type of work and priority, based on what you have actually achieved, not what sounds good in a sales proposal. Then make the system track them. Microsoft's documentation on [configuring service level agreements](https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/define-service-level-agreements) shows the usual building blocks: a measure such as first response or resolution, a warning time and a failure time that trigger actions, business hours, and the ability to pause the clock while the record is on hold waiting for the client.

Whatever tool you use, the principle is the same. Targets that nobody measures are wishes. Targets that are measured automatically, with warnings before they are breached, change behaviour.

## Measure flow, not just volume

The Kanban Guide names four core measures: work in progress, throughput (items finished per period), work item age (how long unfinished items have been open) and cycle time (start to finish for completed items). Together they tell you far more than a count of tickets closed. Work item age is especially useful day to day: a list of the oldest open items, reviewed each morning, catches stuck work before the client notices. Our guide on [what to measure at each stage of a workflow](/insights/what-to-measure-at-each-stage-of-a-business-workflow/) adds stage-level measures.

## Close the loop with the client

"Delivered" is not the end. A short confirmation step, asking the client to confirm the work meets their need, catches misunderstandings early and gives a clean finish point for measurement. For recurring services, a periodic review of delivered work against the agreement keeps both sides aligned. Feed recurring issues into improvement rather than accepting them as normal.

## Handle different service types deliberately

Different services can share the same stages but need different rules. Projects may need milestones and sign-offs inside "in progress". Call-outs may need dispatch and travel time. Support requests may need triage by priority. Keep one consistent backbone and add the specific steps each type needs, rather than inventing separate processes that share nothing.

## What the IT support company changed

The company moved all three service types into its ticket system with the same six stages, plus project-specific milestones. Every item had a named owner. Engineers were limited to four active items. Response and resolution targets were set per contract tier, with warnings at 75 percent of the allowed time and timers paused while waiting on clients. The directors reviewed the ten oldest open items each morning. Within a quarter, breached targets fell by more than half and the variation between engineers narrowed sharply.

## Practical next actions

1. Define the units of work your business delivers and agree on the start and finish point for each.
2. Map a common set of stages that describe the state of the work, including a separate readiness stage and a waiting stage with reasons.
3. Ensure every open item has one named owner at all times and set a work-in-progress limit per person or team.
4. Set response and completion targets per service type and priority based on your actual history, and track them automatically with warnings.
5. Review the oldest open items daily and cycle time and throughput monthly.
6. Add a client confirmation step before work is counted as complete.
