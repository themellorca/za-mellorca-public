---
hub: discovery
record_id: DISC-416
slug: projects-that-close-while-operational-defects-are-still-open
title: Projects that close while operational defects are still open
description: The project team disbands, the supplier rolls off and the budget is closed, but the issues users raised in the first weeks are still unresolved. Who fixes them now?
lead: The project team disbands, the supplier rolls off and the budget is closed, but the issues users raised in the first weeks are still unresolved. Who fixes them now?
category: Project, Delivery & Change Operations
published_date: 2026-12-27
updated_date: 2026-12-27
eyebrow: Project, Delivery & Change Operations
problem_domain: Project, Delivery & Change Operations
problem_owner: Project sponsor for closure, with the head of operations or IT service as receiving owner
budget_owner: COO or CIO
sources:
  - Use the go-live checklist to make sure your solution is ready - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-go-live-checklist
  - Transition to new solutions successfully with the cutover process - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-go-live-cutover-strategy
  - Create a support strategy for your Dynamics 365 solution - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/transition-to-support
related:
  - Data migration readiness tracked apart from process readiness | /discovery/data-migration-readiness-tracked-apart-from-process-readiness/
  - Resource conflicts found only after project deadlines have slipped | /discovery/resource-conflicts-found-only-after-project-deadlines-slip/
  - Project plans list tasks but not the evidence that work was accepted | /discovery/project-plans-list-tasks-but-not-the-evidence-that-work-was-accepted/
summary: The project team disbands, the supplier rolls off and the budget is closed, but the issues users raised in the first weeks are still unresolved. Who fixes them now?
layout: plain
---
Six weeks after a new service management system went live at a mid-sized engineering services firm in the Western Cape, the project was formally closed. The closure report listed the deliverables, confirmed the budget and thanked the team. It did not list the forty-odd issues still sitting in the project's tracker: a report that showed the wrong technician hours, a customer notification that went out twice, a month-end export that needed manual correction. The implementation partner's contract had ended. The internal project manager moved to the next project. The service desk, which had not been part of the project, began receiving complaints about problems it had never heard of.

## The problem in plain language

A project is declared complete while defects that affect daily operations are still open. The project team, budget and supplier contract end, but the list of known problems has no new owner. The defects either sit in a tracker nobody looks at, get rediscovered one by one by users, or are worked around indefinitely. Operations inherits the cost without having agreed to it.

The symptoms are a closure report that does not mention open issues, a service desk receiving tickets about problems the project team already knew about, workarounds that become permanent, and change requests later raised to fix things that were defects all along.

## What operations leaders are actually trying to solve

People search for "project closed with open defects", "handover of known issues to support" or "what should happen to open bugs at project closure". What they want is a clear rule about which defects can remain open at closure, who owns each one afterwards, and how they will be funded and fixed.

## What implementation guidance expects

Implementation guidance does not expect zero defects, but it does expect every open item to be owned. Microsoft's [go-live checklist](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-go-live-checklist) for Dynamics 365 says that items identified during user acceptance testing should each have an owner and a completion date, and that performance issues should be addressed the same way. Its [cutover guidance](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-go-live-cutover-strategy) says problems found during cutover should either be solved or explicitly judged able to wait until after go-live, with stakeholders agreeing how each is handled, and that failures and issues should be recorded and resolved.

Microsoft's [guidance on support strategy](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/transition-to-support) adds the other half: support readiness should be checked before go-live, and the handover from project team to support team should be gradual, with the support team gaining practical experience of the system during implementation. Taken together, the expectation is that open defects move from the project to a support team that already knows the system, with owners and dates, rather than being left behind when the project ends.

## Who owns the problem and why it becomes urgent

The project sponsor owns the closure decision. The head of operations or IT service owns what happens afterwards. The gap opens when the two never meet to agree the handover. Programme growth is a common trigger: as a business runs more projects, each closure adds a few unresolved items to operations, and within a year the service desk is carrying a backlog it never planned for. Other triggers include the end of a supplier's warranty period, an audit question about known system errors, and a key user leaving who was the only person who knew the workarounds.

## The economic consequence

Open defects carry a running cost: staff time spent on workarounds, corrections to reports and invoices, and repeat calls to the service desk. When the supplier's contract or warranty has ended, fixing them becomes billable change work rather than included rework, so the business pays twice for the same scope. Defects that affect customers, such as duplicate notifications or wrong invoices, add complaint handling and reputational cost. And because the defects are not visible in any report, the business has no basis for deciding which ones are worth fixing.

## The root cause

The first cause is that closure is measured by deliverables and budget rather than by operational state. If the closure checklist asks "were the deliverables delivered?" but not "what is still broken, and who owns it?", projects can close cleanly on paper.

The second cause is that support teams are brought in too late. When the service desk first sees the system at go-live, it cannot take ownership of defects it does not understand. The wider pattern of systems that falter after launch is covered in [why technology implementations fail after go-live](/insights/why-technology-implementations-fail-after-go-live/).

The third cause is pressure to report success. A project that closes on time looks better than one that stays open to fix defects, so there is an incentive to close and move on. This is related to the reporting problem in [project status that stays green because teams report activity, not outcomes](/discovery/project-status-stays-green-because-teams-report-activity-not-outcomes/).

## A practical intervention

Set exit criteria for closure. Define in advance which defects may remain open at closure, usually none that block a critical process or affect customers, and which must be fixed first.

Classify every open defect. Before closure, review the full list with operations. For each defect record the impact, the workaround if any, the owner after closure and a target date.

Agree funding. Decide whether each remaining fix is covered by the supplier's warranty, by a small post-project budget held by the sponsor, or by the normal operations budget. Unfunded defects are rarely fixed.

Bring support in early. Involve the service desk and system administrators in testing and cutover, so they know the system and its defects before they inherit them.

Hold a formal handover. Close the project only when the operations owner accepts the defect list and the workarounds are documented in the knowledge base.

## Diagnostic questions

- How many defects were open when your last project closed, and who owns them now?
- Does your closure checklist ask about open defects, or only about deliverables and budget?
- Did the support team see the system before it went live?
- Is there money set aside to fix defects after the project budget closes?
- Are current workarounds written down anywhere that support staff can find?

## What good looks like

Projects close against defined exit criteria. No critical or customer-facing defect is open at closure. Every remaining item has an impact rating, an owner in operations, a workaround and a funded plan. The support team knew the system before go-live and accepted the handover formally. Six months later, the list is shorter, not longer.

## Where Mellorca fits

Mellorca helps businesses define closure criteria, run structured handovers from project to support and clear inherited defect backlogs, through [systems implementation and integration](/services/systems-implementation-integration/). More on planning systems change that lasts sits under our [systems strategy and growth](/topics/systems-strategy-and-growth/) topic.

## Practical next actions

1. Export the open defect list from every project closed in the last twelve months.
2. Rate each defect by business impact and note any workaround in use.
3. Assign an owner in operations and a target date to each defect that matters.
4. Agree how remaining fixes will be funded: warranty, sponsor budget or operations budget.
5. Add open defects, owners and funding to your project closure checklist.
6. Involve the support team in testing and cutover on the next project.

## Common questions

### Is it acceptable to close a project with any open defects?

Yes, provided each one is low impact, has a workaround, has an owner after closure and is funded or consciously accepted. What is not acceptable is closing with defects that nobody owns.

### Who should decide which defects can stay open?

The sponsor and the operations owner together. The sponsor answers for the project; the operations owner will live with the result, so both must agree.

### What if the supplier's contract has already ended?

Review the contract for warranty terms first. If there is none, treat the remaining fixes as a small planned piece of work with its own budget rather than leaving them in a backlog.

*Method note: the scenario in this article is illustrative and not drawn from a specific client. Go-live, cutover and support guidance comes from Microsoft's Dynamics 365 implementation guide; the same principles apply to other business systems. No cost figures are claimed.*
