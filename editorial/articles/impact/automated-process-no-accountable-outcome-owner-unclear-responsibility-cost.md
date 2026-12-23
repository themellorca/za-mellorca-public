---
hub: impact
record_id: CPS-269
slug: automated-process-no-accountable-outcome-owner-unclear-responsibility-cost
title: Automations With No Accountable Owner: Who Pays When the Outcome Is Wrong
description: When an automated process produces a wrong price, payment or message, the builder, the IT provider and the team that uses it often each assume someone else is answerable. That gap lets errors run for weeks.
lead: When an automated process produces a wrong price, payment or message, the builder, the IT provider and the team that uses it often each assume someone else is answerable. That gap lets errors run for weeks.
category: Automation and Integration
published_date: 2026-12-23
updated_date: 2026-12-23
eyebrow: Automation and Integration
commercial_domain: Automation and Integration
primary_pain: Automated processes run without a named manager accountable for their results, so nobody checks whether outputs remain correct or approves changes to their rules
primary_cost_mechanism: Margin and money lost through errors that run unnoticed, management time spent establishing responsibility during incidents, rework from unapproved changes, and licence and support cost of automations nobody is entitled to retire
sources:
  - Share a cloud flow - Power Automate | https://learn.microsoft.com/en-us/power-automate/create-team-flows
  - Manage orphaned flows when owner leaves organization - Power Automate | https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/flow-management/manage-orphan-flow-when-owner-leaves-org
related:
  - Shadow Automations: The Hidden Risk of Workflows Built Outside Oversight | /impact/personal-automations-outside-business-oversight-shadow-automation-continuity-risk/
  - Paying to Fix the Same Automation Again: The Cost of Fragile Integrations | /impact/fragile-automations-unstable-interfaces-developer-maintenance-technical-shortcut-cost/
  - When Business Rules Change but Automations Do Not: The Cost of Outdated Logic | /impact/automations-not-updated-when-business-rules-change-outdated-logic-cost/
summary: When an automated process produces a wrong price, payment or message, the builder, the IT provider and the team that uses it often each assume someone else is answerable. That gap lets errors run for weeks.
layout: plain
---
## The month the discount rule ran twice

A Durban industrial supplier set up an automation two years ago that applies a loyalty discount to repeat customers' quotes and emails the quote out. A sales administrator built it with help from an external consultant, and it worked well. Then the price list changed, the sales team started adding a second discount by hand, and for six weeks a group of customers received both. Nobody noticed until the finance manager asked why gross margin on that customer segment had dropped by three points. When someone asked whose automation it was, four people gave different answers: the administrator who built it, the consultant who set up the connection, the sales manager whose team used it, and the IT provider whose platform it ran on.

Each of them was partly right. None of them was accountable for the outcome: the correct quote, at the correct price, reaching the correct customer.

## Building, running and owning are different jobs

Most businesses assign automation responsibility by accident. Whoever built the workflow is assumed to own it. That confuses three separate roles:

- **The builder** designs and changes the automation. This may be an employee, a consultant or a supplier.
- **The operator** keeps it running: watches for failures, renews connections and restarts it when something breaks.
- **The outcome owner** is the manager who answers for what the automation produces, such as correct invoices, accurate payslips or reliable stock levels, and who decides what it should do when the business changes.

Platforms tend to record only the first two. Microsoft's guidance on [sharing a cloud flow in Power Automate](https://learn.microsoft.com/en-us/power-automate/create-team-flows) describes adding co-owners who can view run history, edit the flow and manage its connections, and it recommends regular audits of flow ownership. That is useful technical ownership. It says nothing about which manager is answerable when the flow's output is wrong, because no software platform can decide that for you.

## What happens when the builder leaves

The gap becomes visible at staff changes. Microsoft's article on [managing orphaned flows](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/flow-management/manage-orphan-flow-when-owner-leaves-org) explains that a flow without a valid owner can fail if it uses connections tied to the departed person's account, and that an administrator has to find these flows and assign new co-owners. Restoring technical ownership is quick. Restoring the knowledge of why the automation applies a rule, which customers it should exclude or which report depends on its output is not. If nobody in the business owned the outcome, that knowledge left with the builder.

## How unclear accountability turns into cost

The figures below are illustrative, for a business with 60 staff and around R90 million in annual turnover.

### Errors that run until someone outside notices

An automation with no outcome owner has nobody checking whether its results still make sense. In the supplier example, a double discount of 4% on R2.5 million of quotes over six weeks is R100,000 of margin given away. The automation did exactly what it was told. The loss came from nobody being responsible for asking whether its instructions were still right.

### Time spent finding out who should act

When something goes wrong, the first hours go on establishing who is responsible. If an incident involves four people for three hours each before anyone starts fixing it, at an average loaded cost of R450 an hour, that is R5,400 per incident before any repair. Ten such incidents a year is more than R50,000 of coordination time.

### Changes that nobody approves

Without an owner, changes are made by whoever has edit rights. A well-meaning change by one team can break a downstream step that another team relies on. The cost appears later as rework, credit notes or a missed deadline, and is rarely traced back to the change.

### Automations nobody feels entitled to switch off

The opposite problem also costs money. Automations without an owner keep running long after their purpose has gone, consuming licences, connector capacity and support attention, because nobody has the authority to retire them.

## Why this happens in growing businesses

Automation usually arrives from the bottom up. A capable employee sees a repetitive task, finds a tool and builds something useful in an afternoon. Management is grateful and moves on. The automation becomes part of how the business runs without ever being formally handed to anyone. In owner-managed South African businesses, where managers already carry wide responsibilities and IT is often outsourced, nobody has the explicit job of asking who answers for each automated process. The related risk of depending on one knowledgeable person is covered in [automations understood by one employee](/impact/automation-understood-by-one-employee-continuity-maintenance-cost/), and the cost of failures that go unnoticed in [silent automation failures](/impact/silent-automation-failures-financial-impact/).

## The commercial trigger point

The right time to fix this is before the next incident. Common triggers are the resignation of the person who built several automations, a change of IT provider, an auditor asking how a figure was produced, or a customer complaint traced to an automated step. Growth is another: once a business has more than a handful of automations touching money, customers or employees, informal ownership stops working.

## What better looks like

In a business with clear accountability, every automation that affects revenue, payments, customers or compliance has a named outcome owner, usually the manager of the process it serves rather than the person who built it. That owner approves changes to the rules, receives failure alerts or a regular summary of them, and reviews the automation at least once a year. Technical ownership is shared between at least two people or held by a dedicated service account, so a single resignation cannot orphan it. The builder remains valuable but is no longer the only person who knows what the automation is for. Setting up this kind of ownership is part of the design work in [business automation](/services/business-automation/), and it is one of the habits that separates sustainable automation from scattered experiments across [AI and automation](/topics/ai-and-automation/) work.

## Practical next actions

1. **List the automations that touch money or customers.** Start with quoting, invoicing, payments, payroll and customer messages.
2. **Name an outcome owner for each.** Choose the manager who answers for the result, not the builder.
3. **Add a second technical owner.** Make sure no automation depends on a single person's account or memory.
4. **Agree a change rule.** Changes to business rules need the outcome owner's approval and a short note of what changed.
5. **Route failure alerts to the owner.** The person accountable for the result should know when the automation stops or misbehaves.
6. **Review once a year.** Confirm each automation is still needed, still correct and still owned.

## Common questions

### Should the person who built the automation be its owner?

Not necessarily. The builder is often the right technical owner, but the outcome owner should be the manager responsible for the process the automation serves, because they decide what a correct result looks like.

### Is adding co-owners in the automation tool enough?

It solves the technical problem of a flow stopping when someone leaves. It does not decide who answers for the result, which management has to agree separately.

### How much documentation does an outcome owner need?

A short record per automation is enough to start: what it does, which rules it applies, who owns the outcome, who maintains it and what to do when it fails.
