---
hub: insights
record_id: INS-148
slug: when-a-checklist-is-better-than-automation
title: When a Checklist Is Better Than Automation
description: Some routines are cheaper, safer and easier to keep current as a well-made checklist than as a workflow. Six signs to look for, how to build the checklist, and when it should graduate to automation.
lead: Some routines are cheaper, safer and easier to keep current as a well-made checklist than as a workflow. Six signs to look for, how to build the checklist, and when it should graduate to automation.
category: Process Improvement
published_date: 2026-12-19
updated_date: 2026-12-19
eyebrow: Process Improvement
sources:
  - Tool and Resources | https://www.who.int/teams/integrated-health-services/patient-safety/research/safe-surgery/tool-and-resources
  - Google SRE - What is Toil in SRE: Understanding Its Impact | https://sre.google/sre-book/eliminating-toil/
  - Poka Yoke - A Resource Guide - Lean Enterprise Institute | https://www.lean.org/lexicon-terms/poka-yoke/
related:
  - How to Measure Whether a Workflow Is Improving | /insights/how-to-measure-whether-a-workflow-is-improving/
  - When Task Mining Is Worth Using | /insights/when-task-mining-is-worth-using/
  - How to Redesign a Process Without Stopping the Business | /insights/how-to-redesign-a-process-without-stopping-the-business/
summary: Some routines are cheaper, safer and easier to keep current as a well-made checklist than as a workflow. Six signs to look for, how to build the checklist, and when it should graduate to automation.
layout: plain
---
Once a business starts automating, every repeated routine begins to look like a candidate. The year-end close, the quarterly server patching, onboarding a new branch, preparing for an annual audit, shutting a site for the December break. Each has steps, each repeats, and each has gone wrong before. Yet for many of these routines, a few hours spent building an automation would be poorer value than twenty minutes spent writing a good checklist.

This article is about that choice. A related piece compares [checklists with SOPs](/insights/when-a-checklist-is-better-than-an-sop-for-routine-business-tasks/), which is a question about documentation. Here the question is different: when you have a routine that could be automated, when is a checklist the better tool?

## What a checklist does well

The best-known example is the World Health Organization's [Surgical Safety Checklist](https://www.who.int/teams/integrated-health-services/patient-safety/research/safe-surgery/tool-and-resources). It has 19 items arranged around three pauses: before anaesthesia, before the first incision and before the patient leaves the operating room. At each pause the whole team stops and confirms the items together. WHO describes its aims as reducing errors and adverse events and improving teamwork and communication, and it explicitly encourages local adaptation.

Notice what the checklist does not try to do. It does not perform the surgery or replace the surgeon's judgement. It makes sure that skilled people, working under pressure, do not skip the small steps that cause the largest harm when missed. That is the core strength of a checklist: it supports judgement rather than replacing it, and it works in situations where the steps happen in the physical world, among people, rather than inside a system.

## Six signs a checklist is the better choice

### 1. The routine is infrequent

Google's site reliability engineers describe work worth automating as [toil](https://sre.google/sre-book/eliminating-toil/): manual, repetitive, and growing in step with the size of the operation. A task done once a year does not grow with the business and does not repeat often enough to repay the effort of building and maintaining an automation. By the time the routine comes round again, the systems it touches have often changed and the automation needs fixing before it can run.

### 2. Many steps happen outside any system

Locking the storeroom, confirming that a fire marshal is on site, phoning the security company, checking a physical stock count. Automation can send a reminder, but it cannot do the step. If most of the routine is physical or conversational, a checklist captures it directly.

### 3. Each run differs in small ways

Opening a new branch involves the same categories of work every time, but the details differ: the landlord, the municipality, the internet provider, the size of the team. Automation struggles with variety. A checklist can say "confirm the lease start date with the landlord" without needing to know who the landlord is.

### 4. Judgement is needed at most steps

If nearly every step involves someone deciding whether something is good enough, an automated workflow mostly becomes a series of approval prompts. A checklist that prompts the right questions is simpler and puts the decision with the person who has context.

### 5. The process is still changing

Automating a routine that is still being worked out fixes the current version in place. A checklist can be edited after each run in minutes. Get the routine stable on a checklist first; automation can come later.

### 6. Nobody would maintain the automation

Every automation needs an owner who will notice when it breaks and fix it. If the business has no one in that role, an automation for a rare routine will probably fail silently the next time it is needed. A checklist degrades visibly: people can see when an item no longer makes sense.

## When automation is the better choice

The reverse signs point towards automation: the routine runs daily or weekly, the steps are inside systems, the cases are uniform, the rules are stable, and someone will own the automation. Also consider the cost of a miss. The Lean Enterprise Institute's entry on [poka-yoke](https://www.lean.org/lexicon-terms/poka-yoke/) distinguishes warning devices, which alert someone to an abnormal condition, from shutdown devices, which stop the process. A checklist is a warning: it relies on someone reading it. Where a single missed step could cause serious harm, a system control that blocks progress may be worth building even for a rare routine.

## The hybrid that often works best

The choice is rarely all or nothing. A good pattern is a checklist that lives in a shared system, where items can be ticked off with a name and a time, and where some items are automated. The checklist for a year-end close might include a step that runs a standard report automatically and another that requires a person to review it and confirm. The checklist holds the sequence and accountability; automation handles the parts that are truly mechanical.

This also gives you evidence for later. If the same items are ticked in the same way every time, they are candidates for automation. If items are regularly skipped or annotated, the routine needs redesign. Our article on [which manual tasks are better left manual](/insights/which-manual-tasks-are-better-left-manual-a-sorting-test/) offers a sorting test you can apply item by item.

## How to write a checklist people will use

- **Keep it short.** Include the steps that are easy to forget or costly to miss, not every step.
- **Put pauses at natural break points.** Like the surgical checklist, group items around moments where people can stop and confirm together.
- **Write items as checks, not instructions.** "Backup completed and restore tested" is checkable. "Do the backup" is not.
- **Name who confirms each item.** A shared checklist with no names is everyone's job and no one's.
- **Review it after each run.** Add items that were missed, remove items that never matter.

## An illustrative example

Consider a hypothetical accounting practice that closes its office from mid-December to early January. Each year someone forgets something: the out-of-office message, the backup check, the forwarded phone line, the reminder to clients about deadlines. A partner proposes building an automated shutdown workflow.

On review, most of the steps are physical or depend on that year's arrangements. The practice writes a 15-item checklist with three pauses: two weeks before closing, the last working day and the first day back. Two items are automated, the out-of-office message and the client deadline email, because they are identical every year. The rest stay on the checklist, with a named person for each. The checklist is reviewed in January and changed while the lessons are fresh.

For a broader view of what automation should and should not take on, see [what makes an automation worth building](/insights/what-makes-an-automation-worth-building/).

## Practical next actions

1. List the routines currently proposed for automation and note how often each runs and how many steps happen outside a system.
2. Apply the six signs and move infrequent, variable or judgement-heavy routines to a checklist first.
3. Write each checklist as short, checkable items grouped around pause points, with a named person per item.
4. Keep the checklist in a shared system that records who ticked what and when.
5. Automate only the items that are identical every run, and add a system block for any step where a miss would cause serious harm.
6. Review the checklist after each run and promote consistently identical items to automation.
