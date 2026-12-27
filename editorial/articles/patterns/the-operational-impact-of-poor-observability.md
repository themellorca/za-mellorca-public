---
hub: patterns
record_id: PAT-347
slug: the-operational-impact-of-poor-observability
title: The Operational Impact of Poor Observability
description: The fix takes ten minutes; finding the cause takes three hours, five people and two vendor tickets. When systems cannot explain themselves, every outage lasts longer than it should.
lead: The fix takes ten minutes; finding the cause takes three hours, five people and two vendor tickets. When systems cannot explain themselves, every outage lasts longer than it should.
category: Cloud, Infrastructure & Reliability
published_date: 2026-12-26
updated_date: 2026-12-26
eyebrow: Cloud, Infrastructure & Reliability
pattern_family: Cloud, Infrastructure & Reliability
observable_condition: Incidents involve many people and vendors for hours, and most of the time goes on finding the cause rather than fixing it.
primary_identification: Poor observability: systems are checked for up or down but do not produce connected logs, customer-journey measures, change records or traces that explain behaviour.
commercial_value_dimensions: Uptime, revenue protection, incident duration and senior staff time
sources:
  - Observability primer | https://opentelemetry.io/docs/concepts/observability-primer/
  - Google SRE monitoring ditributed system - sre golden signals | https://sre.google/sre-book/monitoring-distributed-systems/
related:
  - When nobody knows which services depend on which systems | /patterns/when-nobody-knows-which-services-depend-on-which-systems/
  - When Infrastructure Knowledge Lives With One Technical Person | /patterns/when-infrastructure-knowledge-lives-with-one-technical-person/
  - When Cloud Spend Grows but Reliability Does Not | /patterns/when-cloud-spend-grows-but-reliability-does-not/
summary: The fix takes ten minutes; finding the cause takes three hours, five people and two vendor tickets. When systems cannot explain themselves, every outage lasts longer than it should.
layout: plain
---
## Observable condition

An online pharmacy in Pretoria takes orders through its website, checks stock in its warehouse system and processes payments through a gateway. On a Monday morning, customers start reporting that checkout hangs. The website team says the site is up. The hosting provider says the servers are healthy. The payment gateway's status page shows no incident. The warehouse system vendor asks for logs nobody knows how to collect. Three hours later, a developer finds that a stock lookup is timing out because a database index was dropped during a weekend update.

The fix takes ten minutes. Finding it took three hours, five people and two vendor tickets. During that time, orders were lost, the call centre was overwhelmed and management had no reliable answer to the question "what is wrong and when will it be fixed?". This is not the first time. Most incidents in the business follow the same shape: the problem is small, but understanding it is slow.

## Realisation

The realisation is that the business can see whether its systems are up, but it cannot see what they are doing. Basic monitoring answers "is the server running?". It does not answer "why is checkout slow for customers right now?". When a request passes through several systems and providers, the time lost is not in fixing the fault but in finding it.

The [OpenTelemetry observability primer](https://opentelemetry.io/docs/concepts/observability-primer/) describes observability as the ability to understand a system from the outside, asking questions about it without knowing its inner workings, using telemetry such as logs, metrics and traces. Traces in particular record the path a single request takes through multiple services, which is exactly what was missing on that Monday morning.

**Realisation prompt:** take your last three incidents and split the time into finding the cause and fixing it. Compare the two numbers.

## Identification

This is a pattern of poor observability. The visible symptom is long, crowded incidents in which most of the time is spent on investigation, vendor finger-pointing and guesswork. The common assumption is that the systems are unreliable or that the team lacks skill. The structural cause is that systems do not produce, collect or connect the information needed to explain their behaviour, so every investigation starts from nothing.

It differs from [faults first reported by customers](/patterns/when-infrastructure-faults-are-first-reported-by-customers-not-by-monitoring/). That pattern is about detection: not knowing that something is wrong. This one is about explanation: knowing something is wrong but being unable to see why, so the time from alarm to answer stays long.

## Diagnosis

- **Up-or-down monitoring only.** Checks confirm that servers respond, but nothing measures how long customer actions take or how often they fail.
- **Logs scattered and short-lived.** Each system keeps its own logs in its own format, often overwritten within days, and nobody can search them together.
- **No request tracing.** There is no way to follow one customer order across the website, stock system and payment gateway.
- **No record of change.** Updates, configuration changes and vendor releases are not logged in one place, so recent changes are not the first suspect.
- **Vendor boundaries.** Each provider can show that its own part is healthy, and nobody owns the view across them.

## Commercial impact

The commercial value at stake is uptime and revenue protection. Every hour spent investigating is an hour of lost orders, missed bookings or idle staff. For a business that trades online or runs operations on its systems, the length of an incident matters more than the fact of it, and poor observability is what makes incidents long.

Recurring problems are not solved. Without evidence of what happened, intermittent faults are closed as "resolved itself" and return weeks later. The business pays for the same problem many times.

Senior time is consumed. Incidents pull in the most experienced engineers, managers and vendor contacts, because only they can reason about the system without data. Customer service staff take the brunt of complaints without being able to say anything useful. Over time, confidence in the platform erodes, and decisions about growth are made with less trust in the systems underneath.

## Common misidentification

The first misreading is that the business needs more alerts. Adding alerts without better data mostly adds noise, and teams learn to ignore them.

The second is to blame the vendor whose system was involved last time. Without shared evidence, vendor discussions become arguments about whose part is healthy.

The third is to buy a monitoring product and consider the problem solved. Tools help only when the business decides what to measure, sends the right data and assigns someone to use it.

## Possibility

The possibility is to measure systems from the customer's point of view and collect enough connected information to explain any slowdown quickly. Google's site reliability engineers suggest that if you can measure only four things about a user-facing system, you should measure latency, traffic, errors and saturation. Their chapter on [monitoring distributed systems](https://sre.google/sre-book/monitoring-distributed-systems/) also separates symptoms, what users experience, from causes, and argues that every alert that wakes someone should require action.

A smaller business can apply the same thinking at modest cost: measure key customer journeys, centralise logs, record every change and add tracing where requests cross systems.

## Intervention

Choose the two or three customer journeys that matter most commercially, such as checkout, booking or quote request. For each, measure how long it takes and how often it fails, and set a threshold that triggers an alert.

Send logs from every system involved in those journeys to one searchable place and keep them long enough to investigate intermittent faults. Agree a common way of tagging requests so a single order can be followed across systems.

Record every change, including vendor releases and configuration edits, in one change log that the incident team checks first. Include observability requirements in vendor contracts, so providers share the data needed to diagnose problems.

After each incident, record how long it took to find the cause and what information would have shortened it, and add that information before the next incident.

## Practical next actions

1. Measure the time spent finding the cause versus fixing it in your last three incidents.
2. Pick two critical customer journeys and track their speed and error rate.
3. Centralise logs from the systems those journeys touch into one searchable store.
4. Keep a single log of all system changes, including vendor updates.
5. Ask each key vendor what diagnostic data they can share during an incident.
6. After every incident, add one piece of information that would have shortened the investigation.

## Common questions

### Is observability only for large technology companies?

No. Any business whose revenue passes through several systems benefits from seeing how requests move through them. The scale of tooling can be modest; the principle is the same.

### What should we measure first?

Start with what customers experience: how long key actions take and how often they fail. Infrastructure measures like CPU and memory are useful for explaining problems, but customer-facing measures tell you when there is one.

### Do we need to replace our existing monitoring?

Usually not. Existing checks that a server is up remain useful. The gap is in measuring customer journeys, connecting logs and recording changes, which can be added alongside.

## Diagnostic questions

- In your last incident, how long did it take to find the cause compared with fixing it?
- Can you follow one customer order across every system it touches?
- Are logs from all your systems searchable in one place?
- Do you know how long checkout or booking takes for customers today?
- Is there one record of every change made to your systems last week?

## Bottom line

Poor observability turns small faults into long outages, because most of the time goes on finding the cause. Measuring customer journeys, connecting logs, recording change and tracing requests across systems shortens incidents, ends repeat failures and protects the revenue that runs through your systems.

## Article summary

If your incidents are long, crowded and end with a ten-minute fix, the problem is visibility, not reliability alone. Better observability protects uptime, revenue and senior time. Read more on [cloud infrastructure and software](/topics/cloud-infrastructure-and-software/), see how our [managed digital operations](/services/managed-digital-operations/) service watches the systems your business depends on, or read about [recurring outages nobody permanently fixes](/patterns/the-pattern-behind-recurring-outages-nobody-permanently-fixes/). If this sounds familiar, [start a conversation](/contact/).
