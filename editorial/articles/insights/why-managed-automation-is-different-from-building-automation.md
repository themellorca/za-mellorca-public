---
hub: insights
record_id: INS-222
slug: why-managed-automation-is-different-from-building-automation
title: Why Managed Automation Is Different From Building Automation
description: Building an automation is a project with an end date. Running it is an ongoing service. Why the skills, routines and costs of managing automation differ from building it, and how to decide who should do each.
lead: Building an automation is a project with an end date. Running it is an ongoing service. Why the skills, routines and costs of managing automation differ from building it, and how to decide who should do each.
category: Automation
published_date: 2026-12-21
updated_date: 2026-12-21
eyebrow: Automation
sources:
  - Google SRE - What is Toil in SRE: Understanding Its Impact | https://sre.google/sre-book/eliminating-toil/
  - OPS07-BP03 Use runbooks to perform procedures - Operational Excellence Pillar | https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/ops_ready_to_support_use_runbooks.html
  - Google SRE - Defining slo: service level objective meaning | https://sre.google/sre-book/service-level-objectives/
related:
  - How to Measure Whether an Automation Is Still Valuable | /insights/how-to-measure-whether-an-automation-is-still-valuable/
  - How to Monitor Automation Costs | /insights/how-to-monitor-automation-costs-before-small-charges-become-a-budget-problem/
  - How to choose the first workflow to automate | /insights/how-to-choose-the-first-workflow-to-automate/
summary: Building an automation is a project with an end date. Running it is an ongoing service. Why the skills, routines and costs of managing automation differ from building it, and how to decide who should do each.
layout: plain
---
Most automation work is bought as a project. A business identifies a process, a builder scopes it, builds it, tests it and hands it over. The invoice is paid and everyone moves on. That is a reasonable way to create an automation. It is not a way to run one.

Once live, an automation depends on connections that expire, systems that update, data that changes shape and business rules that evolve. Someone has to notice when it fails, fix it, keep it aligned with the process and decide when it is no longer needed. That is a different kind of work from building, and it needs to be planned and paid for differently.

## Two different disciplines

Building is project work. It has a defined scope, a start and an end, and is judged by whether the automation does what was specified. The skills are analysis, design and configuration.

Managing is service work. It has no end date and is judged by whether the automation keeps doing its job reliably, month after month, as everything around it changes. The skills are monitoring, diagnosis, routine maintenance, change control and communication with the business.

A talented builder is not automatically a good operator, and the reverse is also true. More importantly, a builder on a project contract is often simply not available when an automation fails at month-end.

## Running work grows with the estate

Google's Site Reliability Engineering book, in its chapter on [eliminating toil](https://sre.google/sre-book/eliminating-toil/), describes operational toil as manual, repetitive work that scales linearly as a service grows, and sets a goal of keeping it below half of an engineer's time so the rest can go to engineering that reduces future toil. The lesson for a business is that the work of running automations grows with the number of automations. Ten automations might need an hour a week of attention; fifty might need a day. If nobody has that time, problems accumulate quietly.

## What managing automation involves

- **Monitoring.** Checking that automations ran, completed and produced correct results.
- **Incident response.** Diagnosing and fixing failures within an agreed time.
- **Routine maintenance.** Renewing connections, updating for system changes, adjusting for new business rules.
- **Change control.** Testing and recording changes so that fixes do not break other things.
- **Documentation.** Keeping procedures current so that anyone can respond.
- **Review.** Checking value, cost and relevance, and retiring what is no longer needed.

AWS's guidance on [using runbooks](https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/ops_ready_to_support_use_runbooks.html) captures the documentation part well. It recommends step-by-step procedures that state the desired outcome, list required tools and permissions, give error handling and escalation guidance, name an owner and are kept in a central place, and it warns against letting runbooks drift out of sync with system changes.

## Agree the level of service

Managed work needs a definition of good. Google's chapter on [service level objectives](https://sre.google/sre-book/service-level-objectives/) distinguishes an indicator (what you measure), an objective (the target) and an agreement (a commitment with consequences). It also argues against aiming for perfect reliability, which is costly and unrealistic. For business automations, that might mean agreeing that critical automations are checked daily, that failures are acknowledged within an hour during business hours and fixed within a working day, and that less critical ones are handled within a week.

## Budget for both

A useful rule of thumb is to estimate the annual cost of running an automation before approving the build. Include monitoring time, expected fixes, platform and usage costs, and periodic reviews. If the running cost exceeds the value the automation creates, the build should not go ahead, however elegant the design.

## Decide who does what

There are three common arrangements:

- **In-house build and run.** Works when the business has people with time and skills for both, and the discipline to keep running work from being crowded out by new builds.
- **External build, in-house run.** Works when the handover includes documentation, training and a period of support, and when someone internal has the time.
- **External build and managed run.** Works when the business prefers a service with agreed levels, and keeps an internal owner who understands the processes.

Whichever model you choose, the business should still own the register of automations, the decisions about what they should do and the relationship with any provider.

## An illustration

Consider a hypothetical Pietermaritzburg accounting practice that paid a freelancer to build twenty-two automations for client onboarding, document collection and reminders. The build was excellent. Eighteen months later, the freelancer had moved overseas, a document platform had changed its connector, and several automations had been failing intermittently for weeks. The practice had never budgeted for running costs. It now pays a monthly fee for monitoring and maintenance, keeps a partner as the internal owner, and requires that any new build include a running-cost estimate and runbook before approval.

Our articles on [what managed digital operations actually means](/insights/what-managed-digital-operations-actually-means/), [what happens after the automation goes live](/insights/what-happens-after-the-automation-goes-live/) and [choosing between a consultant, implementer or managed operator](/insights/consultant-implementer-or-managed-operator-what-does-the-business-actually-need/) explore the choices further. More reading sits under our [AI and automation topic](/topics/ai-and-automation/), and details of how we run automations for clients are on our [managed digital operations service](/services/managed-digital-operations/) page.

## Practical next actions

1. List your automations and note who currently monitors, fixes and maintains each one.
2. Estimate the monthly time needed to run your automation estate and compare it with the time actually available.
3. Agree service levels for critical and non-critical automations.
4. Require a running-cost estimate and a runbook before approving any new automation build.
5. Choose a build-and-run model deliberately, keeping the register and decisions inside the business.

## Common questions

### Can the person who built an automation also run it?

Yes, if they have the time and are available when failures happen. The risk is that new projects crowd out running work, so protect time for it explicitly.

### How much should running automations cost?

It depends on the number, criticality and complexity of the automations. Estimate hours for monitoring, fixes and reviews, and compare that with the value each automation creates.

### What should a managed automation agreement include?

The automations covered, monitoring frequency, response and fix times by severity, change control, documentation duties, reporting and how the register stays in the business's hands.
