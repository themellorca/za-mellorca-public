---
hub: discovery
record_id: DISC-402
slug: project-dependencies-discussed-every-week-but-owned-by-nobody
title: Project dependencies that are discussed every week but owned by nobody
description: The same dependency comes up in every status meeting: the API from the other team, the decision from finance, the supplier's test environment. Everyone knows about it. Nobody is accountable for it.
lead: The same dependency comes up in every status meeting: the API from the other team, the decision from finance, the supplier's test environment. Everyone knows about it. Nobody is accountable for it.
category: Project, Delivery & Change Operations
published_date: 2026-12-28
updated_date: 2026-12-28
eyebrow: Project, Delivery & Change Operations
problem_domain: Project, Delivery & Change Operations
problem_owner: PMO lead or portfolio owner, with leaders of providing teams
budget_owner: COO or CIO
sources:
  - Link tasks in a project - Microsoft Support | https://support.microsoft.com/en-us/project/link-tasks-in-a-project
  - Track dependencies in Delivery Plans - Azure Boards | https://learn.microsoft.com/en-us/azure/devops/boards/plans/track-dependencies
  - Lessons learned from Major Programmes - NAO insight | https://www.nao.org.uk/insights/lessons-learned-from-major-programmes/
related:
  - Lessons learned that are filed away and never used again | /discovery/lessons-learned-that-are-filed-away-and-never-used-again/
  - Decisions lost across email, chat and meeting notes | /discovery/decisions-lost-across-email-chat-and-meeting-notes/
  - Projects that close while operational defects are still open | /discovery/projects-that-close-while-operational-defects-are-still-open/
summary: The same dependency comes up in every status meeting: the API from the other team, the decision from finance, the supplier's test environment. Everyone knows about it. Nobody is accountable for it.
layout: plain
---
In a weekly delivery meeting at an insurance broker in Durban, the third item on the agenda has been the same for six weeks: the new client portal cannot be tested until the policy administration team exposes the data it needs. Each week the portal project manager raises it, the policy team's representative says it is in progress, and the meeting moves on. The minutes record "dependency on policy data, in progress". Nobody has written down what exactly is needed, by when, or who in the policy team has committed to delivering it. When the portal's go-live date is moved for the second time, the policy team's manager says they were never asked for a date.

## The problem in plain language

A dependency is something a project needs from outside its own control: another team's deliverable, a decision, a supplier's environment, a piece of infrastructure. Many businesses talk about dependencies regularly but do not manage them. They have no single record that says what is needed, from whom, by which date, and who on the providing side has agreed to it. Discussion substitutes for ownership, and the dependency stays open until it causes a delay.

The symptoms are dependencies that appear in minutes week after week with the same status, disagreements about whether a date was ever agreed, and delays that each team blames on the other.

## What delivery leaders are actually trying to solve

People search for "how to manage cross-team dependencies", "dependency owner project" or "dependencies not tracked between projects". What they want is a light way to turn each dependency into a commitment with a named owner and a date, visible to both sides, so it is managed rather than discussed.

## How tools model dependencies

Project tools represent dependencies as explicit links. Microsoft's guide to [linking tasks in Project](https://support.microsoft.com/en-us/project/link-tasks-in-a-project) explains that a link records a task dependency, that the default type is finish-to-start, and that every change to the predecessor then affects the successor and the tasks after it. A dependency recorded this way has consequences: if the providing task slips, the dependent work moves too.

For dependencies between teams, Microsoft's Azure Boards documentation on [tracking dependencies in Delivery Plans](https://learn.microsoft.com/en-us/azure/devops/boards/plans/track-dependencies) shows how predecessor and successor links between work items owned by different teams are displayed, and how a conflict is flagged in red when a successor is scheduled to finish before its predecessor. It recommends reviewing dependency status during planning and addressing red indicators promptly.

Both depend on someone creating the link with a real date on the providing side. A dependency that exists only in meeting minutes cannot be flagged by any tool. The UK National Audit Office's [lessons learned from major programmes](https://www.nao.org.uk/insights/lessons-learned-from-major-programmes/) names managing interdependencies as one of four root areas behind programmes that overrun.

## Who owns the problem and why it becomes urgent

The PMO lead or portfolio owner owns the dependency process. The leader of each providing team owns each commitment. A portfolio reset is a common trigger: when leadership reviews all projects together and finds that several are blocked on the same few teams, it becomes clear that dependencies were never managed as commitments. Other triggers are a missed go-live blamed on another team, a new programme with several workstreams that need each other's outputs, and suppliers who need client decisions before they can proceed.

## The economic consequence

Unowned dependencies create delay that nobody budgeted for. The dependent team waits, often with consultants or contractors still billing. Meetings repeat the same discussion, consuming senior time. When the dependency is finally delivered late, the dependent work is compressed, which raises the risk of defects. And because there is no record of what was agreed, disputes about responsibility take time to resolve and damage relationships between teams. The wider cost of hidden dependencies is set out in [project deadlines slipping because of hidden dependencies](/impact/project-deadlines-slipping-hidden-dependencies-avoidable-delay-cost/).

## The root cause

The first cause is that the providing team is not asked to commit. The dependent project identifies what it needs, but the request is never turned into a dated item in the providing team's plan or backlog. The providing team sees it as someone else's concern.

The second cause is vague definition. "Policy data" is not a deliverable. Without a clear statement of what is needed, in what form and to what standard, the providing team cannot estimate or commit.

The third cause is that nobody resolves conflicts between teams. When the providing team has its own priorities, the dependency waits unless someone with authority over both teams decides. A related pattern of duplicated or misaligned effort is covered in [teams duplicating work on uncoordinated projects](/impact/teams-duplicating-work-uncoordinated-projects-wasted-effort-cost/).

## A practical intervention

Keep a dependency register. One shared list for all active projects. Each entry states what is needed, the dependent project, the providing team, the named provider owner, the date needed and the date committed.

Get a commitment, not an acknowledgement. A dependency is not accepted until the providing team's owner has agreed a date and added the work to their own plan or backlog.

Define the deliverable. Write a short description of exactly what is needed, so that both sides know what done means.

Link the work. Where teams use planning tools, create predecessor and successor links between the providing and dependent work, so that slips show up automatically.

Escalate by rule. Agree that any dependency where the committed date is later than the needed date, or that has no committed date after two weeks, goes to the portfolio owner for a decision.

## Diagnostic questions

- Can you list every dependency your active projects have on other teams or suppliers?
- For each one, is there a named owner on the providing side who has agreed a date?
- Is the dependent work visible in the providing team's own plan?
- How many dependencies have appeared in meeting minutes for more than a month with the same status?
- Who decides when a providing team's priorities conflict with another project's needs?

## What good looks like

Every dependency is in one register with a clear definition, a named provider owner, a needed date and a committed date. The work appears in the providing team's plan and is linked to the dependent work. Gaps between needed and committed dates are escalated by rule to someone with authority over both teams. Status meetings review exceptions rather than repeating the same discussion each week.

## Where Mellorca fits

Mellorca helps businesses set up dependency registers, link work across team plans and design escalation rules for cross-team commitments, through [digital operations improvement](/services/digital-operations-improvement/). More on aligning systems and teams as a business grows sits under our [systems strategy and growth](/topics/systems-strategy-and-growth/) topic.

## Practical next actions

1. Read the last month of project meeting minutes and list every dependency mentioned.
2. Create a single dependency register with owner, needed date and committed date columns.
3. Ask each providing team's leader to name an owner and agree a date for each dependency.
4. Write a one-paragraph definition of each deliverable that both sides accept.
5. Link providing and dependent work in your planning tools where possible.
6. Agree an escalation rule for dependencies without a committed date or with a late one.

## Common questions

### What is the difference between a dependency and a risk?

A dependency is something the project needs from outside its control. It becomes a risk when there is doubt that it will arrive on time. Managing the dependency as a commitment reduces that risk.

### Who should own a dependency, the team that needs it or the team that provides it?

Both have a role. The dependent team owns raising and defining it; the providing team owns delivering it by the agreed date. The register should name an owner on each side.

### Do we need special software to track dependencies?

No. A shared register is enough to start. Linking work in planning tools helps when several teams already use the same tool, because slips then show automatically.

*Method note: the scenario in this article is illustrative and not drawn from a specific client. Dependency features come from Microsoft Project and Azure Boards documentation; other tools offer similar features. The interdependency finding comes from a UK National Audit Office lessons report and is cited for the principle only. No delay or cost figures are claimed.*
