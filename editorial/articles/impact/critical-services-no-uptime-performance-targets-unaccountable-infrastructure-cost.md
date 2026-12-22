---
hub: impact
record_id: CPS-247
slug: critical-services-no-uptime-performance-targets-unaccountable-infrastructure-cost
title: No Uptime or Speed Targets for Critical Systems: Infrastructure Nobody Can Hold to Account
description: If nobody has defined how available and how fast a business-critical system must be, slowdowns and outages cannot be challenged, reliability spending is guesswork, and supplier conversations become arguments about blame.
lead: If nobody has defined how available and how fast a business-critical system must be, slowdowns and outages cannot be challenged, reliability spending is guesswork, and supplier conversations become arguments about blame.
category: Business Continuity
published_date: 2026-12-22
updated_date: 2026-12-22
eyebrow: Business Continuity
commercial_domain: Business Continuity
primary_pain: Business-critical services run on infrastructure with no agreed, measured targets for availability or response time, so nobody can be held responsible when they fall short
primary_cost_mechanism: Recurring lost orders and productivity from unresolved slowdowns and outages, reliability spending driven by the last incident rather than need, management time lost to supplier blame disputes, and weak negotiating positions at contract renewal
sources:
  - Google SRE - Defining slo: service level objective meaning | https://sre.google/sre-book/service-level-objectives/
  - Architecture strategies for defining reliability targets - Microsoft Azure Well-Architected Framework | https://learn.microsoft.com/en-us/azure/well-architected/reliability/metrics
related:
  - The Outage Nobody Rehearsed: The Cost of Improvising When Systems Go Down | /impact/never-practising-technology-outage-operations-confusion-prolonged-interruption-cost/
  - Backups nobody has tested: The cost when recovery fails | /impact/backups-never-tested-restore-financial-cost/
  - How long until we are back? The cost of not knowing your recovery time | /impact/not-knowing-recovery-time-after-major-outage-unplanned-downtime-cost/
summary: If nobody has defined how available and how fast a business-critical system must be, slowdowns and outages cannot be challenged, reliability spending is guesswork, and supplier conversations become arguments about blame.
layout: plain
---
## "It's usually fine"

A wholesale distributor in Johannesburg takes most of its orders through a web portal used by about 300 retail customers. Over a few months the portal becomes noticeably slower in the mornings, and twice it is unavailable for an hour during the end-of-month ordering rush. The operations director raises it with the hosting provider and the developer who maintains the portal. The hosting provider points out that its servers were up the whole time. The developer says the code has not changed. Both are telling the truth. Neither has broken any promise, because nobody ever wrote down what "working properly" means for the portal: how fast it should respond, how much downtime is acceptable, when it matters most, and who is responsible for each part.

Without that definition, the business cannot hold anyone to account, cannot tell whether things are getting better or worse, and cannot decide whether to spend more on reliability or less.

## The missing numbers

Many businesses run critical services on infrastructure whose expected performance has never been stated. Typical gaps include:

- No agreed target for availability, so any outage is either "unacceptable" or "one of those things" depending on who is asked.
- No target for response times, so gradual slowdowns go unchallenged until users complain.
- No distinction between peak and quiet periods, even though an hour of downtime at month-end can cost many times more than an hour on a Sunday night.
- No measurement, so even if a target existed, nobody could show whether it was met.
- Supplier agreements that cover only one component, such as server uptime, while the business experiences the service as a whole.

## The language that makes infrastructure accountable

Reliability engineers use three related terms, set out clearly in Google's site reliability engineering chapter on [service level objectives](https://sre.google/sre-book/service-level-objectives/). A service level indicator is a carefully defined measurement of some aspect of service, such as the proportion of requests that succeed or how long they take. A service level objective is the target for that measurement. A service level agreement is a commitment to a customer with consequences if the objectives are missed. The chapter advises setting objectives according to what users need rather than what is easy to measure, using percentiles rather than averages so that the slowest experiences are not hidden, and avoiding a demand for perfection.

Microsoft's Well-Architected guidance on [defining reliability targets](https://learn.microsoft.com/en-us/azure/well-architected/reliability/metrics) makes the business link explicit. It recommends deriving targets in workshops with business stakeholders, weighing the revenue impact of downtime against the cost of designing and running for higher reliability. It also translates percentages into time: 99% availability allows about 7.2 hours of downtime a month, 99.9% about 43 minutes, and 99.99% about 4 minutes. And it warns that a provider's service level agreement does not guarantee an offering as a whole; it covers specific, narrowly defined conditions, so it cannot simply be adopted as the business's own target.

## How missing requirements become cost

The figures below are illustrative.

### Problems nobody is obliged to fix

When the distributor's portal was down for two hours at month-end, orders worth perhaps R600,000 were delayed, and some customers placed them with a competitor instead. If 10% of that value was lost at a 20% margin, the cost was R12,000 in a single month, repeated each time the problem recurs. Because no party had a target to meet, nobody was obliged to investigate the root cause.

### Spending without a benchmark

Without targets, reliability spending is driven by the last incident. After a bad outage, the business may buy a premium hosting package or an extra server; after a quiet year, it may cut back. Neither decision is tested against what the business actually needs. The result can be paying for 99.99% when 99.5% would do, or the reverse.

### Disputes instead of improvement

Every incident turns into a discussion about whose fault it was. Management time goes into arbitrating between suppliers rather than improving the service. The related problem of not knowing what an hour of downtime costs is covered in [not knowing the hourly cost of downtime](/impact/not-knowing-hourly-cost-of-downtime/).

### Weak position at renewal

When contracts come up for renewal, a business with no performance history has no evidence for negotiating credits, better terms or a change of provider. A business with measured objectives can show exactly where a supplier fell short. Supplier dependence is examined further in [critical suppliers with unproven continuity arrangements](/impact/critical-suppliers-unproven-continuity-arrangements-supplier-downtime-becomes-your-downtime-cost/).

## Why requirements are never written

Defining targets feels technical, so business owners leave it to IT. IT teams and suppliers feel they cannot set targets without business input, so they leave it alone. Writing a target also creates accountability that nobody is eager to accept. And while systems work most of the time, the absence of a definition is invisible.

## What accountable infrastructure looks like

For each business-critical service, a short statement answers five questions:

1. What does the service do for the business, and when is it most important?
2. What availability is needed, expressed as allowable downtime per month, with stricter targets for peak periods if needed?
3. How fast should key actions be, measured at a percentile such as 95% of requests?
4. How will each of these be measured, from the user's point of view?
5. Which supplier or team is responsible for each component, and what happens when a target is missed?

These targets then drive everything else: the design, the monitoring, the supplier agreements and the budget. Results are reviewed monthly, and the targets themselves are revisited when the business changes. Setting and supporting such targets is part of our [digital infrastructure](/services/digital-infrastructure/) work, and the wider context is gathered under [resilience and key-person risk](/topics/resilience-and-key-person-risk/).

## The commercial trigger point

Natural moments to set requirements include a hosting or support contract renewal, a recurring performance complaint, the launch of a new customer-facing service, or a key customer asking what uptime you can commit to. If you cannot answer that last question with a number you can measure, you are not ready to promise it.

## Practical next actions

1. **List your critical services.** Identify the systems whose failure would stop sales, service or operations.
2. **Estimate the cost of an hour.** For each, estimate what an hour of downtime costs at peak and at a quiet time.
3. **Set targets with business owners.** Agree acceptable downtime per month and response times for key actions, based on that cost.
4. **Start measuring.** Put in place checks that measure availability and response time as users experience them.
5. **Map responsibility.** Record which supplier or team is responsible for each component, and compare their agreements with your targets.
6. **Review monthly.** Report results against targets and use them in supplier reviews and renewals.

## Common questions

### Isn't the hosting provider's uptime guarantee enough?

Usually not. A provider's agreement covers its own component under specific conditions, while your users depend on the whole chain, including applications, integrations and internet connections.

### Should we aim for 100% availability?

No. Each additional level of reliability costs more, and perfection is not achievable. Set the target where the cost of extra reliability is justified by the cost of downtime it avoids.

### How precise do our first targets need to be?

Reasonable estimates are enough to start. Measure for a few months, compare results with business impact, and adjust the targets as you learn.
