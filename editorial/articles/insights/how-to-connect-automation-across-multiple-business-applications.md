---
hub: insights
record_id: INS-166
slug: how-to-connect-automation-across-multiple-business-applications
title: How to Connect Automation Across Multiple Business Applications
description: When one automated process touches a CRM, an accounting package, a shared drive and a messaging tool, the hard part is the joins. How to design cross-application automation that stays reliable.
lead: When one automated process touches a CRM, an accounting package, a shared drive and a messaging tool, the hard part is the joins. How to design cross-application automation that stays reliable.
category: Automation
published_date: 2026-12-19
updated_date: 2026-12-19
eyebrow: Automation
sources:
  - Connectors overview | https://learn.microsoft.com/en-us/connectors/overview
  - Use a webhook as a trigger for Azure Logic Apps and Power Automate | https://learn.microsoft.com/en-us/connectors/custom-connectors/create-webhook-trigger
  - Handle transient faults recommendation for Power Platform workloads - Power Platform | https://learn.microsoft.com/en-us/power-platform/well-architected/reliability/handle-transient-faults
related:
  - What should be automated inside a CRM? | /insights/crm-tasks-worth-automating-first/
  - What should never be automated inside a CRM? | /insights/crm-actions-that-should-stay-with-a-person/
  - The difference between necessary human work and avoidable manual work | /insights/the-difference-between-necessary-human-work-and-avoidable-manual-work/
summary: When one automated process touches a CRM, an accounting package, a shared drive and a messaging tool, the hard part is the joins. How to design cross-application automation that stays reliable.
layout: plain
---
Most useful automation in a growing business does not live inside one application. A signed quote in the CRM should create a customer in the accounting package, a folder on the shared drive, a task list for the delivery team and a welcome message to the client. Each of those steps is easy on its own. The trouble starts in the gaps between them, where one tool hands data to the next and nobody is quite sure which system is in charge.

This article sets out a practical way to design automation that crosses several applications without turning into a tangle that only its builder understands.

## Start with the business event, not the tools

Teams often begin with the question "can tool A talk to tool B?" The better first question is "what business event starts this work, and what must be true when it is finished?" A deal marked as won, an invoice paid, a job card closed, a new employee starting on the first of the month: these are events. The applications are just places where parts of the response happen.

Write the event and the finished state in one or two sentences. For example: "When a deal is marked won, the customer exists once in accounting with the correct VAT number, the delivery team has a dated task list, and the client has received the onboarding pack." That sentence becomes your test. If the automation runs and any part of that statement is false, the automation has failed, even if every individual step reported success.

Before building, draw a simple map of where information moves. Our guide on [mapping the flow of information between business systems](/insights/how-to-map-the-flow-of-information-between-business-systems/) covers how to do that without making it complicated.

## Decide which system owns each piece of data

When three applications all hold a customer's address, an automation that copies data between them will eventually overwrite a correct value with a stale one. The fix is a decision, not a feature: for every field the automation moves, name the system of record. The CRM might own contact details, the accounting package owns billing terms and credit status, and the project tool owns delivery dates. Data flows outward from the owner and is never written back by a system that only holds a copy.

This single rule removes a large share of the conflicts that make cross-application automation feel unreliable. If you have not made these decisions yet, read [how to decide which system owns which data](/insights/how-to-decide-which-system-owns-which-data/) before connecting anything.

## Understand how each application announces change

Connection platforms describe their building blocks in similar terms. Microsoft's [connectors overview](https://learn.microsoft.com/en-us/connectors/overview) explains that connectors expose triggers, such as "when a new item is added", and actions, such as "create a file", that workflows can use. It also distinguishes prebuilt connectors from custom connectors that you build for services without a ready-made option.

How a trigger fires matters to the business. Some triggers check the source application on a schedule and pick up whatever has changed since the last check. Others are pushed: the source application calls the automation the moment something happens. Microsoft's guide to [using a webhook as a trigger](https://learn.microsoft.com/en-us/connectors/custom-connectors/create-webhook-trigger) describes webhooks as HTTP callbacks that send event notifications when something happens in a web service. The practical difference for an operations manager is timing and completeness. A scheduled check may introduce a delay of minutes. A pushed event is faster, but if the receiving side is unavailable when the call arrives, you need to know whether the sender will try again.

For each application in the chain, record which kind of trigger you are relying on, how quickly it fires, and what happens if the automation platform is down at that moment.

## Choose a hub instead of a web

When automation grows organically, each new requirement adds another direct link: CRM to accounting, accounting to the drive, the drive to the messaging tool, the messaging tool back to the CRM. After a year, nobody can say what happens when a customer record changes. A more maintainable pattern is to route cross-application work through one automation platform, or at most a small number of them, so that each application connects to the hub rather than to every other application.

The hub gives you one place to see run history, one place to manage credentials, and one place to change behaviour when a supplier changes its software. Our comparison of [point-to-point integrations and a more maintainable integration architecture](/insights/point-to-point-integrations-vs-a-more-maintainable-integration-architecture/) explains when that trade-off is worth making.

## Design for partial completion

An automation that touches five applications can fail after the second step. The customer now exists in accounting but has no project folder. A retry that starts from the beginning may create a second accounting record. This is where most cross-application automation goes wrong.

Microsoft's guidance on [handling transient faults](https://learn.microsoft.com/en-us/power-platform/well-architected/reliability/handle-transient-faults) is direct about this risk: if parts of a multistep process are repeated and the operations are not idempotent, inconsistencies can occur, such as a repeated insert producing incorrect values or a repeated notification producing duplicate messages. The same guidance warns against layering retries at every stage, noting that three retries on each of two connected calls can produce nine attempts against the target service, and it says never to build an endless retry loop.

In practice, three habits help:

- **Look before you create.** Before creating a customer, invoice or folder, search for an existing one using a stable identifier such as the CRM record ID, and update it if it is already there.
- **Carry one reference through every system.** Store the originating record ID in each application the automation touches, so that you can trace and reconcile a single case across all of them.
- **Record progress.** Keep a simple status per case (for example, "accounting done, folder pending") so that a restart can continue from the failed step rather than repeating completed ones.

Our piece on [designing retries without creating duplicate work](/insights/how-to-design-retries-without-creating-duplicate-work/) goes further into this.

## Manage the credentials as business assets

Every connection uses an account. If that account belongs to the person who built the automation, the whole chain depends on that person's employment, password and licence. Use dedicated service accounts where the platform supports them, give each connection only the permissions it needs, and keep a register of which account connects to which application. For South African businesses moving personal information between systems, this register is also part of showing that you have reasonable safeguards over who and what can access that information.

## Make the whole chain observable

Each application will report its own success. None of them will tell you whether the business outcome happened. Add a final check at the end of the chain that confirms the finished state you wrote down at the start: the customer exists in accounting, the folder exists, the task list exists, the message was sent. When that check fails, someone should be told, with a link to the case and the step that failed.

Review cross-application automations on a schedule as well. Suppliers change their interfaces, rename fields and retire old connectors. A quarterly look at run history, failure counts and connection health catches most of this before a customer does.

## Practical next actions

1. Pick one cross-application process and write its triggering event and finished state in two sentences.
2. List every field the automation moves and name the system of record for each one.
3. Record, for each application, whether its trigger is scheduled or pushed and what happens if the automation platform is unavailable.
4. Add a "look before you create" step and a shared reference ID to every create action in the chain.
5. Move connections from personal accounts to service accounts with the minimum permissions required, and keep a register of them.
6. Add an end-of-chain check that confirms the business outcome and alerts a named person when it is not met.
