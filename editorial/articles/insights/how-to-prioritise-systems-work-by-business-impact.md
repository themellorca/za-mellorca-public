---
hub: insights
record_id: INS-447
slug: how-to-prioritise-systems-work-by-business-impact
title: How to Prioritise Systems Work by Business Impact
description: A practical scoring method for a systems request queue: estimate what each item costs the business every week it waits, weigh that against effort, and keep the list honest with a fortnightly review.
lead: A practical scoring method for a systems request queue: estimate what each item costs the business every week it waits, weigh that against effort, and keep the list honest with a fortnightly review.
category: Reporting and Decision-Making
published_date: 2027-01-02
updated_date: 2027-01-02
eyebrow: Reporting and Decision-Making
sources:
  - https://framework.scaledagile.com/wsjf | https://framework.scaledagile.com/wsjf
  - https://www.gov.uk/service-manual/agile-delivery/how-the-discovery-phase-works | https://www.gov.uk/service-manual/agile-delivery/how-the-discovery-phase-works
summary: A practical scoring method for a systems request queue: estimate what each item costs the business every week it waits, weigh that against effort, and keep the list honest with a fortnightly review.
layout: plain
---
Every systems team, whether it is one internal administrator or an outside partner, has a queue: a broken integration, a report the directors want, a CRM field nobody fills in, a request to automate stock alerts, a security fix that keeps slipping. Most queues are ordered by whoever asked loudest or most recently. That feels responsive, but it means the work with the largest effect on the business often waits behind work that merely looks urgent.

Prioritising by business impact means putting a rough rand value on the cost of not doing each item, then comparing that with how long the item will take. It sounds formal. In practice it takes about an hour a fortnight and removes most of the arguing.

## Start with the cost of waiting, not the benefit of finishing

People are generally poor at estimating benefits and better at noticing pain. So begin by asking, for each item in the queue: what does it cost us every week this stays as it is? That cost might be staff hours spent on a workaround, orders delayed, invoices sent late, a customer at risk, or exposure to a security or compliance problem.

This idea has a name in product and delivery work: cost of delay. The Scaled Agile Framework's guidance on [weighted shortest job first](https://framework.scaledagile.com/wsjf) builds cost of delay from three parts: the value to users and the business, how time-critical the work is, and how much it reduces risk or enables other opportunities. It then divides that by the size of the job, so that small, high-impact items rise to the top. You do not need to adopt the wider framework to borrow the arithmetic.

## Step 1: put every request in one list

Gather everything into a single list, including the items people have stopped asking for because they assume nothing will happen. For each one capture a one-line description, who is affected and what they do today instead. Hidden workarounds are where most of the impact sits.

## Step 2: score four impact factors

Rate each item from 1 to 5 on four factors:

- **Money and time:** staff hours lost per week, direct costs, or revenue held up. Convert hours into rand at a loaded hourly rate where you can.
- **Customer effect:** whether customers notice the problem through delays, errors or repeated questions.
- **Time sensitivity:** whether the cost grows with time, for example before a busy season, a contract renewal or a tax deadline.
- **Risk and enablement:** whether the item reduces exposure to data loss, fraud or non-compliance, or unlocks other work on the list.

Add the four scores to get an impact total out of 20. Keep the scale coarse. Arguing over whether something is a 3 or a 4 is a sign you are overthinking it.

## Step 3: estimate size honestly

Next, rate each item for effort on a simple 1, 2, 3, 5, 8 scale, where 1 is an afternoon and 8 is several weeks. Include testing, training and the time of business people, not only the technical work. Items that keep returning to the list usually have hidden size, such as a data clean-up nobody wants to own.

## Step 4: divide and sort

Divide the impact total by the size rating. A small fix with high impact will score far above a large project with similar impact. Sort the list by this figure. The result is not a final answer, but it is a far better starting point than the order the requests arrived in.

Then apply three overrides that the arithmetic does not catch:

1. **Legal and security items** with a real deadline go first regardless of score.
2. **Dependencies** move up if a high-scoring item cannot start without them.
3. **Large items** with very high impact should be split into smaller pieces that can be scored separately, rather than left at the bottom forever.

## Step 5: test the top items before committing

Before the team commits significant time to anything near the top, check that the problem is real and that the proposed fix addresses it. The GOV.UK Service Manual describes a short [discovery phase](https://www.gov.uk/service-manual/agile-delivery/how-the-discovery-phase-works) for this purpose: reframe a predefined solution as a problem, plan how you will measure success, and treat stopping as a legitimate outcome. For a small business, discovery might be a day spent watching the workaround and counting how often it happens. That day often changes the score.

## A worked illustration

Consider a hypothetical Pretoria property management firm with a queue of fourteen systems requests. Three are shown here.

- **A failing sync between the tenant portal and accounting.** Two staff spent about six hours a week correcting payment allocations, and some tenants received incorrect arrears notices. Impact scored 17 out of 20; size 3. Score: 5.7.
- **A new owner reporting dashboard.** Directors wanted it, but owners already received a monthly statement. Impact 9; size 5. Score: 1.8.
- **Removing former staff accounts from the property system.** Low effort and a clear access risk. Impact 12; size 1. Score: 12.

The account clean-up went first because it took an afternoon. The sync fix followed, and its effect showed within a month in fewer tenant queries. The dashboard moved down the list, and when it came up again it was scoped as an addition to the existing monthly statement rather than a new tool.

## Keep the list honest

Review the scores every two weeks with the person who runs the systems and one or two business leads. Re-score anything where the facts have changed, close items nobody can explain the impact of, and record why items moved. Over a few months, the business gains a shared view of where systems effort goes and why. That also makes it easier to see which items need more than a quick fix and belong in a wider review, which is where a [digital systems audit](/services/digital-systems-audit/) helps.

For choosing between larger investments rather than queued requests, see our guide on [deciding what technology problem to solve first](/insights/how-to-decide-what-technology-problem-to-solve-first/), and for turning priorities into a working rhythm, our article on [prioritising operational improvements month by month](/insights/how-to-prioritise-operational-improvements-month-by-month/). More related reading sits in our [systems strategy and growth](/topics/systems-strategy-and-growth/) topic.

## Practical next actions

1. Collect every open systems request and known workaround into one list.
2. For each item, write down what it costs the business every week it stays unresolved.
3. Score money and time, customer effect, time sensitivity, and risk and enablement from 1 to 5.
4. Rate the size of each item, including business time, and divide impact by size.
5. Apply the legal, dependency and splitting overrides, then agree the top five.
6. Spend a short discovery check on each top item before committing serious effort.
7. Re-score the list every two weeks and record why items moved.

## Common questions

### Do we need exact rand figures for every item?

No. Rough figures and consistent 1 to 5 scores are enough to separate the important from the noisy. Use exact numbers only where an item is close to the top and the decision is expensive.

### What about requests from the managing director?

Score them the same way. If the score is low, show the director the list; most senior people prefer to see the trade-off rather than jump the queue blindly.

### How often should the scoring change?

Re-score when the facts change, such as a new deadline, a growing workaround or a fix that turned out larger than expected. A fortnightly review catches most of these.
