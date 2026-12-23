---
hub: patterns
record_id: PAT-288
slug: when-hiring-masks-a-workflow-problem
title: When Hiring Masks a Workflow Problem
description: A new coordinator makes the complaints stop, so nobody revisits the process. Yet her day is spent re-checking, chasing and correcting, and the old faults return whenever she is on leave.
lead: A new coordinator makes the complaints stop, so nobody revisits the process. Yet her day is spent re-checking, chasing and correcting, and the old faults return whenever she is on leave.
category: Growth, Scale & Headcount Efficiency
published_date: 2026-12-23
updated_date: 2026-12-23
eyebrow: Growth, Scale & Headcount Efficiency
pattern_family: Growth, Scale & Headcount Efficiency
observable_condition: A role created to relieve pressure appears successful, but most of the person's time goes on re-checking, chasing and correcting, and problems return when they are away.
primary_identification: Compensating roles: positions that absorb workflow defects (inaccurate records, failed handoffs, missing status) with human attention instead of the defects being repaired.
commercial_value_dimensions: Operating leverage, margin, capacity and resilience
sources:
  - Overview of process mining in Power Automate - Power Automate | https://learn.microsoft.com/en-us/power-automate/process-mining-overview
  - Visualize and gain insights from processes - Power Automate | https://learn.microsoft.com/en-us/power-automate/process-mining-visualize
related:
  - When Operational Complexity Grows Faster Than Revenue | /patterns/when-operational-complexity-grows-faster-than-revenue/
  - Why Managers Spend More Time Coordinating as Teams Expand | /patterns/why-managers-spend-more-time-coordinating-as-teams-expand/
  - The Pattern Behind Headcount Growing Faster Than Output | /patterns/why-headcount-grows-faster-than-output/
summary: A new coordinator makes the complaints stop, so nobody revisits the process. Yet her day is spent re-checking, chasing and correcting, and the old faults return whenever she is on leave.
layout: plain
---
## Observable condition

An agricultural equipment dealer in Bloemfontein employs about fifty-five people across sales, workshop, parts and administration. Two years ago the parts counter was drowning. Farmers phoned to ask whether a part was in stock, the counter staff checked the system, then walked to the store because the system was often wrong, then phoned back. Orders went missing between the counter and the workshop. The owner hired a parts coordinator, a capable and organised person, and within a month the complaints had stopped.

Nobody looked at the parts process again. It did not need looking at, because it seemed to be working. What had actually happened is that the coordinator had quietly become the process. She keeps her own spreadsheet of what is really on the shelf. She re-checks every workshop requisition against the job card because the two rarely match. She phones suppliers each morning to confirm back orders that the system shows as already delivered. She is excellent, and she is permanently busy correcting a workflow that nobody has fixed.

When she took two weeks of leave in harvest season, the old problems returned within days.

## Realisation

The uncomfortable realisation is that a successful hire can be the reason a workflow problem survives. When work piles up and someone new clears it, the business sees the backlog disappear and concludes the problem is solved. But if the new person is spending their day on re-checking, re-keying, chasing and correcting, the defect has not gone away. It has been given a salary and a job title.

Masked problems are harder to fix than visible ones. A visible backlog creates pressure for change. A capable person absorbing the friction removes that pressure, and the hidden cost carries on every month, growing as volume grows.

**Realisation prompt:** pick the most recent role you created to relieve pressure. Ask the person in it what share of their day is spent fixing, checking or chasing things that should have been right the first time.

## Identification

This is a pattern of compensating roles: positions whose real function is to absorb the failure of a workflow rather than to add capacity to it. The visible symptom is a role that works well, a team that seems settled, and a sharp relapse whenever that person is away. The common assumption is that the business needed more hands and the hire proved it. The structural cause is a workflow with defects (inaccurate records, mismatched handoffs, missing status information) that has been patched with human attention instead of repaired.

It differs from [headcount becoming the default fix for process problems](/patterns/when-hiring-more-people-is-the-automatic-answer-to-process-strain/). That pattern looks at the decision to hire before anyone asks why work arrives the way it does. This one looks at what happens after a hire succeeds: the defect becomes invisible because someone is now paid to carry it.

## Diagnosis

- **The job description describes symptoms.** Duties such as "follow up on outstanding orders", "verify stock before quoting" or "reconcile requisitions" are signs that the role exists to compensate for something upstream.
- **Rework is invisible in the numbers.** The business measures output, not how many times the same item was touched, so loops of checking and correcting never show up.
- **The defect sits in another team.** The coordinator corrects mistakes made elsewhere, so the team that creates them never feels the cost.
- **Success removes the trigger for change.** Once complaints stop, there is no reason to review the workflow, and the workaround becomes permanent.
- **Knowledge of the fix lives in one head.** The compensating person knows exactly what is broken, but that knowledge is rarely written down or acted on.

## Commercial impact

The commercial value at stake is operating leverage, margin and resilience. A compensating role is a fixed cost that scales with the defect rather than with the value delivered. As the dealer sells more equipment and services more machines, the coordinator's correction work grows too, and eventually a second coordinator is hired to absorb the overflow.

Margin suffers quietly. Every hour spent re-checking stock or confirming deliveries already recorded is paid for, but it adds nothing the customer would pay for. And because the work is done well, nobody questions it at budget time.

Resilience is weak. The relapse during leave shows that the business is not running a process; it is relying on one person's vigilance. Illness, resignation or a busy season exposes the underlying defect at the worst moment.

There is a human cost as well. People in compensating roles often feel indispensable but stuck. Their skill goes into preventing problems that should not exist, rather than into work that would develop them or the business.

## Common misidentification

The first misreading is that the hire was a mistake. It usually was not: the pressure was real and the person relieved it. The mistake was treating relief as a cure.

The second is to label the compensating person as a key-person risk and simply document what they do. Documenting a workaround preserves the workaround. The aim is to remove the need for it.

The third is to automate the compensating tasks directly, for example by building a bot to re-check stock each morning. That makes the correction cheaper but leaves the inaccurate stock record in place.

## Possibility

The possibility is to treat each compensating role as a map of where the workflow is broken. The person in the role already knows which records are wrong, which handoffs fail and which status information is missing. Their daily corrections point directly at the defects.

Where the work runs through systems that keep event logs, process mining can make this visible without relying on memory. Microsoft describes how [process mining in Power Automate](https://learn.microsoft.com/en-us/power-automate/process-mining-overview) extracts event data from systems of record to show how processes actually run and to help determine the root cause of inefficiencies. Its [process map guidance](https://learn.microsoft.com/en-us/power-automate/process-mining-visualize) includes a rework layer that counts self-loops and loops, where the same activity repeats within one case. Those repetitions are exactly the work a compensating role absorbs. Smaller businesses can get the same insight with a simple tally kept for a few weeks.

## Intervention

Start by sitting with the person in the role for a day and listing every task, separating work that adds value (advising a farmer on the right part, planning stock) from work that corrects something (re-checking, chasing, re-keying).

For each correcting task, trace it back to its source: which record was wrong, which handoff dropped information, which system failed to update. Fix the source with the team that owns it, one defect at a time, starting with the most frequent.

As each defect is fixed, give the freed time back to the role as higher-value work, and say so openly. The person should see the change as promotion of their role, not a threat to it.

Finally, change how you judge future hiring requests. Ask whether the proposed role would add capacity or absorb friction, and fix the friction first where you can.

## Practical next actions

1. List the roles created in the last two years to relieve pressure, and note what problem each was meant to solve.
2. For each, ask the person to keep a two-week log of tasks that correct, check or chase something that should have been right.
3. Trace the three most frequent correcting tasks to the record, handoff or system that causes them.
4. Assign each root cause to the team that creates it, with a date for a fix.
5. Redirect the time released into planned, value-adding work for the same person.
6. Add a question to your hiring approval: will this role add capacity, or absorb a defect we could fix?

## Common questions

### Does this mean we hired the wrong person?

Usually not. The person often performs very well, which is exactly why the workflow problem stopped being visible. The aim is to change what the role spends its time on, not to remove the person.

### How can we tell a compensating role from a genuine capacity role?

Look at what happens when the person is away. If work simply slows, the role adds capacity. If errors, complaints and missing information return, the role has been absorbing a defect.

### Will fixing the workflow make the role redundant?

It changes the role rather than removing it in most cases. The person who knows where the process breaks is well placed to do planning, improvement or customer work once the correcting tasks disappear.

## Diagnostic questions

- Which roles in your business include "follow up", "verify" or "reconcile" as core duties?
- What happened the last time the person in that role was on leave?
- Does the team that creates an error ever see the cost of correcting it?
- How many times is a typical order, job or request touched before it is complete?
- When did you last review a workflow after a hire made the complaints stop?

## Bottom line

A hire that makes a problem go away may simply have hidden it. When a role spends its days correcting, checking and chasing, it is carrying a workflow defect on the payroll. Use the knowledge of the person in that role to find and fix the defects, and the business gains capacity it was already paying for.

## Article summary

If a role you created to relieve pressure is mostly spent fixing things that should have been right first time, the hire has masked a workflow problem rather than solved it. Finding and fixing those defects restores margin, protects the business when people are away and frees capable staff for better work. Read more on [manual work and admin load](/topics/manual-work-and-admin/), or see how our [digital operations improvement](/services/digital-operations-improvement/) work traces corrections back to their source. If this sounds familiar, [explore our solutions](/solutions/) or [start a conversation](/contact/) about where your workflows are being carried by people.
