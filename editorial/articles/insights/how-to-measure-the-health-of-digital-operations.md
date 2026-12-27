---
hub: insights
record_id: INS-396
slug: how-to-measure-the-health-of-digital-operations
title: How to Measure the Health of Digital Operations
description: A short set of measures that tells you whether your systems and automations are doing their job: outcomes delivered, failures and how fast they are caught, time spent firefighting, and how safely things change.
lead: A short set of measures that tells you whether your systems and automations are doing their job: outcomes delivered, failures and how fast they are caught, time spent firefighting, and how safely things change.
category: Reporting and Decision-Making
published_date: 2026-12-27
updated_date: 2026-12-27
eyebrow: Reporting and Decision-Making
sources:
  - Google SRE - Defining slo: service level objective meaning | https://sre.google/sre-book/service-level-objectives/
  - Google SRE monitoring ditributed system - sre golden signals | https://sre.google/sre-book/monitoring-distributed-systems/
  - Google SRE - What is Toil in SRE: Understanding Its Impact | https://sre.google/sre-book/eliminating-toil/
  - DORA - DORA’s software delivery performance metrics | https://dora.dev/guides/dora-metrics/
related:
  - How to Design Leading Indicators Instead of Only Lagging Reports | /insights/how-to-design-leading-indicators-instead-of-only-lagging-reports/
  - How to Turn Operational Data Into Management Decisions | /insights/how-to-turn-operational-data-into-management-decisions/
  - Why Exception Reporting Is Often More Useful Than Another Dashboard | /insights/why-exception-reporting-is-often-more-useful-than-another-dashboard/
summary: A short set of measures that tells you whether your systems and automations are doing their job: outcomes delivered, failures and how fast they are caught, time spent firefighting, and how safely things change.
layout: plain
---
Ask a business owner whether their digital operations are healthy and the answer is usually a feeling. "Things seem fine" means nobody has complained this week. "It's a mess" means something broke recently and was painful. Neither is a measurement, and neither helps decide where to invest the next month of effort.

Measuring the health of digital operations does not require an engineering team or an observability platform. It requires choosing a few measures that describe whether the systems are doing their job, whether failures are caught quickly, how much effort goes into keeping things running, and how safely the business can change. This article sets out a practical starter set.

## Start from outcomes, not servers

The most useful health measures describe business outcomes that systems are supposed to deliver. Google's SRE guidance on [service level objectives](https://sre.google/sre-book/service-level-objectives/) recommends starting from what users care about rather than what is easy to measure, and keeping the number of measures small. For a typical small business, outcome measures might include:

- the percentage of orders that flow from the online store into the order system without manual intervention;
- the percentage of invoices issued on time;
- the percentage of new leads that reach a salesperson within an agreed time;
- the number of payroll or supplier payment runs that completed without correction.

Pick three to six of these, covering the flows that carry revenue, cash and customer commitments. They become your headline view of operational health.

## Measure failures and detection

The second group of measures looks at what goes wrong and how quickly you notice:

- **Incident count by tier.** How many failures affected critical, important and routine systems this month.
- **Time to detect.** How long between a failure starting and someone knowing about it.
- **Time to restore.** How long until the business process worked again.
- **Share of failures found by users.** How many incidents were reported by staff or customers rather than caught by an alert or check.

The last measure is especially revealing. If most problems are reported by people, your monitoring is weak, and your real time to detect is probably much longer than you think. Google's chapter on [monitoring distributed systems](https://sre.google/sre-book/monitoring-distributed-systems/) describes four signals worth watching for any service: latency, traffic, errors and saturation. In business terms, that translates to how long things take, how much work is flowing, how much of it fails, and how close you are to a limit such as a plan's run allowance or a mailbox's capacity.

## Measure the effort of keeping things running

A system can deliver good outcomes while consuming a hidden army of manual fixes. Measure that effort too. Google's SRE book calls this kind of work toil: manual, repetitive, automatable, reactive work that scales with volume and leaves no lasting improvement. Its chapter on [eliminating toil](https://sre.google/sre-book/eliminating-toil/) describes a goal of keeping such operational work below half of an engineer's time so that the rest can go into improvements.

Small businesses rarely track time this precisely, but you can estimate it. Ask the people who look after systems to note, for two weeks, how much time goes into fixing failed syncs, re-running jobs, correcting data and answering "why doesn't this work" questions. If firefighting takes most of their week, the business has no capacity to improve, and health will decline.

## Measure how safely you change

Healthy operations can change without breaking. The DORA research programme, which studies software delivery performance, uses measures including [change fail rate and failed deployment recovery time](https://dora.dev/guides/dora-metrics/): the proportion of changes that need urgent fixing, and how long recovery takes. You can adapt these simply:

- Of the changes logged this month, how many caused an incident?
- When a change caused a problem, how long did it take to undo or fix?

A business with a high change failure rate tends to become afraid of change, which slows improvement. Tracking it shows whether better testing is paying off.

## Add a few structural indicators

Some aspects of health are about resilience rather than performance. Check these quarterly rather than monthly:

- the share of critical automations with a named owner and current documentation;
- the number of integrations authorised by personal rather than business-owned accounts;
- the age of the oldest open improvement request for a critical system;
- whether backups or exports of critical data have been tested recently.

These do not change week to week, but they show whether the business is accumulating hidden risk. Our article on [why operations become fragile before they become obviously broken](/insights/why-operations-become-fragile-before-they-become-obviously-broken/) explains why they matter.

## Present it simply

Put the measures on a single page and review them monthly. A simple layout works: outcomes at the top, failures and detection next, effort and change safety below, structural indicators at the bottom. Show the trend over the last three to six months rather than just this month's number, because direction matters more than any single value. Our guide on [deciding what should be on an operations dashboard](/insights/how-to-decide-what-should-be-on-an-operations-dashboard/) has more on layout and audience.

Avoid the temptation to add measures until the page is full. Every measure should answer a question someone will act on. If nobody would change a decision based on it, remove it.

## A hypothetical example

Consider a hypothetical Bloemfontein agricultural supplier that felt its systems were "mostly fine". Two months of measuring showed that 94 percent of orders synced automatically, which looked good, but that two-thirds of the failures were spotted by customers and that the office administrator spent around a day a week correcting them. The headline outcome measure hid the cost. Adding a simple alert and fixing one mapping error moved detection from days to minutes and gave the administrator most of that day back.

Measuring health is the foundation of improving [digital operations](/services/digital-operations/). For related thinking, see our [data, reporting and visibility](/topics/data-reporting-and-visibility/) topic.

## Practical next actions

1. Choose three to six outcome measures for the flows that carry revenue, cash and customer commitments.
2. Start recording incidents by tier with time to detect, time to restore and who found them.
3. Ask system owners to log firefighting time for two weeks to estimate operational effort.
4. Track how many logged changes caused incidents and how long recovery took.
5. Add a quarterly check of ownership, documentation, account and backup indicators.
6. Put everything on one page with three to six months of trend and review it monthly.

## Common questions

### How many measures should we track?

Start with around ten across the groups described here. Fewer, well-understood measures are more useful than a long list nobody reads.

### What if we cannot measure time to detect accurately?

Estimate it from incident records and note how each failure was found. Even rough numbers show whether detection is minutes, hours or days.

### Who should own the health measures?

Someone with authority to act on them, usually the operations lead, with input from whoever runs the systems day to day.
