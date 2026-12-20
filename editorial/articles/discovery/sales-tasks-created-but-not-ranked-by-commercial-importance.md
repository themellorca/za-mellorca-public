---
hub: discovery
record_id: DISC-209
slug: sales-tasks-created-but-not-ranked-by-commercial-importance
title: Sales tasks are created but not prioritised by commercial importance
description: The CRM lists sixty tasks sorted by due date, and the call that protects the biggest deal sits halfway down. How to give tasks a priority the sales team can trust.
lead: The CRM lists sixty tasks sorted by due date, and the call that protects the biggest deal sits halfway down. How to give tasks a priority the sales team can trust.
category: Sales Operations & CRM
published_date: 2026-12-20
updated_date: 2026-12-20
eyebrow: Sales Operations & CRM
problem_domain: Sales Operations & CRM
problem_owner: Sales operations or revenue operations lead, with sales managers owning day-to-day follow-up
budget_owner: Chief revenue officer, sales director or chief operating officer
sources:
  - Use task queues | https://knowledge.hubspot.com/tasks/use-task-queues
  - Understand what is sales accelerator | https://learn.microsoft.com/en-us/dynamics365/sales/sales-accelerator-intro
  - Prioritize Opportunities with Predictive Opportunity Scoring | https://learn.microsoft.com/en-us/dynamics365/sales/work-predictive-opportunity-scoring
related:
  - Account managers cannot see how their customers actually use the product | /discovery/product-usage-signals-never-reach-account-teams/
  - Sales activity metrics that reward volume instead of deal progress | /discovery/sales-activity-metrics-that-reward-volume-instead-of-deal-progress/
  - CRM automations that create follow-up tasks nobody owns | /discovery/crm-automations-create-follow-up-tasks-nobody-owns/
summary: The CRM lists sixty tasks sorted by due date, and the call that protects the biggest deal sits halfway down. How to give tasks a priority the sales team can trust.
layout: plain
---
A salesperson opens the CRM on Monday morning and finds 63 open tasks. Some are follow-up calls created automatically after a brochure download. Some are reminders to send a revised quote to a customer worth several hundred thousand rand a year. Some are renewal check-ins, some are admin, and a dozen are overdue from last week. The list is sorted by due date. The salesperson starts at the top.

By Friday most of the small tasks are done, and the revised quote for the large customer is still waiting. Nobody chose that outcome. The task list simply has no idea which work matters most to the business.

## The problem in plain terms

CRMs are very good at creating tasks. Every form fill, stage change, email open and sequence step can generate one. They are much less good, out of the box, at ranking those tasks by what is at stake. A task to call a cold lead and a task to confirm terms on a deal about to close look the same: a subject line, a due date and an owner.

The salesperson is left to prioritise from memory. Experienced people do this reasonably well for their own accounts. New people, people covering for a colleague and people under pressure fall back on the order the system shows them, which is usually by date.

## What the tools actually provide

Look closely at the documentation and the gap is visible. HubSpot describes [task queues](https://knowledge.hubspot.com/tasks/use-task-queues) as a way to group, filter and share tasks, so that a team can work through a set of tasks together. Grouping is useful, but a queue is a container. It does not decide that one task in it is worth more than another.

Other platforms go further. Microsoft describes the [Dynamics 365 Sales accelerator](https://learn.microsoft.com/en-us/dynamics365/sales/sales-accelerator-intro) as a way to help sellers find the next best customer to contact, using a work list that brings context together and sequences that define steps for the day. Its [predictive opportunity scoring](https://learn.microsoft.com/en-us/dynamics365/sales/work-predictive-opportunity-scoring) assigns each opportunity a score from 0 to 100 and a grade, based on signals from the opportunity and related account and contact records, recalculated every 24 hours.

These features help, but they only rank what they are told to rank. A predicted chance of winning is not the same as commercial importance. A deal that is very likely to close but small may score above a large renewal that is at risk. And none of these tools can rank work correctly if the deal value, stage or renewal date is missing or stale, which is common in CRMs that are updated mainly before forecast meetings.

## Who owns the problem, and what triggers it

Sales operations or revenue operations owns the task design. Sales managers feel the consequences in missed follow-ups on important deals. The budget usually sits with the chief revenue officer, sales director or chief operating officer.

The problem tends to surface during a change in sales model: moving from founders selling to a dedicated sales team, splitting new business from account management, or adding inside sales. Each change brings a flood of automated tasks and a group of people who do not yet know which customers matter most.

## What it costs

The cost is rarely recorded as a line item. It shows up as large opportunities that stalled because a follow-up slipped, renewals that were contacted too late, and senior salespeople spending time clearing low-value tasks to keep their overdue count down. Managers compensate with pipeline meetings that are really prioritisation sessions, run by hand every week. Related failures are covered in [dead deals staying open in the CRM](/discovery/why-dead-deals-stay-open-in-the-crm-and-distort-the-sales-forecast/) and [renewal conversations starting too late](/discovery/why-sales-teams-start-customer-renewal-conversations-too-late/).

## Root cause: tasks do not carry the value of the work

The underlying issue is that a task is created without the information needed to rank it. The deal value, account tier, renewal date or risk flag lives on the related record, not on the task, and the task view does not use it. A second cause is volume: automated rules create tasks for low-value events at the same weight as high-value ones, so the important work is buried.

It is worth separating this from discipline. Salespeople who work tasks in date order are doing exactly what the system suggests. The fix is in the design of the task system, not in exhortation.

## A practical intervention

1. **Define commercial importance in a few words.** For most businesses it is a combination of deal or account value, stage, time pressure (a close date or renewal date) and risk. Agree a simple rule, such as three priority levels, that sales leadership can explain.
2. **Put the priority on the task.** When a task is created from a deal or account, copy or calculate its priority from the related record. Most CRMs support a priority field and automation to set it.
3. **Cut low-value task creation.** Review every rule that generates tasks. Replace some with automated emails, batch others into a weekly list, and switch off those that nobody acts on.
4. **Change the default view.** Sort the working list by priority first and due date second, and make that the view people open in the morning.
5. **Use scoring as an input, not the answer.** If your CRM offers predictive scoring, combine it with value and timing rather than letting likelihood alone decide.

Clean data underpins all of this. If deal values and close dates are unreliable, the ranking will be too; see [salespeople updating the CRM only before forecast meetings](/discovery/why-crm-updates-happen-only-before-forecast-meetings/). For the ownership side, [how CRM ownership should work](/insights/how-crm-ownership-should-work-roles-decisions-and-permissions/) covers who decides rules like these.

## Diagnostic questions

- If you open a salesperson's task list today, can you tell which three tasks matter most commercially without opening the related deals?
- What share of open tasks were created automatically, and how many of those were completed last month?
- When an important follow-up was missed recently, was the task in the list, and where did it sit?
- Do new salespeople and experienced salespeople see the same order of work?

## What good looks like

Every salesperson starts the day with a short list of high-priority tasks at the top, each tied to a deal or account whose value and timing explain why it is there. Automated low-value tasks are fewer and grouped. Managers spend pipeline meetings on deal strategy, not on reminding people what to do first. When the sales model changes, the priority rule is updated in one place and every list follows.

## Where Mellorca fits

Mellorca helps businesses audit how their CRM creates and orders tasks, define a priority rule the sales team will trust, and configure the fields, automation and views that put commercially important work first.

## Practical next actions

1. Export one month of completed and overdue tasks for the sales team and tag each by its source rule and the value of the related deal or account.
2. Agree with sales leadership a three-level priority rule based on value, timing and risk.
3. Add a priority field to tasks and set it automatically from the related deal or account when the task is created.
4. Switch off or batch the task-creating rules that produced the most unfinished low-value tasks.
5. Make a priority-first working list the default view for every salesperson.
6. Check after one month whether high-priority tasks are being completed faster, and adjust the rule.

## Method note

Product features are cited to show what common CRMs provide; availability depends on licence and configuration. No benchmark for missed follow-ups is claimed.
