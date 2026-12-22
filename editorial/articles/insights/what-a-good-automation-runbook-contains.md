---
hub: insights
record_id: INS-224
slug: what-a-good-automation-runbook-contains
title: What a Good Automation Runbook Contains
description: When an automation fails at month-end and its builder is unavailable, a runbook is the difference between a twenty-minute fix and a lost day. The sections a useful automation runbook needs, with examples, and how to keep it accurate.
lead: When an automation fails at month-end and its builder is unavailable, a runbook is the difference between a twenty-minute fix and a lost day. The sections a useful automation runbook needs, with examples, and how to keep it accurate.
category: Process Documentation
published_date: 2026-12-21
updated_date: 2026-12-21
eyebrow: Process Documentation
sources:
  - OPS07-BP03 Use runbooks to perform procedures - Operational Excellence Pillar | https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/ops_ready_to_support_use_runbooks.html
  - Employ robust error handling - Power Automate | https://learn.microsoft.com/en-us/power-automate/guidance/coding-guidelines/error-handling
related:
  - Why Process Documentation Goes Out of Date | /insights/why-process-documentation-goes-out-of-date/
  - How to Document a Workflow People Will Actually Follow | /insights/writing-down-a-workflow-so-that-it-gets-used/
  - How to Document Exceptions, Not Just the Happy Path | /insights/how-to-document-exceptions-not-just-the-happy-path/
summary: When an automation fails at month-end and its builder is unavailable, a runbook is the difference between a twenty-minute fix and a lost day. The sections a useful automation runbook needs, with examples, and how to keep it accurate.
layout: plain
---
Every business with automations eventually has the same afternoon. An automation fails, the person who built it is on leave or has left, and someone else has to work out what it does, what went wrong and whether it is safe to run it again. Without written instructions, that person either guesses, which risks making things worse, or waits, which leaves the work stuck.

A runbook is a short, practical document that lets a competent person who did not build the automation keep it running. It is not a design specification. It is a set of instructions for the moments when something needs to be done.

## What good practice says

AWS's guidance on [using runbooks to perform procedures](https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/ops_ready_to_support_use_runbooks.html) describes a runbook as a documented process to achieve a specific outcome, at its simplest a checklist. It recommends that runbooks state the desired outcome, document special permissions and tools, give detailed guidance on error handling and escalation, list an owner and live in a central location. It also recommends validating each runbook by having someone else follow it, and warns against common anti-patterns: relying on memory, different people performing the same process with different steps, and letting runbooks drift out of sync with system changes.

Automations need all of that, plus a few sections specific to how automations fail.

## The sections of an automation runbook

### 1. Purpose and outcome

Two or three sentences: what the automation does in business terms, what a successful run produces and who depends on it. For example: "Posts customer receipts from the bank feed into the accounting system every hour between 07:00 and 19:00. A successful run leaves no unmatched receipts older than one hour. Credit control relies on this to avoid chasing paid invoices."

### 2. Owners and contacts

The business owner, the technical owner, their backups, and any supplier contacts with account numbers. Include who can authorise a pause and who must be told if it is down.

### 3. Trigger, schedule and dependencies

What starts it, when it runs, which systems and connections it uses, and which other automations or reports depend on its output. This section lets the reader judge the knock-on effects of any action.

### 4. Access and permissions

Where the automation lives, which account it runs under, what access the responder needs, and how to get that access out of hours. A responder who cannot log in cannot help.

### 5. How to tell it is healthy

Where to look to confirm it ran and produced correct results: the run history, a status field, a count in the target system. Include what normal looks like, such as "between 40 and 120 receipts on a weekday".

### 6. Known failures and fixes

A table of failures that have happened before, how to recognise each and what to do. Expired connection: reconnect using the service account. Bank feed delayed: wait and rerun after 10:00. Unknown supplier reference: route to accounts payable. This section grows over time and becomes the most valuable part of the runbook.

### 7. How to pause safely

The exact steps to stop the automation, what happens to work that arrives while it is paused, and how to tell affected teams. Pausing is the first action in many incidents, so it must be quick and clear.

### 8. How to rerun safely

This is where automation runbooks differ most from general system runbooks. Can the automation be rerun without creating duplicates? If it failed halfway, which steps completed and which did not? Microsoft's guidance on [robust error handling in Power Automate](https://learn.microsoft.com/en-us/power-automate/guidance/coding-guidelines/error-handling) describes grouping actions into try and catch scopes, using run-after settings to define what happens when a step fails, configuring retry policies and including a link to the specific flow run in error notifications. A runbook should explain how this automation's error handling works and how to use the run link to see exactly where it stopped.

### 9. Escalation

When to escalate, to whom and how. Include time limits: if the automation is still down after an hour, call the technical owner; after half a day, inform the business owner and start the manual fallback.

### 10. Manual fallback

How the work gets done if the automation stays down: who does it, with which screens and in what order. A fallback written in advance prevents improvised workarounds that create their own clean-up.

### 11. Change history

A short log of changes to the automation and to the runbook, with dates and reasons.

## Keep it short and findable

A runbook should fit on two or three pages. Store all runbooks in one place, link each one from the automation's description and from its failure alerts, so the responder has the instructions in hand the moment the alert arrives.

## An illustration

Consider a hypothetical Rustenburg mining services company whose automation creating purchase orders from approved requisitions failed on the last working day of the month. The builder was on leave. The finance administrator opened the runbook linked from the alert, saw under known failures that this error meant an expired supplier-portal connection, reconnected using the documented service account, checked the rerun section to confirm the automation skipped requisitions that already had purchase orders, and reran it. The incident took twenty-five minutes. Before the runbook existed, a similar failure had left purchase orders unissued for two days.

## Keep it accurate

Make updating the runbook part of every change to the automation, and add each new failure and fix to the known failures table after it is resolved. Once or twice a year, ask someone unfamiliar with the automation to follow the pause and rerun procedures in a test environment. Our article on [what a system runbook should contain](/insights/what-a-system-runbook-should-contain/) covers runbooks for wider business systems, while [handling partial failure in multi-step automations](/insights/how-to-handle-partial-failure-in-multi-step-automations/) goes deeper into safe reruns. For related reading on continuity, see our [resilience and key-person risk topic](/topics/resilience-and-key-person-risk/). Our [managed digital operations service](/services/managed-digital-operations/) writes and maintains runbooks as part of running automations for clients.

## Practical next actions

1. Identify the automations whose failure would affect customers, cash flow or compliance.
2. Write a runbook for each using the eleven sections above, starting with pause, rerun and escalation.
3. Link each runbook from the automation's description and from its failure alerts.
4. Add every new failure and its fix to the known failures table once it is resolved.
5. Have someone who did not build the automation test the pause and rerun procedures twice a year.

## Common questions

### How long should an automation runbook be?

Usually two or three pages. If it grows much longer, the automation may be doing too much, or the runbook may be drifting into design documentation that belongs elsewhere.

### Who should write the runbook?

The builder should draft it, because they know how the automation works. Someone else should then test it, because only a reader without that knowledge will find the gaps.

### Do simple automations need runbooks?

If their failure would matter to customers or money, yes, even if the runbook is a single page. For low-impact automations, a clear description and an owner may be enough.
