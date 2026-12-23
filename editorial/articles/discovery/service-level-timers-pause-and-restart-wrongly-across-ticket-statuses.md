---
hub: discovery
record_id: DISC-187
slug: service-level-timers-pause-and-restart-wrongly-across-ticket-statuses
title: Service-level timers that do not pause or restart correctly across ticket statuses
description: Timers tied to the wrong statuses count waiting time against you or stop for good. How to write clock rules, map statuses to them and test every path.
lead: Timers tied to the wrong statuses count waiting time against you or stop for good. How to write clock rules, map statuses to them and test every path.
category: Customer Service & Support Operations
published_date: 2026-12-23
updated_date: 2026-12-23
eyebrow: Customer Service & Support Operations
problem_domain: Customer Service & Support Operations
problem_owner: Service delivery manager or support operations lead
budget_owner: COO or managing director
sources:
  - Defining SLA policies | https://support.zendesk.com/hc/en-us/articles/4408829459866-Defining-SLA-policies
  - Setting up SLAs - Jira Service Management Data Center 10.2 - Atlassian Documentation | https://confluence.atlassian.com/servicemanagementserver102/setting-up-slas-1473873888.html
related:
  - Customer updates are written by hand for every open case | /discovery/customer-case-updates-written-by-hand-for-every-open-case/
  - Support tickets arrive without customer or product context | /discovery/support-tickets-arrive-without-customer-or-product-context-at-intake/
  - Escalations that depend on agents knowing who to message | /discovery/support-escalations-depend-on-agents-knowing-who-to-message/
summary: Timers tied to the wrong statuses count waiting time against you or stop for good. How to write clock rules, map statuses to them and test every path.
layout: plain
---
A managed IT services firm in Gqeberha promises its business clients a four-hour resolution target for urgent faults. Its help desk tracks the target with a timer on each ticket. When the firm opens a new client portal and starts accepting requests through it, the monthly report suddenly shows dozens of breaches. Looking closer, the operations manager finds tickets that were waiting two days for the client to send a screenshot, with the timer running the whole time. Other tickets show the opposite: an engineer set the status to "waiting on supplier" for a part, the timer stopped, and it never restarted when the part arrived. A client complains that a ticket marked as within target took a week. Both the client and the firm have stopped trusting the numbers.

The timers were doing exactly what they were configured to do. Nobody had checked that configuration against the way work actually moves through the help desk.

## The problem in plain language

A service-level timer measures how long a ticket has been in the provider's hands against a promised target. To be fair, it has to start at the right moment, pause when the provider is legitimately waiting on someone else, resume when the work comes back, and stop when the target is met. Each of those moments is tied to a ticket status or event. If the statuses in use do not match the ones the timer rules expect, or if a status is used for two different situations, the timer pauses when it should run, runs when it should pause, or never restarts.

The symptoms are breaches that nobody believes, tickets that meet the target on paper while customers wait, disputes with clients over service credits, and agents who learn to use statuses to manage the clock rather than describe the work.

## What service leaders are actually trying to solve

Service delivery managers describe this as "the SLA report is wrong" or "the clock does not reflect reality". They want timers that match what was promised in the contract, behave the same way on every channel, and produce reports that both the business and its clients accept.

## How help desk timers pause, resume and restart

Each help desk ties its timers to statuses differently, and the details matter. Zendesk's article on [defining SLA policies](https://support.zendesk.com/hc/en-us/articles/4408829459866-Defining-SLA-policies) shows how much the behaviour varies by metric. Requester wait time pauses while a ticket is Pending. Agent work time pauses in both On-hold and Pending. Total resolution time does not pause on any status change except Solved. The pausable update metric pauses on Pending and resumes when the status changes to Open or On-hold with a comment or note. The same page explains what happens on reopening: agent work time resumes the same target with the time already used, while total resolution time continues counting from ticket creation. It also notes that if the Priority field is blank, the policy does not apply at all.

Atlassian's documentation on [setting up SLAs](https://confluence.atlassian.com/servicemanagementserver102/setting-up-slas-1473873888.html) uses explicit start, pause and stop conditions. Time stops counting while any pause condition applies; a cycle completes when start and stop conditions are both met; and a new cycle starts if a start condition is detected again after the stop. Calendars stop the clock outside working hours. Importantly, when an SLA is edited, in-progress SLAs are recalculated against the new settings, but completed cycles are left as they were.

The lesson from both is the same: a timer is only as accurate as the match between its rules and the statuses your team really uses.

## Why this becomes urgent

A new channel launch is a common trigger. A client portal, messaging channel or automated monitoring alert may create tickets with different default statuses or without a priority, so they fall outside the timer rules or start the clock at the wrong moment. Other triggers include adding statuses such as "waiting on supplier" without updating the timer conditions, signing a contract with stricter or different targets, introducing service credits that make breaches cost money, and migrating to a new help desk where timer logic works differently from the old one.

## The economic consequence

Where contracts carry service credits or penalties, incorrect timers cost money directly: credits paid for breaches that did not really happen, or disputes when clients can show a ticket took far longer than reported. There is a staff cost: team leads spend hours each month adjusting reports by hand and arguing about individual tickets. There is a management cost: inaccurate timers hide real delays, so staffing and process decisions are made on false data. And there is a trust cost, because a client who catches one wrong figure doubts every report that follows. The gap between contractual promises and daily operations is explored in [service levels promised in contracts that nobody turns into daily work](/discovery/service-levels-promised-in-contracts-that-nobody-turns-into-daily-work/).

## The root cause

The root cause is that timer rules and the status workflow are designed separately and drift apart. The timer was configured once, often by a vendor or a former administrator, against the statuses that existed at the time. Since then, statuses have been added, renamed or used for new purposes, and new channels have been connected, without anyone checking the timer rules. There is often no written definition of when the clock should pause, agreed with clients, so each agent decides by choosing a status. And there is rarely a test: nobody walks sample tickets through every status path to see what the timer does.

## A practical intervention

Write the clock rules in plain language. For each target, state when the clock starts, which waiting situations pause it, what resumes it, what stops it, and which hours count. Check these against the contract wording and, where needed, agree them with key clients.

Map statuses to the rules. List every status in use and decide for each whether the clock runs or pauses. Remove or merge statuses that are used for more than one situation, such as one "on hold" status used both for waiting on the customer and waiting on an internal team.

Test every path. Create test tickets and move them through realistic sequences: waiting on the customer and back, waiting on a supplier and back, solved and reopened, created through each channel. Record what the timer does at each step and fix the rules where it differs from the written policy.

Make every channel set the fields the timer needs. Check that tickets from new channels receive a priority and the right starting status, so they fall under the correct policy from the first minute.

Audit a sample every month. Pick ten tickets, rebuild their timelines from the history, and compare with the timer. Investigate differences before the client finds them. Remember that changes to timer rules may recalculate open tickets but not completed ones, so note the date of every rule change in the report. For targets that apply to automated services rather than people, see [what service levels make sense for business-critical automations](/insights/what-service-levels-make-sense-for-business-critical-automations/).

## Diagnostic questions

- Can you state, in one sentence each, when your resolution clock starts, pauses, resumes and stops?
- Which of your ticket statuses pause the timer, and does every agent know?
- Do tickets from every channel get a priority and a starting status that your timer rules recognise?
- When did someone last test the timer by walking a ticket through a reopen or a supplier wait?
- How many hours each month are spent correcting service-level reports by hand?

## What good looks like

The clock rules are written in plain language and match the contract. Every status has a clear meaning and a clear effect on the timer. Tickets from every channel fall under the right policy from creation. Timer behaviour has been tested against realistic paths, and a monthly sample audit confirms it still works. Service-level reports are accepted by clients without debate, and breaches point to real delays that the team can act on.

## Where Mellorca fits

Mellorca helps service teams write clock rules, simplify status workflows, test and correct timer configurations, and build audit routines that keep reports trustworthy, through [digital operations improvement](/services/digital-operations-improvement/). Related reading on measurement and reporting sits under our [data, reporting and visibility](/topics/data-reporting-and-visibility/) topic.

## Practical next actions

1. Write down, for each service target, when the clock starts, pauses, resumes and stops.
2. List every ticket status in use and mark whether the timer should run or pause in each.
3. Split or merge statuses that currently cover more than one waiting situation.
4. Test the timer with sample tickets through waits, reopens and each support channel.
5. Make sure every channel sets a priority and a valid starting status on new tickets.
6. Start a monthly audit of ten tickets comparing the timer with the ticket history.

## Common questions

### Should the timer pause when we are waiting on our own supplier?

That depends on what the contract says. Many contracts only allow pauses while waiting on the client, so a supplier wait often has to count. Write the rule down and agree it before configuring it.

### What should happen to the timer when a ticket is reopened?

Decide whether a reopen continues the original target or starts a new one, then check what your help desk actually does, because it can differ by metric.

### Will changing timer rules fix past reports?

Usually not. Some tools recalculate open tickets after a change but leave completed ones as they were, so note the date of each change when reporting.

*Method note: this article uses Zendesk and Atlassian documentation to illustrate how service-level timers depend on ticket statuses. Other help desks behave differently, so check the documentation for the system you use. The scenario is illustrative.*
