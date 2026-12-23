---
hub: impact
record_id: CPS-275
slug: high-volume-two-minute-tasks-cumulative-cost-small-manual-work
title: Thousands of Two-Minute Tasks: The Hidden Cost of Small Manual Work
description: No single copy-paste, status email or file rename looks worth automating. Repeated thousands of times a year across a team, these small tasks quietly consume salaried hours, delay customers and invite errors.
lead: No single copy-paste, status email or file rename looks worth automating. Repeated thousands of times a year across a team, these small tasks quietly consume salaried hours, delay customers and invite errors.
category: Technology Operations
published_date: 2026-12-23
updated_date: 2026-12-23
eyebrow: Technology Operations
commercial_domain: Technology Operations
primary_pain: High-volume repetitive tasks stay manual because each one takes only a minute or two, so nobody adds up the total time they consume across the team and the year
primary_cost_mechanism: Salaried hours absorbed by thousands of small actions, slower customer response while staff work through queues of minor tasks, errors from repetitive copying, and capacity that has to be bought through extra hiring instead of released from existing staff
sources:
  - Explore the Power Automate home page - Power Automate | https://learn.microsoft.com/en-us/power-automate/getting-started
  - Overview of process mining in Power Automate - Power Automate | https://learn.microsoft.com/en-us/power-automate/process-mining-overview
related:
  - Small Glitches, Big Bill: The Cumulative Cost of Daily Tech Friction | /impact/daily-technology-friction-minor-annoyances-cumulative-productivity-cost/
  - AI on Disconnected Systems: The Cost of Skipping Integration First | /impact/ai-before-system-integration-fragmented-operations-cost/
  - Old Printers, Endless Tickets: The Support Cost of Ageing Peripherals | /impact/old-printers-peripherals-disproportionate-support-time-maintenance-cost/
summary: No single copy-paste, status email or file rename looks worth automating. Repeated thousands of times a year across a team, these small tasks quietly consume salaried hours, delay customers and invite errors.
layout: plain
---
## The task nobody would ever automate

A distribution business in Germiston receives around 120 orders a day by email. For each one, a sales administrator copies the customer reference into the order system, saves the attached purchase order into a folder, renames the file, and sends a short acknowledgement. It takes about two minutes per order. Nobody has ever proposed automating it, because two minutes is nothing. Yet 120 orders at two minutes each is four hours every working day, or roughly half a full-time role spent on four small clicks.

This is the pattern behind a great deal of wasted capacity in growing businesses. The work is visible, it is done diligently, and each instance is trivial. The cost only appears when frequency is multiplied by duration, and almost nobody does that sum.

## Why small tasks escape attention

Large problems get business cases. A failing system, a slow month-end or a backlog of unpaid invoices produces a meeting and a project. Small tasks do not, for several reasons:

- **They feel like part of the job.** Copying a reference or sending a confirmation is seen as normal administration, not as waste.
- **They are spread across people.** Five people each spending forty minutes a day on minor repetitive actions never appears as one line item.
- **They are interleaved with real work.** Nobody logs the two minutes between phone calls, so timesheets never reveal them.
- **Each one looks too small to justify effort.** Owners reasonably ask why they would pay to automate a two-minute job, without asking how many times a year it happens.

## Doing the multiplication

The figures below are illustrative, but the method applies to any business.

### Order acknowledgements

Using the example above: 120 orders a day, two minutes each, 250 working days a year is 1,000 hours. At a loaded cost of R220 an hour for an administrator, that is about R220,000 a year.

### Status updates

A service team sends 60 manual "your job is booked" or "your technician is on the way" messages a day at one minute each. That adds 250 hours a year, around R55,000.

### File handling

An accounts team downloads, renames and files 80 supplier invoices and statements a day at ninety seconds each: another 500 hours, around R110,000.

### Daily checks

A manager spends fifteen minutes each morning checking three systems for overnight exceptions that, most days, do not exist. That is over 60 hours a year of senior time.

None of these tasks would survive a cost review if presented as an annual figure. Together they total close to R400,000 a year, which is more than the cost of a full additional employee. Many businesses respond to the resulting pressure by hiring, when the capacity was already on the payroll, as described in [scaling by adding headcount](/impact/scaling-by-adding-headcount/).

## The costs beyond salary hours

Time is only part of the price. Repetitive manual steps also create:

- **Errors.** The hundredth copy-paste of the day is where the wrong reference ends up on an order.
- **Delay.** Customers wait for acknowledgements and updates until someone reaches that item in their queue.
- **Fragmented attention.** Skilled staff are interrupted constantly by small chores, which slows their more valuable work.
- **Fragility.** When the person who does the small tasks is on leave, they pile up or quietly stop happening.

## How to find the hidden volume

The difficulty is that small tasks are invisible in most reporting. Two practical routes help. The first is direct observation: ask each team to keep a simple tally for one week of every action they repeat more than ten times a day, with a rough duration. The second uses system data. Microsoft's [overview of process mining in Power Automate](https://learn.microsoft.com/en-us/power-automate/process-mining-overview) explains how extracting event data from systems of record can show how processes actually run, reveal bottlenecks and inefficiencies, and identify opportunities for automation. Similar process mining capabilities exist in other platforms. For a smaller business, even an export of timestamps from an order or ticketing system can show where steps are repeated by hand.

## Choosing what to remove first

Not every small task should be automated. A useful order of preference is:

- **Eliminate it.** Some checks and confirmations exist only out of habit. If nobody would notice its absence, stop doing it.
- **Simplify it.** A standard template, a shared mailbox rule or a better form can halve the time without any new software.
- **Use what you already own.** Many businesses already have workflow tools within their productivity subscriptions. Microsoft's [Power Automate documentation](https://learn.microsoft.com/en-us/power-automate/getting-started) describes it as a way to automate repetitive tasks by creating workflows between apps and services to synchronise files, send notifications and collect data, which covers many of the examples above.
- **Automate the rest deliberately.** Rank remaining tasks by annual hours, not by how annoying they are, and start with the largest totals.

Before automating, remove the steps that add nothing; otherwise the business simply runs a wasteful step faster, the trap described in [automating a broken process](/impact/automating-broken-process-without-simplifying-cost/).

## What better looks like

In the Germiston business, an email rule now saves incoming purchase orders to the correct folder with a standard name, a workflow reads the reference and creates a draft order, and the acknowledgement goes out automatically when the order is confirmed. The administrator reviews exceptions instead of processing every email. The four hours a day become about forty minutes of checking. That released time goes to following up on overdue quotes, which brings in revenue rather than just processing it. This is the everyday work of [business automation and AI workflows](/services/business-automation-ai-workflows/): finding the many small frictions and removing them in a controlled, maintainable way. It is also one of the clearest examples of the [manual work and admin](/topics/manual-work-and-admin/) that absorbs capacity across a growing business.

## Practical next actions

1. **Run a one-week tally.** Ask each team to record every task they repeat more than ten times a day and roughly how long it takes.
2. **Multiply it out.** Convert each task into annual hours and rands using frequency, duration and a loaded hourly cost.
3. **Rank by total, not by size.** Sort the list by annual hours so the frequent small tasks rise to the top.
4. **Remove before you automate.** Stop any task that exists only out of habit and simplify the rest with templates or rules.
5. **Check existing licences.** Confirm which workflow tools you already pay for before buying anything new.
6. **Automate the top three and measure.** Record hours before and after, and reinvest the released time in revenue or customer work.

## Common questions

### Is it really worth automating a task that takes one minute?

It depends entirely on frequency. A one-minute task done 200 times a day costs more than a one-hour task done once a week, so judge by annual hours rather than by the size of each instance.

### Will automating small tasks mean reducing staff?

Usually not in growing businesses. The released hours typically absorb growth, reduce overtime or move people to customer and revenue work that was being neglected.

### How do we avoid creating dozens of fragile automations?

Keep a simple register of every automation, give each an owner, and prefer built-in features of systems you already use. Fewer, well-documented automations are better than many quick fixes.
