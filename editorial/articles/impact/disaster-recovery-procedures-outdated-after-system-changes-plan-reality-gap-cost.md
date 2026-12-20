---
hub: impact
record_id: CPS-170
slug: disaster-recovery-procedures-outdated-after-system-changes-plan-reality-gap-cost
title: When the recovery plan no longer matches your systems
description: Recovery procedures are written once, then the business moves to new software, adds cloud services and replaces servers. When disaster strikes, the plan describes systems that no longer exist and misses the ones that matter.
lead: Recovery procedures are written once, then the business moves to new software, adds cloud services and replaces servers. When disaster strikes, the plan describes systems that no longer exist and misses the ones that matter.
category: Business Continuity
published_date: 2026-12-20
updated_date: 2026-12-20
eyebrow: Business Continuity
commercial_domain: Business Continuity
primary_pain: Disaster recovery procedures were written for an earlier set of systems and have not been updated after software, server, cloud or supplier changes
primary_cost_mechanism: Longer outages while staff discover that documented steps no longer work, emergency support fees, missed recovery targets, data loss from systems the plan does not cover, and false confidence that delays investment
sources:
  - About recovery plans in Azure Site Recovery - Azure Site Recovery | https://learn.microsoft.com/en-us/azure/site-recovery/recovery-plan-overview
  - SP 800-34 Rev. 1, Contingency Planning Guide for Federal Information Systems - CSRC | https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final
  - Developing your IT recovery plan (ITSAP.40.004) - Canadian Centre for Cyber Security | https://cyber.gc.ca/en/guidance/developing-your-it-recovery-plan-itsap40004
related:
  - Locked out during the emergency: The cost of unreachable recovery credentials | /impact/recovery-credentials-unavailable-during-emergency-delayed-restoration-cost/
  - A Recovery Plan That Depends on One Person Is Not a Plan | /impact/recovery-plan-depends-on-one-employee-unavailable-person-financial-risk/
  - Insurance pays later, downtime costs now: Why cover is not a recovery plan | /impact/insurance-not-substitute-for-tested-recovery-capability-downtime-cost/
summary: Recovery procedures are written once, then the business moves to new software, adds cloud services and replaces servers. When disaster strikes, the plan describes systems that no longer exist and misses the ones that matter.
layout: plain
---
## The plan in the binder

A medical practice group in Bloemfontein wrote a careful recovery plan three years ago. It describes how to restore the patient administration server from the nightly backup tape, who to call at the hardware supplier and how to reconnect the branch practices. Since then, the practice has moved bookings to a cloud system, replaced the tape drive with an online backup service, changed IT providers and added a telephone system that runs over the internet. When ransomware encrypts the remaining on-site server, the practice manager opens the binder. The phone numbers are wrong, the tape drive no longer exists, the cloud booking system is not mentioned and the new provider has never seen the document.

The practice did the hard part. It wrote a plan. What it did not do was keep the plan in step with the systems it was meant to recover.

## How plans drift away from reality

Recovery plans age quickly because the technology they describe keeps changing:

- **Software moves to the cloud**, changing what needs to be backed up and who is responsible for restoring it.
- **Servers and backup methods are replaced**, so the restore steps no longer apply.
- **Suppliers and contacts change**, leaving outdated phone numbers and support agreements.
- **New systems are added**, such as telephony, payment platforms or integrations, which the plan never covered.
- **Staff leave**, including the people named in the plan as responsible for recovery steps.

Each change is reasonable. The problem is that none of them triggers a review of the recovery procedures.

## What good practice expects

The US National Institute of Standards and Technology's [contingency planning guide](https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final) explains how contingency plans relate to the system development life cycle, which means a plan is expected to change as systems change rather than sit on a shelf. Microsoft makes the same point in practical terms in its documentation on [recovery plans in Azure Site Recovery](https://learn.microsoft.com/en-us/azure/site-recovery/recovery-plan-overview): because apps and their dependencies change frequently, it recommends running a test failover for each app every quarter to keep recovery plans up to date.

The Canadian Centre for Cyber Security's guidance on [developing your IT recovery plan](https://cyber.gc.ca/en/guidance/developing-your-it-recovery-plan-itsap40004) lists testing methods from simple checklists and walkthroughs to simulations and full cutover tests, and expects organisations to revise any gaps the tests reveal. A walkthrough against the current system list is often enough to expose a plan that has drifted.

## How an outdated plan becomes cost

The figures below are illustrative.

### Time lost discovering the plan is wrong

The first hours of an incident are the most valuable. If staff spend them following steps that no longer work, calling numbers that are disconnected and searching for systems that have been replaced, the outage lengthens before real recovery starts. For a practice billing R45,000 a day, each lost half-day costs over R20,000 in delayed or lost appointments.

### Systems the plan forgot

A plan that omits a cloud booking system or a payment platform does not include how to recover their data or who to contact. If those systems hold information that is not backed up independently, the loss may be permanent. The gap is explored in [assuming cloud applications back up all business data](/impact/assuming-cloud-applications-back-up-all-business-data-backup-gaps-recovery-cost/).

### Emergency fees and improvised fixes

An IT provider seeing the environment for the first time during a crisis charges for discovery as well as recovery. Improvised fixes often have to be redone properly afterwards.

### False confidence

Perhaps the largest cost is the decision not to invest because a plan exists. Owners who believe they are covered do not budget for testing, documentation or better backups, so the gap grows each year.

## Why it happens

Plans are usually written as a project, often after a scare or for an audit or insurer. Once complete, nobody owns them. Change happens in IT tickets and supplier quotes, while the plan sits in a separate folder. And because disasters are rare, there is no routine moment when the plan is opened. Businesses that never practise an outage, as discussed in [never practising a technology outage](/impact/never-practising-technology-outage-operations-confusion-prolonged-interruption-cost/), do not find out until the real event.

## What better looks like

In a well-run business, the recovery plan has a named owner and a review date. Every significant change, such as a new system, a server replacement, a cloud migration or a new IT provider, includes a step to update the plan. Once a year, the team does a walkthrough: they read each step against the current environment and fix what has changed. Critical systems are test-restored on a schedule. Changes to one application that affect others, discussed in [changing one application breaks other processes](/impact/changing-one-application-breaks-other-processes-undocumented-dependency-cost/), are recorded in the plan as well as in the system.

This is ongoing operational work rather than a one-off project, which is why many businesses fold it into [managed digital operations](/services/managed-digital-operations/) and treat it as part of their wider [resilience and key-person risk](/topics/resilience-and-key-person-risk/) planning.

## Practical next actions

1. **Find the current plan and date it.** If it is more than a year old or predates major system changes, assume it is out of date.
2. **Compare it with today's systems.** List every system the business uses now and mark which are missing from the plan.
3. **Check every contact and supplier.** Call the numbers, confirm support agreements and update names.
4. **Assign an owner and a review date.** One person is responsible for keeping the plan current.
5. **Add a plan update to every change.** Make it a required step when systems, suppliers or providers change.
6. **Run a walkthrough.** Once a year, read through the plan with the people who would carry it out and fix every step that no longer works.

## Common questions

### How often should a recovery plan be updated?

Whenever a significant system or supplier changes, plus a full review at least once a year. Quarterly testing of critical systems is a useful target where the business relies heavily on them.

### What is the quickest way to check whether our plan is out of date?

Compare the systems and contacts in the plan with what the business actually uses today. Any system, supplier or person that does not match is a gap to fix.

### Should our IT provider maintain the plan?

They can maintain the technical steps, but the business should own the plan and its priorities. Make the update part of their agreed work rather than an optional extra.

A recovery plan is only as useful as its match with the systems in use on the day it is needed. Keeping it current costs a few hours a year; discovering it is wrong during an outage costs far more.
