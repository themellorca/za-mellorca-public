---
hub: impact
record_id: CPS-272
slug: automation-platforms-duplicating-existing-system-features-subscription-support-cost
title: Paying for Automation Platforms That Duplicate Tools You Already Own
description: Standalone workflow, approval and integration subscriptions often repeat features already included in a business's productivity suite, accounting or CRM licences, adding fees, support effort and security exposure.
lead: Standalone workflow, approval and integration subscriptions often repeat features already included in a business's productivity suite, accounting or CRM licences, adding fees, support effort and security exposure.
category: Automation and Integration
published_date: 2026-12-23
updated_date: 2026-12-23
eyebrow: Automation and Integration
commercial_domain: Automation and Integration
primary_pain: The business pays for separate workflow, approval and integration platforms whose functions are already available in systems it licenses
primary_cost_mechanism: Duplicate subscription fees, often priced in US dollars, extra consultant and staff time supporting several platforms, wider security and data protection exposure, and slower troubleshooting of processes split across tools
sources:
  - Deep dive on specific licenses - Power Platform | https://learn.microsoft.com/en-us/power-platform/admin/power-automate-licensing/deep-dive-on-specific-license
  - Manage the Approvals app in Microsoft Teams - Microsoft Teams | https://learn.microsoft.com/en-us/microsoftteams/approval-admin
related:
  - No Register of What Is Automated: The Hidden Cost of Automation Sprawl | /impact/no-central-register-of-business-automations-automation-sprawl-risk-cost/
  - Paying to Fix the Same Automation Again: The Cost of Fragile Integrations | /impact/fragile-automations-unstable-interfaces-developer-maintenance-technical-shortcut-cost/
  - When Business Rules Change but Automations Do Not: The Cost of Outdated Logic | /impact/automations-not-updated-when-business-rules-change-outdated-logic-cost/
summary: Standalone workflow, approval and integration subscriptions often repeat features already included in a business's productivity suite, accounting or CRM licences, adding fees, support effort and security exposure.
layout: plain
---
## Three tools for one approval

A Pretoria engineering consultancy pays for a standalone workflow tool to route purchase approvals, a separate e-signature subscription, and an integration platform that copies approved purchases into its accounting system. A new finance manager reviewing subscriptions noticed that the firm already pays for Microsoft 365 for all 45 staff, that its accounting package has its own approval and reminder features, and that the integration tool mostly moves data between two systems that already offer a direct connection. The three subscriptions together cost more than R14,000 a month. Most of what they did could be done with tools the firm was already paying for.

## How duplication creeps in

Automation tools are easy to buy. A team lead signs up for a trial with a company card, builds something useful, and the subscription quietly becomes permanent. Meanwhile, the core systems the business already uses keep adding automation features of their own. Common overlaps include:

- Workflow and approval tools bought separately while the productivity suite already includes them.
- Integration platforms used to connect two systems that offer a native integration.
- Reminder and notification tools layered on top of accounting or CRM software that can send reminders itself.
- Form builders, scheduling tools and document generators bought separately by different departments.

## What you may already own

Many businesses do not know what their existing licences include. Microsoft's [Power Automate licensing documentation](https://learn.microsoft.com/en-us/power-platform/admin/power-automate-licensing/deep-dive-on-specific-license) explains that Microsoft 365 licences carry seeded rights to create and run cloud flows using standard connectors, while premium connectors need additional licensing. Its guidance on the [Approvals app in Microsoft Teams](https://learn.microsoft.com/en-us/microsoftteams/approval-admin) describes approval templates, audit logging and integration with e-signature providers, available to users with a Power Automate, Microsoft 365 or Dynamics 365 licence. Accounting, payroll and CRM products used by South African businesses often include their own reminders, approval steps and integrations as well.

That does not make every third-party tool unnecessary. Specialist platforms can do things built-in features cannot, such as complex multi-system integrations, high volumes or connections to niche software. The problem is paying for a separate platform without checking what is already available, or keeping it after the original need has gone.

## The real cost of overlapping platforms

The figures below are illustrative.

### Subscription fees

Three overlapping tools at an average of R4,500 a month cost R162,000 a year. Many are priced in US dollars, so the Rand cost rises when the exchange rate weakens, with no change in the value received.

### Support and skills

Each platform needs someone who understands it. If consultants or staff spend ten hours a month maintaining automations across three tools instead of one, at R700 an hour, that is R84,000 a year.

### More places for data to sit

Each extra platform holds copies of business data, its own user accounts and its own connections to other systems. That widens security and POPIA exposure and adds more accounts to remove when staff leave.

### Fragmented troubleshooting

When an approval goes missing, staff check three tools before finding the problem. Splitting one process across several platforms also makes it harder to see the whole picture or measure how long it takes.

### Exit effort later

The longer a duplicated tool stays, the more automations are built on it and the harder it becomes to leave. A migration that would take a few days today can take weeks once dozens of workflows depend on the platform, which is why overlaps are cheapest to resolve early.

## Why the duplication persists

Nobody is responsible for the overall set of tools. Subscriptions sit on different cards and budgets. The staff who built automations on a tool are reluctant to move them, and features inside existing systems are not visible to the person signing up for something new. These are the same dynamics behind [software bought without approval](/impact/software-bought-without-approval-shadow-it-cost/) and [unused software licences](/impact/unused-software-licences-financial-waste/), applied to automation.

## The commercial trigger point

A renewal notice, a price increase, a weaker Rand inflating dollar-priced subscriptions, or a review of security and access are all natural moments to test whether a standalone automation platform still earns its place. So is an upgrade to a core system, which often adds the very capability the separate tool was bought to supply.

## What better looks like

A business that manages this well keeps a list of its automation-capable tools, including features inside its core systems, and follows a simple order of preference: use the capability in the system of record first, the shared automation platform second, and a specialist tool only where the first two cannot meet a clear requirement. Each specialist subscription has an owner and a recorded reason, and it is reviewed before renewal. When a tool is retired, its automations are rebuilt in the chosen platform and tested before the subscription ends. Mapping these overlaps is part of a [digital systems architecture roadmap](/services/digital-systems-architecture-roadmap/), and it is often a quick source of savings in [cloud infrastructure and software](/topics/cloud-infrastructure-and-software/) spend.

## Practical next actions

1. **List every automation tool you pay for.** Include trials that became subscriptions and tools paid on individual cards.
2. **Check what your core licences include.** Review the workflow, approval and integration features in your productivity suite, accounting and CRM systems.
3. **Map each tool to its uses.** Note which processes depend on it and how many automations it runs.
4. **Mark the overlaps.** Identify where an existing system could do the same job.
5. **Plan migrations ahead of renewals.** Move automations off duplicated tools before the renewal date and test them.
6. **Set a buying rule.** Require a check of existing capabilities before any new automation tool is approved.

## Common questions

### Are built-in automation features good enough for a growing business?

For many common needs, such as approvals, reminders and simple data movement between connected systems, they are. Specialist platforms earn their place for complex integrations, high volumes or systems without native connectors.

### Will moving automations between tools disrupt the business?

It can if it is rushed. Rebuild and test each automation in the target tool, run both briefly in parallel where possible, and switch off the old version only once the new one is confirmed.

### Who should decide which automation tools the business uses?

One person or a small group should own the overall tool set, usually finance together with whoever leads IT, so that new purchases are checked against what already exists.
