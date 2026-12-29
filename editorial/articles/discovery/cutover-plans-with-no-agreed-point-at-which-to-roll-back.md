---
hub: discovery
record_id: DISC-423
slug: cutover-plans-with-no-agreed-point-at-which-to-roll-back
title: Cutover plans with no agreed point at which to roll back
description: A cutover plan lists every task for the go-live weekend but never says what would make the team stop and return to the old system, or who decides. That decision gets made at 3am.
lead: A cutover plan lists every task for the go-live weekend but never says what would make the team stop and return to the old system, or who decides. That decision gets made at 3am.
category: Project, Delivery & Change Operations
published_date: 2026-12-29
updated_date: 2026-12-29
eyebrow: Project, Delivery & Change Operations
problem_domain: Project, Delivery & Change Operations
problem_owner: Project sponsor, with the implementation lead and supplier
budget_owner: CFO or managing director
sources:
  - Transition to new solutions successfully with the cutover process - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-go-live-cutover-strategy
  - Manage changes during transition and handover - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/change-management-transition-handover
  - Google SRE - Deployment Strategies for Product Launches | https://sre.google/sre-book/reliable-product-launches/
related:
  - Project plans list tasks but not the evidence that work was accepted | /discovery/project-plans-list-tasks-but-not-the-evidence-that-work-was-accepted/
  - When suppliers and internal teams mean different things by 'milestone complete' | /discovery/when-suppliers-and-internal-teams-mean-different-things-by-milestone-complete/
  - Project dependencies that are discussed every week but owned by nobody | /discovery/project-dependencies-discussed-every-week-but-owned-by-nobody/
summary: A cutover plan lists every task for the go-live weekend but never says what would make the team stop and return to the old system, or who decides. That decision gets made at 3am.
layout: plain
---
It is 02:40 on a Sunday morning during the go-live weekend for a manufacturer's new ERP system in Ekurhuleni. Migration of open purchase orders has failed twice. The stock balances loaded at midnight do not reconcile to the old system by about four percent of lines. The cutover plan is a detailed spreadsheet of two hundred tasks with times and owners. It has a line near the end that says "rollback if required". It does not say what "required" means, how long rollback takes, or who decides. The supplier's lead wants to push on and fix the data on Monday. The finance manager wants to roll back. The managing director is asleep and not answering the phone.

## The problem in plain language

Cutover plans often specify how to move to the new system in great detail, but not when to stop. They lack rollback decision criteria: the specific conditions that would trigger a return to the old system, the latest time at which rollback is still possible, and the person authorised to make the call. Without these, the go or no-go decision is made under pressure, by whoever is awake, with incomplete information and a strong bias towards pushing on because so much effort has already been spent.

## What sponsors are actually trying to solve

Sponsors search for "rollback criteria go-live", "go no-go decision checklist" or "cutover rollback plan". What they want is a cutover plan in which the decision to proceed or retreat is made against criteria agreed in daylight, by the people accountable for the business, before anyone is tired.

## What implementation guidance expects

Implementation guidance treats rollback as a required part of the plan. Microsoft's [guidance on cutover strategy](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-go-live-cutover-strategy) lists the components a cutover plan should include: the order and timing of each task, an owner and backup owner, instructions, verification and sign-off steps, and a rollback plan in case something goes wrong. It says the business should decide who makes the go or no-go decision and set criteria for it, such as how many bugs or issues are acceptable and how they can be fixed or worked around. It recommends rehearsing the cutover in a test environment several times, as close to the real event as possible, and getting stakeholder approval at a go or no-go meeting.

Microsoft's [transition and handover guidance](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/change-management-transition-handover) adds that support teams should be trained in critical procedures such as rollback, failover and backup restore. Rollback that has never been practised is a hope rather than a plan.

Engineering practice for software launches points the same way. Google's chapter on [reliable product launches](https://sre.google/sre-book/reliable-product-launches/) describes staged rollouts in which a change that fails validation is rolled back automatically, and recommends identifying the risk in each step of a rollout and preparing contingencies in advance. The principle carries over to business system cutovers: decide what failure looks like before you start.

## Who owns the problem and why it becomes urgent

The project sponsor owns the go or no-go decision, but the cutover plan is usually written by the project manager and supplier, who may not think to define the conditions under which their own work would be abandoned. Repeated delays are a common trigger: a business that has already moved its go-live date twice is under strong pressure not to roll back a third time, which is exactly when clear criteria matter most. Other triggers are a previous cutover that went badly, an auditor or board asking how the go-live risk was controlled, and a cutover window that falls just before month end.

## The economic consequence

Pushing on when rollback was the right answer can be very expensive. A business that goes live on unreliable stock or balance data may spend weeks correcting transactions, delaying invoicing and month-end, and fielding customer complaints. Rolling back unnecessarily also has a cost, in another cutover weekend, consultant fees and lost confidence. The value of criteria is that they make the choice deliberate. A related risk, where large one-step replacements leave no easy way back, is covered in [why big-bang system replacements are risky](/insights/why-big-bang-system-replacements-are-risky/).

## The root cause

The first cause is optimism. Teams plan for success and treat rollback as a formality, so the line in the plan exists but nobody works out what it would involve.

The second cause is that rollback has a deadline that nobody calculates. Once users start posting transactions in the new system, returning to the old one means re-entering or losing that work. There is a point of no return, and if it is not known, the team may pass it without realising.

The third cause is that the decision-maker is not part of the cutover. The sponsor approves the plan in a meeting a week earlier, then is unreachable when the decision is actually needed.

## A practical intervention

Define measurable rollback criteria. For each critical checkpoint, state what must be true to continue: for example, stock balances reconcile to the old system within an agreed tolerance, all open orders migrated, opening balances agreed by finance, key integrations passing a test transaction.

Calculate the point of no return. Work out how long rollback takes and the latest time it can start without disrupting Monday trading. Put that time in the plan as a hard checkpoint.

Name the decision-maker and a deputy. Agree who decides at each checkpoint, make sure they are available throughout the window, and name a deputy with the same authority.

Rehearse rollback, not only cutover. In at least one mock cutover, practise the rollback steps and time them.

Hold scheduled go or no-go calls. Put fixed check-in times into the plan at which the decision-maker reviews the criteria, rather than waiting for someone to raise the alarm. The wider plan structure is covered in [the parts of a sound systems implementation plan](/insights/the-parts-of-a-sound-systems-implementation-plan/).

## Diagnostic questions

- Does your cutover plan say what conditions would trigger a rollback?
- Do you know how long rollback takes and the latest time it could start?
- Who is authorised to decide, and will they be reachable at 3am?
- Has rollback been rehearsed, or only cutover?
- Are there scheduled decision checkpoints, or is the decision left until something goes wrong?

## What good looks like

The cutover plan has a short decision section: measurable criteria for each checkpoint, a calculated point of no return, a named decision-maker and deputy, and scheduled go or no-go calls. Rollback has been rehearsed and timed. When something goes wrong at 3am, the team checks the criteria, the decision-maker makes a call in minutes, and nobody argues about who has the authority.

## Where Mellorca fits

Mellorca helps businesses write cutover plans with clear decision criteria, rehearse cutover and rollback, and support the go-live weekend, through [systems implementation and integration](/services/systems-implementation-integration/). Related reading on reducing the impact of failures sits under our [resilience and key person risk](/topics/resilience-and-key-person-risk/) topic.

## Practical next actions

1. Open your cutover plan and find every reference to rollback.
2. For each critical checkpoint, write the measurable conditions required to continue.
3. Time the rollback steps and calculate the point of no return.
4. Name the decision-maker and deputy and confirm their availability for the whole window.
5. Rehearse rollback in at least one mock cutover.
6. Add fixed go or no-go check-in times to the plan.

## Common questions

### Who should make the rollback decision?

The business sponsor or a named deputy with the same authority, advised by the project manager and supplier. The supplier should not decide alone, because the business carries the consequences.

### What is a point of no return?

It is the latest time at which rolling back is still practical, usually before users begin posting real transactions in the new system. After that point, returning to the old system means re-entering or losing work.

### Is a rollback plan necessary if we have rehearsed cutover successfully?

Yes. Rehearsals reduce the chance of failure, but live data, timing and people differ on the day. A tested rollback plan is the protection if something unexpected happens.

*Method note: the scenario in this article is illustrative and not drawn from a specific client. Cutover and rollback guidance comes from Microsoft's Dynamics 365 implementation guide and Google's site reliability engineering book; the principles apply to other business systems. The criteria suggested are examples. No cost figures are claimed.*
