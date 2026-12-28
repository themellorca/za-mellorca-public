---
hub: discovery
record_id: DISC-409
slug: change-requests-approved-without-checking-what-they-move-downstream
title: Change requests approved without checking what they move downstream
description: A change request is approved for its own cost and benefit. Nobody checks which later tasks, other projects, reports or integrations depend on the thing being changed, until they break.
lead: A change request is approved for its own cost and benefit. Nobody checks which later tasks, other projects, reports or integrations depend on the thing being changed, until they break.
category: Project, Delivery & Change Operations
published_date: 2026-12-28
updated_date: 2026-12-28
eyebrow: Project, Delivery & Change Operations
problem_domain: Project, Delivery & Change Operations
problem_owner: Change board or steering committee, with the PMO lead
budget_owner: COO or CIO
sources:
  - Link tasks in a project - Microsoft Support | https://support.microsoft.com/en-us/project/link-tasks-in-a-project
  - Track dependencies in Delivery Plans - Azure Boards | https://learn.microsoft.com/en-us/azure/devops/boards/plans/track-dependencies
  - https://archive.treasury.gov.za/espf/LinkedDocuments/S7%287.0%29%20SPF%20GPG%20-%20Contract%20Management%20and%20Performance%20Review%20Narrative.pdf | https://archive.treasury.gov.za/espf/LinkedDocuments/S7%287.0%29%20SPF%20GPG%20-%20Contract%20Management%20and%20Performance%20Review%20Narrative.pdf
related:
  - Benefits approved in the business case but never measured after launch | /discovery/benefits-approved-in-the-business-case-but-never-measured-after-launch/
  - Lessons learned that are filed away and never used again | /discovery/lessons-learned-that-are-filed-away-and-never-used-again/
  - Project dependencies that are discussed every week but owned by nobody | /discovery/project-dependencies-discussed-every-week-but-owned-by-nobody/
summary: A change request is approved for its own cost and benefit. Nobody checks which later tasks, other projects, reports or integrations depend on the thing being changed, until they break.
layout: plain
---
Midway through a project to replace a wholesaler's order management system, the sales director asks for a change: customer discounts should be calculated by product group rather than by customer. The change request is well written. It estimates eight days of configuration and testing, and the steering committee approves it. What the request does not mention is that the warehouse picking screens, the finance team's margin report, the integration that sends invoices to the accounting system and the rebate project starting next quarter all assumed the old discount structure. Three weeks before go-live, integration testing fails, and the finance team discovers its margin report no longer reconciles.

## The problem in plain language

Change requests are assessed on their own merits: what it costs to make the change, how long it takes, what benefit it brings. They are often not assessed for their effect on things that depend on the element being changed, such as later tasks in the same plan, other projects, reports, integrations, training material and contracts. The change is approved, the plan is updated in one place, and the dependent work carries on with outdated assumptions until it fails.

## What delivery leaders are actually trying to solve

People search for "change request impact assessment", "change control dependencies" or "scope changes breaking other workstreams". What they want is a change process that asks, before approval, what else depends on this, and that updates those plans when a change is approved.

## How dependencies carry change through a plan

Planning tools can propagate a change automatically, but only along links that have been recorded. Microsoft's guide to [linking tasks in Project](https://support.microsoft.com/en-us/project/link-tasks-in-a-project) explains that once tasks are linked, every change to a predecessor affects its successor and the tasks after it. If the discount change is recorded as a task linked to the integration and reporting tasks that depend on it, their dates move too. If those links were never created, the plan shows no consequence.

Across teams, Microsoft's Azure Boards documentation on [tracking dependencies in Delivery Plans](https://learn.microsoft.com/en-us/azure/devops/boards/plans/track-dependencies) describes predecessor and successor links between work owned by different teams and projects, and flags a conflict when a successor is scheduled to finish before its predecessor. A change that extends a predecessor will then turn dependent work red, prompting a conversation.

Contract and procurement guidance treats change in the same way. South Africa's National Treasury [good practice guide on contract management and performance review](https://archive.treasury.gov.za/espf/LinkedDocuments/S7%287.0%29%20SPF%20GPG%20-%20Contract%20Management%20and%20Performance%20Review%20Narrative.pdf) lists regulating change control and monitoring changes and costs among core contract administration activities, and makes the contract manager responsible for ensuring that variations are properly processed and approved. A change request in a supplier-led project is often a contract variation, and its effect on other deliverables belongs in that decision.

## Who owns the problem and why it becomes urgent

The change authority, usually a steering committee or change board, owns the approval. The project manager or PMO owns the impact assessment. A major transformation is the usual trigger: when a programme touches several systems and teams at once, every change has more downstream effects, and the cost of missing them grows. Other triggers are a go-live delayed by an approved change, a supplier claiming extra costs for rework caused by a change elsewhere, and reports or integrations failing after a configuration change.

## The economic consequence

The approved cost of a change is often a fraction of its real cost. The rework in dependent areas, the extra testing cycles, the delayed go-live and the supplier variations that follow are not in the original estimate, so the business approves changes it might have rejected or deferred if it had seen the full picture. Unplanned rework also compresses testing, which increases the risk of defects in production. The wider cost of undocumented dependencies between systems is covered in [changing one application that breaks other processes](/impact/changing-one-application-breaks-other-processes-undocumented-dependency-cost/).

## The root cause

The first cause is a change form that asks the wrong questions. If the template asks for cost, effort and benefit but not "what depends on this?", the requester has no reason to look.

The second cause is that dependencies are not recorded. Without links in the plan, a register of integrations and reports, or a map of which processes use which data, nobody can answer the question quickly even if it is asked.

The third cause is that approval does not trigger updates. The change is approved and implemented, but the owners of dependent work are not told, so their plans stay as they were. The same pattern in configuration changes is explored in [why uncontrolled configuration changes create operational risk](/insights/why-uncontrolled-configuration-changes-create-operational-risk/).

## A practical intervention

Add a dependency section to the change request. Ask the requester and project manager to list later tasks in the plan, other projects, integrations, reports, training material and contract deliverables that depend on the item being changed.

Ask dependent owners before approval. For each dependency listed, ask its owner to estimate the impact. Include their estimates in the change cost.

Keep a basic dependency map. Maintain a list of integrations and key reports with the data and configuration they rely on, and link dependent tasks in the project plan.

Notify on approval. When a change is approved, send it to every dependent owner with the decision date, so they can update their plans.

Treat supplier changes as variations. Where a change alters a supplier's scope, process it through the contract's variation procedure and check its effect on other deliverables in the same contract.

## Diagnostic questions

- Does your change request form ask what depends on the item being changed?
- For your last three approved changes, were the owners of dependent work consulted before approval?
- Do you have a list of integrations and reports with the data and configuration they rely on?
- Are tasks in your project plan linked, so that a change to one moves the others?
- When a change is approved, who tells the owners of affected work?

## What good looks like

Every change request lists its dependencies. Owners of dependent work estimate their impact before the decision, so the change board sees the full cost. Plans are linked, so approved changes move dependent dates automatically. Approved changes are communicated to everyone affected, and supplier scope changes go through formal variation. Changes still happen, but nobody is surprised by their consequences three weeks before go-live.

## Where Mellorca fits

Mellorca helps businesses map dependencies between systems, integrations and reports and design change processes that use that map, through [digital systems architecture and roadmap](/services/digital-systems-architecture-roadmap/) work. More on planning systems change as the business grows sits under our [systems strategy and growth](/topics/systems-strategy-and-growth/) topic.

## Practical next actions

1. Add a "what depends on this?" section to your change request template.
2. Review your last three approved changes and list what they affected downstream.
3. Create a simple register of integrations and key reports and the data they rely on.
4. Link dependent tasks in your project plan so changes move dates automatically.
5. Require dependent owners to estimate impact before the change board decides.
6. Send every approved change to the owners of affected work on the day it is approved.

## Common questions

### Will a dependency check slow down every change?

For small changes the check takes minutes, especially once a dependency map exists. For large changes it prevents far longer delays later, so it usually saves time overall.

### Who should do the impact assessment?

The project manager or PMO coordinates it, but the owners of dependent work estimate their own impact. They know their work best and are the ones who will have to absorb the change.

### What if a change affects a supplier contract?

Process it as a contract variation and check its effect on all deliverables in that contract, not only the one being changed. Record the decision with the contract documents.

*Method note: the scenario in this article is illustrative and not drawn from a specific client. Dependency features come from Microsoft Project and Azure Boards documentation; change control principles come from South Africa's National Treasury good practice guide on contract management. No cost figures are claimed.*
