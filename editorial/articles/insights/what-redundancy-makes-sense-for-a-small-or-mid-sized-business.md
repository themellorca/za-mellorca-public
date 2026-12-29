---
hub: insights
record_id: INS-414
slug: what-redundancy-makes-sense-for-a-small-or-mid-sized-business
title: What Redundancy Makes Sense for a Small or Mid-Sized Business?
description: Redundancy is a spare for something you cannot afford to lose. The layers worth duplicating in most smaller businesses, from connectivity and power to accounts, data and people, and the ones usually not worth it.
lead: Redundancy is a spare for something you cannot afford to lose. The layers worth duplicating in most smaller businesses, from connectivity and power to accounts, data and people, and the ones usually not worth it.
category: Data and Systems
published_date: 2026-12-29
updated_date: 2026-12-29
eyebrow: Data and Systems
sources:
  - Architecture Strategies for Designing for Redundancy - Microsoft Azure Well-Architected Framework | https://learn.microsoft.com/en-us/azure/well-architected/reliability/redundancy
  - Shared Responsibility Model - Amazon Web Services (AWS) | https://aws.amazon.com/compliance/shared-responsibility-model/
  - Section 19 Security measures on integrity and confidentiality of personal information - POPIA | https://popia.co.za/section-19-security-measures-on-integrity-and-confidentiality-of-personal-information/
related:
  - When Real-Time Data Becomes Operationally Important | /insights/when-real-time-data-becomes-operationally-important/
  - How to Design for Reliability Without Overengineering | /insights/how-to-design-for-reliability-without-overengineering/
  - What a Trusted Operational Data Foundation Looks Like | /insights/what-a-trusted-operational-data-foundation-looks-like/
summary: Redundancy is a spare for something you cannot afford to lose. The layers worth duplicating in most smaller businesses, from connectivity and power to accounts, data and people, and the ones usually not worth it.
layout: plain
---
Redundancy simply means having a spare: a second way of doing something if the first one fails. Large organisations duplicate data centres, networks and entire platforms. Small and mid-sized businesses cannot and should not do the same. But "no redundancy at all" is just as wrong, and it is common. One internet line, one admin account, one person who knows the systems, one copy of critical data in one vendor's platform.

The question is which spares are worth having. This article works through the layers where redundancy usually pays off for smaller businesses and the ones where it usually does not.

## Start with what you cannot afford to lose

Redundancy is insurance, and like insurance it should match the size of the risk. Before buying spares, decide which business flows matter most and how long each can be interrupted. The Azure Well-Architected guidance on [designing for redundancy](https://learn.microsoft.com/en-us/azure/well-architected/reliability/redundancy) frames it this way: use redundancy to contain problems so that one failing component does not take down the whole system, apply it to critical flows, and recognise that more redundancy means more cost that should be reviewed regularly.

With that in mind, here are the layers to consider.

## Layer 1: connectivity

If staff cannot reach cloud systems, it does not matter how reliable those systems are. For most office-based businesses a second internet connection from a different provider, ideally over a different technology such as fibre plus a mobile or fixed-wireless link, is one of the best-value redundancy investments available. Configure the router to switch automatically and test it.

**Usually worth it:** yes, for any business whose daily work depends on cloud systems.

## Layer 2: power for network and critical devices

South African businesses know the cost of power interruptions well. Even when the grid is stable, a short outage can drop the network, card machines and the one desktop that runs a scheduled export. A small uninterruptible power supply for the router, switch, card machines and any locally hosted equipment is inexpensive. Longer backup for the whole office is a bigger decision that depends on how much work can move to laptops and mobile devices.

**Usually worth it:** yes for network and payment devices; full-office backup depends on the business.

## Layer 3: administrator access

If the only administrator account for a critical system belongs to one person, losing that person or their phone can lock the business out. Every important platform should have at least two administrators, using business-owned accounts, with recovery methods that do not depend on one individual's device. This costs almost nothing.

**Usually worth it:** always.

## Layer 4: copies of critical data

Cloud vendors protect their infrastructure, but responsibility for your data is shared. AWS's description of its [shared responsibility model](https://aws.amazon.com/compliance/shared-responsibility-model/) is a clear example: the provider secures the underlying infrastructure while customers remain responsible for their data and how access to it is configured. A deleted record, a bad import or a compromised account is your problem, not the vendor's.

For critical data, such as customer records, financial records and key documents, keep a regular export or backup in a separate location you control, and test restoring it. In South Africa, safeguarding personal information against loss is also an obligation under [section 19 of POPIA](https://popia.co.za/section-19-security-measures-on-integrity-and-confidentiality-of-personal-information/).

**Usually worth it:** yes, for data you cannot rebuild.

## Layer 5: people

The most common single point of failure in smaller businesses is a person. If one administrator, bookkeeper or contractor is the only one who can operate a critical system, their absence is an outage. A trained backup person, current documentation and shared access arrangements are a form of redundancy. Our article on [knowing whether your business depends too much on one person](/insights/how-to-know-whether-your-business-depends-too-much-on-one-person/) explores this further.

**Usually worth it:** always, for critical systems.

## Layer 6: manual fallbacks

For each critical flow, a tested manual alternative is redundancy in its simplest form. A paper or simple-form order capture, a phone list of key customers, an alternative way to take payment. Fallbacks cover many different causes of failure at once.

**Usually worth it:** yes, provided they are written down and rehearsed.

## Layers that are usually not worth duplicating

- **Entire SaaS platforms.** Running two CRMs or two accounting systems in parallel "just in case" doubles cost and creates data consistency problems. Rely on the vendor's redundancy plus your own data copies and fallbacks.
- **Multiple cloud providers for small workloads.** Spreading a modest workload across clouds adds complexity that usually outweighs the benefit at small scale.
- **Premium high-availability tiers for non-critical systems.** Pay for them only where the business flow justifies it.
- **Untested spares.** A backup that has never been restored, or a failover that has never been switched to, gives false comfort. If you will not test it, think twice about paying for it.

## Test your spares

Redundancy only helps if it works when needed. Once or twice a year, unplug the main internet line, restore a sample of data from backup, have the backup administrator log in, and run one manual fallback. Note what failed and fix it. These tests often reveal small problems, like expired recovery codes or a backup that silently stopped months ago.

## A hypothetical example

Consider a hypothetical George veterinary practice with one fibre line, one practice-management administrator and no exports of client records. A fibre cut took them offline for most of a day. Afterwards, they added a fixed-wireless backup line with automatic failover, a small UPS for the network and card machines, a second administrator, and a weekly export of client and billing records to a separate storage account. The total cost was modest, and the next outage lasted about a minute.

Choosing the right spares is part of designing sound [digital infrastructure](/services/digital-infrastructure/). For more on the theme, see our [resilience and key-person risk](/topics/resilience-and-key-person-risk/) topic and our article on [which digital systems are actually infrastructure](/insights/which-digital-systems-are-actually-infrastructure/).

## Practical next actions

1. List your critical business flows and how long each can be interrupted.
2. Add a second internet connection with automatic failover if daily work depends on cloud systems.
3. Put network and payment devices on a small UPS.
4. Ensure every important platform has at least two business-owned administrator accounts with independent recovery.
5. Set up regular exports of critical data to a separate location you control, and test restoring them.
6. Write and rehearse a manual fallback for each critical flow, and test all spares once or twice a year.

## Common questions

### Do cloud systems still need backups?

Yes. Vendors protect their infrastructure, but deleted records, bad imports and compromised accounts are usually the customer's responsibility. A separate copy of critical data protects against those.

### Is a second internet line worth the cost?

For businesses whose daily work depends on cloud systems, usually yes. It is one of the cheapest ways to avoid a full day of lost work.

### Should we run two of the same platform for safety?

Generally not. It doubles cost and creates data consistency problems. Data copies, manual fallbacks and the vendor's own redundancy usually cover the risk better.
