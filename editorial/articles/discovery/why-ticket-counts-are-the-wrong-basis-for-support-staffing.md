---
hub: discovery
record_id: DISC-194
slug: why-ticket-counts-are-the-wrong-basis-for-support-staffing
title: Why ticket counts are the wrong basis for support staffing
description: Two teams with 300 tickets each can have very different workloads. How to weight tickets by effort and plan support staffing on hours instead of counts.
lead: Two teams with 300 tickets each can have very different workloads. How to weight tickets by effort and plan support staffing on hours instead of counts.
category: Customer Service & Support Operations
published_date: 2026-12-30
updated_date: 2026-12-30
eyebrow: Customer Service & Support Operations
problem_domain: Customer Service & Support Operations
problem_owner: Support or customer service manager
budget_owner: Operations director or financial director
sources:
  - HMRC customer service - NAO report | https://www.nao.org.uk/reports/hmrc-customer-service/
  - Create and manage capacity profiles in Dynamics 365 Customer Service and Dynamics 365 Contact Center | https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/capacity-profiles
related:
  - One outage, hundreds of tickets: handling a shared incident in the help desk | /discovery/one-outage-creates-hundreds-of-separate-support-tickets/
  - When support cases bounce between regional teams and nobody owns them | /discovery/support-cases-bounce-between-regional-teams-with-no-clear-owner/
  - Support tickets arrive without customer or product context | /discovery/support-tickets-arrive-without-customer-or-product-context-at-intake/
summary: Two teams with 300 tickets each can have very different workloads. How to weight tickets by effort and plan support staffing on hours instead of counts.
layout: plain
---
Staff a support team on hours of work, not on the number of tickets. Group tickets into a few types, estimate how long each type takes, multiply by how many you receive and compare the total with the hours your people have. The sum takes an afternoon, and it often reverses the conclusion that the ticket count suggested.

Suppose a payroll software reseller has two support desks. Each handled 300 tickets last month, so each has three people. The first desk mostly resets passwords and explains reports. The second untangles tax configuration, which means reading a client's setup, testing a change and phoning back. The first desk is comfortable. The second works late and has lost two people this year. On the monthly chart they look identical.

## What a count leaves out

A ticket is a container. It might hold a two-minute question or a two-day investigation. Counting containers says something about demand and almost nothing about effort. It also ignores work that never becomes a ticket, such as writing help articles, training new staff or chasing suppliers.

Managers tend to look for a tickets-per-agent benchmark. Benchmarks for this are easy to find and hard to use, because someone else's mix of work is not yours. The question worth answering is how many hours of work arrive each week, and how many hours are available to do it.

## Evidence that volume and work can part company

The clearest public example comes from the UK's National Audit Office. Its report on [customer service at HMRC](https://www.nao.org.uk/reports/hmrc-customer-service/) found that the total number of telephone calls had fallen, but advisers were spending longer on each one, so workload dropped more slowly than call numbers. The report also noted that digital services did not yet let customers resolve more complex queries. A team that looks only at volume in that position will cut staff while the work stays.

The same thing happens on a smaller scale whenever self-service improves. Easy questions disappear, the hard ones remain, and the average ticket becomes heavier.

Tools can measure this. Zendesk's guidance on its [time tracking app](https://support.zendesk.com/hc/en-us/articles/4408825230490-Time-Tracking-app-Metrics-you-need-to-be-measuring) separates ticket handling time, the total spent on a ticket, from update handling time, the time spent on each reply. Where several people touch one ticket, the first shows total effort and the second shows each person's share.

Systems can also act on the difference. Microsoft's description of [capacity profiles in Dynamics 365 Customer Service](https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/capacity-profiles) suggests them where work items differ in complexity or staff vary in experience and skill, and shows separate daily limits for high-priority and normal cases. The same page warns that the feature should not be used to make decisions about anyone's employment. That is a sound principle for any effort data.

## Whose decision is it?

The support manager owns the workload model. Finance or operations approves headcount and should agree the method before seeing the answer, so that the discussion is about work rather than about who argues best.

Customer churn is a frequent trigger. Clients leave, citing slow or shallow answers, while the dashboard shows that the team closed as many tickets as ever. A resignation, a new product with unfamiliar problems or a budget round will also force the question.

## The price of getting it wrong

Understaffing the complex work shows up as rushed answers, reopened cases, overtime and resignations, and the people who leave are the ones who could solve the hard problems. Overstaffing the simple work is quieter but still paid for every month. Counting also changes behaviour. If tickets closed is the measure, agents pick the easy ones, and the difficult client waits.

## Why teams stay with counts

- The count is free. It appears on the first screen of every support tool.
- Effort feels like surveillance, so managers avoid raising it.
- Ticket categories describe the product, not the difficulty.
- Nobody has written down how many hours the team really has after leave, meetings and training.

## Building a simple workload model

**Choose four to six types of work.** Sort by effort, for example: quick answer, guided fix, investigation, and work that depends on another team. Someone should be able to classify a ticket on closing it, in seconds.

**Estimate effort by sampling.** For two weeks, record active time on a sample of each type. Use a tracking feature if you have one, or ask agents to note minutes on ten tickets each. Use the middle value and not the average, since one monstrous case will distort an average. Tell the team plainly that this is about planning, and report by type and never by name.

**Do the sum.** Take the second desk above. Imagine it receives 120 quick answers at 6 minutes, 100 guided fixes at 25 minutes and 80 investigations at 110 minutes. That is 12, about 42 and about 147 hours: roughly 200 hours a month. The first desk, with 260 quick answers and 40 guided fixes, needs about 43 hours. Both have 300 tickets.

**Work out real capacity.** Begin with contracted hours, then subtract leave, public holidays, training, meetings and planned project work. Keep some slack, because requests do not arrive evenly and a team planned to the last minute will always have a queue.

**Compare each month.** Show hours of demand by type next to hours available. Watch the mix as well as the total, as a shift towards investigations is a staffing signal even if tickets fall.

**Decide what to do besides hiring.** A heavy category may need a product fix, better documentation or a specialist. Knowing the hours lets you compare those options with the cost of a new person. Knowing how to find work that is being done twice also helps: see [how to find rework inside a business process](/insights/how-to-find-rework-inside-a-business-process/).

## Check your planning

- If ticket volume fell by a tenth next month, would you know whether the work had fallen too?
- Which type of ticket takes up most of your team's hours?
- Is your last staffing decision explained by hours, by counts or by who complained?
- How many productive hours does one full-time agent really have in a month?
- Do your measures reward closing easy tickets first?

## What good looks like

The monthly report shows hours of work by type against hours available. The manager can explain why one desk needs a fourth person and the other does not. Experienced staff get the complex work and time to do it. When self-service removes simple questions, the plan adjusts to a smaller number of heavier tickets, and nobody is surprised.

Separating a passing surge from real growth is a related skill, covered in [support managers cannot tell a demand spike from a growing backlog](/discovery/support-managers-cannot-tell-a-demand-spike-from-a-growing-backlog/).

## Where Mellorca fits

Mellorca helps support teams classify work, gather effort data without watching individuals and build a workload view from their existing tools, through [digital operations improvement](/services/digital-operations-improvement/). More on the pressure of badly shared work is under [people, time and wellbeing](/topics/people-time-and-wellbeing/).

## Practical next actions

1. Agree four to six work types based on effort and add them as a field on closing a ticket.
2. Explain to the team what will be measured, why, and what it will never be used for.
3. Sample active time for each type over two weeks and note the middle value.
4. Multiply by monthly volume to get hours of demand, then calculate real available hours.
5. Show both figures to finance and agree the method before discussing headcount.
6. Repeat the sample twice a year, or when a product or channel changes.

## Common questions

### Do we have to time every agent?

No. A two-week sample by type of work is enough for planning. Continuous timing of individuals adds stress and is not needed for this decision.

### How precise do the estimates need to be?

Close enough to separate a six-minute job from a two-hour one. If a decision depends on a difference of a minute or two, it is too fine a margin to rest on this method.

### What if management only wants tickets per agent?

Show both. Put the ticket count beside hours by type for two teams or two months, and the difference usually makes the case by itself.

*Method note: the reseller and all worked figures are invented to show the arithmetic. The HMRC finding concerns a large UK public body and is used to illustrate a mechanism, not as a benchmark.*
