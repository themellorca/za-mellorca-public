---
hub: discovery
record_id: DISC-188
slug: support-managers-cannot-tell-a-demand-spike-from-a-growing-backlog
title: Support managers cannot tell a demand spike from a growing backlog
description: A rising open-case count can mean a passing surge or a backlog that keeps compounding. How to separate the two before deciding on overtime, hiring or upstream fixes.
lead: A rising open-case count can mean a passing surge or a backlog that keeps compounding. How to separate the two before deciding on overtime, hiring or upstream fixes.
category: Customer Service & Support Operations
published_date: 2026-12-20
updated_date: 2026-12-20
eyebrow: Customer Service & Support Operations
problem_domain: Customer Service & Support Operations
problem_owner: Customer service or support manager
budget_owner: Operations director or customer experience director
sources:
  - Setting up service project reports - Jira Service Management Data Center 11.1 - Atlassian Documentation | https://confluence.atlassian.com/servicemanagementserver111/setting-up-service-project-reports-1652922590.html
  - Understanding how omnichannel routing uses queues to route work to agents | https://support.zendesk.com/hc/en-us/articles/6712096584090-Understanding-omnichannel-routing-queues
related:
  - Support cannot tell which product changes are creating new tickets | /discovery/support-cannot-tell-which-product-changes-create-new-ticket-demand/
  - Customer updates are written by hand for every open case | /discovery/customer-case-updates-written-by-hand-for-every-open-case/
  - Support agents keep troubleshooting notes outside the knowledge base | /discovery/support-agents-keep-troubleshooting-notes-outside-the-knowledge-base/
summary: A rising open-case count can mean a passing surge or a backlog that keeps compounding. How to separate the two before deciding on overtime, hiring or upstream fixes.
layout: plain
---
On Monday the open-case count on the support dashboard reads 212. Last Monday it was 160. The operations director asks the obvious question: do we need more people? The support manager cannot answer with confidence. The number could mean that more customers contacted support last week, perhaps because of a billing run or a product update. It could mean that the team closed fewer cases than usual because two agents were on leave. Or it could mean that a slow build-up of old, stuck cases has finally become visible. Each answer calls for a different response, and the dashboard does not say which one applies.

## The problem in plain language

An open-case total mixes together two very different things. A demand spike is a short-term rise in new contacts, usually with an identifiable cause, that the team can absorb if it has some slack. A backlog is work that has been arriving faster than it is resolved for long enough that old cases accumulate. Spikes pass; backlogs compound. A support manager who sees only the total cannot tell them apart, so decisions about overtime, hiring, outsourcing and fixing root causes are made on instinct.

## What the support manager is actually trying to solve

Managers look for answers like whether to hire, whether service levels are slipping for a temporary reason, and how to explain a rising queue to leadership. Behind those questions is a measurement gap: they need to see incoming volume, resolved volume and the age of what remains as separate lines, over enough weeks to tell a blip from a trend.

## What the service management tools already measure

The mechanism is not new. Atlassian's documentation on [setting up service project reports](https://confluence.atlassian.com/servicemanagementserver111/setting-up-service-project-reports-1652922590.html) says the most common way to measure a service team's health is to compare how many requests come in with how many the team resolves, and that the created versus resolved report is included by default because it is the quickest health check. The same page notes that this view helps answer whether a spike in volume is a one-time event or a trend, and whether more staff are needed. It sits beside a workload report showing requests assigned to each agent and a report tracking progress against service level goals.

Queue ordering matters as well. Zendesk's explanation of [how routing queues order work](https://support.zendesk.com/hc/en-us/articles/6712096584090-Understanding-omnichannel-routing-queues) describes ordering tickets by priority and then by when they became eligible for routing, or alternatively by time to service level breach, in which case tickets with service targets go ahead of those without. That is useful for working through a queue, but it also shows how a backlog can hide: if new, high-priority work always goes first, older low-priority cases can sit untouched for weeks while the team appears busy and productive.

So the data usually exists. What is missing is the habit of reading it as two separate questions rather than one total.

## Why this becomes urgent

The trigger is normally a service level breach or a complaint from a key customer, followed by a request from leadership for a staffing decision. In South African businesses this often coincides with predictable seasonal peaks: month-end billing, year-end shutdowns, the January return to work, or a price change announced in a single email to every customer. A manager who cannot separate the seasonal spike from the underlying trend risks either hiring permanently for a temporary peak or treating a real capacity shortfall as a bad week.

## The economic consequence

Mistaking a spike for a backlog leads to unnecessary hiring or contractor cost, and to agents sitting under-used once the spike passes. Mistaking a backlog for a spike is usually worse: old cases age, customers escalate, service credits may become payable, and the eventual clean-up needs overtime or outside help. Both errors consume management time in meetings arguing about a number nobody can explain. And because the root cause of a spike is often outside support, such as a confusing invoice or a faulty release, failing to identify it means paying for the same spike again next month.

## The root cause

Several causes usually combine. Dashboards show the open total because it is the easiest number to display. Cases are not tagged with a contact reason consistently enough to see what drove a spike. Resolution is not defined the same way by everyone, so resolved counts are unreliable; some agents mark cases solved when they reply, others when the customer confirms. And nobody tracks the age profile of open cases, which is the clearest sign of a backlog.

## A practical intervention

Build a weekly view with four lines: cases created, cases resolved, open cases older than your service target, and median age of open cases. Read them together. A spike shows created rising sharply while the aged line stays flat. A backlog shows the aged line and median age climbing week after week, even when created volume is normal.

Fix the definitions behind the lines. Agree when a case counts as resolved, and make that the only way to close it. Require a contact reason from a short list on every case, so that when created volume rises you can see what drove it within a day.

Set a response for each pattern. For spikes, identify the cause, send proactive communication to affected customers, and use temporary measures such as prepared responses or borrowed staff. For backlogs, ring-fence time each week for the oldest cases, review whether some can be closed with the customer's agreement, and only then examine whether capacity is the real constraint.

Take spike causes upstream. If a billing run creates a wave of questions every month, the fix belongs with finance, not with support staffing. The pattern is explored in [why support volume grows faster than the customer base](/patterns/why-support-volume-grows-faster-than-the-customer-base/) and in [the cost of complaints that are recorded but never analysed](/impact/complaints-recorded-not-analysed-recurring-causes-repeat-failure-cost/).

Before deciding to hire, read [why more headcount does not always create more capacity](/patterns/why-more-headcount-does-not-always-create-more-capacity/) and [the cost of not knowing your team's workload capacity](/impact/team-workload-capacity-unknown-unnecessary-hiring-missed-delivery-cost/).

## Diagnostic questions

- Can you show, for the last twelve weeks, how many cases were created and how many were resolved each week?
- How many open cases are older than your service target today, and was that number higher or lower a month ago?
- Does every case carry a contact reason that would explain a sudden rise in volume?
- Do all agents use the same definition of resolved?
- When volume last rose sharply, did anyone outside support learn what caused it?

## What good looks like

The support manager can answer the director's question in a sentence: this is a billing-run spike that will clear by Thursday, or this is a three-month backlog growing by twenty cases a week. Staffing decisions are based on the trend in resolved capacity against created volume, not on a single total. Spike causes are reported to the teams that create them, and the oldest cases have a protected weekly slot.

## Where Mellorca fits

Mellorca helps support and operations teams set up the reporting, contact reasons and resolution rules that separate demand from backlog in the help desk they already run, and links spike causes back to the billing, product or process changes that produce them. Where the reporting cannot be done in the current platform, we help design and implement one that can.

## Practical next actions

1. Export twelve weeks of case data and chart cases created and cases resolved per week on the same graph.
2. Count open cases older than your service target each week for the same period and add the line to the chart.
3. Agree one written definition of resolved and configure the help desk so that cases close only on that basis.
4. Introduce a required contact reason from a list of no more than fifteen options.
5. Reserve a fixed weekly block for the oldest open cases, owned by a named person.
6. Present the four-line view at the next staffing discussion before any hiring decision is made.

*Method note: this article uses vendor documentation from two service management platforms to illustrate standard measures; most help desks can produce equivalent reports. Thresholds and line choices should be adjusted to your own service targets.*
