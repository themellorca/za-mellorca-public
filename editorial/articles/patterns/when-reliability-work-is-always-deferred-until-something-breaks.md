---
hub: patterns
record_id: PAT-348
slug: when-reliability-work-is-always-deferred-until-something-breaks
title: When Reliability Work Is Always Deferred Until Something Breaks
description: Certificate renewals, database upgrades and backup tests wait quarter after quarter behind new features, until one of them takes the portal down on rent day.
lead: Certificate renewals, database upgrades and backup tests wait quarter after quarter behind new features, until one of them takes the portal down on rent day.
category: Cloud, Infrastructure & Reliability
published_date: 2026-12-26
updated_date: 2026-12-26
eyebrow: Cloud, Infrastructure & Reliability
pattern_family: Cloud, Infrastructure & Reliability
observable_condition: A list of known maintenance and reliability tasks stays unchanged for months because new features always take priority, until one of the postponed items causes an outage.
primary_identification: Permanently deferred reliability work: no reliability target, no reserved capacity and no rule for when prevention outranks features, so reliability only wins after failure.
commercial_value_dimensions: Uptime, revenue protection, resilience and technical team capacity
sources:
  - Google SRE - Error Budget Policy for Service Reliability | https://sre.google/workbook/error-budget-policy/
  - Google SRE - What is Toil in SRE: Understanding Its Impact | https://sre.google/sre-book/eliminating-toil/
related:
  - Why Scaling Infrastructure Without Architecture Creates Complexity | /patterns/why-scaling-infrastructure-without-architecture-creates-complexity/
  - When Infrastructure Knowledge Lives With One Technical Person | /patterns/when-infrastructure-knowledge-lives-with-one-technical-person/
  - When your website is up but the business process behind it is down | /patterns/when-your-website-is-up-but-the-business-process-behind-it-is-down/
summary: Certificate renewals, database upgrades and backup tests wait quarter after quarter behind new features, until one of them takes the portal down on rent day.
layout: plain
---
## Observable condition

A property management company in Cape Town runs a tenant portal, an in-house billing system and an integration that sends rental invoices to its accounting package. The small technical team keeps a list of reliability work: upgrade the ageing database version, replace a certificate that has to be renewed by hand, test the backups properly, remove a script that fails silently once a month. Every item on the list has been there for more than a year.

Each quarter, the list loses to something more urgent: a new owner reporting feature, a client-specific invoice format, a portal redesign. Then the hand-renewed certificate expires on the first of the month, the portal goes offline on rent day, and the team spends a week firefighting. Afterwards everyone agrees reliability matters. Three weeks later, the next feature request arrives and the list goes back to waiting.

## Realisation

The realisation is that reliability work is not being skipped by accident. It is losing a contest it is designed to lose. Feature work has a visible requester, a deadline and a commercial story. Reliability work prevents something that has not happened yet, so it has no champion until after the failure. Without a rule that decides when reliability takes priority, the decision is made by default, and the default is always "later".

Google's site reliability engineers address this directly with an [error budget policy](https://sre.google/workbook/error-budget-policy/). A service has an agreed reliability target; the gap between that target and perfection is the budget for failure. When the budget is spent, changes stop, except urgent and security fixes, until reliability is back within target. The policy describes this not as punishment but as permission to focus on reliability when the data shows it matters most.

**Realisation prompt:** find the oldest item on your list of technical maintenance work and write down how many times it has been postponed, and for what.

## Identification

This is a pattern of permanently deferred reliability work. The visible symptom is a maintenance backlog that never shrinks, punctuated by outages that turn backlog items into emergencies. The common assumption is that the team lacks time or discipline. The structural cause is that the business has no agreed reliability target and no rule for when reliability work outranks features, so prevention only wins after failure.

It differs from [recurring outages nobody permanently fixes](/patterns/the-pattern-behind-recurring-outages-nobody-permanently-fixes/). That pattern is about the response after an incident. This one is about the planning decision before it: the prevention work that was known, listed and postponed until it became the incident.

## Diagnosis

- **No reliability target.** Nobody has agreed how much downtime or error the business can accept, so there is no way to tell when reliability is slipping.
- **One shared queue.** Reliability items compete in the same list as features, judged by the same commercial arguments they cannot win.
- **Invisible risk.** The backlog describes technical tasks, not the business consequences of leaving them undone.
- **Heroics rewarded.** The people who fix outages are praised; the people who prevent them are not noticed.
- **Manual operational work.** Hand renewals, manual restarts and checks consume the time that could remove them.

## Commercial impact

The commercial value at stake is uptime, revenue protection and resilience. Deferred reliability work does not disappear; it converts into outages at times the business does not choose, often during peak periods such as month-end, rent day or a sales campaign, when the load is highest.

Firefighting is expensive. An outage pulls the whole technical team off planned work, delays the features that won the priority contest and often needs emergency vendor support. The work eventually done under pressure costs more than it would have in a planned slot.

Repetitive manual effort grows. Google's chapter on [eliminating toil](https://sre.google/sre-book/eliminating-toil/) describes manual, repetitive operational work as something that becomes toxic in large quantities, causing burnout and slowing feature delivery. Each postponed fix adds to that load, leaving even less capacity for prevention.

## Common misidentification

The first misreading is that the technical team is too cautious or wants to gold-plate. Most reliability backlogs describe ordinary maintenance that any operator would recognise.

The second is that a big stabilisation project will clear the backlog. One-off projects help, but without a standing rule the backlog refills as soon as the project ends.

The third is to treat each outage as bad luck. When outages come from known, listed items, they are a planning outcome, not chance.

## Possibility

The possibility is to make reliability a planned, measured commitment rather than a leftover. That means agreeing a simple reliability target for the services that carry revenue, reserving a fixed share of technical capacity for prevention, and agreeing in advance what happens when the target is missed.

Businesses do not need Google's scale to use the same logic. A rule such as "if the portal misses its monthly availability target, the next sprint is reliability only" removes the quarterly argument and lets the data decide.

## Intervention

Name the services that carry revenue or customer trust, such as the tenant portal, billing or online checkout. For each, agree with business owners what level of availability and error is acceptable, and start measuring it.

Rewrite the reliability backlog in business terms. "Renew certificate by hand" becomes "portal offline for all tenants on rent day if renewal is missed". Rank items by consequence and likelihood.

Reserve capacity. A common starting point is a fixed share of each planning cycle for reliability and automation of manual operational work, protected from feature requests.

Agree the trigger. Write down what happens when a service misses its target, sign it off with management and apply it consistently.

## Practical next actions

1. List the services that carry revenue and agree an acceptable availability level for each.
2. Rewrite every reliability backlog item as a business consequence.
3. Rank the backlog by likelihood and impact and fix the top three this quarter.
4. Reserve a fixed share of technical capacity for reliability and automation work.
5. Write a one-page rule for what changes when a service misses its target.
6. Automate one recurring manual task, such as certificate renewal or restarts.

## Common questions

### How much capacity should go to reliability work?

There is no universal figure. Start with a fixed share that the team can defend, measure whether targets are being met and adjust. The important point is that the share is agreed in advance, not argued each time.

### Will this slow down new features?

In the short term, slightly. Over a year it usually speeds delivery, because fewer outages interrupt planned work and less time is lost to manual fixes.

### Who should set the reliability target?

Business owners and technical leads together. The business knows what downtime costs; the technical team knows what each level of reliability takes to achieve.

## Diagnostic questions

- How old is the oldest item on your technical maintenance list?
- Have any of your recent outages come from work that was already known and postponed?
- Is there an agreed availability target for your revenue-carrying systems?
- What share of technical time is protected for prevention rather than features?
- Who decides when reliability work outranks a new feature?

## Bottom line

Reliability work that is always deferred becomes outage work at the worst possible time. An agreed target, reserved capacity and a clear rule for when reliability comes first replace the quarterly argument with a decision the business has already made, and protect the revenue that runs through its systems.

## Article summary

If your maintenance backlog only moves after something breaks, prevention is losing a contest it cannot win. Making reliability a measured commitment protects uptime, revenue and team capacity. Read more on [resilience and key-person risk](/topics/resilience-and-key-person-risk/), see how our [managed digital operations](/services/managed-digital-operations/) service keeps maintenance on schedule, or read [why technical debt eventually becomes commercial debt](/patterns/why-technical-debt-eventually-becomes-commercial-debt/). If this sounds familiar, [start a conversation](/contact/).
