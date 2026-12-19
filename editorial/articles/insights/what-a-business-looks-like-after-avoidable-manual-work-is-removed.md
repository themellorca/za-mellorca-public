---
hub: insights
record_id: INS-150
slug: what-a-business-looks-like-after-avoidable-manual-work-is-removed
title: What a Business Looks Like After Avoidable Manual Work Is Removed
description: A concrete picture of the end state: how days, roles, numbers and risks change once avoidable manual work is gone, what work remains, and the signs that show whether you are getting there.
lead: A concrete picture of the end state: how days, roles, numbers and risks change once avoidable manual work is gone, what work remains, and the signs that show whether you are getting there.
category: Process Improvement
published_date: 2026-12-19
updated_date: 2026-12-19
eyebrow: Process Improvement
sources:
  - Google SRE - What is Toil in SRE: Understanding Its Impact | https://sre.google/sre-book/eliminating-toil/
  - Muda, Mura, Muri - Get a Quick Introduction - Lean Enterprise Institute | https://www.lean.org/lexicon-terms/muda/
  - Google SRE - Operational Efficiency: Eliminating Toil | https://sre.google/workbook/eliminating-toil/
related:
  - How to Measure Whether a Workflow Is Improving | /insights/how-to-measure-whether-a-workflow-is-improving/
  - How to Find High-Volume Low-Value Work | /insights/how-to-find-high-volume-low-value-work/
  - Why Hiring More People Does Not Fix Broken Operations | /insights/why-hiring-more-people-does-not-fix-broken-operations-diagnose-before-you-add-headcount/
summary: A concrete picture of the end state: how days, roles, numbers and risks change once avoidable manual work is gone, what work remains, and the signs that show whether you are getting there.
layout: plain
---
Most discussion of manual work focuses on the problem: the hours lost to re-keying, chasing and checking. Less is said about the destination. What does the business actually look like when the avoidable work has gone? Without a clear picture, improvement efforts drift. Each automation is judged on its own, nobody can say whether the business as a whole is getting better, and the hours saved disappear into new busywork.

This article describes that end state in practical terms, so that owners and managers can recognise progress and spot when they have stalled. It assumes you have already separated necessary human work from avoidable manual work; our article on [the difference between the two](/insights/the-difference-between-necessary-human-work-and-avoidable-manual-work/) sets out that test.

## A working definition of avoidable

Google's site reliability engineers use the word toil for work that is manual, repetitive, automatable, tactical, leaves nothing of lasting value behind, and grows in step with the size of the operation. Their chapter on [eliminating toil](https://sre.google/sre-book/eliminating-toil/) also explains why it matters: in small doses it is tolerable, but in large quantities it causes burnout, low morale, stalled careers and the loss of good people. The Lean Enterprise Institute's definition of [muda](https://www.lean.org/lexicon-terms/muda/) is broader: any activity that consumes resources without creating value for the customer. It adds a helpful distinction between waste that can be removed quickly and waste that cannot yet be removed because an underlying capability is missing.

Together these give a realistic target. Avoidable manual work is the toil and quick-to-remove waste. Some waste will remain for a while because removing it needs a bigger change, and some human work is not waste at all.

## How the working day changes

The clearest change is in how people spend their time. In a business carrying a lot of avoidable work, the day is driven by inboxes and interruptions: checking whether something happened, copying information between systems, chasing approvals, answering status questions. After the avoidable work has gone, the day is driven by work that needs a person.

- **Information arrives once.** A customer's details, an order, a supplier invoice are captured at the point of entry and flow to every system that needs them.
- **Status is visible without asking.** Staff and customers can see where things stand, so few people spend time asking or answering "where is it?".
- **Routine decisions are made by rules.** Standard cases follow agreed rules automatically; people handle the cases those rules flag.
- **Month end is quieter.** Reconciliations, reports and checks that once took days run continuously, leaving month end for review and judgement.

## How roles change

Roles do not disappear so much as change shape. An administrator who spent most of the day capturing data becomes the person who handles exceptions, improves templates and looks after customer relationships. A financial manager who spent days assembling reports spends that time on analysis and planning. These shifts need preparation: people need training, new responsibilities need defining, and managers need to measure different things.

A new kind of work also appears: looking after the systems that now do the routine work. Someone must own each automation, notice when it fails and update it when the business changes. This is not avoidable work. It is the price of removing the rest, and businesses that skip it find manual work creeping back. Our article on [who watches the automations](/insights/who-watches-the-automations/) covers this role.

## How the numbers change

The SRE workbook's chapter on [reducing toil](https://sre.google/workbook/eliminating-toil/) recommends measuring toil in an objective unit such as hours, and tracking it before, during and after any reduction effort. A business that has removed avoidable manual work should be able to show similar evidence. Useful indicators include:

- hours per week spent on repetitive tasks, measured by periodic tallies;
- the number of times information is entered by hand per transaction;
- the share of transactions handled without human touch, alongside the exception rate;
- the time from a customer request to completion;
- error and rework rates, such as credit notes, corrected invoices or reshipped orders;
- how much growth the business absorbs before it needs another administrative hire.

The last indicator is the most telling. Toil grows with volume, so a business carrying a lot of it must add people in proportion to sales. Once the avoidable work is gone, volume can rise without a matching rise in administrative headcount.

## What does not change

Some things should stay exactly as they are. Relationships with key customers and suppliers still need people. Judgement calls on credit, pricing, hiring and complaints still need accountable people. Legal and regulatory responsibilities still sit with named individuals. The aim is not a business without people doing routine work; it is a business where people do the routine work that is worth a person's attention and no more.

## The risks of the end state

A business with less manual work has different risks. Errors in automated steps can repeat across many transactions before anyone notices. Staff who no longer do the routine work may lose the knowledge of how it was done. Systems become more connected, so a change in one can affect several others. These are manageable, but only if the business monitors its automated processes, keeps documentation current and tests what happens when things fail. Our guide on [what to monitor in an automated business process](/insights/what-should-you-monitor-in-an-automated-business-process/) covers the essentials.

## An illustrative picture

Consider a hypothetical 30-person engineering supplies business before and after. Before: orders arrive by email and phone and are typed into the accounting system; sales staff phone the warehouse to check stock; invoices are reconciled to bank payments by hand weekly; month-end reports take the financial manager three days. After: orders arrive through a portal or a structured email form and flow into the system; stock levels are visible to sales staff and customers; bank payments are matched daily with a short exception list; reports update continuously and month end takes a day of review. The team is the same size, sales have grown, and two administrators now spend most of their time on customer service and supplier negotiation.

## Signs you are getting there

- People rarely ask each other where something is.
- Nobody keeps a private spreadsheet to track work the system should show.
- Holidays and sick leave do not create backlogs of routine work.
- Exceptions are counted and reviewed, not just handled.
- Growth conversations are about customers and products, not about how to cope with the admin.

If you are unsure where to begin measuring, start with [finding the manual work nobody is measuring](/insights/how-to-find-the-manual-work-nobody-is-measuring/).

## Practical next actions

1. Write a one-page description of what your business would look like with avoidable manual work removed, using the categories above.
2. Take a baseline of hours spent on repetitive tasks, manual entries per transaction and error rates.
3. Decide for each role what work it should be doing once the routine work is gone, and plan the training and responsibilities needed.
4. Assign an owner for every automation you already run and define how failures will be noticed.
5. Repeat the baseline measurements every quarter and compare them with the end-state description.
