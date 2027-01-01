---
hub: insights
record_id: INS-418
slug: what-vendor-lock-in-actually-means
title: What Vendor Lock-In Actually Means
description: Lock-in is not a yes-or-no condition. It is the cost and difficulty of leaving, built from data, integrations, customisation, skills and contracts. How to see which kind you have and when it is worth accepting.
lead: Lock-in is not a yes-or-no condition. It is the cost and difficulty of leaving, built from data, integrations, customisation, skills and contracts. How to see which kind you have and when it is worth accepting.
category: Software Selection
published_date: 2026-12-30
updated_date: 2026-12-30
eyebrow: Software Selection
sources:
  - Managing technical lock-in in the cloud | https://www.gov.uk/guidance/managing-technical-lock-in-in-the-cloud
  - Define your purchasing strategy | https://www.gov.uk/guidance/define-your-purchasing-strategy
related:
  - How to Design for Portability Without Chasing Perfection | /insights/how-to-design-for-portability-without-chasing-perfection/
  - How to Evaluate a New Platform Beyond Its Feature List | /insights/how-to-evaluate-a-new-platform-beyond-its-feature-list/
  - What Questions Should You Ask Before Hiring a Systems Partner? | /insights/what-questions-should-you-ask-before-hiring-a-systems-partner/
summary: Lock-in is not a yes-or-no condition. It is the cost and difficulty of leaving, built from data, integrations, customisation, skills and contracts. How to see which kind you have and when it is worth accepting.
layout: plain
---
"Vendor lock-in" is often used as an accusation, as if any dependence on a supplier were a mistake. In practice, every business depends on its vendors, and some dependence is the price of getting value. The useful question is not "are we locked in?" but "what would it cost us to leave, and is what we get worth that cost?"

This article explains what lock-in actually consists of, how to recognise the different kinds, and how to make deliberate choices about it.

## A working definition

The UK Government's guidance on [managing technical lock-in](https://www.gov.uk/guidance/managing-technical-lock-in-in-the-cloud) defines it as dependence on a provider's products or services that makes switching difficult, slow and costly. It makes two points that are worth taking seriously. First, it is impossible to avoid lock-in completely, because even simple services need integration with existing systems. Second, some lock-in can be worthwhile if it speeds delivery or reduces complexity, so the goal is to weigh those benefits against the risks.

In other words, lock-in is a cost of switching, and like any cost it can be measured, managed and traded off.

## The five ingredients of lock-in

### 1. Data

The most basic form of lock-in is difficulty getting your data out in a usable form. Can you export all your records, including history, attachments and relationships between records? In a format another system can import? Without paying extra? If not, leaving means losing information or paying for a migration.

### 2. Integrations

Every integration built around a platform's specific API, webhooks or connectors adds to the cost of leaving, because each must be rebuilt for the replacement. A platform at the centre of ten integrations is much harder to replace than one with two.

### 3. Customisation and configuration

Custom fields, workflows, scripts and reports represent work and embedded business rules. The more the platform has been bent to fit your processes, and the less that work is documented, the more expensive it is to recreate elsewhere. The UK Government's guidance on [defining a purchasing strategy](https://www.gov.uk/guidance/define-your-purchasing-strategy) warns that customisations and workarounds can raise costs, complicate maintenance and block future upgrades or removal, and recommends configuring products as intended rather than modifying them.

### 4. Skills and habits

Staff know how to use the current system. Administrators know its quirks. Moving means retraining and a period of reduced productivity. This is real lock-in even when the data and integrations are easy to move.

### 5. Contracts and pricing

Multi-year terms, auto-renewal clauses, early termination fees and discounts that disappear on exit all add to switching costs. So does pricing that is cheap to enter and expensive to grow, which can leave a business committed before the full cost is visible.

## Good lock-in and bad lock-in

Lock-in is worth accepting when the platform delivers clear value that alternatives cannot easily match, when the vendor is stable and well supported, and when you understand the cost of leaving. The UK guidance notes that low portability may be acceptable when value is high, provided you define the circumstances in which you would switch.

Lock-in is a problem when it was never chosen: when the business drifted into heavy dependence through undocumented customisation, personal-account integrations and auto-renewed contracts, without anyone weighing the cost. It is also a problem when the vendor's direction no longer fits the business, and leaving has become too painful to consider.

The UK guidance also advises avoiding obscure, non-standard services that add little value over popular alternatives. That is a useful rule for smaller businesses: accept lock-in for things that are truly distinctive, not for commodity functions where many good options exist.

## How to see your own lock-in

For each important platform, answer five questions:

1. Can we export all our data in a usable format, and have we actually tried?
2. How many integrations depend on this platform, and are they documented?
3. How much custom configuration does it hold, and is it documented?
4. How long would it take to retrain staff on an alternative?
5. What are the contract term, renewal date and exit costs?

The answers give you a rough switching cost. Compare it with the value the platform delivers. Where switching cost is high and value is modest, you have lock-in worth reducing.

## Reducing lock-in sensibly

- Export critical data regularly, and test that it can be imported elsewhere.
- Document configuration and the business reasons for it.
- Keep integrations simple and documented, and prefer standard methods over proprietary ones where the choice is equal.
- Prefer configuration over custom code.
- Diarise renewal dates and review the relationship before each one. Our article on [using renewal dates to force better decisions](/insights/how-software-renewal-dates-can-force-better-technology-decisions/) covers this.
- Define, in advance, what would make you switch.

Our guide on [avoiding vendor-led architecture](/insights/how-to-avoid-vendor-led-architecture/) covers the design habits that keep the business in control.

## A hypothetical example

Consider a hypothetical Cape Town marketing agency that had used the same project management platform for six years. When it considered moving, it found that exports excluded comments and file history, that twelve automations used the platform's own connectors, and that its contract auto-renewed for two years. None of that was a reason to stay forever, but it turned a vague "we're locked in" into a specific plan: negotiate a shorter renewal, document the automations, and test a full export before the next decision point.

Weighing lock-in is a core part of a [digital systems architecture and roadmap](/services/digital-systems-architecture-roadmap/). For more on the platforms involved, see our [cloud infrastructure and software](/topics/cloud-infrastructure-and-software/) topic.

## Practical next actions

1. For each important platform, answer the five lock-in questions on data, integrations, configuration, skills and contracts.
2. Test a full data export from at least one critical platform.
3. Document custom configuration and the reasons behind it.
4. Record contract terms, renewal dates and exit costs in one place.
5. Decide, for each critical platform, what circumstances would make you switch.
6. Prefer commodity, standard options for functions where many good alternatives exist.

## Common questions

### Is vendor lock-in always bad?

No. Some lock-in is the cost of getting real value from a platform. It becomes a problem when it is unplanned or when the cost of leaving far exceeds what the platform delivers.

### How can we tell how locked in we are?

Estimate the effort and cost of moving your data, integrations, configuration, skills and contract to an alternative. That total is your practical lock-in.

### Can lock-in be avoided by using open-source software?

It reduces some kinds, such as licensing and data format lock-in, but integrations, configuration and skills still create switching costs.
