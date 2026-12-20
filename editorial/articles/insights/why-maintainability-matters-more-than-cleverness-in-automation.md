---
hub: insights
record_id: INS-174
slug: why-maintainability-matters-more-than-cleverness-in-automation
title: Why Maintainability Matters More Than Cleverness in Automation
description: The most impressive automation is often the hardest to keep running. Why plain, predictable designs outlast clever ones, and the design habits that make automations easy for the next person to change.
lead: The most impressive automation is often the hardest to keep running. Why plain, predictable designs outlast clever ones, and the design habits that make automations easy for the next person to change.
category: Automation
published_date: 2026-12-20
updated_date: 2026-12-20
eyebrow: Automation
sources:
  - Google SRE - Operational Simplicity: Stability and Agility | https://sre.google/sre-book/simplicity/
  - Power Automate coding guidelines for cloud flows - Power Automate | https://learn.microsoft.com/en-us/power-automate/guidance/coding-guidelines/
  - Employ robust error handling - Power Automate | https://learn.microsoft.com/en-us/power-automate/guidance/coding-guidelines/error-handling
related:
  - What business automation should actually solve | /insights/what-business-automation-should-actually-solve/
  - How to Version and Change Live Automations Safely | /insights/how-to-version-and-change-live-automations-safely/
  - How to Escalate Automation Exceptions to Humans | /insights/how-to-escalate-automation-exceptions-to-humans/
summary: The most impressive automation is often the hardest to keep running. Why plain, predictable designs outlast clever ones, and the design habits that make automations easy for the next person to change.
layout: plain
---
There is a particular kind of automation that its builder is proud of. It handles twenty variations in one flow, uses nested expressions that fit on a single line, loops through data in an inventive way, and replaced three simpler automations. It works. Then it needs to change, and nobody, sometimes including the builder, can safely change it.

In a small or mid-sized business, automation lives far longer than the attention of the person who built it. The design choices that matter most are the ones that make it easy for someone else to understand, change and repair it later.

## Complexity is a cost you keep paying

Google's Site Reliability Engineering book draws a distinction in its chapter on [simplicity](https://sre.google/sre-book/simplicity/) between essential complexity, which is inherent in the problem, and accidental complexity, which comes from the tools and approach chosen and can be reduced with effort. It argues for pushing back against new accidental complexity, for removing code that is no longer needed, and for software that is predictable rather than surprising. It describes code as a liability as well as an asset, because each additional line is a potential source of defects.

A business process has essential complexity: VAT rules, credit terms, approval thresholds, customer-specific arrangements. Your automation must handle those. Clever automation adds accidental complexity on top: compressed logic, undocumented shortcuts, one flow doing several unrelated jobs. That second layer is the part you pay for every time something changes.

## What clever looks like in practice

Clever automation tends to share some features:

- **One automation, many jobs.** A single flow handles new customers, updates, cancellations and a monthly report, controlled by conditions buried deep inside.
- **Logic hidden in expressions.** Business rules live in long formulas rather than in visible, named steps.
- **Default names.** Steps are called "Condition 3" and "Compose 7", so the flow cannot be read without opening each step.
- **Hard-coded values.** Email addresses, thresholds and IDs are typed into steps rather than kept in one place.
- **Inventive workarounds.** A platform limitation is bypassed with a trick that only the builder understands.

Each of these saves the builder a little time. Each costs the next maintainer a lot more.

Consider a hypothetical property management firm whose rental-collection automation was built by a talented contractor as one large flow. It reads bank notifications, matches payments to leases with a single long expression, updates the accounting package, sends receipts and flags arrears. When the firm's bank changed the format of its payment notifications, the matching expression broke. The fix itself was small, but finding where the matching happened, understanding what the expression did and confirming that the change did not affect receipts or arrears took most of a week, while tenants received incorrect arrears notices. Had matching been a separate, clearly named step with its rules written out, the same fix would have been an afternoon's work.

## What maintainable looks like

Platform vendors publish guidance aimed at exactly this. Microsoft's [Power Automate coding guidelines](https://learn.microsoft.com/en-us/power-automate/guidance/coding-guidelines/) describe their purpose as helping makers, including citizen developers, build flows that are consistent, perform well and are easier to maintain, with guidance on naming actions, variables and connectors, structuring flows, optimising performance, troubleshooting and security. The same principles apply on any platform:

- **One automation, one purpose.** Split unrelated jobs into separate automations, even if they share a trigger.
- **Readable names.** Rename every step to say what it does in business terms: "Check customer has a VAT number", not "Condition 2".
- **Visible rules.** Put business rules in named steps or a configuration table that a non-builder can read.
- **Configuration in one place.** Keep recipients, thresholds and IDs in variables or a settings list at the top, so changes happen in one spot.
- **Grouped steps.** Use the platform's grouping feature to separate stages such as validation, processing and notification.

Our article on [designing automations that people can understand](/insights/how-to-design-automations-that-people-can-understand/) goes into naming and structure in more detail.

## Error handling should be plain too

Error handling is an area where cleverness is especially tempting and especially harmful. Microsoft's guidance on [robust error handling](https://learn.microsoft.com/en-us/power-automate/guidance/coding-guidelines/error-handling) recommends straightforward patterns: decide what happens after a step fails, group main actions in a "try" block with a separate "catch" block, and log errors and notify people. It also cautions that excessive custom logging and alerting can become an anti-pattern that degrades a workflow's efficiency. A consistent, simple pattern used in every automation is easier to maintain than bespoke handling in each one.

## Maintainability is a business decision

It is tempting to treat this as a technical preference. It is not. In a business where automation is built by an operations manager, an external freelancer or a part-time administrator, maintainability decides:

- how long an outage lasts when the builder is on leave or has moved on;
- how much you pay a new consultant to understand what exists before they can change it;
- whether a change in VAT treatment, pricing or approval limits takes an hour or a week;
- whether you can safely move to a different platform when your needs change.

When commissioning or reviewing automation work, ask to see it explained by someone other than the builder. If they cannot follow it, the design is too clever. Our piece on [when customisation turns a useful platform into a liability](/insights/when-customisation-turns-a-useful-platform-into-a-liability/) applies the same thinking to business software more broadly, and our guide to [avoiding a fragile automation stack](/insights/how-to-avoid-creating-a-fragile-automation-stack/) looks at the estate as a whole.

## A simple standard to adopt

You do not need an elaborate framework. A one-page automation standard for your business might require: one purpose per automation, business-language step names, configuration at the top, a standard error-handling block, a named owner, a short description in the automation itself, and a second person able to explain it. Apply it to new work immediately and to existing automations as they are changed.

## Practical next actions

1. Pick your most important automation and ask someone other than its builder to explain what it does from the automation alone.
2. Rename its steps in business language and move hard-coded values into one configuration area.
3. Split any automation that handles unrelated jobs into separate, single-purpose automations.
4. Adopt one standard error-handling pattern and apply it consistently.
5. Write a one-page automation standard and make it part of every brief to internal or external builders.
