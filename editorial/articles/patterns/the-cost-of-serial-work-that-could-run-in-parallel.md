---
hub: patterns
record_id: PAT-318
slug: the-cost-of-serial-work-that-could-run-in-parallel
title: The Operational Cost of Serial Work That Could Run in Parallel
description: Checks, documents and set-up tasks that do not depend on each other still run single file, so a few hours of work stretch into days of waiting and lost business.
lead: Checks, documents and set-up tasks that do not depend on each other still run single file, so a few hours of work stretch into days of waiting and lost business.
category: Approvals, Handoffs & Bottlenecks
published_date: 2026-12-25
updated_date: 2026-12-25
eyebrow: Approvals, Handoffs & Bottlenecks
pattern_family: Approvals, Handoffs & Bottlenecks
observable_condition: A process made of short tasks takes days or weeks because each step waits for the previous one, even where steps need nothing from each other.
primary_identification: False sequencing: independent steps are chained by convention or single-file handover, so every queue adds to elapsed time instead of running alongside the others.
commercial_value_dimensions: Cycle time, time to revenue, customer response, win rate on urgent business and process resilience
sources:
  - Create parallel approval workflows - Power Automate | https://learn.microsoft.com/en-us/power-automate/parallel-modern-approvals
  - The Kanban Guide - May 2025 (latest) - Kanban Guides | https://kanbanguides.org/english/
related:
  - When work sits waiting more than it moves | /patterns/when-work-sits-waiting-more-than-it-moves/
  - The Pattern Behind Work That Gets Stuck Between Departments | /patterns/the-pattern-behind-work-that-gets-stuck-between-departments/
  - When waiting for approval costs more than the approval protects | /patterns/when-waiting-for-approval-costs-more-than-the-approval-protects/
summary: Checks, documents and set-up tasks that do not depend on each other still run single file, so a few hours of work stretch into days of waiting and lost business.
layout: plain
---
## Observable condition

An equipment rental company in Cape Town opens accounts for new business customers through a fixed sequence. Sales collects the application. Finance runs a credit check. Once credit is approved, the compliance administrator verifies the company registration and the director's identity. Once that is done, the contracts clerk prepares the rental agreement. Once the agreement is signed, operations sets up the delivery schedule.

Each step takes a few hours of actual work. The account still takes eight to ten working days to open, because each step waits for the one before it, and each person picks up the file only when it lands in their queue. The compliance check does not depend on the credit result. The contract template does not change based on either. Yet the work runs single file, and a customer who wanted equipment on site this week rents it from a competitor instead.

## Realisation

The realisation is that the order of steps in a process is often a habit, not a requirement. Processes tend to be designed as a line because that is how people describe them and how forms are passed around. But many steps do not depend on each other. When independent steps run one after another, the total time is the sum of every step and every wait, when it could be the length of the longest single path.

Workflow tools have supported the alternative for years. Microsoft's tutorial on [creating parallel approval workflows in Power Automate](https://learn.microsoft.com/en-us/power-automate/parallel-modern-approvals) describes a flow in which a request is routed to several approvers at the same time, with each approval independent of the others, and the next step runs only after all branches complete. The same principle applies far beyond approvals: anything that does not need another step's result can start as soon as the work begins.

**Realisation prompt:** list the steps in one of your core processes and, for each, ask what it actually needs from the step before it. Mark every step that needs nothing.

## Identification

This is a pattern of serial work that could run in parallel. The visible symptom is a long elapsed time made up of short tasks, where most of the duration is waiting between steps rather than doing them. The common assumption is that the process is slow because each team is slow. The structural cause is that independent steps have been chained into a sequence, so every wait is added to every other wait.

It is related to [why waiting between people takes longer than the work](/patterns/why-waiting-between-people-takes-longer-than-the-work/), which explains why queues between people dominate elapsed time. Serial design multiplies that effect: each extra link in the chain adds another queue that the work must wait in.

## Diagnosis

- **Sequence by convention.** Steps happen in the order they were first written down, not the order dependencies require.
- **Physical or email handover.** A single file, form or email thread can only be with one person at a time, which forces work into a line.
- **Cautious gating.** Teams will not start until an earlier step is finished "in case it fails", even when failure is rare and starting early would cost little.
- **Elapsed time is not measured.** Each team reports its own turnaround, which looks reasonable, so nobody sees that the end-to-end time is the sum of them all.
- **No one owns the whole.** No individual has the authority to redesign the order of steps across teams.

## Commercial impact

The commercial value at stake is cycle time and customer response. For the rental company, opening an account in three days instead of ten means winning urgent business that currently goes elsewhere and starting to earn rental income a week earlier on every new customer.

Capacity is affected too. Long-running processes generate chasing: customers call for updates, sales staff chase internal teams, and each step's owner answers questions about where things stand. Shorter cycle times remove much of that work.

Serial processes are also fragile. When one person in the chain is away, everything behind them stops. Parallel steps reduce the number of single points where the whole process waits.

## Common misidentification

The first misreading is that each team needs to work faster. If each step already takes hours and the process takes days, faster teams barely move the total.

The second is to run everything at once. Some steps do depend on others: there is no point preparing a contract for a customer whose credit has been declined if the decline rate is high. Parallel design means removing false dependencies, not real ones.

The third is to automate the sequence as it is. A workflow tool that passes the file faster from one step to the next still keeps the line, and the line is the problem.

## Possibility

The possibility is a process designed around real dependencies. Steps that need nothing from each other start at the same time; steps that do depend on a result wait only for that result; and a single shared record lets several people work on the same case without passing a file around.

Measurement makes the benefit visible. The [Kanban Guide](https://kanbanguides.org/english/) defines cycle time as the elapsed time between when a work item starts and when it finishes. Measuring that for the whole process, rather than each team's turnaround, shows how much of the duration is waiting and how much a redesign has removed.

## Intervention

Choose a process where elapsed time matters commercially, such as account opening, quoting or client onboarding. Map every step and, for each, write down exactly what input it needs and from where.

Draw the real dependencies. In most processes several steps turn out to need only the original request, and can start the moment it arrives. In the rental example, the credit check, compliance verification and contract preparation can all begin together; only the final signature and delivery scheduling depend on the others.

Move the case into a shared record that several people can work on at once, and trigger independent steps at the same time. Where an early step can fail, decide whether the cost of wasted work is lower than the cost of waiting; it usually is.

Measure cycle time from request to completion before and after the change, and keep refining as you learn which dependencies are real.

## Practical next actions

1. Pick one process where speed wins or loses business and map every step in order.
2. For each step, record the input it genuinely needs and which earlier step provides it.
3. Identify steps that need only the original request and can start immediately.
4. Replace the passed-along file or email with a shared record several people can work on.
5. Trigger independent steps at the same time and gate only the steps with real dependencies.
6. Measure end-to-end cycle time before and after the redesign.

## Common questions

### What if an early check fails after other steps have started?

Some work will be wasted, so compare that cost with the cost of waiting. If early checks rarely fail, starting in parallel is usually far cheaper overall, and the rare failure can simply stop the remaining steps.

### Do we need workflow software to run steps in parallel?

Not at first. A shared record and a rule that several teams start when the request arrives can make a large difference. Workflow tools help by triggering tasks and tracking completion automatically as volume grows.

### How do we find which dependencies are real?

Ask each step's owner what information they actually use and where it comes from. Many sequences turn out to rest on habit, such as waiting for a signed form that contains nothing the next step needs.

## Diagnostic questions

- How long does your core process take end to end, compared with the hours of work in it?
- Which steps need nothing from the step before them?
- Can more than one person work on a case at the same time?
- Does the whole process stop when one person in the chain is away?
- Does anyone measure cycle time from request to completion?

## Bottom line

Serial work that could run in parallel turns hours of effort into days of waiting. The sequence is usually a habit rather than a requirement. Map the real dependencies, start independent steps together and measure the whole cycle, and the process can become several times faster without anyone working harder.

## Article summary

If a process made of short tasks takes days or weeks, look at its order before looking at its people. Running independent steps in parallel protects revenue and customer response. Read more on [manual work and admin](/topics/manual-work-and-admin/), see how a single dependency can stall a chain in [why does one approval hold up an entire process](/patterns/why-does-one-approval-hold-up-an-entire-process/), or see how our [business automation and AI workflows](/services/business-automation-ai-workflows/) service redesigns processes around real dependencies. If this sounds familiar, [start a conversation](/contact/) about the processes that take too long.
