---
hub: insights
record_id: INS-439
slug: how-to-calculate-the-cost-of-slow-handoffs
title: How to Calculate the Cost of Slow Handoffs
description: Work spends most of its life waiting between people, not being worked on. How to measure waiting time at each handoff, turn it into cost through cash delay, lost sales, chasing effort and capacity, and find the handoffs worth fixing.
lead: Work spends most of its life waiting between people, not being worked on. How to measure waiting time at each handoff, turn it into cost through cash delay, lost sales, chasing effort and capacity, and find the handoffs worth fixing.
category: Process Improvement
published_date: 2027-01-01
updated_date: 2027-01-01
eyebrow: Process Improvement
sources:
  - Value Stream Mapping Overview - Lean Enterprise Institute | https://www.lean.org/lexicon-terms/value-stream-mapping/
  - Google SRE - Defining slo: service level objective meaning | https://sre.google/sre-book/service-level-objectives/
related:
  - How to Calculate the Cost of Rework | /insights/how-to-calculate-the-cost-of-rework/
  - How to Measure Handoff Quality | /insights/how-to-measure-handoff-quality/
  - How to Measure the Cost of Operational Friction | /insights/how-to-measure-the-cost-of-operational-friction/
summary: Work spends most of its life waiting between people, not being worked on. How to measure waiting time at each handoff, turn it into cost through cash delay, lost sales, chasing effort and capacity, and find the handoffs worth fixing.
layout: plain
---
A handoff is the moment work passes from one person, team or system to another: sales to operations, operations to finance, intake to the specialist. Handoffs are necessary, but they are also where work waits. A won deal sits in an inbox until someone in operations picks it up. An approved quote waits for finance to set up the account. A completed job waits for someone to raise the invoice.

The waiting rarely shows up as a cost on any report, but it is real. It delays revenue and cash, frustrates customers, creates chasing work and limits how much the business can handle. This article sets out how to measure handoff delay and convert it into a cost you can act on.

## Lead time versus work time

Lean practitioners draw a useful distinction. The Lean Enterprise Institute's description of [value-stream mapping](https://www.lean.org/lexicon-terms/value-stream-mapping/) defines lead time as the total time for one item to move through a process from start to finish, and contrasts it with the time spent actually working on it. In most office processes, the gap between the two is large: an item that needs two hours of work may take two weeks to complete because it waits at every handoff.

That gap is where the cost of slow handoffs lives.

## Step 1: map the handoffs

Choose one process with a clear start and end, such as "deal won" to "first invoice paid". List each handoff: who passes the work, who receives it and what triggers the transfer. Our article on [finding which handoffs are slowing your work down](/insights/how-to-find-which-handoffs-are-slowing-your-work-down/) covers how to identify them.

## Step 2: measure waiting time at each handoff

For a sample of recent items, record when each one was handed off and when the receiving person or team started work on it. Many systems record this already: CRM stage changes, ticket assignment times, email timestamps, document creation dates. Where they do not, track a small sample manually for a few weeks.

Calculate the average and the spread for each handoff. Averages hide important detail; a handoff that usually takes a day but sometimes takes two weeks is a different problem from one that always takes three days. Google's SRE guidance on [service level objectives](https://sre.google/sre-book/service-level-objectives/) makes the same point about system latency: distributions tell you more than averages, and the slow cases often matter most.

## Step 3: identify what the delay costs

Handoff delay costs the business in four main ways. Estimate each separately.

### Cash delay

If slow handoffs delay invoicing, they delay cash. Estimate the average number of days the handoffs add before an invoice is issued, multiply by the value of invoices affected, and apply your cost of finance, such as the overdraft rate or the return you could earn on cash. For a business with tight cash flow, this is often the largest measurable cost.

### Lost or delayed revenue

Some customers will not wait. A slow handoff from enquiry to quote, or from quote acceptance to start of work, loses some deals and delays others. Look at win rates or cancellation rates against response time. If quotes sent within a day convert noticeably better than those sent after a week, the difference is a cost of slow handoffs. Be careful to use your own data and avoid attributing all lost deals to delay.

### Chasing effort

Slow handoffs generate work: customers phoning for updates, salespeople chasing operations, managers asking for status. Estimate how much time goes on chasing and status checks related to the process, and cost it at loaded hourly rates. Our article on [why chasing people for updates is a systems failure](/insights/why-chasing-people-for-updates-is-a-systems-failure/) describes the pattern.

### Capacity and work in progress

Work waiting at handoffs is work in progress. The more items sit in queues, the more coordination, tracking and context-switching the business needs. This is harder to price, but it shows up as the feeling that the business is busy without being productive. List it as a qualitative cost.

## Step 4: total and rank

Add the measurable costs for each handoff and rank them. Usually one or two handoffs account for most of the delay. Those are the ones to fix first.

## A worked illustration

Consider a hypothetical Pretoria IT services firm whose "contract signed" to "first invoice" process took an average of 19 days. Work time was about four hours. Measuring handoffs showed that most of the delay was at two points: sales to provisioning, which averaged six days because signed contracts were emailed to a shared inbox, and provisioning to finance, which averaged eight days because finance learned of completed setups only at a weekly meeting. Using its own invoice values and overdraft rate, the firm calculated a meaningful monthly financing cost, plus several hours a week of chasing. An automatic task on contract signature and a notification to finance on setup completion cut the process to six days.

## Why handoffs are slow

Common causes include:

- no automatic trigger, so the receiving team must notice the work;
- handoffs through shared inboxes or chat where items get buried;
- incomplete information, so the receiver must ask questions before starting;
- batching, such as weekly meetings, that holds work back;
- unclear ownership of the item while it is in transit.

Each cause suggests a fix: triggers and assigned tasks, required information at handoff, removing batches and naming owners. Our guide on [designing a handoff that cannot depend on memory](/insights/how-to-design-a-handoff-that-cannot-depend-on-memory/) covers these.

Measuring and fixing handoffs is central to [digital operations improvement](/services/digital-operations-improvement/). For more on the customer side, see our [sales and customer operations](/topics/sales-and-customer-operations/) topic.

## Practical next actions

1. Choose one process with a clear start and end and list every handoff in it.
2. Measure waiting time at each handoff for a recent sample, looking at both average and spread.
3. Estimate cash delay cost using invoice values and your cost of finance.
4. Compare conversion or cancellation rates against response time to estimate revenue impact.
5. Estimate chasing and status-checking time and cost it at loaded hourly rates.
6. Rank handoffs by total cost and fix the top one or two with triggers, required information and clear ownership.

## Common questions

### What is the difference between lead time and work time?

Lead time is how long an item takes from start to finish. Work time is how long someone actually spends working on it. The difference is mostly waiting.

### How do we measure handoff delay without special software?

Use timestamps your systems already record, such as stage changes and email times, or track a small sample manually for a few weeks.

### Which cost of slow handoffs is usually largest?

For many smaller businesses it is cash delay, because slow handoffs push back invoicing. Lost sales can also be significant where customers expect quick responses.
