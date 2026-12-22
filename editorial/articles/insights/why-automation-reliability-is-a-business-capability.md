---
hub: insights
record_id: INS-225
slug: why-automation-reliability-is-a-business-capability
title: Why Automation Reliability Is a Business Capability
description: Automation reliability is usually treated as a technical detail. It is really a business capability that affects customer trust, cash flow and staff confidence. Why reliability needs targets, ownership and investment, and how to build it deliberately.
lead: Automation reliability is usually treated as a technical detail. It is really a business capability that affects customer trust, cash flow and staff confidence. Why reliability needs targets, ownership and investment, and how to build it deliberately.
category: Automation
published_date: 2026-12-21
updated_date: 2026-12-21
eyebrow: Automation
sources:
  - Google SRE - Defining slo: service level objective meaning | https://sre.google/sre-book/service-level-objectives/
  - Handle transient faults recommendation for Power Platform workloads - Power Platform | https://learn.microsoft.com/en-us/power-platform/well-architected/reliability/handle-transient-faults
  - Google SRE - Blameless Postmortem for System Resilience | https://sre.google/sre-book/postmortem-culture/
related:
  - What a Mature Business Automation Capability Looks Like | /insights/what-a-mature-business-automation-capability-looks-like/
  - How to choose the first workflow to automate | /insights/how-to-choose-the-first-workflow-to-automate/
  - How to Test a Business Automation Before It Goes Live | /insights/how-to-test-a-business-automation-before-it-goes-live/
summary: Automation reliability is usually treated as a technical detail. It is really a business capability that affects customer trust, cash flow and staff confidence. Why reliability needs targets, ownership and investment, and how to build it deliberately.
layout: plain
---
When an automation fails, the conversation usually turns technical quickly. A connection expired, an API changed, a field was renamed. The fix is made, and the business moves on until the next failure. Each incident is treated as an isolated event.

Step back, though, and a pattern appears. Some businesses have far fewer automation failures than others, recover faster when failures happen and rarely see the same failure twice. That is not luck or better software. It is a capability: a set of habits, roles and decisions that the business has built deliberately.

## Why reliability is a business matter

Automations increasingly sit inside the processes that matter most: taking orders, invoicing, collecting payment, onboarding customers, paying suppliers and staff. When they fail, the consequences are business consequences. Customers receive wrong or late communications, cash collection slows, staff spend hours on clean-up, and trust in the systems erodes. Once staff stop trusting an automation, they start checking its work by hand or keeping side spreadsheets, and much of its value disappears.

Because the consequences are commercial, the decisions about how reliable automations need to be, and how much to invest to get there, are leadership decisions.

## Decide how reliable is reliable enough

Google's Site Reliability Engineering book, in its chapter on [service level objectives](https://sre.google/sre-book/service-level-objectives/), separates three ideas: an indicator, which measures some aspect of the service; an objective, which is the target for that measure; and an agreement, which is a commitment with consequences. It advises starting from what users care about, and argues that aiming for one hundred percent reliability is unrealistic and costly. Instead, it suggests allowing an error budget, an accepted amount of unreliability that lets teams keep making changes.

For a business, that means setting different reliability targets for different automations. The receipt-posting automation might need to be correct and on time on at least ninety-nine of every hundred working days, with any failure detected within an hour. The weekly marketing report might tolerate an occasional late run. Writing these targets down makes trade-offs explicit and stops every failure from being treated as equally urgent.

## Design for failures that will happen

Some failures are certain. Networks drop, services are briefly unavailable, systems are busy. Microsoft's Power Platform guidance on [handling transient faults](https://learn.microsoft.com/en-us/power-platform/well-architected/reliability/handle-transient-faults) explains that such faults are often self-correcting, so retrying after a suitable delay is likely to succeed. It also warns against endless or overly aggressive retries, recommends logging retries because a rising number signals a deeper problem, and cautions that repeating non-idempotent steps can create duplicate records or messages. It advises planning for operations that continue to fail, for example by queuing requests to retry later or telling users the service is unavailable.

These are design standards a business can require of every builder: sensible retries, safe reruns, clear failure paths and alerts that reach a person.

## Learn from every serious failure

Reliability improves when failures are studied rather than simply fixed. Google's chapter on [postmortem culture](https://sre.google/sre-book/postmortem-culture/) recommends setting triggers for a written review in advance, keeping reviews blameless so that people describe what really happened, and focusing follow-up on actions that reduce the likelihood or impact of recurrence. It notes that an unreviewed postmortem might as well never have existed. In a smaller business, a fifteen-minute review and a tracked action list after each significant failure is enough.

## The elements of the capability

- **Targets.** Reliability objectives for each critical automation, agreed with the business owner.
- **Standards.** Design rules for retries, error handling, safe reruns and alerts.
- **Ownership.** Named business and technical owners for every critical automation.
- **Visibility.** Monitoring that shows whether automations ran and produced correct results.
- **Response.** Runbooks, severity levels and agreed response times.
- **Learning.** Reviews after significant failures, with actions tracked to completion.
- **Investment.** Time and budget for maintenance, not only for new builds.

## An illustration

Consider a hypothetical Nelspruit citrus packhouse that relied on automations to generate export documents, update customer allocations and send dispatch notices to overseas buyers. During the peak season, failures happened most weeks, each fixed by whoever was available. Management decided to treat reliability as a capability. They set targets for the five critical automations, required all builders to follow a short reliability standard, added alerts that reached a named person, wrote runbooks and held a brief review after each failure. In the following season, failures fell noticeably, the same failure rarely occurred twice, and buyers stopped querying missing dispatch notices.

## Measure the capability

Track a few measures across the estate: the number of failures in critical automations each month, the time from failure to detection, the time from detection to recovery, and the number of repeat failures. Report them to management alongside other operational measures. If they are not improving, the capability needs attention.

Our articles on [how silent automation failures damage operations](/insights/how-silent-automation-failures-damage-operations/) and [service levels for business-critical automations](/insights/what-service-levels-make-sense-for-business-critical-automations/) cover specific parts of this capability. For more on continuity, see our [resilience and key-person risk topic](/topics/resilience-and-key-person-risk/), and our [business automation service](/services/business-automation/) builds automations to these reliability standards from the start.

## Practical next actions

1. Identify your critical automations and agree a reliability target and detection time for each.
2. Write a one-page reliability standard covering retries, error handling, safe reruns and alerts.
3. Name business and technical owners for every critical automation.
4. Hold a short blameless review after each significant failure and track the actions to completion.
5. Report failures, detection time, recovery time and repeat failures to management every month.

## Common questions

### Should every automation be highly reliable?

No. Reliability costs effort, so concentrate it on automations that affect customers, cash and compliance. Lower-impact automations can tolerate occasional failures if they are noticed and fixed.

### Is reliability mainly about the automation platform we choose?

The platform matters, but most reliability comes from design standards, monitoring, ownership and learning from failures. A good platform used without those habits still fails often.

### How do we start if we have never measured reliability?

Begin by recording every failure in critical automations for a month, with when it happened, when it was noticed and when it was fixed. That simple log is enough to set first targets.
