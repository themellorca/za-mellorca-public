---
hub: patterns
record_id: PAT-321
slug: when-sla-breaches-begin-with-internal-waiting
title: When SLA Breaches Begin With Internal Waiting
description: Missed response and resolution targets are often blamed on technicians or agents, but the clock is usually lost earlier, in approvals, handoffs and queues between internal teams.
lead: Missed response and resolution targets are often blamed on technicians or agents, but the clock is usually lost earlier, in approvals, handoffs and queues between internal teams.
category: Approvals, Handoffs & Bottlenecks
published_date: 2026-12-25
updated_date: 2026-12-25
eyebrow: Approvals, Handoffs & Bottlenecks
pattern_family: Approvals, Handoffs & Bottlenecks
observable_condition: Response and resolution targets are missed more often, while the time technicians or agents actually spend on each job looks reasonable.
primary_identification: Unmanaged internal waiting: the customer promise is not broken into internal targets, so approvals, handoffs and relays consume the clock unseen.
commercial_value_dimensions: Customer response, cycle time, penalty and renewal risk, and capacity lost to firefighting
sources:
  - Configure service-level agreements in Dynamics 365 Customer Service | https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/define-service-level-agreements
  - What Is an Operational Level Agreement (OLA)? - BMC Software | https://www.bmc.com/blogs/ola-operational-level-agreement/
related:
  - When work sits waiting more than it moves | /patterns/when-work-sits-waiting-more-than-it-moves/
  - The Pattern Behind Work That Gets Stuck Between Departments | /patterns/the-pattern-behind-work-that-gets-stuck-between-departments/
  - The Operational Cost of Serial Work That Could Run in Parallel | /patterns/the-cost-of-serial-work-that-could-run-in-parallel/
summary: Missed response and resolution targets are often blamed on technicians or agents, but the clock is usually lost earlier, in approvals, handoffs and queues between internal teams.
layout: plain
---
## Observable condition

A commercial refrigeration maintenance company in Ekurhuleni services cold rooms and display fridges for supermarket and restaurant groups across Gauteng. Its biggest contracts promise a technician on site within four hours for a critical failure and a fix within twenty-four. The monthly service report shows the company missing those targets more often each quarter, and one retail client has started applying the penalty clause.

The operations manager's first instinct is that the technicians are too slow or too few. But when the team pulls apart ten breached calls, the time on the road and the time on site look reasonable. What eats the clock is everything before and between: the call logged by the help desk but emailed to dispatch forty minutes later, the replacement compressor waiting most of a day for a purchase approval, the quote for a non-contract part sitting in a manager's inbox overnight.

## Realisation

The realisation is that most service level breaches do not start with the customer-facing work. They start with internal waiting: work queued between teams, approvals that have no deadline of their own and information that has to be fetched before anyone can act. The customer sees one clock. Inside the business, that clock is divided between several teams, and only the last team in line is usually measured against it.

IT service management has a name for the missing piece. BMC describes an [operational level agreement](https://www.bmc.com/blogs/ola-operational-level-agreement/) as an internal agreement that aligns support and service teams so the organisation can meet the terms of its customer SLAs, covering responsibilities, response times and escalations between internal groups. Where no such internal commitments exist, every team can be doing its own job reasonably well while the customer promise still fails.

**Realisation prompt:** take your last five service level breaches and write down, for each, how much of the elapsed time was someone working on the problem and how much was the job waiting.

## Identification

This is a pattern of unmanaged internal waiting inside a customer commitment. The visible symptom is a rising rate of missed response or resolution targets. The common assumption is that front-line staff are slow or capacity is short. The structural cause is that the customer-facing target is not broken down into internal targets for each handoff and approval, so waiting time accumulates unseen until the overall deadline has passed.

It sits close to [why waiting between people takes longer than the work](/patterns/why-waiting-between-people-takes-longer-than-the-work/), which explains queue time in general. This pattern is narrower and more commercial: it concerns contracts with a measurable promise, where internal waiting converts directly into penalties, credits and lost renewals.

## Diagnosis

- **One clock, many hands.** The SLA clock starts when the customer logs the call, but each internal team only sees its own part and has no target for it.
- **Approvals with no service level.** Purchases, quotes or exceptions needed to complete the job wait for a manager with no deadline and no backup approver.
- **Manual handoffs between systems.** Calls are retyped, forwarded by email or relayed by phone between help desk, dispatch, stores and finance.
- **Warnings arrive too late.** Nobody is alerted that a job is nearing breach until it has already breached, or alerts go to a shared inbox nobody watches.
- **Breach reviews blame the last step.** Post-mortems look at the technician's arrival time rather than reconstructing the whole timeline.

## Commercial impact

The commercial value at stake is customer response, cycle time and revenue protection. Service credits and penalty clauses cost money directly, but the larger exposure is the contract itself. Clients in retail, healthcare and hospitality track supplier performance closely, and repeated breaches weaken the business's position at renewal or tender.

Capacity is also wasted. When a job is close to breach, the business throws people at it: managers phone around, a technician is pulled off another job, a courier is paid to rush a part. That firefighting is expensive and pushes other jobs towards breach, creating a cycle of urgency.

Management attention is consumed by explaining breaches rather than preventing them. Without a timeline of internal waits, every review becomes an argument between teams about whose part was slow.

## Common misidentification

The first misreading is to hire more front-line staff. If most of the elapsed time is waiting, more technicians or agents will mostly wait faster.

The second is to negotiate softer SLAs. Sometimes targets are unrealistic, but softening them without fixing internal waits simply moves the breach point.

The third is to add a coordinator whose job is to chase every urgent job. That person becomes a manual alarm system and a new bottleneck, and their effort disappears when they are on leave.

## Possibility

The possibility is to treat the customer promise as a chain of internal commitments, each with its own target, owner, warning point and escalation. When every handoff and approval has a clock, waiting becomes visible early enough to act on.

Modern service platforms support this directly. Microsoft's documentation on [configuring service-level agreements in Dynamics 365 Customer Service](https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/define-service-level-agreements) describes defining several SLA KPIs that start at different points in a case, setting warning and failure times based on business hours, pausing the clock under defined conditions and triggering actions when a KPI nears non-compliance. The same principles apply whatever system you use: measure each stage, warn before the deadline, and route the warning to someone who can act.

## Intervention

Reconstruct the timeline of recent breaches using system timestamps, emails and call logs. For each, mark every period of active work and every period of waiting, and note which team or approver held the job at the time.

From that evidence, divide each customer target into internal targets: time to log and dispatch, time to approve parts or quotes, time to complete the work. Agree these with the teams involved, write them down and name an owner and a backup for each approval.

Configure warnings at each stage, not just at the end, and route them to a role that can intervene. Replace manual relays between help desk, dispatch and stores with a shared record that moves the job forward automatically.

Review breaches monthly using the full timeline, and track which internal stage caused the most delay. Fix that stage first.

## Practical next actions

1. Pick ten recent SLA breaches and build a time-stamped timeline for each from start to finish.
2. Separate working time from waiting time and total the waiting by team and by approval.
3. Set an internal target and backup owner for every approval that sits inside an SLA.
4. Add warning alerts at each internal stage so jobs are flagged before the customer deadline is at risk.
5. Remove manual relays between teams by giving them one shared job record.
6. Review breaches monthly by stage, not by the last person who touched the job.

## Common questions

### What is the difference between an SLA and an internal target?

An SLA is the promise made to the customer. Internal targets, often called operational level agreements, are the commitments teams make to each other so that the customer promise can be kept.

### Should the SLA clock pause while we wait for the customer?

Many contracts allow it when the delay is genuinely on the customer side, such as no site access. Pausing for internal waits, however, only hides the problem you need to fix.

### How many internal stages should we measure?

Start with the three or four stages where your breach timelines show the most waiting. Measuring every step at once creates noise; measuring the worst stages first delivers results quickly.

## Diagnostic questions

- Of your recent breaches, how much elapsed time was work and how much was waiting?
- Do approvals inside a service commitment have their own deadline and backup approver?
- Who is alerted when a job is close to breaching, and how early?
- How many times is a job relayed by email or phone before work starts?
- Do breach reviews look at the full timeline or only the final step?

## Bottom line

SLA breaches usually begin inside the business, in the waits between teams and approvals that nobody measures. Break the customer promise into internal commitments with owners, warnings and escalation, and the deadline stops being discovered only after it has passed.

## Article summary

If service levels are slipping while the front-line work looks reasonable, the time is probably being lost in internal waiting. Timing each handoff and approval protects contracts, reduces firefighting and gives customers faster responses. Read more on [sales and customer operations](/topics/sales-and-customer-operations/), or see how our [digital operations improvement](/services/digital-operations-improvement/) work traces and removes internal delays. If this sounds familiar, [start a conversation](/contact/) about where your service clock is really being spent.
