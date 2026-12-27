---
hub: discovery
record_id: DISC-408
slug: project-plans-list-tasks-but-not-the-evidence-that-work-was-accepted
title: Project plans list tasks but not the evidence that work was accepted
description: A plan can be 95 percent ticked while nothing has been signed off. Why task lists hide acceptance risk until go-live, and how to add criteria, an acceptor and evidence to each deliverable.
lead: A plan can be 95 percent ticked while nothing has been signed off. Why task lists hide acceptance risk until go-live, and how to add criteria, an acceptor and evidence to each deliverable.
category: Project, Delivery & Change Operations
published_date: 2026-12-27
updated_date: 2026-12-27
eyebrow: Project, Delivery & Change Operations
problem_domain: Project, Delivery & Change Operations
problem_owner: Project or delivery lead, with named business acceptors per deliverable
budget_owner: Operations director or project sponsor
sources:
  - Scrum Guide - Scrum Guides | https://www.scrumguides.org/scrum-guide.html
  - Agile Workflow in Azure Boards - Azure Boards | https://learn.microsoft.com/en-us/azure/devops/boards/work-items/guidance/agile-process-workflow
related:
  - Data migration readiness tracked apart from process readiness | /discovery/data-migration-readiness-tracked-apart-from-process-readiness/
  - Projects that close while operational defects are still open | /discovery/projects-that-close-while-operational-defects-are-still-open/
  - Resource conflicts found only after project deadlines have slipped | /discovery/resource-conflicts-found-only-after-project-deadlines-slip/
summary: A plan can be 95 percent ticked while nothing has been signed off. Why task lists hide acceptance risk until go-live, and how to add criteria, an acceptor and evidence to each deliverable.
layout: plain
---
The project plan for a new customer portal at a Johannesburg insurance broker has 214 tasks. By week eleven, 198 are ticked. The steering committee sees 93 percent complete and asks when it goes live. The operations manager, who will have to run the portal, asks a different question: has anyone shown that a broker can actually load a policy change and have it reach the underwriter? Nobody can point to the answer. The task called build policy change form is ticked. The task called test policy change is ticked. What the plan does not hold is any record of what was tested, by whom, against what expectation, or whether the business agreed it was good enough.

## The problem in plain language

Project plans are very good at recording activity: tasks assigned, started, finished. They are usually poor at recording acceptance: the evidence that a piece of work does what the business needed, checked by someone entitled to say so. When plans contain only tasks, percentage complete measures effort spent, not value delivered. Projects then reach the end of the plan with a long tail of disputes, rework and late discoveries that nobody budgeted for.

## What the project owner is actually trying to solve

Sponsors and delivery leads describe this as projects that stall at ninety percent, endless user acceptance testing, or go-lives that are postponed at the last moment. Repeated delays are the usual trigger for looking more closely. The underlying need is to attach, to each deliverable, a clear statement of what acceptable means and a record showing it was met.

## What established delivery practice says

This is not a new idea, and the main delivery frameworks build it in. [The Scrum Guide](https://www.scrumguides.org/scrum-guide.html) defines the Definition of Done as a formal description of the state of a piece of work when it meets the quality measures required for the product. It states that work cannot be considered part of a finished increment unless it meets that definition, and that work which does not meet it cannot be released or even presented at the review. The point is that done is a shared, written standard, not an individual's judgement.

Microsoft's guidance on the [Agile workflow in Azure Boards](https://learn.microsoft.com/en-us/azure/devops/boards/work-items/guidance/agile-process-workflow) makes the distinction between task completion and acceptance explicit. It describes an acceptance criteria field for user stories, to be described as clearly as possible before work begins and used as the basis for acceptance tests. Its typical workflow moves a story to resolved when the team completes all associated tasks and the unit tests pass, and only to closed when the product owner agrees that the story is implemented according to the acceptance criteria and acceptance tests pass. It also describes linking test cases to stories so that testing progress can be tracked per item.

Two different states, two different people: the team says the work is finished, the business owner says it is accepted. Most project plans in small and mid-sized businesses collapse these into a single tick.

## Why this becomes urgent

Repeated delays are the common trigger, especially when a project slips at the very end rather than gradually. Other triggers include a supplier invoice for a milestone the business does not believe was delivered, an audit or board question about what a system change actually achieved, and a go-live that caused operational disruption because an untested scenario failed on day one.

## The economic consequence

The costs are concentrated at the end of the project, when they are most expensive. Rework found late requires developers, suppliers and testers to be re-engaged after they have moved on. Disputes over whether a milestone was delivered delay payments or lead to paying for work that was not complete. Operational staff absorb failures after go-live through manual workarounds. And management credibility suffers when a project reported as nearly finished for months turns out to need another quarter.

## The root cause

Several causes reinforce each other. Plans are built from a work breakdown of activities, not from a list of outcomes the business must accept. Acceptance criteria are written late, often during testing, so they describe what was built rather than what was needed. The person who will run the result is not named as the acceptor, so sign-off defaults to the project manager or the supplier. And evidence of testing lives in emails, screenshots and chat messages that are not linked to the deliverable they prove.

## A practical intervention

Restructure the plan around deliverables, not tasks. Each deliverable gets four attributes alongside its tasks: a short statement of acceptance criteria written before work starts, a named business acceptor, the evidence required, and an acceptance status separate from task status.

Define done once for the whole project. Agree a short list that applies to every deliverable, such as tested with realistic data, documented for the people who will support it, and trained where users are affected. Write it down and refer to it at every review.

Make evidence a first-class item. Store test results, sign-off notes and demonstrations against the deliverable in the plan or the tool that holds it, not in inboxes. Where a supplier is involved, link milestone payments to accepted deliverables, not to completed tasks.

Report two numbers. Alongside percentage of tasks complete, report percentage of deliverables accepted. The gap between them is the most honest indicator of remaining risk the steering committee will see.

This connects to several related problems. Status that stays green while outcomes lag is covered in [project status that stays green because teams report activity](/discovery/project-status-stays-green-because-teams-report-activity-not-outcomes/). The difficulty of getting sign-off at all is explored in [why teams keep chasing sign-off](/patterns/why-teams-keep-chasing-sign-off/). Scope discipline helps keep the acceptance list manageable; see [how to decide what goes into phase one of a systems project](/insights/how-to-decide-what-goes-into-phase-one-of-a-systems-project/). And acceptance at go-live is only the first test: [benefits approved in the business case but never measured](/discovery/benefits-approved-in-the-business-case-but-never-measured-after-launch/) looks at what happens afterwards.

## Diagnostic questions

- For your current project, can you list the deliverables the business must accept, separately from the task list?
- Were acceptance criteria written before or after the work on each deliverable started?
- Who is named to accept each deliverable, and will they run or use the result?
- Where is the evidence that a deliverable passed its tests, and could an outsider find it?
- Are supplier payments linked to task completion or to accepted deliverables?

## What good looks like

Every deliverable in the plan has criteria agreed before work starts, a named acceptor from the business and linked evidence. Status reports show both tasks complete and deliverables accepted. Late surprises still happen, but they are visible weeks earlier as a widening gap between the two numbers, and milestone payments follow acceptance rather than effort.

## Where Mellorca fits

Mellorca helps businesses restructure project plans around accepted deliverables, set up acceptance criteria and evidence tracking in the tools they already use, and act as an independent check on whether supplier deliverables meet what was agreed. For larger system changes we provide delivery oversight that keeps acceptance visible from the first week.

## Practical next actions

1. Take your current project plan and extract a list of deliverables the business must accept, separate from the tasks.
2. Write acceptance criteria for every deliverable not yet started, and name a business acceptor for each.
3. Agree a one-page definition of done that applies to every deliverable in the project.
4. Choose one place where test results and sign-off evidence are stored against each deliverable.
5. Add a deliverables accepted percentage to the next status report beside tasks complete.
6. Review supplier contracts and change future milestone payments to follow acceptance rather than task completion.

*Method note: this article draws on a widely used delivery framework and one vendor's work-tracking documentation; equivalent concepts exist in most project tools. It does not quote failure rates or cost overrun statistics.*
