---
hub: insights
record_id: INS-413
slug: how-to-design-for-reliability-without-overengineering
title: How to Design for Reliability Without Overengineering
description: More reliability always costs more, and past a point customers cannot tell the difference. How to set a target per business flow, spend on the failures that are likely and expensive, and accept the rest.
lead: More reliability always costs more, and past a point customers cannot tell the difference. How to set a target per business flow, spend on the failures that are likely and expensive, and accept the rest.
category: Data and Systems
published_date: 2026-12-29
updated_date: 2026-12-29
eyebrow: Data and Systems
sources:
  - Google SRE - Embracing risk and reliability engineering book | https://sre.google/sre-book/embracing-risk/
  - Architecture Strategies for Designing for Redundancy - Microsoft Azure Well-Architected Framework | https://learn.microsoft.com/en-us/azure/well-architected/reliability/redundancy
  - Architecture strategies for performing failure mode analysis - Microsoft Azure Well-Architected Framework | https://learn.microsoft.com/en-us/azure/well-architected/reliability/failure-mode-analysis
related:
  - Why Real-Time Data Is Not Always Necessary | /insights/why-real-time-data-is-not-always-necessary/
  - What a Trusted Operational Data Foundation Looks Like | /insights/what-a-trusted-operational-data-foundation-looks-like/
  - What Redundancy Makes Sense for a Small or Mid-Sized Business? | /insights/what-redundancy-makes-sense-for-a-small-or-mid-sized-business/
summary: More reliability always costs more, and past a point customers cannot tell the difference. How to set a target per business flow, spend on the failures that are likely and expensive, and accept the rest.
layout: plain
---
There are two ways to get reliability wrong. The first is familiar: systems that fail often, with no backup, no monitoring and no plan. The second is less discussed but just as costly: spending money and complexity on reliability the business does not need. Duplicate platforms, elaborate failover arrangements and premium support tiers for systems that could be down for a day without anyone minding.

Designing for reliability without overengineering means deciding how reliable each part of the business actually needs to be, and spending accordingly.

## Reliability has a steep cost curve

Google's SRE book makes the economics plain in its chapter on [embracing risk](https://sre.google/sre-book/embracing-risk/). It notes that cost does not rise in a straight line with reliability; each additional increment can cost far more than the last. The costs come from redundant equipment and services, and from the opportunity cost of people working on reliability instead of improvements. It also argues that past a certain point, extra reliability is not noticed by users, whose experience is dominated by less reliable parts such as their own devices and connections.

For a small business, the equivalent is easy to see. Moving from "the order system is down a few hours a year" to "it is never down" might mean a second platform, a second internet connection, standby power, on-call staff and duplicate integrations. Most businesses do not need that for most systems.

## Set a target per business flow

Instead of asking "how reliable should our systems be?", ask the question per business flow: taking orders, collecting payments, paying staff, serving customers, producing reports. For each, decide how long it can be unavailable, and how much data you can afford to lose or re-enter, before real harm follows.

- Card payments at a busy shop till may tolerate minutes, not hours.
- Online order intake may tolerate an hour if orders are queued and processed later.
- A weekly management report may tolerate a day or two.
- Payroll may tolerate days for most of the month and almost nothing in the two days before a pay run.

These targets drive everything else. The Azure Well-Architected guidance on [designing for redundancy](https://learn.microsoft.com/en-us/azure/well-architected/reliability/redundancy) makes the same point: add redundancy at different levels especially for critical flows, recognise that different flows have different reliability requirements, and accept that more redundancy means more cost that should be regularly reviewed.

## Spend on failures that are likely and expensive

With targets set, list the realistic ways each critical flow could fail. Microsoft's guidance on [failure mode analysis](https://learn.microsoft.com/en-us/azure/well-architected/reliability/failure-mode-analysis) recommends considering the likelihood of each failure type and notes that designing elaborate mitigation for very unlikely failures is not a good use of resources. For a small business the likely failures are usually mundane:

- an integration stops because a password, token or API version changed;
- a staff member makes a configuration mistake;
- local power or internet goes down;
- a cloud vendor has a regional or partial outage;
- the one person who knows how something works is unavailable.

Rank these by likelihood and cost, and address the top few. Very often the most valuable reliability investments are cheap: better monitoring, business-owned service accounts, documented manual fallbacks, a backup person trained on critical systems, and a second internet connection for the office. Our article on [avoiding a fragile automation stack](/insights/how-to-avoid-creating-a-fragile-automation-stack/) covers several of these.

## Prefer degraded service to complex failover

For many flows, the right answer is not to prevent failure but to fail gracefully. If the online store cannot reach the stock system, can it keep taking orders and reconcile later? If the CRM is down, can sales capture leads on a simple form that is imported afterwards? If the card machine fails, is there a tested alternative payment option?

Designing a degraded mode is usually far cheaper than designing a system that never fails, and it covers a wider range of causes. Write down each critical flow's fallback, make sure the tools for it exist, and rehearse it occasionally.

## Use what managed platforms already provide

Cloud platforms build in a great deal of redundancy that a small business could never afford to build itself. The Azure redundancy guidance recommends preferring managed and software-as-a-service options because they implement redundancy without the customer having to design and maintain it. The trade-off is that you depend on the vendor's reliability and must understand their service commitments. That is usually a good trade for a small business, as long as you know where your own responsibilities begin.

## Signs you are overengineering

- Reliability spend is the same for every system regardless of business impact.
- You pay for redundancy that has never been tested and nobody knows how to switch to.
- Failover arrangements are so complex that they are more likely to fail than the primary.
- Monitoring produces so many alerts that people ignore them.
- Improvements are delayed because every change must be made in several duplicate places.

## A hypothetical example

Consider a hypothetical Nelspruit tourism operator that was quoted for a second booking platform to run in parallel as a backup. After setting targets per flow, it found that bookings could tolerate a few hours of downtime if enquiries were captured another way. Instead of a second platform, it set up an enquiry form on a separate service, a second internet connection and an alert on booking sync failures. The cost was a small fraction of the quote and covered more of the failures that actually happened.

Right-sized reliability is a core design principle in [digital infrastructure](/services/digital-infrastructure/) work. For related thinking, see our [resilience and key-person risk](/topics/resilience-and-key-person-risk/) topic and our piece on [why automation reliability is a business capability](/insights/why-automation-reliability-is-a-business-capability/).

## Practical next actions

1. List your main business flows and set a tolerable downtime and data-loss target for each.
2. For each critical flow, list the realistic failure modes and rank them by likelihood and cost.
3. Address the top few with the cheapest effective measures, such as monitoring, service accounts and fallbacks.
4. Design and document a degraded mode for each critical flow, and rehearse it occasionally.
5. Check what redundancy your cloud platforms already provide and where your responsibilities start.
6. Review reliability spend annually against the targets and remove protection that no longer earns its cost.

## Common questions

### How reliable should a small business's systems be?

It depends on the flow. Set targets per business process based on the harm caused by downtime, rather than a single figure for everything.

### Is cloud software reliable enough on its own?

Major cloud platforms are generally very reliable at the infrastructure level. Most small-business failures come from integrations, configuration, connectivity and people, which the business must manage itself.

### What is a degraded mode?

It is a planned way of keeping a business flow working at reduced capability when a component fails, such as capturing orders on a simple form and processing them later.
