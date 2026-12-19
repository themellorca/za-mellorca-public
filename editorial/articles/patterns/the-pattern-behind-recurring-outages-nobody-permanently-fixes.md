---
hub: patterns
record_id: PAT-338
slug: the-pattern-behind-recurring-outages-nobody-permanently-fixes
title: The Pattern Behind Recurring Outages Nobody Permanently Fixes
description: The same server freezes, the same link drops, the same integration stops, and each time someone restarts it and moves on. Why recurring outages never get a permanent fix.
lead: The same server freezes, the same link drops, the same integration stops, and each time someone restarts it and moves on. Why recurring outages never get a permanent fix.
category: Cloud, Infrastructure & Reliability
published_date: 2026-12-18
updated_date: 2026-12-18
eyebrow: Cloud, Infrastructure & Reliability
pattern_family: Cloud, Infrastructure & Reliability
observable_condition: The same technical fault recurs every few weeks, someone restarts a service or reconnects a link, and nobody records why it happened or what would stop it returning.
primary_identification: Restore-only operations: the business responds to incidents but has no problem management, so nobody owns or has time for root-cause investigation of repeat faults.
commercial_value_dimensions: Trading continuity, staff productivity, data integrity, support cost and customer experience
sources:
  - What is the aim of problem management? - Jira Service Management Cloud - Atlassian Support | https://support.atlassian.com/jira-service-management-cloud/docs/what-is-the-aim-of-problem-management/
  - Google SRE - Blameless Postmortem for System Resilience | https://sre.google/sre-book/postmortem-culture/
related:
  - When your website is up but the business process behind it is down | /patterns/when-your-website-is-up-but-the-business-process-behind-it-is-down/
  - When Cloud Spend Grows but Reliability Does Not | /patterns/when-cloud-spend-grows-but-reliability-does-not/
  - When nobody knows which services depend on which systems | /patterns/when-nobody-knows-which-services-depend-on-which-systems/
summary: The same server freezes, the same link drops, the same integration stops, and each time someone restarts it and moves on. Why recurring outages never get a permanent fix.
layout: plain
---
## Observable condition

Every few weeks, the point-of-sale system at one branch stops syncing with head office. Someone in IT, or the owner's nephew who looks after the computers, restarts a service and it works again. The same happens with the file server that slows to a crawl on month-end, the VPN that drops when load-shedding switches the router to backup, and the online store integration that stops sending orders until someone reconnects it.

Each incident is handled. Service is restored, usually within an hour. Nobody records what happened, why, or what would stop it recurring. The next time, the same steps are repeated, often by a different person who has to rediscover the fix.

An illustrative example: a retail group in KwaZulu-Natal with six stores. Its support provider logs and closes tickets for "sync failure" several times a month. Each ticket is resolved by restarting the sync service. Over a year, the same symptom accounts for dozens of tickets and many hours of lost trading data, but no investigation into the cause was ever requested.

## Realisation

The realisation is that restoring service and fixing the problem are two different activities. The first is urgent and gets done. The second is important but never urgent, so it gets deferred until the next outage, when it is again less urgent than restoring service.

IT service management makes this distinction explicit. Atlassian's guidance on [the aim of problem management](https://support.atlassian.com/jira-service-management-cloud/docs/what-is-the-aim-of-problem-management/) explains that incident management restores service quickly, while problem management investigates why incidents happen and how to stop them recurring, especially for severe or repeated incidents. Google's site reliability engineering guidance on [postmortem culture](https://sre.google/sre-book/postmortem-culture/) describes writing up incidents, their impact, root causes and follow-up actions, without blame, so that the same failure does not return.

**Realisation prompt:** which technical problem in your business has been "fixed" more than three times this year?

## Identification

This is a restore-only pattern. The visible symptom is the same outage recurring. The common assumption is that technology is just unreliable and occasional restarts are normal. The structural cause is that the business has an incident response but no problem management: nobody is asked or given time to find and remove the underlying cause.

Related patterns: [when infrastructure faults are first reported by customers, not by monitoring](/patterns/when-infrastructure-faults-are-first-reported-by-customers-not-by-monitoring/), [the hidden commercial cost of fragile infrastructure](/patterns/the-hidden-commercial-cost-of-fragile-infrastructure/) and [why technical debt eventually becomes commercial debt](/patterns/why-technical-debt-eventually-becomes-commercial-debt/). This article focuses on why recurring faults stay unresolved.

## Diagnosis

- **Incidents are not recorded consistently.** Restarts happen informally, so nobody can see how often the same fault occurs.
- **Repeat incidents are not linked.** Even when tickets exist, they are not grouped as one recurring problem.
- **Support contracts reward closure.** Providers are measured on how quickly tickets are closed, not on whether problems recur.
- **No time is budgeted for root-cause work.** Investigation is nobody's job and competes with daily support.
- **The workaround becomes the procedure.** Staff learn "just restart it" and stop reporting the fault at all.
- **Environmental causes are ignored.** Power interruptions, ageing hardware and connectivity changes are treated as background rather than investigated.

## Commercial impact

The commercial value at stake is lost trading time, staff productivity, data integrity, support cost and customer experience.

Each outage stops or slows work. Tills that cannot sync, orders that do not arrive and files that cannot be opened mean staff wait, customers wait and sales are lost. A one-hour fault that happens twice a month costs twenty-four hours of disruption a year, before counting the knock-on effects.

Recurring faults also damage data. Sync failures cause gaps or duplicates that someone must reconcile later. Support costs accumulate: paying for the same fix many times usually costs more than paying once for a permanent solution. And because staff stop reporting familiar faults, management underestimates how often they happen.

## Common misidentification

The usual response is to replace the most visible piece of hardware or to change support providers. Without investigation, the new hardware or provider may inherit the same cause, such as a power issue, a configuration error or an unreliable integration. Another response is to accept the fault as normal and train more people to restart things, which spreads the workaround but deepens the dependency on it.

## Possibility

In a better state, every incident is logged, however small. Repeat incidents are grouped and treated as problems, with an owner responsible for finding the cause. Significant or recurring incidents get a short, blameless review that records what happened, why and what will prevent it, and those actions are tracked to completion. The support agreement includes time for problem investigation and reports on repeat incidents, not just closure times. Over time, the list of known recurring faults shrinks.

## Intervention

Start by listing the faults that have recurred in the past six months, with a rough count and impact for each. Choose the most disruptive one for a proper root-cause investigation.

## Practical next actions

1. **Log every incident.** Even quick restarts should be recorded with date, symptom, impact and fix.
2. **Group repeats into problems.** Review incidents monthly and link those with the same symptom.
3. **Assign a problem owner.** Give each recurring problem one person or provider responsible for finding the cause.
4. **Run short blameless reviews.** For significant or repeat incidents, record cause and preventive actions, and track them.
5. **Change what support measures.** Ask providers to report repeat incidents and progress on root causes, not only ticket closure.
6. **Investigate environmental causes.** Check power protection, backup connectivity and hardware age against incident timing.

## Diagnostic questions

- Which faults have been fixed by a restart more than three times this year?
- Who is responsible for finding out why a fault keeps recurring?
- Does your support agreement include problem investigation, or only incident response?
- Do outages correlate with power interruptions or peak trading periods?
- How much did the most common recurring fault cost in lost time last year?

## Article summary

Recurring outages persist when a business restores service each time but never investigates why the fault returns. The fix is not heroics but a simple habit: log incidents, group repeats, assign an owner and record preventive actions. That turns repeated disruption and support cost into a shrinking list of known problems. If this condition is familiar in your business, [explore our solutions](/solutions/) or [start a conversation](/contact/) so we can examine which outages keep coming back in your business and how Mellorca may be able to help.
