---
hub: insights
record_id: INS-141
slug: what-to-automate-when-your-team-is-already-overloaded
title: What to Automate When Your Team Is Already Overloaded
description: When people have no spare hours, the usual automation advice fails. How to pick work that frees capacity in weeks, protects the team during the build and avoids adding new chores.
lead: When people have no spare hours, the usual automation advice fails. How to pick work that frees capacity in weeks, protects the team during the build and avoids adding new chores.
category: Workflow Automation
published_date: 2026-12-19
updated_date: 2026-12-19
eyebrow: Workflow Automation
sources:
  - Google SRE - What is Toil in SRE: Understanding Its Impact | https://sre.google/sre-book/eliminating-toil/
  - Google SRE - Operational Efficiency: Eliminating Toil | https://sre.google/workbook/eliminating-toil/
  - Run a cloud flow on a schedule in Power Automate - Power Automate | https://learn.microsoft.com/en-us/power-automate/run-scheduled-tasks
related:
  - How to Avoid Creating a Fragile Automation Stack | /insights/how-to-avoid-creating-a-fragile-automation-stack/
  - How to Handle Partial Failure in Multi-Step Automations | /insights/how-to-handle-partial-failure-in-multi-step-automations/
  - How to Automate Approvals Without Losing Control | /insights/how-to-automate-approvals-without-losing-control/
summary: When people have no spare hours, the usual automation advice fails. How to pick work that frees capacity in weeks, protects the team during the build and avoids adding new chores.
layout: plain
---
Most automation advice assumes someone has a free afternoon to map a process, test a tool and fix the first version. A stretched team has no such afternoon. The person who knows the work best is also the person covering two vacancies, answering the phone and closing the month. Choosing what to automate under those conditions is a different problem from choosing an automation in a calm quarter, and it needs different rules.

This article is about that narrower situation: the team is already overloaded, and the goal is to win back enough capacity to do anything else at all. Our guide on [choosing the first workflow to automate](/insights/how-to-choose-the-first-workflow-to-automate/) covers the general selection question. Here the constraint is time to benefit, and the cost to the team while you build.

## Why the usual ranking breaks down

A normal ranking weighs hours saved against effort to build. When people are overloaded, two more factors dominate. First, the effort to build is paid by the same people who are drowning, so a project that needs ten hours of their input in a week they do not have will stall. Second, the benefit has to arrive soon, because a saving that lands in six months does nothing for the person leaving in two.

Google's site reliability engineers describe the same trap in their chapter on [eliminating toil](https://sre.google/sre-book/eliminating-toil/). They define toil as work that is manual, repetitive, automatable, tactical, without enduring value, and that grows in step with the size of the operation. They also warn that small amounts are tolerable but large amounts become harmful, leading to burnout, low morale and people leaving. The practical lesson for an overloaded team is that the backlog of toil will not shrink by itself; it grows with every new customer.

## The overloaded-team filter

Before ranking anything, put each candidate through four questions. A task that fails any of them should wait, however attractive it looks on paper.

- **Can it be specified in under an hour by the person who does it?** If describing the rule requires a workshop, it is not a candidate this month.
- **Does it happen at least weekly?** Weekly or daily work returns the effort quickly. Quarterly work does not, however painful it feels at quarter end.
- **Is a mistake easy to spot and cheap to undo?** An overloaded team cannot also supervise a risky automation. Pick work where an error is visible and reversible.
- **Will it run without someone babysitting it?** An automation that needs a daily manual nudge has swapped one chore for another.

What tends to pass: scheduled reports nobody reads closely but everyone needs, routine reminders, moving form submissions into the right system, standard acknowledgements, and file naming or filing. What tends to fail: anything involving judgement about customers, money movements, or work with many exceptions. Those may well be worth automating later, but not as the move that rescues the team.

## Start with interruptions, not big tasks

Overload is often less about the total hours of work and more about fragmentation. A credit controller who is asked fifteen times a day whether an invoice has been paid loses far more than fifteen short answers; each interruption breaks the work they were doing. Automating one status notice or giving people a self-service view can return more usable time than automating a larger but uninterrupted task.

So when you collect candidates, ask the team two questions: what do you do repeatedly, and what pulls you away from what you were doing? The second list is usually the better source. Our piece on [reducing manual status checking](/insights/how-to-reduce-manual-status-checking-across-your-team/) describes several of these patterns.

## Measure for one week, lightly

You do not need a time-and-motion study. The SRE workbook's guidance on [identifying and measuring toil](https://sre.google/workbook/eliminating-toil/) recommends involving the people who do the work and choosing an objective unit such as minutes or hours, then tracking it before, during and after any change. For an overloaded team, a simple tally sheet for one week is enough: each person marks the repetitive tasks they did and roughly how long each took. The total is usually larger than anyone expects, and it gives you a baseline to show whether the automation helped.

The same workbook makes a point worth repeating: the first option to consider is not doing the task at all. Before automating a weekly report, ask who reads it. Before automating a reminder, ask whether the thing being reminded about could be prevented. Removing work costs nothing to maintain.

## Build in a way that protects the team

Once you have one or two candidates, the build itself has to respect the team's limits.

- **Use the person's time in short, scheduled blocks.** Two 30-minute sessions to confirm the rule and check test results are realistic. An open-ended request for help is not.
- **Let someone outside the team do the building.** An internal generalist, a contractor or a partner can carry the configuration work, so the overloaded person only defines and checks.
- **Prefer the tools you already pay for.** Most business suites include scheduling and simple workflow features. Microsoft's documentation, for example, shows how to [run a cloud flow on a schedule](https://learn.microsoft.com/en-us/power-automate/run-scheduled-tasks), such as a weekly reminder, without new software.
- **Run the old and new way side by side for a short period.** A week of parallel running catches errors without asking anyone to trust the automation blindly.

## Avoid automations that create new chores

An overloaded team is the group least able to absorb hidden maintenance. Watch for three common sources of new work: automations that send so many notifications that someone has to triage them, automations that fail silently so that someone has to check they ran, and automations built on one person's account that stop when that person is away. Each of these converts the saving into a new recurring task. Our article on [knowing whether an automation actually ran](/insights/how-to-know-whether-an-automation-actually-ran/) describes cheap checks that avoid the second problem.

## Reinvest the first hours carefully

The first time an automation frees a few hours a week, the temptation is to let those hours disappear into the existing backlog. That feels responsible, but it leaves the team just as stuck. A better rule is to protect part of the freed time, even an hour a week, for the next improvement. Google's SRE teams cap operational work at half of an engineer's time for a similar reason: without protected improvement time, toil expands to fill the space.

Consider a hypothetical eight-person logistics office where two coordinators spend most of each morning sending delivery confirmations and answering where-is-my-order calls. Automating the confirmation emails might save an hour a day. If that hour is absorbed by the backlog, nothing changes. If half of it goes into building a simple tracking page for customers, the calls drop as well, and the next hour is easier to find.

## Know when automation is not the answer

Sometimes the team is overloaded because the business has outgrown its headcount, its systems or its processes, and automation will only delay the decision. If every candidate fails the filter because the work is full of judgement and exceptions, the problem is probably not a missing automation. Our article on [how much manual work is hiding inside your business](/insights/how-much-manual-work-is-hiding-inside-your-business/) can help separate an automation gap from a capacity or design gap.

## Practical next actions

1. Ask each team member to tally, for one week, the repetitive tasks they do and the interruptions that pull them off their main work.
2. Run every candidate through the four-question filter and discard anything that needs a workshop to specify or close supervision to run.
3. Check whether the top candidate can simply be stopped before you automate it.
4. Assign the configuration to someone outside the overloaded team and book two short review sessions with the person who knows the work.
5. Run old and new methods in parallel for a week, then switch over and keep a simple check that the automation ran.
6. Protect at least an hour a week of the time saved for the next improvement, and repeat the tally after a month to confirm the gain.
