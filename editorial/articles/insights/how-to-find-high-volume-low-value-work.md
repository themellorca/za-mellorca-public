---
hub: insights
record_id: INS-140
slug: how-to-find-high-volume-low-value-work
title: How to Find High-Volume Low-Value Work
description: Small tasks repeated hundreds of times a month quietly absorb whole roles. Here is how to spot them, measure them roughly, and decide what to remove, simplify or automate.
lead: Small tasks repeated hundreds of times a month quietly absorb whole roles. Here is how to spot them, measure them roughly, and decide what to remove, simplify or automate.
category: Process Improvement
published_date: 2026-12-18
updated_date: 2026-12-18
eyebrow: Process Improvement
sources:
  - Muda, Mura, Muri - Get a Quick Introduction - Lean Enterprise Institute | https://www.lean.org/lexicon-terms/muda/
  - Overview of process mining in Power Automate - Power Automate | https://learn.microsoft.com/en-us/power-automate/process-mining-overview
related:
  - How to Find Steps That Exist Only Because the System Is Bad | /insights/how-to-find-steps-that-exist-only-because-the-system-is-bad/
  - How to Scale Work Without Scaling Administrative Overhead at the Same Rate | /insights/how-to-scale-work-without-scaling-administrative-overhead-at-the-same-rate/
  - How to Reduce Unnecessary Approvals | /insights/how-to-reduce-unnecessary-approvals/
summary: Small tasks repeated hundreds of times a month quietly absorb whole roles. Here is how to spot them, measure them roughly, and decide what to remove, simplify or automate.
layout: plain
---
A Durban freight forwarder asked its operations team to list the work that took most of their week. The answers were the obvious ones: customs documentation, client calls, booking space with carriers. Nobody mentioned the twenty or thirty times a day each coordinator opened the carrier's tracking site, copied a status into the shared tracker, and emailed the client a one-line update. When someone finally counted, that routine was taking close to two hours per person per day. It had never appeared on any list because each instance took three minutes.

That is the defining feature of high-volume low-value work. No single occurrence feels worth discussing, so it is never discussed. Yet multiplied across a team and a month, it can equal one or two full-time salaries, and it is often the work that makes good people feel their jobs are mostly admin.

## What counts as high-volume low-value work

The Lean Enterprise Institute defines [muda, or waste,](https://www.lean.org/lexicon-terms/muda/) as any activity that consumes resources without creating value for the customer. It also makes a useful distinction: some waste can be removed quickly, while some is needed for now because the underlying process is not yet reliable enough to do without it. Both kinds show up in office work.

In practice, high-volume low-value work tends to look like one of these:

- **Copying.** Moving the same information from one screen, email or file to another.
- **Checking.** Looking up a status in another system because it is not visible where the work happens.
- **Chasing.** Reminding people, customers or suppliers to do something the process should have prompted.
- **Reformatting.** Turning an export into a different layout for a report, a client or another department.
- **Routing.** Reading incoming requests only to decide who should deal with them.
- **Correcting.** Fixing the same kinds of data errors that were introduced upstream.

The test is not whether the task is necessary today. Often it is. The test is whether the customer, or the business outcome, would be any worse if the task disappeared because the process no longer needed it.

## Why this work stays hidden

There are three reasons it rarely surfaces in workshops or planning sessions.

First, people describe their work in terms of outcomes and big tasks, not in terms of interruptions. Ask someone what they do and they will say "I handle client onboarding", not "I paste account numbers between three systems forty times a day."

Second, the work is spread thinly. Each person carries a slice, so no manager sees the total. Our piece on [how repetitive admin work accumulates across a team](/insights/how-repetitive-admin-work-accumulates-across-a-team/) explores how this dispersal hides the cost.

Third, it has become normal. Once a workaround has existed for a year, it is part of the job description. New staff learn it as "how we do things", and nobody questions it.

## Five ways to find it

### 1. Count, do not estimate

Pick one team and one week. Ask each person to keep a simple tally of a short list of activities: status lookups, copy-and-paste between systems, reminder emails or calls, report reformatting, and data corrections. A tick per occurrence is enough. People are poor at estimating how often they do small things, but they are good at making a mark each time.

### 2. Read the system data

Your systems already record a great deal. Audit logs, ticket histories, email volumes and record change histories show how often things happen and in what order. Microsoft describes [process mining](https://learn.microsoft.com/en-us/power-automate/process-mining-overview) as extracting event data from your systems of record to visualise how processes actually run, find the root cause of inefficiencies and identify opportunities for automation. You do not need a process mining product to borrow the idea: an export of ticket or order status changes, sorted by timestamp, will often reveal loops, repeated touches and long waits.

### 3. Look for the side spreadsheets

A tracker that sits beside an official system is usually evidence of repeated copying or checking. Ask where it gets its data, how often it is updated and who maintains it. Each column that is filled by hand from another system is a candidate.

### 4. Follow one item end to end

Take a single order, case or client request and trace every touch from start to finish. Note each time someone opened a screen, sent a message or re-keyed information. Then ask how many items like it go through per month. A trace of one item multiplied by realistic volume is often more convincing than any survey.

### 5. Ask the newest person

Someone who joined recently still notices the steps that seem odd. Ask them which tasks they were surprised to learn, and which ones nobody could explain the reason for.

## Rough sizing is enough

You do not need precise numbers to decide what to do. For each candidate, capture four figures: how often it happens per month, how long it takes each time, how many people do it, and how often it goes wrong. Multiply the first three to get hours per month, then put a rand value on it using a loaded hourly cost. Our guide on [calculating the real cost of a repetitive task](/insights/how-to-calculate-the-real-cost-of-a-repetitive-task/) walks through the arithmetic, including the cost of errors and delays.

A three-minute task done 25 times a day by four coordinators over 21 working days is roughly 105 hours a month. That is a useful conversation starter even if the true number is 80 or 130.

## Decide what to do with each item

Once you have a short list, sort each item into one of four responses. The order matters, because automation is the most expensive option and should come last.

1. **Remove it.** Some tasks exist only because nobody stopped them. A weekly report nobody reads, a confirmation email nobody needs, a second approval that never rejects anything. Ask who uses the output, and stop it if nobody does.
2. **Move it upstream.** Many corrections exist because information is captured badly at the start. Fixing the intake form or making a field required at the right moment can eliminate a whole category of downstream work.
3. **Make it visible.** Status checking often disappears when the status is shown where people already work, or sent automatically to the person who needs it.
4. **Automate it.** What remains, if it is rule-based and stable, is a good candidate for automation. Our article on [ranking manual tasks before you automate](/insights/how-to-rank-manual-tasks-before-you-automate-any-of-them/) helps you choose where to start.

Some work should stay with people. Calls that preserve a client relationship, checks that require judgement, and exceptions that need a conversation are not waste just because they are frequent. The [sorting test for manual tasks](/insights/which-manual-tasks-are-better-left-manual-a-sorting-test/) is a good way to separate them.

## What the freight forwarder did

The forwarder did not start by buying a tracking product. It first asked clients which updates they actually wanted, and found most only cared about three events: departure, arrival and clearance. It stopped sending the rest. It then set up an automatic feed from the two carriers that offered one, with exceptions flagged to the coordinator. The remaining carriers were checked once a day instead of continuously. The two hours per person dropped to about twenty minutes, and clients reported fewer missed updates, because the important ones were no longer buried among trivial ones.

## Keep looking

High-volume low-value work returns as the business changes. New clients bring new reporting requests, new systems bring new copying, and new staff inherit old habits. A short tally exercise twice a year, plus a habit of asking "how often does this happen?" whenever someone mentions a small annoyance, will catch most of it before it grows into a role.

## Practical next actions

1. Choose one team and ask each member to tally five kinds of small repeated tasks for one working week.
2. Export a month of status changes from your main operational system and look for repeated touches and loops on the same records.
3. List every side spreadsheet the team maintains and note which columns are filled by hand from another system.
4. Size the top five candidates in hours and rand per month, using frequency, time per occurrence and number of people.
5. For each candidate, decide whether to remove, move upstream, make visible or automate, in that order, and assign an owner.
6. Repeat the tally exercise in six months and compare the totals.
