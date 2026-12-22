---
hub: moments
record_id: STORY-ANGLE-000227
slug: why-unreliable-systems-make-people-feel-unreliable
title: Why Unreliable Systems Make People Feel Unreliable
description: When stock syncs fail and orders vanish, staff break promises they never made. How measured reliability targets give front-line people their confidence back.
lead: When stock syncs fail and orders vanish, staff break promises they never made. How measured reliability targets give front-line people their confidence back.
category: Health, Safety and Wellbeing
published_date: 2026-12-22
updated_date: 2026-12-22
eyebrow: Health, Safety and Wellbeing
thematic_domain: health_safety_and_wellbeing
human_situation: A counter assistant at a building supplies store promises stock that a failed overnight sync says is there, faces the customer when it is not, and starts checking every count by hand.
human_dividend: Predictability: when key systems have measured reliability targets and failures are flagged before reaching customers, staff can make promises and keep them.
trade_off: Monitoring needs setup and an owner; pausing features to fix reliability can frustrate growth plans; over-strict targets lead to over-engineering; alerts can become noise; some manual checks stay sensible.
epistemic_state: HYPOTHESISED: reasoned from published reliability engineering practice and WHO guidance on psychosocial risks, not from measured system failure rates or staff wellbeing data in South African businesses; the worked example is illustrative.
sources:
  - Google SRE - Embracing risk and reliability engineering book | https://sre.google/sre-book/embracing-risk/
  - Mental health at work | https://www.who.int/news-room/fact-sheets/detail/mental-health-at-work
related:
  - Why Security Incidents Carry a Human Cost Too | /moments/the-human-cost-of-a-security-incident-beyond-the-servers/
  - When Being On-Call Means Never Quite Resting | /moments/when-being-on-call-means-never-quite-resting/
  - The Anxiety of a Payment Run That Might Fail | /moments/the-anxiety-of-a-payment-run-that-might-fail/
summary: When stock syncs fail and orders vanish, staff break promises they never made. How measured reliability targets give front-line people their confidence back.
layout: plain
---
People who work with unreliable systems often end up feeling unreliable themselves. When an order screen freezes, a sync fails overnight or a report shows yesterday's numbers, it is the person at the counter or on the phone who breaks the promise to the customer. Over time they absorb the failure as their own: they apologise, double-check everything and stop trusting their own work. Treating reliability as a deliberate, measured target rather than a hope is one of the most direct ways to give that confidence back.

This piece looks at how system unreliability turns into personal strain, and what a small or mid-sized business can do about it. It is a hypothesis reasoned from published reliability engineering practice and World Health Organization guidance on mental health at work. It is not a study of any particular business, and the example below is illustrative.

## An illustrative example

An illustrative example, not a real case: a small hardware and building supplies store in Mbombela runs its point of sale, stock levels and online orders on three connected systems. Two or three times a week, the stock sync between them fails. The counter assistant tells a builder that twenty bags of cement are available, then finds only six in the yard. An online order is confirmed for an item that sold that morning.

Nobody blames the assistant directly. But the assistant is the one who faces the builder, makes the apology and phones the online customer. After a few months the assistant starts walking to the yard to check every count by eye before promising anything, which slows every sale. The checking is less about stock than about not wanting to be the person who gets it wrong again.

## What reliability engineering says

Google's site reliability engineering book, in its chapter on [embracing risk](https://sre.google/sre-book/embracing-risk/), argues that 100% reliability is the wrong target. Past a certain point, extra reliability costs far more and slows everything else. The better approach is to set an availability target that matches the risk the business is willing to bear, and to treat the allowed unreliability as an error budget. When the budget runs out, the team slows changes and fixes reliability first.

The lesson for a small business is not to copy Google's tooling. It is the mindset: decide how reliable each system needs to be, measure whether it meets that, and act when it does not. Without a target, unreliability becomes background noise that staff are left to absorb.

## The human tax: wellbeing and confidence

The World Health Organization's fact sheet on [mental health at work](https://www.who.int/news-room/fact-sheets/detail/mental-health-at-work) lists psychosocial risks including a lack of control over job design or workload, unclear job roles and excessive workloads. Unreliable systems touch all three. Staff cannot control when the sync fails, it is unclear whose job it is to catch the errors, and the extra checking adds to the workload.

The deeper cost is confidence. When system errors land on a person, people start to doubt their own competence, a pattern described in [why being blamed for system errors wears people down](/moments/why-being-blamed-for-system-errors-wears-people-down/). When incident logs record the mistake as human error, the doubt is written into the record, as explored in [why system-caused errors end up logged as human error](/moments/why-system-caused-errors-end-up-logged-as-human-error/).

Defensive behaviour follows. People check and re-check, avoid making commitments and hesitate to use the system at all. That protects them, but it costs time and makes the business feel slower to customers.

## The root operational cause

Small businesses rarely decide to run unreliable systems. Reliability erodes through ordinary events: an integration that was set up once and never monitored, a supplier update that changed a field, a nightly job that fails silently, or a server that nobody owns. Because nobody is measuring, nobody notices a pattern until staff have already adapted to it. The adaptation then hides the problem, since the workarounds make the failures look less frequent than they are.

## What could realistically change

- **Name the systems that matter most.** List the few systems whose failure lands directly on a customer conversation, such as stock levels, order confirmation and payments.
- **Set a simple reliability target for each.** For example, "stock counts match the yard on at least 98 out of 100 checks", agreed with the people who rely on them.
- **Make failures visible.** An alert when a sync fails, sent to whoever owns the fix, stops staff discovering the problem in front of a customer.
- **Record system errors as system errors.** When a mistake traces back to a failed sync, log it that way, so the record protects the person rather than blaming them.
- **Fix before adding.** When the target is missed, pause new features or integrations until reliability is back, the small-business version of an error budget.

Some changes need no technology: a shared understanding that a failed sync is not the assistant's fault does a lot on its own. The broader question of how hosted software and infrastructure choices affect daily work is covered on the [cloud infrastructure and software topic page](/topics/cloud-infrastructure-and-software/).

## The human dividend: predictability

The dividend is predictability. When the stock count on the screen can be trusted most of the time, and failures are flagged before they reach the counter, the assistant can make a promise and keep it. The feeling described in [the relief of knowing an order actually went through](/moments/the-relief-of-knowing-an-order-actually-went-through/) becomes the normal experience rather than an occasional one. Confidence returns because the work itself has become dependable.

## The business outcome

Fewer broken promises mean fewer refunds, fewer lost builders and less time spent on apology calls. Staff stop re-checking everything by hand, so sales move faster. A measured reliability target also gives owners a clear basis for deciding when to invest in fixing a system versus adding a new one. Keeping systems monitored and owned over time is the core of [managed digital operations](/services/managed-digital-operations/).

## The trade-off

Reliability has a cost. Monitoring and alerts need setting up and someone to respond to them. Pausing new features to fix reliability can frustrate owners who want growth. A target that is too strict can lead to expensive over-engineering, which is exactly what the reliability engineering view warns against. There is also a risk that alerts become another source of noise. And some staff habits, such as checking the yard before a large order, may remain sensible even with good systems.

## Practical next actions

1. **Ask staff where systems let them down.** Spend fifteen minutes with front-line staff listing the failures they work around each week.
2. **Pick three critical systems.** Choose the ones whose failures reach customers and give each a named owner.
3. **Write a reliability target.** Agree one plain-language target per system and how it will be checked.
4. **Add one alert.** Set up a notification for the most common silent failure, sent to the owner, not the counter.
5. **Review monthly.** Compare actual reliability against the target and decide whether to fix or move on.

## Common questions

### Why aim for less than perfect reliability?

Reliability engineering practice holds that 100% is the wrong target because each extra step costs disproportionately more. A target matched to the real business risk is affordable and makes it clear when action is needed.

### How is this a wellbeing issue rather than an IT issue?

The World Health Organization lists lack of control over workload and unclear roles among psychosocial risks at work. Unreliable systems create both for the people who face customers, so the effect shows up as stress and lost confidence.

### What is the smallest useful first step?

Ask front-line staff which failures they work around and log each one as a system error for a month. That record alone usually shows which system to fix first.
