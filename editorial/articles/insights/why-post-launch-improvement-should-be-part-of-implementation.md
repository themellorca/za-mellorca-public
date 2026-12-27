---
hub: insights
record_id: INS-374
slug: why-post-launch-improvement-should-be-part-of-implementation
title: Why Post-Launch Improvement Should Be Part of Implementation
description: Real use reveals what design workshops missed. Fund and staff an improvement window after go-live so early lessons become fixes, not workarounds.
lead: Real use reveals what design workshops missed. Fund and staff an improvement window after go-live so early lessons become fixes, not workarounds.
category: Systems Implementation
published_date: 2026-12-26
updated_date: 2026-12-26
eyebrow: Systems Implementation
sources:
  - How the live phase works | https://www.gov.uk/service-manual/agile-delivery/how-the-live-phase-works
  - Plan your support operations to provide effective support - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/transition-to-support-operations
  - Principles behind the Agile Manifesto | https://agilemanifesto.org/principles.html
related:
  - What Belongs in an Implementation Plan | /insights/the-parts-of-a-sound-systems-implementation-plan/
  - Why Training Does Not Fix Bad Configuration | /insights/why-training-does-not-fix-bad-configuration/
  - Why Big-Bang System Replacements Are Risky | /insights/why-big-bang-system-replacements-are-risky/
summary: Real use reveals what design workshops missed. Fund and staff an improvement window after go-live so early lessons become fixes, not workarounds.
layout: plain
---
Post-launch improvement should be part of implementation because the first weeks of real use are when a business learns most about how a new system actually fits its work, and that learning is wasted if the budget, people and authority to act on it disappeared at go-live. Planning, funding and staffing a defined improvement period after launch turns early problems into a short list of fixes rather than a slow slide into workarounds.

Most implementation proposals end at go-live, followed by a few weeks of support. The unspoken assumption is that a well-run project produces a finished system. In reality, no design workshop can anticipate every exception, every customer quirk or every month-end pressure. Those only appear in production. The question is not whether the system will need improving after launch, but whether the plan and budget admit it.

## What "part of implementation" means in practice

It means the improvement period appears in the implementation plan and contract with the same seriousness as testing or data migration: a defined duration, a budget, named people, a way of collecting and ranking issues, and criteria for when it ends. It is not a vague promise of "ongoing support" and not an open-ended retainer.

The UK government's service manual describes the live phase of a service as being about supporting it sustainably while continuing to iterate and improve, as explained in [how the live phase works](https://www.gov.uk/service-manual/agile-delivery/how-the-live-phase-works). It asks teams to decide, before going live, how much continuous improvement the service will need and who should do it, and notes that this does not necessarily mean a full team on the service all the time. It also asks teams to prepare the staff who support users before launch and to keep reviewing performance measures after it. That is the planning a business system needs too.

## Why go-live is the worst time to stop

Three things happen at go-live that make it a poor moment to disband the people who built the system.

- **Real volume arrives.** Processes that worked for ten test transactions behave differently at three hundred a day.
- **Real exceptions arrive.** The customer with two delivery addresses, the supplier who invoices in dollars, the credit note against a part-shipped order. Each one either has a designed path or creates a workaround.
- **Real users form habits.** Whatever people learn to do in the first month tends to stick. If a missing report pushes them back to a spreadsheet in week two, it may still be there in year two.

Microsoft's guidance on [planning support operations](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/transition-to-support-operations) describes hypercare, a short period after go-live with extra resources and attention, and recommends defining exit criteria in advance, such as no critical issues, key processes running efficiently, service levels met, and the support team able to resolve most issues without extra help. It also warns that unless expectations are set for project team and partner resources during this period, they may be busy with the next phase and resist being involved. Hypercare is mainly about stabilising. An improvement period builds on it, using what hypercare has revealed to make the system better, not just keep it running.

## What to put in the plan

### A fixed window and a budget

For most small and mid-sized businesses, six to twelve weeks after go-live is enough to see a full month-end and the most common exceptions. Reserve a defined portion of the implementation budget for this window, or agree a fixed number of partner hours, so that improvements are not competing with new spending requests.

### Named people with time

Name a business owner with authority to prioritise, at least one person from the implementation team who knows the configuration, and a representative from each main user group. Protect some of their time explicitly. If the business owner is expected to run their department at full capacity and lead improvement, improvement loses.

### One place to collect issues and ideas

Everything people notice goes into one list: defects, missing reports, confusing screens, steps they are working around. Separate genuine defects, which are fixed under the implementation contract, from improvements, which are prioritised. Our article on [why continuous improvement needs a backlog](/insights/why-continuous-improvement-needs-a-backlog/) explains how to keep this list useful.

### A regular review rhythm

Meet weekly in the improvement window to review the list, choose what to change next and check the effect of the last changes. The principles behind the [Agile Manifesto](https://agilemanifesto.org/principles.html) include the idea that at regular intervals the team reflects on how to become more effective, then tunes and adjusts its behaviour. A short weekly review is that principle applied to a newly launched system.

### Measures and exit criteria

Choose three or four measures linked to why the system was bought, such as order turnaround, month-end close time or the number of side spreadsheets still in use, and track them through the window. Agree in advance what "done" looks like, for example no open critical issues, measures at or better than target, and the internal owner confident to run the system without the partner.

## After the window closes

The improvement period should end, but improvement should not. At the close, hand the remaining list to whoever owns the system day to day, agree how often it will be reviewed, and decide how future changes will be funded. Our guide to [prioritising operational improvements month by month](/insights/how-to-prioritise-operational-improvements-month-by-month/) describes a simple ongoing rhythm. Without this handover, systems slowly drift out of step with the business, which is how many end up being replaced earlier than they should be.

## A worked example

A Johannesburg medical supplies distributor implemented a new order management and invoicing platform. At the proposal stage it asked its partner to include an eight-week improvement window after go-live, with 60 hours of consultant time reserved and a weekly one-hour review. In the first fortnight, staff logged 47 items. Nine were defects fixed under warranty. Of the rest, the review group picked the five with the biggest effect on order turnaround, including an automatic back-order notice and a pick list grouped by warehouse zone. By week eight, the two side spreadsheets that had appeared at launch were gone, and the remaining items moved to a monthly review run by the operations manager.

## Practical next actions

1. Add a defined post-launch improvement window, typically six to twelve weeks, to your implementation plan and contract.
2. Reserve budget or partner hours for it and name a business owner, a configuration specialist and user representatives with protected time.
3. Set up one list for defects, gaps and ideas from go-live day, separating warranty defects from improvements.
4. Agree three or four measures linked to the reasons for buying the system and the exit criteria for the window.
5. Plan the handover of remaining improvements to the system's day-to-day owner, with a monthly review rhythm.

Our [managed digital operations](/services/managed-digital-operations/) service can carry this improvement work on after launch, and the [systems strategy and growth](/topics/systems-strategy-and-growth/) topic page gathers related guidance.

## Common questions

### Isn't post-launch improvement just hypercare?

They overlap but have different aims. Hypercare stabilises the system with extra support straight after go-live, while an improvement window uses what real use has revealed to change the system for the better, with its own budget, measures and exit criteria.

### How much budget should we set aside?

There is no universal figure, but it should be enough for a defined number of specialist hours across the window, agreed before the project starts. Ring-fencing it in the original budget avoids having to argue for new money just as the project team is being disbanded.

### What if users report far more issues than we can fix?

That is normal. Rank them against the measures you agreed, fix the few with the biggest effect first, and carry the rest into the ongoing monthly review rather than trying to clear the list before the window closes.
