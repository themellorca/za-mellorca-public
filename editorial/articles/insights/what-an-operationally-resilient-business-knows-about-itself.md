---
hub: insights
record_id: INS-350
slug: what-an-operationally-resilient-business-knows-about-itself
title: What an Operationally Resilient Business Knows About Itself
description: Resilience starts with self-knowledge: the services that matter, what they depend on, who can recover them, which suppliers they rely on, how much downtime they tolerate, and whether that is current.
lead: Resilience starts with self-knowledge: the services that matter, what they depend on, who can recover them, which suppliers they rely on, how much downtime they tolerate, and whether that is current.
category: Data and Systems
published_date: 2026-12-25
updated_date: 2026-12-25
eyebrow: Data and Systems
sources:
  - Principle A3 Asset Management | https://www.ncsc.gov.uk/collection/cyber-assessment-framework/caf-objective-a-managing-security-risk/principle-a3-asset-management
  - Asset management | https://www.ncsc.gov.uk/guidance/asset-management
related:
  - When Real-Time Data Becomes Operationally Important | /insights/when-real-time-data-becomes-operationally-important/
  - How Databases Support Everyday Business Operations | /insights/how-databases-support-everyday-business-operations/
  - What a Trusted Operational Data Foundation Looks Like | /insights/what-a-trusted-operational-data-foundation-looks-like/
summary: Resilience starts with self-knowledge: the services that matter, what they depend on, who can recover them, which suppliers they rely on, how much downtime they tolerate, and whether that is current.
layout: plain
---
An operationally resilient business knows six things about itself: which of its services matter most, what each of those services depends on, who holds the knowledge to run and recover them, which outside suppliers it relies on, how long each service can be down before real harm is done, and whether that information is still true. It does not need to know everything about every system. It needs accurate, current answers to those questions for the few services that keep the business alive, written down where people can find them during a crisis.

Resilience is often discussed in terms of backups, generators and spare laptops. Those matter, but they are responses. What determines whether a business recovers quickly from a failed system, a supplier collapse, a cyber incident or the sudden loss of a key person is mostly self-knowledge. Businesses that recover well already knew what had been hit, what it was connected to and who could fix it. Businesses that struggle spend the first day finding out.

## 1. Which services matter most

Start from the outside in. A resilient business can name, in plain language, the handful of things it does for customers or for itself that must keep working: taking orders, dispatching stock, invoicing and collecting payment, paying staff, answering customer queries. These are services, not systems. A service such as "invoice and collect" might depend on an accounting package, a payment gateway, a bank feed and a person who reconciles them.

The UK's National Cyber Security Centre frames its [asset management principle](https://www.ncsc.gov.uk/collection/cyber-assessment-framework/caf-objective-a-managing-security-risk/principle-a3-asset-management) in exactly this way: organisations are expected to know everything needed to deliver, maintain or support the systems behind their essential functions, and to prioritise assets by their importance to those functions. The order matters. You identify what is essential first, then work out what supports it.

## 2. What each critical service depends on

For each critical service, a resilient business can trace the chain of dependencies: the software, the data, the integrations between them, the devices and network, the power and connectivity, and the people. The same NCSC principle names three kinds of dependency to map: between assets under your control, on elements of the supply chain such as power, and on key staff whose knowledge is critical to operations.

In South Africa, the power and connectivity layer is not theoretical. A business that has mapped its dependencies knows which services stop when the electricity does, which keep running on backup, and which depend on a provider's infrastructure that may itself be affected. Our guide to [identifying the systems your business actually depends on](/insights/how-to-identify-the-systems-your-business-actually-depends-on/) walks through building this map.

## 3. Who holds the knowledge

The NCSC lists, among the signs that an organisation has not achieved good asset management, knowledge needed to manage, operate or recover an essential function being held by one or two key individuals with no succession plan. That is a precise description of many small and mid-sized businesses.

A resilient business knows, for each critical service, who can run it day to day, who can recover it when it fails, and who is the backup for each. Where the answer is one person, it knows that too, and has either a plan to spread the knowledge or a conscious acceptance of the risk. Our article on [how to tell whether your business depends too much on one person](/insights/how-to-know-whether-your-business-depends-too-much-on-one-person/) offers a quick diagnostic.

## 4. Which suppliers it relies on, and on what terms

Most of a modern small business's systems are run by someone else: cloud software providers, payment processors, hosting companies, internet service providers and IT contractors. A resilient business has a list of these, showing which critical service each supports, who the account owner is inside the business, how to contact support, and what happens to the business's data if the relationship ends. It also knows which suppliers it could replace quickly and which would take months.

## 5. How long each service can be down

A resilient business has decided, in advance, how long each critical service can be unavailable before the harm becomes serious, and how much data it can afford to lose. For a retailer, card payments might tolerate minutes; monthly management reporting might tolerate a week. These tolerances turn vague worry into priorities. They tell you where to spend on redundancy and which recovery procedures to rehearse first. Without them, every outage feels equally urgent, and the business tends to protect what is visible rather than what is vital.

## 6. Whether all of this is still true

Self-knowledge decays. Staff leave, systems are added, integrations change and suppliers are swapped. The NCSC's [asset management guidance](https://www.ncsc.gov.uk/guidance/asset-management) stresses that asset management is not about making lists or databases that never get used; it is about accurate, authoritative information that people can act on. It recommends recording changes as they happen, noting when information was last confirmed, and checking records against other sources such as procurement and billing. For a business with only a handful of assets, it accepts that manual records can work, provided they are reviewed regularly.

In practice, that means tying updates to events that already happen: a new subscription, a staff departure, a new integration, a supplier change. It also means a regular review, perhaps quarterly, in which someone checks the service map against reality. A simple test is to compare the list of software subscriptions on the business's card and bank statements with the list of systems on the map. Anything on one but not the other is a gap.

## Where this knowledge should live

All six answers belong in one place that is reachable when the systems themselves are down: a shared document that is also kept offline, or a printed copy in a known location for the most critical pages. The format matters less than the ownership. One person should be responsible for keeping it current, even if many people contribute. Where data is spread across systems, it also helps to be clear about [which system is the record for what](/insights/what-a-system-of-record-is-and-why-it-matters/), so that recovery restores the right source.

## What resilient businesses do with the knowledge

The point of this self-knowledge is action. A business that knows its critical services, dependencies and tolerances can test recovery for the services that matter, rather than everything. It can spot single points of failure, whether a person, a supplier or a device, and decide which to remove. It can make investment choices with a clear rationale. And when something does fail, it can spend its first hour restoring service rather than investigating what it owns.

If you are unsure what your business knows about itself, an independent [digital systems audit](/services/digital-systems-audit/) is a structured way to build the first version of this picture. Related reading is gathered on the [resilience and key-person risk](/topics/resilience-and-key-person-risk/) topic page.

## Practical next actions

1. List the five to eight services your business cannot do without, described in plain language rather than by system name.
2. For each service, write down the software, data, integrations, power and connectivity, suppliers and people it depends on.
3. Mark every point where only one person can run or recover a service, and decide whether to spread that knowledge or accept the risk.
4. Agree how long each service can be unavailable and how much data you can afford to lose, and use those limits to order your recovery work.
5. Keep the whole picture in one owned document with an offline copy, and review it quarterly against your subscription and supplier records.

## Common questions

### Is operational resilience only for large or regulated businesses?

No. The principles come from guidance written for larger organisations, but the questions are the same for a business of twenty people. A small business simply has fewer services and dependencies to map, which makes the exercise quicker.

### How detailed does the dependency map need to be?

Detailed enough to act on during an incident. Listing each critical service's systems, suppliers, people and power needs is usually sufficient; you can add technical detail later for the services that turn out to be most fragile.

### How often should we update this information?

Update it whenever something it describes changes, such as a new system, a supplier switch or a staff departure, and review the whole picture regularly. A quarterly check against your subscriptions and suppliers catches most of what slips through.
