---
hub: insights
record_id: INS-262
slug: how-to-make-bottlenecks-visible-before-customers-feel-them
title: How to Make Bottlenecks Visible Before Customers Feel Them
description: Hidden queues in inboxes, CRMs and approval lists reach customers as missed promises. Track oldest-item age, arrivals versus completions, rework and load per person, with agreed thresholds.
lead: Hidden queues in inboxes, CRMs and approval lists reach customers as missed promises. Track oldest-item age, arrivals versus completions, rework and load per person, with agreed thresholds.
category: Process Improvement
published_date: 2026-12-22
updated_date: 2026-12-22
eyebrow: Process Improvement
sources:
  - Google SRE monitoring ditributed system - sre golden signals | https://sre.google/sre-book/monitoring-distributed-systems/
  - Visual Management - Lean Enterprise Institute | https://www.lean.org/lexicon-terms/visual-management/
  - Andon - What Is It? - Lean Enterprise Institute | https://www.lean.org/lexicon-terms/andon/
related:
  - How to Measure Rework | /insights/how-to-measure-rework/
  - Why Hiring More People Does Not Fix Broken Operations | /insights/why-hiring-more-people-does-not-fix-broken-operations-diagnose-before-you-add-headcount/
  - How to Redesign a Process Without Stopping the Business | /insights/how-to-redesign-a-process-without-stopping-the-business/
summary: Hidden queues in inboxes, CRMs and approval lists reach customers as missed promises. Track oldest-item age, arrivals versus completions, rework and load per person, with agreed thresholds.
layout: plain
---
Customers rarely complain about a bottleneck on the day it forms. They complain a week or a month later, when the backlog it created finally reaches them as a missed delivery, an unanswered email or an invoice that arrived after the job was forgotten. By then the queue has usually been growing quietly for some time, and somebody inside the business probably sensed it. What was missing was a signal that everyone could see and that someone was expected to act on.

Finding the true constraint in a process is one task, and our article on [finding the real bottleneck in a digital operation](/insights/how-to-find-the-real-bottleneck-in-a-digital-operation/) covers it. This piece deals with the next one: building simple, visible early warnings so that congestion is noticed while it is still an internal problem, not a customer one.

## Why digital queues stay hidden

In a workshop, a pile of half-finished parts in front of a machine is impossible to ignore. In an office, the equivalent pile is a filter view in a CRM, a folder of scanned documents, a shared inbox or a list of approvals waiting in someone's notifications. Nobody walks past it. The Lean Enterprise Institute defines [visual management](https://www.lean.org/lexicon-terms/visual-management/) as placing tools, activities and performance indicators in plain view so that everyone involved can grasp the status of the system at a glance. Most digital operations have the opposite: status that can only be discovered by someone who goes looking, usually after a complaint.

A second reason is that the measures businesses already track are typically lagging. Monthly turnaround averages, customer satisfaction scores and revenue figures all describe what has already happened. They confirm a bottleneck after customers have felt it. Our article on [designing leading indicators](/insights/how-to-design-leading-indicators-instead-of-only-lagging-reports/) explains the general principle; the four signals below apply it specifically to queues.

## Four signals that warn before customers notice

Site reliability engineers face a version of the same problem with computer systems. Google's chapter on [monitoring distributed systems](https://sre.google/sre-book/monitoring-distributed-systems/) describes four "golden signals": latency, traffic, errors and saturation. It notes that systems often degrade before they are completely full, and that a rise in latency is frequently the earliest sign of saturation. The same logic translates well to work queues staffed by people.

### 1. Age of the oldest item

The single most useful number for most queues is how long the oldest item has been waiting. Averages hide trouble: a queue can have a healthy average turnaround while a handful of requests sit untouched for weeks. The oldest-item age rises before the average moves, and it tells you directly how close you are to breaking a promise. If you quote customers five working days and the oldest open request is already four days old, you have one day to act.

### 2. Arrivals versus completions

Count what comes into the step each day and what leaves it. When arrivals exceed completions for several days running, the queue is growing even if nobody has noticed yet. This is the equivalent of the "traffic" signal. It also separates two very different problems: a surge in demand, which may need temporary capacity, and a fall in completions, which usually points to an absence, a system issue or rework coming back.

### 3. Rework and rejection rate

Items that bounce back from a later step are the "errors" signal. A rising return rate often precedes a visible backlog because every returned item consumes capacity twice. If quotes keep coming back from finance for missing information, the quoting step looks busy while the true issue is upstream data capture.

### 4. Work in progress per person

Saturation in a human queue shows up as people holding many items at once. When one coordinator has thirty open jobs and colleagues have eight, the business is depending on that person's memory and stamina. That load predicts delays and errors well before customers see them.

## Set thresholds that trigger a response

A number on a screen does nothing unless someone knows what level means trouble and what they are expected to do. For each signal, agree three things:

- **A normal range.** Based on a few weeks of observation, not guesswork.
- **An amber level.** The point where the team leader looks at the queue that day and decides whether to move people, defer lower-priority work or contact customers proactively.
- **A red level.** The point where the issue is escalated to whoever can change capacity or priorities across teams.

Lean practice has a name for the signalling part of this. The [andon](https://www.lean.org/lexicon-terms/andon/) is a visual tool that shows an area's operating status and alerts people when something is wrong, prompting a quick response from a team leader. The point is not the light itself but the agreed reaction. If amber produces no change in behaviour, the threshold is decoration. Our guide on [what should trigger an operational alert](/insights/what-should-trigger-an-operational-alert/) discusses how to avoid alerts that people learn to ignore.

## Put the signals where the work is reviewed

Visibility does not require a new dashboard project. In many businesses the best place for these signals is the existing daily or weekly stand-up, a shared screen in the operations area, or the top of the report the manager already reads. What matters is that the people doing the work and the person who can reallocate it look at the same numbers at the same time, regularly.

Keep it small. Track the four signals for the two or three steps where work most often piles up: commonly a shared inbox, an approval, scheduling or a quality check. Our pieces on [shared inboxes](/insights/why-shared-inboxes-become-operational-bottlenecks/) and [approval bottlenecks](/insights/why-approval-processes-become-bottlenecks/) describe why those steps are frequent offenders.

## A hypothetical example

Consider a hypothetical Cape Town office-equipment supplier whose installation team keeps missing promised dates in the busy months. Managers suspect the installers are too slow. The team starts recording, for the scheduling step only, the age of the oldest unscheduled order, daily orders in versus orders scheduled, and how many orders were returned to sales for missing site details.

Within three weeks a pattern appears. Arrivals spike at month end when sales closes deals, the oldest unscheduled order regularly passes six days, and almost one order in five is returned for missing access information. Installers were not the constraint at all. The business sets an amber level at four days for the oldest unscheduled order, adds a required site-contact field to the sales handover, and has the scheduler review the queue each morning with the sales manager during the last week of the month. Customers start hearing about delays before the date passes rather than after.

## Common mistakes

- Tracking averages only, which conceal the few items that will cause complaints.
- Measuring every step at once, which produces a dashboard nobody reads.
- Setting thresholds without naming who acts and how.
- Using the signals to judge individuals. Queue measures describe the system; if people fear them, they will hide work.
- Forgetting to revisit thresholds after a process change, so the warnings drift out of step with reality.

## Practical next actions

1. Pick the two or three steps where work most often waits, and decide where each queue actually lives.
2. Start recording the age of the oldest item, daily arrivals and completions, returns, and open items per person for each of those steps.
3. After three or four weeks, set a normal range, an amber level and a red level for each signal.
4. Write down who responds at amber and red, and what options they have: moving people, deferring work or contacting customers early.
5. Put the signals in front of the team at an existing daily or weekly meeting rather than building a separate dashboard.
6. Review the thresholds each quarter and after any change to the process or team.
