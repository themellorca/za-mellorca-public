---
hub: impact
record_id: CPS-271
slug: no-central-register-of-business-automations-automation-sprawl-risk-cost
title: No Register of What Is Automated: The Hidden Cost of Automation Sprawl
description: Automations spread across workflow tools, accounting software, CRM rules and scheduled scripts. Without one list of what runs where, system changes stall, failures are hard to trace and personal data moves unseen.
lead: Automations spread across workflow tools, accounting software, CRM rules and scheduled scripts. Without one list of what runs where, system changes stall, failures are hard to trace and personal data moves unseen.
category: Automation and Integration
published_date: 2026-12-23
updated_date: 2026-12-23
eyebrow: Automation and Integration
commercial_domain: Automation and Integration
primary_pain: The business has no single list of its automations, the processes they support, the systems and data they touch or who owns them
primary_cost_mechanism: Delayed and riskier system replacements, support time spent tracing which automation caused a problem, failures from orphaned automations, duplicate tool spend, and data protection exposure from unknown flows of personal information
sources:
  - Power Platform inventory - Power Platform | https://learn.microsoft.com/en-us/power-platform/admin/power-platform-inventory
  - Manage orphaned flows when owner leaves organization - Power Automate | https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/flow-management/manage-orphan-flow-when-owner-leaves-org
related:
  - Paying for Automation Platforms That Duplicate Tools You Already Own | /impact/automation-platforms-duplicating-existing-system-features-subscription-support-cost/
  - Automation That Starts Too Late: The Cost of Manual Data Feeding | /impact/employees-moving-data-manually-before-automation-incomplete-automation-design-cost/
  - When Business Rules Change but Automations Do Not: The Cost of Outdated Logic | /impact/automations-not-updated-when-business-rules-change-outdated-logic-cost/
summary: Automations spread across workflow tools, accounting software, CRM rules and scheduled scripts. Without one list of what runs where, system changes stall, failures are hard to trace and personal data moves unseen.
layout: plain
---
## Nobody could say what would break

A Cape Town property management company decided to replace its email platform. Two weeks before the cutover, someone asked a simple question: which automated processes send or read email? Nobody could answer. Over five years, staff, two consultants and the previous IT provider had built automations in three different tools. Some sent rental reminders, some filed maintenance requests, some copied lease data into spreadsheets for the finance team. The project slipped by a month while the business searched for every automation it owned, and after the cutover several still failed quietly because they had been missed.

## What automation sprawl looks like

Sprawl does not come from bad decisions. It comes from many sensible small decisions that were never recorded in one place. Typical signs include:

- Automations living in several tools: a workflow platform, the accounting package, the CRM, email rules and scheduled scripts on a server.
- No list showing which business process each automation supports.
- Connections running under personal accounts or old logins that nobody reviews.
- Duplicate automations doing the same job, built by teams who did not know about each other.
- System changes made without knowing which automations depend on the system.

## Visibility is available, but someone has to use it

Platforms increasingly provide the raw material for a register. Microsoft's [Power Platform inventory](https://learn.microsoft.com/en-us/power-platform/admin/power-platform-inventory) gives administrators a single view of apps, flows and agents across the organisation, with filtering by owner, a view of the connectors each resource uses and an export to CSV. It names mapping connector usage and finding resources owned by departing users among its purposes. That covers one platform. Most businesses also have automations inside their accounting, CRM and email systems that no single inventory will show.

A tool view is also not the same as a business view. An inventory tells you that a flow exists and who created it. It does not tell you that the flow sends statements to tenants, that finance relies on it at month end, or that it must be checked when rental terms change. That context has to be added by people who know the business.

## How sprawl becomes cost and risk

The figures below are illustrative.

### Slower, riskier system changes

When a business replaces or upgrades a core system, every unknown dependency adds delay. A one-month slip on a project with an external team costing R60,000 a month is a direct R60,000, plus the cost of running the old system for longer.

### Failures nobody can trace

When a customer reports a wrong message or a missing record, support staff first have to work out which automation produced it. If that search takes two hours per incident and happens twice a week, at R400 an hour, it adds up to roughly R80,000 a year.

### Orphaned automations

Microsoft's guidance on [managing orphaned flows](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/flow-management/manage-orphan-flow-when-owner-leaves-org) notes that flows without a valid owner can fail if their connections are tied to a person who has left. Without a register, the business finds out which automations were orphaned only when they stop working.

### Duplicate spend and duplicated messages

Two teams paying for separate tools that do the same job, or two automations both sending the same reminder, waste licence fees and confuse customers.

### Data protection exposure

Automations that copy personal information between systems are processing that information. Under POPIA, a business is expected to know where personal information goes and to protect it. An unknown automation moving tenant or employee data into an unapproved spreadsheet or service is a compliance problem waiting to be found.

## Why businesses lack a central view

Automation is often nobody's formal job. Each tool has its own admin screen, and no one person has access to all of them. Outsourced IT providers see the infrastructure but not the workflows built by staff. The related risk of unofficial automations is covered in [automations built outside business oversight](/impact/personal-automations-outside-business-oversight-shadow-automation-continuity-risk/), and the troubleshooting cost of poor records in [undocumented automations](/impact/undocumented-automations-slow-troubleshooting-risky-changes-cost/).

## The commercial trigger point

A system replacement, a change of IT provider, a POPIA review, an acquisition or the resignation of a prolific builder are all moments when the absence of a register becomes expensive. Building the register before one of these events is far cheaper than building it during one.

## What better looks like

A business with a clear view keeps a simple automation register, often a shared list or a small database, with one row per automation: the business process it serves, the tool it runs in, the systems and data it touches, the outcome owner, the technical owner, its trigger or schedule, and the date it was last reviewed. Platform inventories are exported into it periodically, and new automations are added before they go live. When a system changes, the register shows what will be affected in minutes rather than weeks. Building and maintaining that view fits naturally into a [digital systems audit](/services/digital-systems-audit/), and it is one of the foundations for managing [integration and disconnected systems](/topics/integration-and-disconnected-systems/) well.

## Practical next actions

1. **Start a register.** Create one list with a row for every automation you know about, including email rules and scheduled scripts.
2. **Export platform inventories.** Pull lists of flows and their owners from each automation tool you use.
3. **Ask each team.** Ask managers to list the automations their staff rely on, including personal ones.
4. **Record dependencies.** For each automation, note the systems it reads from and writes to, and whether it handles personal information.
5. **Assign owners.** Name an outcome owner and a technical owner for each entry.
6. **Make registration a rule.** No new automation goes live until it is on the register.

## Common questions

### Is a spreadsheet good enough for an automation register?

For most small and mid-sized businesses, yes, as long as it has an owner and is kept current. The value lies in having one agreed list, not in the tool that holds it.

### Which automations should be registered first?

Start with those that touch money, customers, employees or personal information. These carry the highest cost when they fail or are changed without warning.

### How often should the register be reviewed?

Quarterly suits most businesses, with an extra check whenever a core system changes or someone who built automations leaves.
