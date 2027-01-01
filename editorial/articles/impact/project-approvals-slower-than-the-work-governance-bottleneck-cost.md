---
hub: impact
record_id: CPS-415
slug: project-approvals-slower-than-the-work-governance-bottleneck-cost
title: When Sign-Off Takes Longer Than the Work: The Cost of Governance Bottlenecks
description: A two-day change can wait three weeks for a monthly committee. When every project decision follows the same route to the top, delivery stalls, workarounds multiply and senior time goes on small items.
lead: A two-day change can wait three weeks for a monthly committee. When every project decision follows the same route to the top, delivery stalls, workarounds multiply and senior time goes on small items.
category: Project Operations
published_date: 2026-12-31
updated_date: 2026-12-31
eyebrow: Project Operations
commercial_domain: Project Operations
primary_pain: Project changes and decisions all wait for the same committee or sequential sign-off chain, so approvals take far longer than the work they control
primary_cost_mechanism: Standby and fixed external costs during delays, savings forfeited while old processes continue, temporary workarounds that become permanent and senior management time spent on routine decisions
sources:
  - Government Functional Standard GovS 002: Project Delivery | https://www.gov.uk/government/publications/project-delivery-functional-standard
  - Gate 1 review: Business Justification | https://www.gov.uk/government/publications/gate-review-1-business-justification/gate-1-review-business-justification
  - Get started with Power Automate approvals - Power Automate | https://learn.microsoft.com/en-us/power-automate/get-started-approvals
related:
  - Starting Work Without a Defined Scope: The Cost of Rework and Runaway Projects | /impact/work-started-without-scope-or-success-criteria-rework-expansion-cost/
  - Deadlines slip when dependencies are hidden: What avoidable delay costs | /impact/project-deadlines-slipping-hidden-dependencies-avoidable-delay-cost/
  - Risks Discussed but Never Owned: The Financial Cost of Unmanaged Project Risk | /impact/project-risks-discussed-not-owned-unmanaged-risk-cost/
summary: A two-day change can wait three weeks for a monthly committee. When every project decision follows the same route to the top, delivery stalls, workarounds multiply and senior time goes on small items.
layout: plain
---
## Two days of work, three weeks of waiting

A Johannesburg property management company is upgrading its tenant billing process. Midway through, the developer finds that one report needs an extra field, a change that will take about two days. Under the company's project rules, any change goes to the monthly management committee. The request misses the cut-off for one meeting, is tabled at the next, and is then sent back for a cost estimate. Three and a half weeks later it is approved. In the meantime the developer has moved on to another client, the billing team has continued to fix the report by hand each month-end, and the go-live date has slipped by a month. The work itself was trivial. The decision took longer than the job.

## Where governance turns into a queue

Approvals exist for good reasons: to control spending, manage risk and keep projects aligned with what the business needs. The trouble starts when every decision, large or small, follows the same route. In growing businesses this usually builds up gradually:

- **One forum for every decision.** Change requests, budget variations, supplier choices and design questions all wait for the same steering meeting.
- **Approval cycles tied to the calendar.** If the committee meets monthly, the average decision waits two weeks before anyone even looks at it.
- **Sign-offs in sequence.** A request passes from manager to finance to director one at a time, each adding days, even when none of them is likely to object.
- **Missing information sends requests back.** Requests arrive without cost, impact or options, so the forum defers them and the clock restarts.
- **No threshold below which teams decide.** Project leads have no authority of their own, so even routine choices go upwards.

## What sound governance actually requires

Good project governance is about clear decision rights, not more decisions at the top. The UK government's [project delivery functional standard](https://www.gov.uk/government/publications/project-delivery-functional-standard) sets out governance and roles for portfolios, programmes and projects, and its latest version makes those governance roles mandatory and adds a clause on the senior officer accountable for delivery. Guidance for [Gate 1 business justification reviews](https://www.gov.uk/government/publications/gate-review-1-business-justification/gate-1-review-business-justification) checks that a project has the internal and external authority it needs and that the project board approves the required products. The emphasis is on knowing who can decide what, so that decisions are made at the right level.

Approval tools also show that the route matters as much as the rule. Microsoft's documentation on [Power Automate approvals](https://learn.microsoft.com/en-us/power-automate/get-started-approvals) describes several approval types: everyone must approve, first to respond, custom responses, and sequential approval in which each approver must respond before the request moves on. Approvers can respond from an Outlook email, a Microsoft Teams card or an action centre. Choosing a parallel or first-to-respond route for low-risk decisions, instead of a strict sequence or a monthly meeting, can shorten waiting time considerably without removing control.

## How slow approvals become a financial cost

The figures below are illustrative for a mid-sized business running several improvement projects a year. They are assumptions to show the mechanism, not benchmarks.

### Idle and lost delivery capacity

When a developer or consultant has to stop and wait, they either bill for standby time or move to other work and take time to come back. If waiting adds an assumed four weeks to a project with R50,000 a month in fixed external costs, the delay costs about R50,000 even if no extra work is done.

### Benefits delivered later

Every week a project is delayed is a week of the old, inefficient process continuing. If the billing upgrade would save 30 staff hours a month at an assumed loaded rate of R350 an hour, a one-month delay forfeits about R10,500 in savings, and the delay compounds across every project in the queue.

### Workarounds while decisions wait

Teams do not stop working while they wait. They build temporary fixes, spreadsheets and manual steps that later have to be removed, and some of those workarounds become permanent.

### Senior time spent on small decisions

If a committee of five senior managers spends an hour each month reviewing routine changes that a project lead could have decided, at an assumed R900 an hour, that is R54,000 a year of leadership time spent on decisions that did not need them.

## Why it is tolerated

Each approval step was added for a reason, often after a past mistake, and removing one feels like inviting the same mistake again. Leaders also equate seeing every decision with being in control. The waiting time is spread across many requests and rarely measured, so nobody sees the total. Related patterns are covered in [work waiting for approval](/impact/approval-queues-blocked-capacity-cost/), [work that stalls when the decision-maker is away](/impact/work-stalls-when-decision-maker-unavailable-cost/) and [approving low-risk transactions one by one](/impact/approving-low-risk-transactions-one-by-one-management-cost/).

## The commercial trigger point

Owners usually act when a project misses an important date because of a decision delay, when a supplier starts charging for standby time, or when the leadership team notices its meetings are dominated by small items. Growth is another trigger: as the number of projects rises, a single approval forum becomes a hard limit on how much change the business can deliver.

## What better looks like

Decision rights are written down in a simple table: what the project lead can approve, what needs the sponsor and what goes to the committee, based on cost, risk and impact on customers. Requests use a short standard form with cost, impact and a recommendation, so they are not sent back for information. Low-risk requests are routed digitally for a quick response, with a set turnaround time and a named stand-in when an approver is away. The committee reviews a summary of delegated decisions after the fact rather than every item in advance. Designing those approval routes and building them into everyday tools is practical [business automation](/services/business-automation/) work, and it sits within the wider theme of [manual work and admin](/topics/manual-work-and-admin/).

## Practical next actions

1. **Measure decision time.** For the last ten project change requests, record how long the work took and how long the approval took.
2. **Write a decision-rights table.** Set value and risk thresholds that say who can approve which kinds of decision.
3. **Delegate routine changes.** Let project leads approve low-risk changes within an agreed budget contingency and report them afterwards.
4. **Standardise the request.** Require cost, impact, options and a recommendation on every request so it can be decided first time.
5. **Route approvals digitally.** Use parallel or first-to-respond approval for low-risk items, with a target turnaround and a named stand-in.
6. **Review the rules quarterly.** Check whether any approval step has caught a real problem, and remove those that only add waiting time.

## Common questions

### Will delegating approvals mean losing control of spending?

Not if limits are clear and delegated decisions are reported. Control moves from approving every item in advance to reviewing a summary and the exceptions.

### How fast should a routine project approval be?

Set a target the business can meet, such as two working days for low-risk changes. The point is to make waiting time visible and agreed, not open-ended.

### What if the approver is often travelling or unavailable?

Name a stand-in with the same authority for that level of decision, and allow approvals from email or a phone so location does not hold up the work.
