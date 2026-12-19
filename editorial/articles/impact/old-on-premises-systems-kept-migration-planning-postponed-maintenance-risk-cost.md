---
hub: impact
record_id: CPS-239
slug: old-on-premises-systems-kept-migration-planning-postponed-maintenance-risk-cost
title: The Server Nobody Planned to Replace: The Cost of Postponed Migration Planning
description: Many businesses still run on-premises servers not because they decided to, but because nobody scheduled the planning. With Windows Server 2016 reaching the end of extended support in January 2027, the delay now has a date.
lead: Many businesses still run on-premises servers not because they decided to, but because nobody scheduled the planning. With Windows Server 2016 reaching the end of extended support in January 2027, the delay now has a date.
category: Cloud and Infrastructure
published_date: 2026-12-18
updated_date: 2026-12-18
eyebrow: Cloud and Infrastructure
commercial_domain: Cloud and Infrastructure
primary_pain: Old on-premises servers stay in service only because nobody has scheduled or owned the migration planning
primary_cost_mechanism: Rising maintenance and support fees for ageing hardware and software, paid extended security updates or unpatched exposure after end of support, emergency migration at premium rates after a failure, and staff time lost to slow and unreliable systems
sources:
  - Windows Server 2016 - Microsoft Lifecycle | https://learn.microsoft.com/en-us/lifecycle/products/windows-server-2016
  - Plan your migration - Cloud Adoption Framework | https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/migrate/plan-migration
related:
  - Paying All Year for the Busiest Week: The Cost of Infrastructure Sized for Peaks | /impact/infrastructure-sized-for-rare-peak-demand-all-year-unused-capacity-cost/
  - Paying Twice for Hosting: The Cost of Duplicated Environments | /impact/duplicated-hosting-environments-consolidation-infrastructure-cost/
  - Premium Cloud Tiers for Modest Workloads: The Cost of Overengineering | /impact/premium-cloud-services-workloads-that-do-not-need-them-overengineering-cost/
summary: Many businesses still run on-premises servers not because they decided to, but because nobody scheduled the planning. With Windows Server 2016 reaching the end of extended support in January 2027, the delay now has a date.
layout: plain
---
## Nobody decided to keep it

A medical practice group in Port Elizabeth runs its practice management database, file shares and printing from a server in a cupboard. It was installed in 2017. Everyone agrees it should be replaced or moved, and the topic appears on the agenda of the annual IT review every year. Each year it is deferred, not because anyone argues for keeping it, but because nobody has been asked to work out what moving it would involve. The server is not a decision. It is the absence of one.

This is different from a business that has weighed the options and chosen to stay on-premises for good reasons. Here the server stays because the first step, planning, has never been scheduled.

## The deadline that turns delay into cost

Postponement feels free until a support date arrives. Microsoft's [lifecycle page for Windows Server 2016](https://learn.microsoft.com/en-us/lifecycle/products/windows-server-2016) shows that mainstream support ended in January 2022 and extended support ends on 13 January 2027. After that date, the page lists paid Extended Security Updates in yearly increments. A business still running Windows Server 2016 after that date must either pay for those updates, accept running without security fixes, or migrate under time pressure. Many servers installed between 2016 and 2018 run this version, often alongside line-of-business software that has its own support dates.

For businesses reading this in late 2026, the window for an orderly plan is short. Similar dates apply to other server, database and application versions, and they are worth checking now rather than after a failure.

## Why planning keeps slipping

- **No owner.** The IT provider waits for the business to ask; the business waits for the provider to propose.
- **The scope is unknown.** Nobody is sure what runs on the server, so estimating the work feels impossible.
- **Fear of a big project.** Migration is imagined as one disruptive weekend rather than a sequence of manageable steps.
- **The server still works.** There is no immediate pain to force the issue.
- **Budget cycles.** Without a plan there is no cost estimate, so nothing gets budgeted, so nothing gets planned.

The fear-of-disruption pattern is covered in [postponing legacy system replacement](/impact/postponing-legacy-system-replacement-disruption-fear-delay-cost/), and the data side in [old applications kept because data migration feels difficult](/impact/old-applications-kept-because-data-migration-feels-difficult-delay-maintenance-risk-cost/).

## What a plan actually contains

Microsoft's Cloud Adoption Framework guidance on [planning a migration](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/migrate/plan-migration) breaks the work into steps that apply whatever the destination. It recommends discovering dependencies first and grouping workloads that must move together, prioritising workloads by business value and effort, starting with simpler and lower-risk workloads, scheduling around critical business periods such as financial year-end, choosing between migration with planned downtime and near-zero downtime according to each workload's tolerance, and defining a tested rollback plan before any move. It also covers components that must stay where they are, and how to keep the time spent running across two environments short.

For a small business, this can be a two-week exercise rather than a large project. The output is a list of what runs on the server, where each part should go, in what order, at what cost and with what fallback.

## The cost of not planning

The figures below are illustrative.

### Ongoing maintenance

Ageing servers need more attention. If an eight-year-old server generates four extra hours of provider time a month at R850 an hour, that is R40,800 a year, before replacement parts or out-of-warranty repairs.

### Extended support or exposure

After support ends, the choice is between paying for extended updates, which typically rise in price each year, or running unpatched. Running unpatched exposes the business to known vulnerabilities on the system that often holds its most sensitive data.

### Emergency migration

If the server fails before a plan exists, the business migrates in a crisis: urgent hardware, weekend labour at premium rates, decisions made without analysis and days of disrupted work. An emergency move can easily cost two to three times an orderly one, plus the cost of downtime. The failure scenario is explored in [an ageing server with no replacement date](/impact/ageing-server-no-replacement-date-failure-and-end-of-support-cost/).

### Slower work every day

Older servers are often slower and less reliable. Staff waiting on the practice system or the file share pay the cost in minutes every day.

## A destination is a separate decision

Planning does not mean committing to the cloud. A sound plan may conclude that some workloads move to cloud services, some to a hosted server and some to new on-premises hardware. What matters is that the decision is made on evidence and in time. Moving without redesign carries its own costs, described in [cloud migration without redesign](/impact/cloud-migration-without-redesign-old-infrastructure-patterns-cost/).

## What better looks like

In a business that handles this well, every server has a recorded operating system version, support end date and owner. Twelve to eighteen months before a support date, the owner presents a short plan: what runs on the server, where each part will go, the order of moves, the expected cost and the fallback if a step goes wrong. The plan is budgeted in the normal cycle rather than as an emergency. Moves happen in small steps, outside busy periods, with the old system kept available until each step is proven. When the last workload has moved, the old server is decommissioned and its data securely removed, so it does not linger as another forgotten machine.

## Practical next actions

1. **Check the operating system and support dates of every server.** Include database and line-of-business software versions.
2. **Name an owner for the migration plan.** Give them a date by which a first plan will be presented.
3. **List everything that runs on each server.** Applications, shares, printing, scheduled tasks and anything that connects to it.
4. **Group and prioritise.** Identify dependencies, quick wins and the workloads that need near-zero downtime.
5. **Get costed options for each group.** Compare cloud, hosted and on-premises replacement on cost, risk and effort.
6. **Schedule around business peaks and define rollback.** Avoid year-end and busy seasons, and know how to reverse each step.

Keeping an old server can be a legitimate choice. Keeping it only because nobody started the planning is not. With a fixed support deadline in view, the cheapest migration is the one that is planned before it becomes urgent.
