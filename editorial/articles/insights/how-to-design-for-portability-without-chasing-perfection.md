---
hub: insights
record_id: INS-419
slug: how-to-design-for-portability-without-chasing-perfection
title: How to Design for Portability Without Chasing Perfection
description: Perfect portability costs more than the lock-in it avoids. Where to spend effort so the business could move if it had to: data you can export, integrations kept at the edges, documented configuration and a tested exit path.
lead: Perfect portability costs more than the lock-in it avoids. Where to spend effort so the business could move if it had to: data you can export, integrations kept at the edges, documented configuration and a tested exit path.
category: Software Selection
published_date: 2026-12-30
updated_date: 2026-12-30
eyebrow: Software Selection
sources:
  - Managing technical lock-in in the cloud | https://www.gov.uk/guidance/managing-technical-lock-in-in-the-cloud
  - The Twelve-Factor App | https://12factor.net/backing-services
related:
  - How to Evaluate a New Platform Beyond Its Feature List | /insights/how-to-evaluate-a-new-platform-beyond-its-feature-list/
  - What Vendor Lock-In Actually Means | /insights/what-vendor-lock-in-actually-means/
  - Why Cheap Software Can Create Expensive Work | /insights/why-cheap-software-can-create-expensive-work-for-your-team/
summary: Perfect portability costs more than the lock-in it avoids. Where to spend effort so the business could move if it had to: data you can export, integrations kept at the edges, documented configuration and a tested exit path.
layout: plain
---
Portability is the ability to move a workload, a dataset or a business process from one platform to another without starting from scratch. It is the practical answer to vendor lock-in. But portability has its own trap. Chasing perfect portability, by refusing any platform-specific feature, building abstraction layers over everything and running duplicate systems, can cost more than the lock-in it was meant to prevent, and leave the business with a weaker set of tools.

The sensible goal is good-enough portability: being able to leave a platform within a reasonable time and cost if you need to, while still using what makes the platform valuable.

## Why perfect portability is the wrong target

The UK Government's guidance on [managing technical lock-in](https://www.gov.uk/guidance/managing-technical-lock-in-in-the-cloud) is candid about the trade-off. It notes that avoiding provider-specific services can mean reduced functionality and significant engineering effort and cost, and that low portability may be acceptable where the value is high, as long as teams define the circumstances in which they would switch. It also recommends that exit plans weigh the impact of switching against the benefits of staying.

For a smaller business, the cost of perfect portability shows up as slower projects, more complex integrations and features left unused. The right question for each platform is: how portable does this need to be, given how critical it is and how likely we are to leave?

## Where portability matters most

Focus portability effort on four things, in roughly this order.

### 1. Data you can get out

Data is the hardest thing to recreate and the most important thing to keep. Before relying on any platform, confirm that you can export all your records, with their history and relationships, in a format another system can read. Then do it regularly. The UK guidance specifically advises choosing software-as-a-service products that let you export your data.

Keep the exports somewhere the business controls, and occasionally try importing a sample into something else, even a spreadsheet or a simple database. An export you have never opened is a hope, not a plan.

### 2. Integrations kept at the edges

Software teams use a principle from the twelve-factor methodology: treat external services as [attached resources](https://12factor.net/backing-services) that can be swapped by changing configuration rather than code. The principle translates well. Where you build integrations, keep the platform-specific parts in clearly separated places, so that replacing one platform means rewriting one connection rather than unpicking logic spread through many workflows.

In practice this might mean having one integration that moves orders from the store to the order system, rather than six automations each reaching directly into the store's data. Our article on [point-to-point integrations versus a more maintainable architecture](/insights/point-to-point-integrations-vs-a-more-maintainable-integration-architecture/) covers the design options.

### 3. Configuration you have written down

The business rules embedded in a platform's configuration, such as pipeline stages, approval rules, validation, pricing logic and automation conditions, are part of what you would need to move. If they exist only in the platform, you would have to reverse-engineer them during a migration. Documenting them, with the reasons behind them, makes them portable.

### 4. Standard formats and methods where the choice is equal

When two options are roughly equal in value, prefer the one that uses common standards: widely supported file formats, standard authentication methods, documented APIs, common data structures. This costs nothing extra and keeps doors open. Where a proprietary feature delivers clearly more value, use it, and record that choice.

## Where not to spend portability effort

- **Abstraction layers over everything.** Building your own layer between the business and every vendor adds a system you must maintain. For most smaller businesses it is not worth it.
- **Running duplicates.** Keeping a second platform warm "in case" usually costs more than a planned migration would.
- **Avoiding valuable platform features.** If a platform's built-in automation, reporting or AI feature saves real time, using it is often the right choice even though it reduces portability.
- **Low-criticality tools.** If losing a tool would be an inconvenience rather than a crisis, light portability measures are enough.

## Write an exit plan for critical platforms

For each critical platform, write a one-page exit plan: what data would need to move and how, which integrations would need rebuilding, what configuration would need recreating, how long staff retraining would take, what the contract allows, and roughly what it would all cost. You are not planning to leave; you are making sure you could.

The UK guidance recommends periodically testing critical components on another provider to check that switching-cost estimates stay accurate. A smaller business can do a lighter version: once a year, export the data and confirm it is complete, and update the exit plan's assumptions.

## Set the trigger for switching

Portability is only useful if you know when you would use it. Define, for each critical platform, the conditions that would make the business switch: a price rise beyond a threshold, repeated reliability problems, a vendor's direction diverging from your needs, or loss of a key capability. Writing these down in advance makes the decision easier when the time comes, and stops lock-in from quietly overriding judgement.

## A hypothetical example

Consider a hypothetical Johannesburg recruitment firm that relied heavily on its applicant tracking platform's built-in automation. Rather than avoid those features, it kept using them but documented each automation's rules, set up a monthly full export of candidate and client records, routed its two external integrations through a single connection point and wrote a one-page exit plan. When the vendor later announced a large price increase, the firm could estimate its switching cost in an afternoon and use that to negotiate a better renewal.

Planning for portability is part of a sound [digital systems architecture and roadmap](/services/digital-systems-architecture-roadmap/). For more, see our [cloud infrastructure and software](/topics/cloud-infrastructure-and-software/) topic and our piece on [designing integrations that survive supplier change](/insights/how-to-design-integrations-that-survive-supplier-and-business-change/).

## Practical next actions

1. Confirm that each critical platform allows a full data export, then run one and check it is complete.
2. Schedule regular exports to a location the business controls.
3. Consolidate integrations so that each platform-specific connection lives in one clearly identified place.
4. Document configuration rules and the reasons for them on each critical platform.
5. Write a one-page exit plan for each critical platform and update it annually.
6. Define in writing the conditions that would trigger a switch.

## Common questions

### What does portability mean for a small business?

It means being able to move your data, processes and integrations to another platform within reasonable time and cost if you need to, without rebuilding everything from scratch.

### Should we avoid platform-specific features to stay portable?

Not as a rule. Use features that deliver clear value, document them, and keep your data exportable. Avoid proprietary options only where a standard alternative is just as good.

### How often should we test our exit plan?

Once a year is reasonable for most critical platforms, at least to confirm that a full data export works and that cost assumptions are still accurate.
