---
hub: insights
record_id: INS-243
slug: why-real-time-data-is-not-always-necessary
title: Why Real-Time Data Is Not Always Necessary
description: Real-time data sounds like an obvious improvement, but it costs more to build, run and monitor, and many decisions do not need it. How to judge how fresh data really needs to be, and why a well-run daily or hourly update is often the better choice.
lead: Real-time data sounds like an obvious improvement, but it costs more to build, run and monitor, and many decisions do not need it. How to judge how fresh data really needs to be, and why a well-run daily or hourly update is often the better choice.
category: Data and Systems
published_date: 2026-12-21
updated_date: 2026-12-21
eyebrow: Data and Systems
sources:
  - The Government Data Quality Framework | https://www.gov.uk/government/publications/the-government-data-quality-framework/the-government-data-quality-framework
  - What is Real-Time Data Streaming? - Real-Time Data Processing Explained - AWS | https://aws.amazon.com/what-is/real-time-data-streaming/
related:
  - When Real-Time Data Becomes Operationally Important | /insights/when-real-time-data-becomes-operationally-important/
  - What a System of Record Is and Why It Matters | /insights/what-a-system-of-record-is-and-why-it-matters/
  - How Databases Support Everyday Business Operations | /insights/how-databases-support-everyday-business-operations/
summary: Real-time data sounds like an obvious improvement, but it costs more to build, run and monitor, and many decisions do not need it. How to judge how fresh data really needs to be, and why a well-run daily or hourly update is often the better choice.
layout: plain
---
When a business commissions a new dashboard or integration, one requirement appears almost every time: "it must be real-time". It sounds like common sense. Why would anyone want old data when they could have current data?

The answer is that real-time data has costs, and many decisions gain nothing from it. A sales dashboard updated every second does not help a manager who reviews it once a week. A stock report refreshed continuously does not help a buyer who places orders on Tuesdays. Paying for freshness that nobody uses is one of the more common forms of waste in business systems projects.

## What "real-time" actually involves

AWS's explanation of [real-time data streaming](https://aws.amazon.com/what-is/real-time-data-streaming/) describes it as collecting and ingesting a sequence of data from various sources and processing it as it arrives, so it can be analysed without waiting hours or days. Its examples include clickstreams, device telemetry and financial trades, cases where events arrive continuously and value depends on immediate response.

In a smaller business, real-time usually means one of three things: systems that push updates to each other the moment something changes, reports that query live systems every time they are opened, or dashboards that refresh every few seconds. Each is possible, and each adds something.

## The costs of real-time

- **Build cost.** Event-driven integrations take more design and testing than scheduled transfers.
- **Running cost.** Constant updates use more platform runs, API calls and compute, and many platforms price on usage.
- **System load.** Reports that query live systems can slow down the systems staff are using to serve customers.
- **Monitoring burden.** A continuous flow needs continuous monitoring; a nightly job needs one check.
- **Partial pictures.** Live data may include transactions still being captured, giving totals that change while people look at them.

That last point is often overlooked. The UK Government's [Data Quality Framework](https://www.gov.uk/government/publications/the-government-data-quality-framework/the-government-data-quality-framework) defines timeliness as data being up to date with a lag between collection and availability that suits its use, and notes that trade-offs between quality dimensions are common, for example that prioritising timeliness may reduce completeness. A report run after the day's invoices have been captured and checked can be more useful than a live one showing half-finished work.

## The decision-speed test

For each report, dashboard or data flow, ask one question: how quickly would someone act on a change in this data? The answer sets the required freshness.

- **Weekly decisions**, such as reviewing sales performance or planning staffing, need data updated daily at most.
- **Daily decisions**, such as prioritising collections or planning tomorrow's deliveries, need data updated overnight or early in the morning.
- **Same-day decisions**, such as reallocating stock between branches, may need hourly updates.
- **Immediate decisions**, such as confirming stock to a customer at checkout, may genuinely need real-time.

Most management reporting falls into the first two categories. Most operational integrations fall into the second and third. Genuinely immediate needs are real but fewer than people assume.

It also helps to ask what the person would actually do differently with fresher data. If the honest answer is that they would look at the same number more often but take the same action at the same weekly meeting, the extra freshness has no value. If they would change a price, move stock or call a customer sooner, it might. Write that action down next to each report, because it is the clearest justification for whatever update frequency you choose.

## Why scheduled updates are often better

A scheduled update at a sensible time has advantages beyond cost. It produces a consistent snapshot that everyone sees in the same state. It can run after data has been checked and corrected. It is easier to monitor: either it ran or it did not. And when it fails, there is usually time to fix and rerun before anyone needs the data.

## An illustration

Consider a hypothetical Gqeberha tyre wholesaler that asked for a real-time management dashboard covering sales, margins and debtors across five branches. The quote was substantial, and it required live connections to the branch systems that sometimes slowed down counter staff. A review of how managers actually used the information showed that the directors looked at it in a Monday meeting and branch managers checked it each morning. The wholesaler opted for an overnight refresh after the day's invoicing was closed, plus one real-time element: stock availability for the sales team, which genuinely affected what they could promise customers. The project cost far less, and branch systems were no longer slowed by reporting queries.

## Write freshness into requirements

When specifying a report or integration, replace "real-time" with a specific statement: "updated by 07:00 each working day with the previous day's closed transactions", or "stock levels no more than fifteen minutes old". Specific requirements lead to sensible designs and make it easy to check whether they are being met.

Our article on [batch or real-time sync](/insights/batch-or-real-time-sync-how-fast-does-each-data-flow-need-to-be/) covers the choice for each integration flow, and [why more dashboards do not automatically create better decisions](/insights/why-more-dashboards-do-not-automatically-create-better-decisions/) looks at reporting more broadly. Related reading is under our [data, reporting and visibility topic](/topics/data-reporting-and-visibility/). Our [architecture and roadmap service](/services/digital-systems-architecture-roadmap/) helps set freshness requirements before money is spent.

## Practical next actions

1. List the reports, dashboards and integrations currently specified or running as real-time.
2. For each, ask how quickly someone would act on a change in the data and set freshness to match.
3. Replace "real-time" in requirements with a specific maximum age or update time.
4. Schedule management reports to run after the day's transactions are captured and checked.
5. Reserve real-time for the few cases where an immediate decision or customer promise depends on it.

## Common questions

### Isn't fresher data always more accurate?

Not necessarily. Live data can include incomplete or uncorrected transactions. Data refreshed after the day's work is closed and checked is often more reliable for decisions.

### Will managers accept a dashboard that is not real-time?

Usually, once the update time is clear and consistent. Showing a "last updated" time on every report helps people trust what they are seeing.

### Can we move to real-time later if we need it?

Yes. Starting with scheduled updates and moving specific flows to real-time when a clear need appears is usually cheaper than building everything live from the start.
