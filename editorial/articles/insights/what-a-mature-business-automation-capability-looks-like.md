---
hub: insights
record_id: INS-175
slug: what-a-mature-business-automation-capability-looks-like
title: What a Mature Business Automation Capability Looks Like
description: Owning a few dozen automations is not the same as having an automation capability. What maturity looks like in practice: portfolio, ownership, standards, monitoring, support and a steady habit of retiring what no longer earns its place.
lead: Owning a few dozen automations is not the same as having an automation capability. What maturity looks like in practice: portfolio, ownership, standards, monitoring, support and a steady habit of retiring what no longer earns its place.
category: Automation
published_date: 2026-12-20
updated_date: 2026-12-20
eyebrow: Automation
sources:
  - Adoption maturity model: Repeatable patterns for successful Power Platform adoption - Power Platform | https://learn.microsoft.com/en-us/power-platform/guidance/adoption/maturity-model
  - Google SRE - What is Toil in SRE: Understanding Its Impact | https://sre.google/sre-book/eliminating-toil/
  - OPS07-BP03 Use runbooks to perform procedures - Operational Excellence Pillar | https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/ops_ready_to_support_use_runbooks.html
related:
  - What Should Happen When an Automation Fails? | /insights/what-should-happen-when-an-automation-fails/
  - When to Retire an Automation | /insights/when-to-retire-an-automation/
  - How to Repair Automations Built by Someone Who Has Left | /insights/how-to-repair-automations-built-by-someone-who-has-left/
summary: Owning a few dozen automations is not the same as having an automation capability. What maturity looks like in practice: portfolio, ownership, standards, monitoring, support and a steady habit of retiring what no longer earns its place.
layout: plain
---
Most businesses that automate do not decide to build an automation capability. They build one automation to send invoice reminders, another to copy web leads into the CRM, a third to produce the Monday sales report. Two years later there are forty of them, built by four different people on three platforms, and nobody can say with confidence which ones matter, which ones still run, or who would fix them on a Friday afternoon.

That is not a failure. It is simply the early stage of a journey. The question is whether the business keeps accumulating automations or starts running them as a capability: a deliberate, owned, measured part of how the operation works.

## Maturity is about habits, not tools

Microsoft's [adoption maturity model for Power Platform](https://learn.microsoft.com/en-us/power-platform/guidance/adoption/maturity-model) describes adoption as a long journey and frames maturity as progressing from ad hoc processes to well-defined, optimised and continuously improving practices. It is based on the Capability Maturity Model that has long been used in software and IT. The useful point for a smaller business is not the platform. It is that maturity is measured by repeatable behaviour: how work is chosen, built, supported and improved, regardless of which product it runs on.

A business with expensive tools and no habits is less mature than a business with a modest stack and clear routines.

## Five signs of an immature capability

- **No list.** Nobody has a complete inventory of the automations that exist, what they do and which processes depend on them.
- **Personal ownership.** Automations run under the builder's own login and stop when that person leaves or changes their password.
- **Silent failure.** Problems are discovered by customers or by a manager wondering why a report did not arrive.
- **Every builder has their own style.** Naming, error handling and documentation vary from one automation to the next.
- **Nothing is ever retired.** Old automations keep running long after the process they served has changed.

## What a mature capability looks like

### A managed portfolio

There is one register of automations. Each entry records the business process it supports, the systems it touches, its owner, its criticality and when it was last reviewed. New ideas enter a backlog and are ranked by evidence: time saved, errors avoided, risk reduced. The register is how management sees what the business depends on.

### Clear ownership in two layers

Every automation has a business owner, who decides what it should do and accepts the outcome, and a technical owner, who keeps it running. These may be the same person in a small firm, but both roles are named. Connections run under service accounts rather than personal ones, so that a staff change does not become an outage.

### Standards that make work interchangeable

There is a short standard covering naming, configuration, error handling, logging and documentation. Its purpose is that any competent builder can pick up any automation and understand it. Mature teams treat the standard as a brief for external contractors too.

### Monitoring and support

Failures are noticed by the business before customers notice them. Each critical automation has an alert that reaches a person, a runbook that explains what to do, and an agreed response time. AWS's guidance on [using runbooks to perform procedures](https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/ops_ready_to_support_use_runbooks.html) lists the anti-patterns this avoids, including relying on memory to complete each step and different team members performing the same process with different steps or outcomes. It recommends runbooks that state the desired outcome, the tools and permissions needed, error handling and escalation, with a named owner and a central location.

### Measured value

Each automation has a reason to exist that can be checked. Google's Site Reliability Engineering book, in its chapter on [eliminating toil](https://sre.google/sre-book/eliminating-toil/), describes toil as work that is manual, repetitive, automatable, tactical, without enduring value and that grows linearly as a service grows, and it sets a goal of keeping such operational work below half of an engineer's time. A business can borrow the idea: track how much of the team's week still goes to repetitive work, and whether automation is actually bringing that number down.

### A habit of retiring

Mature teams remove automations as deliberately as they add them. When a process changes, the related automations are reviewed. When an automation has not run or has not produced value for months, it is switched off and archived.

## An illustration

Consider a hypothetical Cape Town logistics company with about sixty staff. Its automations were built over three years by an operations coordinator, a finance clerk and two freelancers. When the coordinator resigned, nine automations stopped within a fortnight because they ran under her account. The business responded not by hiring a developer but by building habits: a register in a shared spreadsheet, a service account for each platform, a one-page standard, a weekly fifteen-minute review of failures, and a quarterly review in which each owner confirmed their automations were still needed. Within six months the register held thirty-one automations instead of forty-four, and failures were being found by the team rather than by clients.

## How to tell where you stand

Ask five questions. Can you produce a complete list of your automations within an hour? Does each one have a named owner who is still employed? Would you know today if your most important automation had stopped yesterday? Could someone other than the builder fix it using written instructions? When did you last switch one off? The answers place you more accurately than any maturity score.

Our guides to [a maintenance plan for the automations you already run](/insights/a-maintenance-plan-for-the-automations-you-already-run/) and [who watches the automations](/insights/who-watches-the-automations/) go deeper into the support side. The wider [AI and automation topic](/topics/ai-and-automation/) collects related reading.

## Building the capability in stages

Do not try to become mature in a single project. Start with visibility: the register and named owners. Then reliability: service accounts, alerts and runbooks for the critical few. Then consistency: the standard, applied to new work and to old automations as they are changed. Then value: measures and the retirement habit. Each stage reduces risk on its own, so the business benefits even if it pauses between them. If you want outside help to set up the register, standards and support routine, that is the kind of work covered by our [business automation service](/services/business-automation/).

## Practical next actions

1. Build a register of every automation, with its process, systems, owner, criticality and last review date.
2. Move every business-critical automation off personal accounts and onto service accounts.
3. Write a one-page automation standard and use it as the brief for all internal and external builders.
4. Give each critical automation an alert that reaches a person and a runbook that someone else can follow.
5. Hold a quarterly review in which owners confirm each automation is still needed, and retire those that are not.

## Common questions

### How many automations does a business need before this matters?

The number matters less than the dependency. If even one automation supports invoicing, customer communication or payroll, it deserves an owner, an alert and a runbook. Most businesses feel the pain of an unmanaged estate somewhere between ten and twenty automations.

### Do we need a dedicated automation team?

Not usually in a small or mid-sized business. What you need are named owners, a shared standard and a regular review routine. Those can be part of existing roles, supported by an external partner where skills are thin.

### Is a maturity model worth formally scoring ourselves against?

A formal score can help larger organisations compare departments, but smaller firms get more value from the five practical questions in this article. They point directly at the next habit to build rather than producing a number.
