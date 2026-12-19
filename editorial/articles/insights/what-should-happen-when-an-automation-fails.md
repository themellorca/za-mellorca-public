---
hub: insights
record_id: INS-169
slug: what-should-happen-when-an-automation-fails
title: What Should Happen When an Automation Fails?
description: A failed automation run should trigger a known sequence: contain the damage, tell the right person, protect the work in flight, recover and learn. Here is what that sequence looks like in practice.
lead: A failed automation run should trigger a known sequence: contain the damage, tell the right person, protect the work in flight, recover and learn. Here is what that sequence looks like in practice.
category: Automation
published_date: 2026-12-19
updated_date: 2026-12-19
eyebrow: Automation
sources:
  - Employ robust error handling - Power Automate | https://learn.microsoft.com/en-us/power-automate/guidance/coding-guidelines/error-handling
  - Handle errors gracefully - Build - n8n Docs | https://docs.n8n.io/flow-logic/error-handling/
  - Google SRE - Blameless Postmortem for System Resilience | https://sre.google/sre-book/postmortem-culture/
related:
  - When to Retire an Automation | /insights/when-to-retire-an-automation/
  - The difference between necessary human work and avoidable manual work | /insights/the-difference-between-necessary-human-work-and-avoidable-manual-work/
  - How to Monitor Automation Costs | /insights/how-to-monitor-automation-costs-before-small-charges-become-a-budget-problem/
summary: A failed automation run should trigger a known sequence: contain the damage, tell the right person, protect the work in flight, recover and learn. Here is what that sequence looks like in practice.
layout: plain
---
Every automation will fail at some point. A password expires, a supplier changes its interface, a customer enters a date in an unexpected format, or the internet connection drops during a power interruption. The question is not whether this happens but what the business does in the minutes, hours and days afterwards.

In many small and mid-sized businesses, the honest answer is "nothing, until a customer complains". This article describes what should happen instead, as a sequence you can design into each automation before it goes live.

## 1. The automation should know it has failed

This sounds obvious, but many automations are built so that a failed step simply ends the run. Nothing records that the expected outcome did not happen. Automation platforms provide the tools to do better. Microsoft's guidance on [robust error handling in Power Automate](https://learn.microsoft.com/en-us/power-automate/guidance/coding-guidelines/error-handling) describes "Run after" settings, which let you decide what happens when an action fails, times out or is skipped, and a try-and-catch pattern in which main actions sit in one scope and a second scope runs only when the first fails. The same guidance describes a Terminate action that stops the run with a "Failed" status and a message explaining why.

Other platforms offer equivalents. The n8n documentation on [error handling](https://docs.n8n.io/flow-logic/error-handling/) describes an error workflow that runs when an execution fails, started by an Error Trigger that receives details such as the error message, the last node that ran and a link to the failed execution. It also describes a node that deliberately forces a failure when conditions you define are met, so that bad data is treated as a failure rather than processed silently.

The design decision for the business is what counts as failure. A step that throws an error is the easy case. Harder cases include a run that completes but produces an empty report, or an order that was processed but never reached the warehouse. Those need explicit checks. Our article on [how silent automation failures damage operations](/insights/how-silent-automation-failures-damage-operations/) explains why they are the most expensive kind.

## 2. The damage should be contained

When a step fails, later steps that depend on it should not run. An invoice should not be emailed if it was not saved; a delivery should not be scheduled if the payment check failed. Where a run has already completed some steps, the automation should leave a clear record of what was done and what was not, so that nobody has to reconstruct it from three different systems.

For multistep processes, this is the difference between a recoverable failure and a mess. Our guide to [handling partial failure in multi-step automations](/insights/how-to-handle-partial-failure-in-multi-step-automations/) covers the patterns in detail.

## 3. A named person should be told, with enough to act

A failure alert that goes to a shared inbox nobody reads is not a failure path. The alert should go to a named owner, and it should contain what that person needs to act without searching: which automation, which record or customer, which step failed, the error message, and a link to the run. Microsoft's error-handling guidance shows how to build a link to the specific flow run into a notification, and notes that the platform itself emails flow owners about common or critical failures such as broken connections. It also cautions that excessive custom logging and alerting can become an anti-pattern that degrades the workflow.

That caution is worth taking seriously. Alerts that fire for every retry teach people to ignore them. Separate the transient problems that the automation will retry by itself from the failures that need a person. Our piece on [designing alerts for automation failures](/insights/how-to-design-alerts-for-automation-failures/) covers severity and routing.

## 4. The work in flight should be protected

Behind every failed run is a piece of business work: an order, an application, a payment, a support request. The failure path should make sure that work is not lost. Options include holding the record in a queue for reprocessing, creating a manual task for a person with the original data attached, or setting a status on the source record such as "automation failed – needs review" so that it appears in someone's daily list.

The test is simple: if the automation were switched off for a day, could the team see every item that should have been processed and was not?

## 5. Recovery should be safe to repeat

Once the cause is fixed, failed items need to be processed. This is where duplicates are created. Before resubmitting, check which steps completed. If the automation creates records, it should look for an existing record before creating a new one. If it sends messages, it should record that a message was sent so that a rerun does not send it twice. Recovery steps that someone has to work out under pressure should be written down in advance.

## 6. The business should learn from it

Not every failure needs a formal review, but some do. Google's Site Reliability Engineering book, in its chapter on [postmortem culture](https://sre.google/sre-book/postmortem-culture/), suggests defining in advance the criteria that trigger a written review, such as user-visible impact, data loss, a resolution time above a threshold, or a failure that monitoring did not detect and that had to be discovered by a person. It stresses that reviews should focus on contributing causes rather than blaming individuals, because blame discourages people from reporting issues.

For a small business, a half-page note is enough: what happened, how it was noticed, what the impact was, what was done, and what will change. Over time, these notes show which automations, connections or data sources fail repeatedly, which is the evidence you need to fix them properly or redesign them.

## Write the failure path before go-live

Each of these steps is easier to design before an automation goes live than to improvise during an incident. A short failure-path section in the automation's documentation should answer: what counts as failure, who is told, where the unprocessed work goes, how to rerun safely and when a review is required. Our article on [why every automation needs a failure path](/insights/why-every-automation-needs-a-failure-path/) makes the broader case.

## Practical next actions

1. List your live automations and, for each one, write down what currently happens when a step fails.
2. Add error handling that stops dependent steps and records which steps completed.
3. Route failure alerts to a named owner, including the record, the failed step, the error and a link to the run.
4. Give every failed item a visible holding place, such as a queue, task or status, so no work is lost.
5. Define two or three criteria that trigger a short written review, and keep those reviews in one place.
