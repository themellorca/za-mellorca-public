---
hub: insights
record_id: INS-244
slug: when-real-time-data-becomes-operationally-important
title: When Real-Time Data Becomes Operationally Important
description: Most business data can be a few hours old without harm, but some cannot. The situations where delays in data cause oversold stock, missed fraud, wasted trips or broken customer promises, and how to introduce real-time data only where it pays.
lead: Most business data can be a few hours old without harm, but some cannot. The situations where delays in data cause oversold stock, missed fraud, wasted trips or broken customer promises, and how to introduce real-time data only where it pays.
category: Data and Systems
published_date: 2026-12-21
updated_date: 2026-12-21
eyebrow: Data and Systems
sources:
  - What is Real-Time Data Streaming? - Real-Time Data Processing Explained - AWS | https://aws.amazon.com/what-is/real-time-data-streaming/
  - The Government Data Quality Framework | https://www.gov.uk/government/publications/the-government-data-quality-framework/the-government-data-quality-framework
  - Google SRE monitoring ditributed system - sre golden signals | https://sre.google/sre-book/monitoring-distributed-systems/
related:
  - Why Real-Time Data Is Not Always Necessary | /insights/why-real-time-data-is-not-always-necessary/
  - What a System of Record Is and Why It Matters | /insights/what-a-system-of-record-is-and-why-it-matters/
  - How Databases Support Everyday Business Operations | /insights/how-databases-support-everyday-business-operations/
summary: Most business data can be a few hours old without harm, but some cannot. The situations where delays in data cause oversold stock, missed fraud, wasted trips or broken customer promises, and how to introduce real-time data only where it pays.
layout: plain
---
For most reporting and many integrations, a daily or hourly update is perfectly adequate. But every business has a few places where data that is even half an hour old causes real damage: a product sold online that was sold in the shop ten minutes earlier, a technician sent to a job that was cancelled while they were driving, a payment released to a supplier whose bank details were changed that morning.

These are the places where real-time data stops being a luxury and becomes an operational necessity. The skill is in finding them precisely and serving them without making everything real-time.

## What makes data time-critical

The UK Government's [Data Quality Framework](https://www.gov.uk/government/publications/the-government-data-quality-framework/the-government-data-quality-framework) defines timeliness as data being up to date, with a lag between collection and availability that suits its use. The key phrase is "suits its use". Data becomes time-critical when the decision or action it supports happens quickly and the cost of acting on stale information is high.

A practical test has three parts:

- **Decision window.** Does someone, or something, act on this data within minutes?
- **Rate of change.** Does the underlying fact change often enough that it could be different within that window?
- **Cost of being wrong.** Does acting on the old value cause financial loss, customer harm or safety risk?

Only when all three are true is real-time worth its cost.

## Situations where it usually matters

### Shared stock across channels

When the same stock is sold through a shop, a website and sales representatives, availability can change several times an hour. Delays lead to overselling, cancelled orders and disappointed customers.

### Customer-facing promises

Delivery times, booking slots and order statuses shown to customers must reflect reality. A customer told an order has shipped when it has not will call, and trust erodes.

### Field and dispatch work

Technicians, drivers and installers act on job information while moving. Cancellations, address changes and urgent additions need to reach them immediately.

### Payments and fraud controls

Changes to supplier bank details, unusual payment instructions and failed collections need to be visible before money moves, not after.

### Safety and compliance

Equipment faults, cold-chain temperature breaches and access to restricted areas often need immediate response.

## How real-time works in practice

AWS's explanation of [real-time data streaming](https://aws.amazon.com/what-is/real-time-data-streaming/) describes processing data as it arrives, with uses including real-time analytics and capturing database changes as they happen for use by other systems. In a smaller business, the same idea usually takes simpler forms: a webhook from the online shop to the stock system on every sale, an event from the job system to the technician app on every change, or an alert from the banking platform when supplier details are edited. Most modern business platforms offer these mechanisms without specialist infrastructure.

Before switching anything on, check the limits of the systems involved. Some platforms cap how many updates they will accept per minute, charge for each event or API call, or queue events during busy periods. A flow that works in testing can fall behind on the last Friday of the month when volumes peak, which is exactly when stale data does the most damage. Test with realistic volumes, including a peak day.

## Introduce it in stages

1. **Identify the specific data and decision.** Not "inventory", but "available quantity for products sold on both the website and in store".
2. **Measure the current delay and its cost.** How many oversells, wasted trips or wrong promises happened last quarter?
3. **Make that one flow real-time,** leaving the rest on its existing schedule.
4. **Keep a scheduled reconciliation** as a safety net, for example a nightly full stock comparison, because event-driven updates can occasionally be missed.
5. **Monitor the flow** for delays and failures, and check whether the operational problem has actually reduced.

## Monitor real-time flows differently

A scheduled job either ran or did not. A real-time flow can degrade quietly, with updates arriving later and later, or some events being dropped. Google's Site Reliability Engineering book, in its chapter on [monitoring distributed systems](https://sre.google/sre-book/monitoring-distributed-systems/), names latency and errors among the four golden signals and recommends alerting on symptoms that users experience. For a real-time business flow, the symptom is the age of the most recent update and the number of failed events. Alert when either moves outside its normal range.

## An illustration

Consider a hypothetical Cape Town outdoor equipment retailer with two stores and an online shop, all drawing on the same stock. Stock levels were synchronised to the website every four hours. In busy periods, around one online order in thirty was for an item already sold in store, leading to cancellations and refunds. The retailer made stock updates real-time for items held in low quantities, kept the four-hourly sync for everything else, and added a nightly full reconciliation. Cancellations for stock reasons fell to a handful a month, and the cost was a fraction of making all data real-time.

Our article on [batch or real-time sync](/insights/batch-or-real-time-sync-how-fast-does-each-data-flow-need-to-be/) sets out the per-flow choice, and [what should trigger an operational alert](/insights/what-should-trigger-an-operational-alert/) covers alert design. Related reading is under our [integration and disconnected systems topic](/topics/integration-and-disconnected-systems/), and our [systems implementation and integration service](/services/systems-implementation-integration/) builds targeted real-time flows where they are justified.

## Practical next actions

1. List the operational problems caused by out-of-date information over the last quarter.
2. Apply the decision window, rate of change and cost of error test to each one.
3. Make only the qualifying flows real-time, defined as narrowly as possible.
4. Keep a scheduled reconciliation alongside each real-time flow as a safety net.
5. Monitor the age of the latest update and failed events for each real-time flow, and confirm the problem has reduced.

## Common questions

### Is real-time data expensive for a small business?

It can be modest if limited to a few flows using the webhooks and events that modern platforms already provide. It becomes expensive when applied to everything by default.

### What happens if a real-time update is missed?

Without a safety net, the systems drift apart until someone notices. A scheduled reconciliation catches and corrects missed updates, which is why it should accompany every real-time flow.

### How do we know if a real-time flow is working?

Track the time since the last update and the number of failed events. If updates stop arriving during business hours or failures rise, the flow needs attention.
