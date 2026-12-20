---
hub: impact
record_id: CPS-173
slug: single-physical-location-critical-equipment-connectivity-site-failure-cost
title: One building, one point of failure: The cost of a single-site setup
description: Servers, network equipment, backups and the only internet line often sit in the same building. A fire, flood, theft or extended power failure at that one site can stop the whole business at once.
lead: Servers, network equipment, backups and the only internet line often sit in the same building. A fire, flood, theft or extended power failure at that one site can stop the whole business at once.
category: Business Continuity
published_date: 2026-12-20
updated_date: 2026-12-20
eyebrow: Business Continuity
commercial_domain: Business Continuity
primary_pain: Critical servers, network equipment, backups and internet connectivity are all concentrated at one physical location, so a single site event stops the business
primary_cost_mechanism: Extended downtime after fire, flood, theft or power failure, loss of on-site backups along with primary systems, emergency replacement of equipment at premium prices, lost revenue and customer attrition during prolonged recovery
sources:
  - Business Continuity Plan (BCP) - Disaster Recovery of Workloads on AWS: Recovery in the Cloud | https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/business-continuity-plan-bcp.html
  - IT Disaster Recovery Plan | https://www.ready.gov/it-disaster-recovery-plan
related:
  - One backup method, no fallback: The financial cost of a single point of recovery | /impact/single-backup-method-no-recovery-fallback-cost/
  - A Recovery Plan That Depends on One Person Is Not a Plan | /impact/recovery-plan-depends-on-one-employee-unavailable-person-financial-risk/
  - Rebuilding from memory: The cost of undocumented system configuration | /impact/undocumented-critical-system-configuration-rebuilding-from-memory-cost/
summary: Servers, network equipment, backups and the only internet line often sit in the same building. A fire, flood, theft or extended power failure at that one site can stop the whole business at once.
layout: plain
---
## The burst geyser above the server cupboard

A wholesale distributor in Germiston keeps everything important in one cupboard: the server that runs stock and invoicing, the firewall, the router for its fibre line, the switch that connects the warehouse scanners, and a backup drive. Over a long weekend, a geyser in the ceiling bursts. By Tuesday morning the cupboard is flooded. The server, the network equipment and the backup drive are all damaged. The fibre line terminates in the same cupboard. The business has no system, no connectivity and no local copy of its data. An older offsite copy exists, but it is two weeks out of date, and there is nowhere to restore it.

None of the individual decisions was unusual. Putting equipment in one secure room is sensible. The trouble is that it turned the room into a single point of failure for the whole business.

## Why small businesses concentrate everything in one place

Concentration is natural. There is one office or one warehouse, one comms room and one fibre entry point. Equipment is bought over time and placed where there is space and power. Backups are kept near the server because that is easy. Over the years, the business ends up with every critical component sharing the same risks: the same roof, the same power supply, the same access controls and the same cable route.

In South Africa, common site-level events include theft of equipment or cables, extended power interruptions that outlast battery backup, water damage, fire, and building access problems such as unrest or landlord disputes. Any one of them can take every system down together.

## What continuity planning asks you to consider

Ready.gov's [IT disaster recovery plan guidance](https://www.ready.gov/it-disaster-recovery-plan) asks businesses to plan for losing the computer room environment, the hardware, connectivity to a service provider, software applications and data, and to keep copies of program software so it can be reinstalled on replacement equipment. Each of those losses becomes far more likely to happen together when everything sits in one place.

The AWS whitepaper on [business continuity planning for disaster recovery](https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/business-continuity-plan-bcp.html) adds two useful principles. First, a business impact analysis should quantify the impact of disruption and determine how quickly each workload needs to be available. Second, recovery strategy should be proportionate: highly critical workloads may justify protection across separate locations, while for less critical ones an informed decision to accept the risk can be valid. The point is to decide deliberately rather than by accident.

## How single-site dependency becomes cost

The figures below are illustrative.

### An outage measured in days, not hours

When the site is lost, recovery cannot start until replacement equipment and a place to run it are found. If a distributor invoicing R120,000 a day is down for five working days, that is R600,000 of delayed or lost sales, before counting customers who move to competitors.

### Backups lost with the primary systems

A backup drive next to the server is a copy, not a recovery capability, when the whole room is affected. The risk is examined in [backups in the same environment as the systems](/impact/backups-same-environment-losing-both-copies-risk/).

### Emergency purchases at premium prices

Replacing servers, firewalls and switches urgently means paying for stock that is available, not stock that is cheapest, plus courier and after-hours installation fees.

### Connectivity takes longest

New internet lines can take time to install, and a damaged building may not be usable for weeks. The dependency on one line is discussed in [relying on a single internet connection](/impact/single-internet-connection-business-downtime-risk/).

## Why it is tolerated

Site-level events are rare, so the risk feels theoretical. Spreading equipment across sites sounds expensive and complex. And many owners have not noticed that their backups, connectivity and servers share the same location. Ageing on-site hardware increases the exposure, as described in [an ageing server with no replacement date](/impact/ageing-server-no-replacement-date-failure-and-end-of-support-cost/).

## What better looks like

Reducing single-site dependency does not require a second office. Proportionate steps include keeping at least one current backup copy offsite or in the cloud, moving suitable workloads to cloud services so they are not tied to the building, adding a second connectivity path that enters the building differently or uses a mobile network, and documenting where the business would operate if the site were unavailable. Critical equipment can be protected with better physical placement, away from water pipes, with adequate power protection. The aim is that losing the building means a difficult week, not the end of the business.

These decisions are part of sound [digital infrastructure](/services/digital-infrastructure/) design and belong in any serious look at [resilience and key-person risk](/topics/resilience-and-key-person-risk/).

## Practical next actions

1. **Walk the site.** List every critical component and where it physically sits: servers, network equipment, backup devices, connectivity entry points and power protection.
2. **Mark what shares a location.** Any system whose primary copy, backup and connectivity are in the same room is a single-site risk.
3. **Get one backup copy offsite.** Use a cloud backup or a rotated offsite copy so the latest data survives a site loss.
4. **Review which workloads could move off-site.** Email, files and many business applications can run from cloud services.
5. **Add an alternative connectivity path.** A mobile data router or a second line from a different provider reduces dependence on one cable route.
6. **Write a site-loss plan.** Where would staff work, what equipment would be needed and who would order it?
7. **Fix the obvious physical risks.** Move equipment away from water sources, check power protection and secure the room.

## Common questions

### Does moving to the cloud remove single-site risk?

It reduces it for the systems moved, but staff still need connectivity and devices to reach them. The office internet line and network equipment can remain a single point of failure.

### Is an offsite backup enough?

It protects the data, which is essential. You also need somewhere to restore it and a way to connect, so plan for equipment and connectivity as well.

### How do we decide how much to spend?

Compare the cost of a week without the site against the cost of each protective step. Start with the cheapest steps that protect the most critical functions, such as offsite backup and alternative connectivity.

A single building will always carry some risk. What matters is whether losing it is a recoverable inconvenience or an event that takes every system, every copy and every connection down at the same time.
