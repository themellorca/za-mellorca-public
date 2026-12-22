---
hub: impact
record_id: CPS-244
slug: high-availability-failover-never-tested-resilience-only-on-paper-cost
title: Paying for High Availability That Has Never Been Tested
description: A standby server and a resilience premium on the hosting invoice look like protection. Until someone switches over for real, nobody knows whether the failover works, and many first discover it does not during the outage it was meant to prevent.
lead: A standby server and a resilience premium on the hosting invoice look like protection. Until someone switches over for real, nobody knows whether the failover works, and many first discover it does not during the outage it was meant to prevent.
category: Business Continuity
published_date: 2026-12-22
updated_date: 2026-12-22
eyebrow: Business Continuity
commercial_domain: Business Continuity
primary_pain: The business pays every month for standby servers or high availability hosting but has never switched over to prove the failover works
primary_cost_mechanism: Recurring resilience premiums that deliver no protection, full outages during the failures they were bought to absorb, emergency after-hours recovery and data reconstruction, and contractual or reputational damage when a supposedly protected service stops
sources:
  - REL12-BP04 Test resiliency using chaos engineering - Reliability Pillar | https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_testing_resiliency_failure_injection_resiliency.html
  - Architecture strategies for disaster recovery - Microsoft Azure Well-Architected Framework | https://learn.microsoft.com/en-us/azure/well-architected/reliability/disaster-recovery
related:
  - A Recovery Plan That Depends on One Person Is Not a Plan | /impact/recovery-plan-depends-on-one-employee-unavailable-person-financial-risk/
  - Backups the attacker can reach: The cost of never testing recovery under attack | /impact/backups-not-tested-against-attackers-ransomware-destroys-recovery-options-cost/
  - How long until we are back? The cost of not knowing your recovery time | /impact/not-knowing-recovery-time-after-major-outage-unplanned-downtime-cost/
summary: A standby server and a resilience premium on the hosting invoice look like protection. Until someone switches over for real, nobody knows whether the failover works, and many first discover it does not during the outage it was meant to prevent.
layout: plain
---
## The standby server that was never switched on

An online retailer in Cape Town pays its hosting provider for a "high availability" package: a second database server in another data centre, kept in sync with the first, ready to take over if the primary fails. The monthly invoice is roughly double what a single server would cost. For three years nothing goes wrong. Then, on the first morning of a big sale, the primary data centre loses power and its generator fails to start. The standby is there, but the website configuration still points at the old database address, the payment integration only accepts traffic from the primary server's IP address, and the person who knows how to promote the standby is on leave. The shop is offline for most of the day. The business had paid for resilience every month; it had never checked that the resilience worked.

## Resilience on paper

High availability is a design promise: if one component fails, another takes over with little or no interruption. The promise depends on many details that only show up when the switch actually happens:

- Whether the standby has current data, or has quietly stopped replicating weeks ago.
- Whether applications, integrations and users can find the standby, through updated addresses, DNS records or load balancers.
- Whether firewall rules, certificates, credentials and third-party allow-lists include the standby.
- Whether the standby has enough capacity to carry the full load, not only a test load.
- Whether someone knows the procedure, has the access to run it, and can decide when to run it.
- Whether there is a plan to move back once the primary is repaired.

Any one of these can turn an automatic failover into a long manual recovery. None of them can be confirmed by reading the hosting contract.

## What the major cloud providers say

The large platforms are explicit that design alone is not enough. Amazon Web Services' reliability guidance on [testing resiliency with fault injection](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_testing_resiliency_failure_injection_resiliency.html) lists "designing for resiliency, but not verifying how the workload functions as a whole when faults occur" as a common anti-pattern. It recommends deliberately injecting faults, such as the loss of a server or a forced database failover, under controlled conditions and with stop conditions in place, to confirm that recovery procedures will work in a real event, and it recommends doing this regularly rather than once.

Microsoft's Well-Architected guidance on [disaster recovery strategy](https://learn.microsoft.com/en-us/azure/well-architected/reliability/disaster-recovery) says a recovery plan is only meaningful when validated under realistic conditions. It describes a range of exercises, from tabletop walk-throughs that help people practise their roles to production-level drills, and notes that production drills are the only way to verify that a plan meets its recovery time and recovery point targets. It also recommends treating failback, moving work back to the original site, as a separate process with its own plan, and reviewing the plan at least every six months.

## How untested failover becomes cost

The figures below are illustrative.

### The premium paid for nothing

If a high availability package adds R9,000 a month to hosting costs, that is R108,000 a year. If the failover does not work when needed, the business has paid that premium for a comforting line on an invoice. Worse, because it believed it was protected, it may not have prepared any other fallback.

### The outage it was meant to prevent

The retailer in the example lost most of a sale day. If that day would normally bring in R400,000 in orders at a 25% gross margin, the direct margin lost is around R100,000, before counting customers who went elsewhere and did not return. Understanding this figure is the starting point described in [not knowing the hourly cost of downtime](/impact/not-knowing-hourly-cost-of-downtime/).

### Emergency recovery costs

An unplanned manual failover is done at the worst time, by whoever can be reached, often at after-hours rates. Specialists may be called in to diagnose replication problems. Any data written to the primary after replication stopped may need to be reconstructed by hand.

### Contractual and reputational exposure

Businesses that promise availability to their own customers, or that process payments and personal information, may face penalties, chargebacks or difficult conversations with clients and regulators when a supposedly protected service goes down.

## Why failover goes untested

Testing feels risky: deliberately switching off a production server seems like inviting the outage you are trying to avoid. It requires planning, a maintenance window and coordination between the business, the hosting provider and any software vendors. Nobody owns the test, because the hosting provider sold the feature and the business assumes the provider tests it, while the provider assumes the customer will request a test if they want one. And as long as nothing has failed, there is no pressure. The same dynamic leaves teams unprepared for outages generally, as described in [never practising a technology outage](/impact/never-practising-technology-outage-operations-confusion-prolonged-interruption-cost/).

## What tested resilience looks like

A business with resilience it can rely on does a few things consistently. It writes down what the failover is supposed to achieve, such as how long the switch should take and how much recent data could be lost. It agrees a test with the hosting provider, starting with a walk-through, then a test in a non-production copy, then a planned switch of the real service during a quiet period. It measures the actual time and data loss against the targets. It records every manual step that was needed and removes or documents them. It plans and tests the move back. And it repeats the exercise at least once a year, and after any significant change to the environment.

Where testing shows that the business does not really need instant failover, the honest result may be a cheaper design: good backups and a well-rehearsed restore can be enough for systems that can tolerate a few hours of downtime. Testing tells you which you have, and which you need. Restore testing is covered in [backups that are never tested](/impact/backups-never-tested-restore-financial-cost/). Designing and proving this kind of setup is part of our [digital infrastructure](/services/digital-infrastructure/) work, and the wider issues are gathered under [resilience and key-person risk](/topics/resilience-and-key-person-risk/).

## The commercial trigger point

Natural moments to test include a hosting contract renewal, a planned peak trading period, a change of provider, the arrival of a large customer with availability requirements, or a real incident elsewhere that prompts the question: would ours have worked? Testing before a peak period is far cheaper than discovering the answer during one.

## Practical next actions

1. **Find out what you are paying for.** Ask your hosting provider to describe in writing what the high availability or standby service does, how failover is triggered and who performs it.
2. **Set targets.** Agree how long each critical service may be down and how much recent data you could afford to lose.
3. **Check replication now.** Confirm that the standby is current, and ask how you would be alerted if replication stopped.
4. **Run a walk-through.** Step through the failover procedure on paper with the provider and your own staff, noting every address, certificate and allow-list that must change.
5. **Schedule a real test.** Plan a controlled failover in a quiet period, measure the result against your targets, and test the move back.
6. **Decide whether the premium is justified.** If testing shows you do not need instant failover, consider a cheaper design with rehearsed restores.

## Common questions

### Isn't testing failover risky for a live system?

It carries some risk, which is why it should be planned, staged and done in a quiet window with a way to stop. An untested failover carries more risk, because it will be tried for the first time during a real outage.

### Doesn't the hosting provider test this for us?

Providers usually test their own platform, not your applications, integrations and procedures on top of it. Ask specifically whether they will run a failover test of your service and what it covers.

### How often should we test?

At least once a year, and after any significant change to applications, hosting or integrations. Critical services may justify more frequent smaller tests.
