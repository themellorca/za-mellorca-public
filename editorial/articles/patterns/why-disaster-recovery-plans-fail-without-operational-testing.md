---
hub: patterns
record_id: PAT-341
slug: why-disaster-recovery-plans-fail-without-operational-testing
title: Why Disaster Recovery Plans Fail Without Operational Testing
description: The recovery plan was written for the audit, signed and filed. Nobody has run it. When a real failure comes, the steps are out of date, the contacts have left and the timings were guesses.
lead: The recovery plan was written for the audit, signed and filed. Nobody has run it. When a real failure comes, the steps are out of date, the contacts have left and the timings were guesses.
category: Cloud, Infrastructure & Reliability
published_date: 2026-12-25
updated_date: 2026-12-25
eyebrow: Cloud, Infrastructure & Reliability
pattern_family: Cloud, Infrastructure & Reliability
observable_condition: A disaster recovery plan exists and is cited to clients or auditors, but it has never been exercised, and it names systems, suppliers and people that have since changed.
primary_identification: Untested recovery capability: the plan was treated as a document to produce rather than a practice to maintain, so recovery steps and timings drift from reality without anyone noticing.
commercial_value_dimensions: Uptime, revenue protection, client trust in recovery commitments and resilience
sources:
  - https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-34r1.pdf | https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-34r1.pdf
  - REL12-BP05 Conduct game days regularly - Reliability Pillar | https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_testing_resiliency_game_days_resiliency.html
related:
  - When nobody knows which services depend on which systems | /patterns/when-nobody-knows-which-services-depend-on-which-systems/
  - The Cost of Environments That Drift Apart | /patterns/the-cost-of-environments-that-drift-apart/
  - Why Infrastructure Visibility Matters to Business Operations | /patterns/why-infrastructure-visibility-matters-to-business-operations/
summary: The recovery plan was written for the audit, signed and filed. Nobody has run it. When a real failure comes, the steps are out of date, the contacts have left and the timings were guesses.
layout: plain
---
## Observable condition

A medical billing bureau in Pretoria processes claims for several hundred practices. Three years ago, a large medical scheme asked for evidence of business continuity, so the bureau commissioned a disaster recovery plan. It is a thorough document: a list of systems, a recovery order, target recovery times, a call tree and step-by-step instructions for restoring the claims platform on standby servers. It was signed by the directors and filed.

Since then the bureau has moved its document storage to a cloud service, replaced its phone system, changed its internet provider and lost two of the five people named in the call tree. The plan has never been exercised. When a storage failure took the claims platform offline one Monday morning, the team opened the plan and found that the standby server it referred to had been decommissioned, the restore instructions assumed software versions that no longer existed, and the recovery time of four hours had never been measured. Claims submission stopped for most of the week.

## Realisation

The realisation is that a disaster recovery plan is a hypothesis, not a capability. It describes what the business believes will happen in a crisis. Until people have actually followed it, under realistic conditions, nobody knows whether the steps work, whether the timings are achievable or whether the people named still know their roles.

Plans also decay. Every system change, supplier change and staff change quietly invalidates part of the document. A plan that was accurate on the day it was signed can be largely fiction two years later, without anyone having done anything wrong.

**Realisation prompt:** open your recovery plan and check three things: is every system it names still in use, is every person it names still employed, and when was any part of it last performed?

## Identification

This is a pattern of untested recovery capability. The visible symptom is a recovery plan that exists on paper and is referred to with confidence, but has never been run end to end. The common assumption is that having a plan means the business can recover. The structural cause is that the plan was treated as a document to produce rather than a practice to maintain, so nothing connects it to the changing reality of systems and people.

It differs from [why backups do not equal business resilience](/patterns/why-backups-do-not-equal-business-resilience/). That pattern is about having copies of data without the ability to keep operating. This one is about having a written recovery procedure that has never been proved, so the business does not know whether its recovery promises are real.

## Diagnosis

- **Written for compliance.** The plan was produced to satisfy a client, auditor or insurer, and success was measured by its existence.
- **No exercise schedule.** There is no agreed frequency for walking through or performing the plan, and no owner responsible for doing so.
- **Unmeasured recovery targets.** Recovery time and data loss targets were estimated, not timed in an actual restore.
- **No link to change.** When systems, suppliers or staff change, nobody checks what that does to the plan.
- **Technical scope only.** The plan covers restoring servers but not how the business keeps working, who decides, or who tells clients.

## Commercial impact

The commercial value at stake is uptime, revenue protection and resilience. An untested plan tends to fail at the worst moment, so outages last longer than the business promised. For a bureau whose clients depend on daily claims submission, every extra day of downtime is lost fee income, delayed cash for its clients and a real risk of losing accounts.

There is also a credibility cost. Recovery targets quoted to clients, schemes or insurers become commitments. When a real incident shows those targets were never achievable, the damage to trust can outlast the outage itself.

Finally, the business pays for false comfort. Directors believe a risk is managed and so do not invest in the redundancy, documentation or training that would actually reduce it.

## Common misidentification

The first misreading is that the plan failed because the incident was unusual. Most recovery failures come from ordinary drift: retired servers, changed passwords and departed staff, not exotic disasters.

The second is to respond by rewriting the plan in more detail. A longer document that is still never exercised will decay in the same way.

The third is to treat testing as too risky or disruptive. Exercises can start as discussions around a table and progress to restoring a single system in an isolated environment, without touching production.

## Possibility

The possibility is a recovery capability that is proved regularly and kept current. Exercises reveal the gaps while there is still time to fix them, give staff practice in their roles and produce real recovery timings the business can stand behind.

The US National Institute of Standards and Technology, in its [contingency planning guide, SP 800-34](https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-34r1.pdf), describes a programme of testing, training and exercises. It distinguishes tabletop exercises, which are discussion-based and do not involve deploying equipment, from functional exercises, in which staff perform their duties in a simulated operational environment, and it treats the plan as a living document that must be maintained.

Cloud providers make the same point. The AWS Well-Architected guidance on [conducting game days regularly](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_testing_resiliency_game_days_resiliency.html) lists as anti-patterns documenting procedures but never exercising them, and excluding business decision makers from the exercises.

## Intervention

Begin with a tabletop walk-through. Gather the people named in the plan, choose a realistic scenario such as the loss of the main business system on a Monday morning, and walk through the plan step by step. Record every point where a system, contact or instruction is out of date.

Fix those gaps, then perform a functional test of the most critical recovery: restore the core system from backup into an isolated environment and time it. Replace estimated recovery targets with measured ones, and tell clients only what you can actually achieve.

Include the business side. Exercise who decides to invoke the plan, how staff keep working while systems are down and who communicates with clients.

Then make it routine. Set an exercise calendar, assign an owner, and add a step to every system or supplier change that asks what it means for the recovery plan.

## Practical next actions

1. Check every system, supplier and person named in your recovery plan against current reality.
2. Run a tabletop walk-through of one realistic outage scenario with the people named in the plan.
3. Restore your most critical system from backup into an isolated environment and time it.
4. Replace estimated recovery targets with measured ones and update any client commitments.
5. Add the recovery plan to your change process so system and supplier changes trigger a review.
6. Set an exercise calendar with a named owner, alternating discussion and hands-on tests.

## Common questions

### How often should we test our recovery plan?

At least once a year for a full exercise, and after any significant system or supplier change. Shorter tabletop discussions can run more often and are cheap to organise.

### Will testing disrupt our live systems?

It does not have to. Discussion exercises touch no systems, and restores can be performed into isolated environments. Live failover tests are only appropriate once the simpler exercises are passing reliably.

### Who should take part in a recovery exercise?

Everyone the plan depends on: technical staff, the people who decide to invoke it, and those who would communicate with clients. Exercises that only involve IT miss many of the gaps that matter.

## Diagnostic questions

- When was any part of your recovery plan last actually performed?
- Are your recovery time targets measured or estimated?
- Does your plan name people, systems or suppliers you no longer have?
- Does anyone check the plan when systems or suppliers change?
- Does the plan cover how the business keeps working, not just how servers are restored?

## Bottom line

A recovery plan that has never been run is a guess about the future. It decays with every change and tends to fail when it is needed most. Exercise it, measure it and connect it to change, and the business gains a recovery capability it can actually rely on and honestly promise to clients.

## Article summary

If your disaster recovery plan has been signed and filed but never performed, your ability to recover is unknown. Regular exercises turn the document into a capability and protect revenue when something fails. Read more on [resilience and key-person risk](/topics/resilience-and-key-person-risk/), see how our [managed digital operations](/services/managed-digital-operations/) service keeps recovery tested, or request an [infrastructure review](/infrastructure-review/). If this sounds familiar, [start a conversation](/contact/) about proving your recovery plan before you need it.
