---
hub: insights
record_id: INS-219
slug: how-to-detect-when-an-automation-has-become-obsolete
title: How to Detect When an Automation Has Become Obsolete
description: Automations rarely announce that they are no longer needed. They keep running, keep costing and keep adding risk long after the process has moved on. The signals that an automation has become obsolete, and a simple routine for catching them.
lead: Automations rarely announce that they are no longer needed. They keep running, keep costing and keep adding risk long after the process has moved on. The signals that an automation has become obsolete, and a simple routine for catching them.
category: Automation
published_date: 2026-12-21
updated_date: 2026-12-21
eyebrow: Automation
sources:
  - Google SRE - Operational Simplicity: Stability and Agility | https://sre.google/sre-book/simplicity/
  - Google SRE monitoring ditributed system - sre golden signals | https://sre.google/sre-book/monitoring-distributed-systems/
related:
  - Why Maintainability Matters More Than Cleverness in Automation | /insights/why-maintainability-matters-more-than-cleverness-in-automation/
  - How to Monitor Automation Costs | /insights/how-to-monitor-automation-costs-before-small-charges-become-a-budget-problem/
  - Why automation projects fail after the demo | /insights/why-automations-that-worked-in-the-demo-stop-working-in-production/
summary: Automations rarely announce that they are no longer needed. They keep running, keep costing and keep adding risk long after the process has moved on. The signals that an automation has become obsolete, and a simple routine for catching them.
layout: plain
---
An automation is built for a reason: a report someone needed, a process that ran a certain way, a system that lacked a feature. Over time, the reason changes. The manager who wanted the report leaves. The process is redesigned. The system adds the missing feature. The automation, however, keeps running exactly as before, because nothing tells it to stop.

Obsolete automations are rarely dramatic. They produce outputs nobody reads, update fields nobody uses and send notifications people have filtered into folders. But they consume licences and usage allowances, they fail occasionally and trigger alerts, and they confuse anyone trying to understand how the business really works.

## Why obsolete automations matter

Google's Site Reliability Engineering book, in its chapter on [simplicity](https://sre.google/sre-book/simplicity/), distinguishes essential complexity, inherent in the problem, from accidental complexity, which can be removed with effort. It recommends regularly removing dead code and argues that every new line of code is a liability. An obsolete automation is accidental complexity in its purest form: it adds moving parts without adding value.

The practical costs include subscription and usage charges, failure alerts that distract people, connections and permissions that widen security exposure, and a muddier picture of how work actually flows. In the worst cases, an obsolete automation still acts on live data and quietly overwrites something a newer process depends on. And because each one looks small on its own, the combined cost is easy to miss until someone adds them up.

## Eight signals an automation may be obsolete

- **Nobody opens its output.** Reports go unread, emails are filtered, files are never accessed.
- **Its trigger rarely fires.** An automation built for a hundred cases a month now runs twice.
- **The process it serves has changed.** A redesign moved the work to a different system or step.
- **A newer automation or system feature does the same job.** Two mechanisms now produce the same result.
- **Its owner has left and nobody noticed.** No one has asked about it since.
- **Failures go unreported.** It fails, and nobody complains, which suggests nobody depends on it.
- **People work around it.** Staff undo or ignore what it does.
- **Nobody can explain why it exists.** The register entry, if there is one, describes a need that no longer applies.

The sixth signal is particularly telling. An automation whose failures cause no reaction is probably not doing anything anyone relies on.

## Detecting the signals

Most automation platforms keep run histories, and most business systems record when files and reports are opened. A quarterly check of a few data points finds most candidates:

1. Export the run count for each automation over the last ninety days and compare it with the same period a year earlier.
2. Check whether the outputs, such as reports, files or messages, have been opened or acted on.
3. Compare the automation register with recent process changes and system upgrades.
4. Confirm that each owner is still employed and still in a related role.
5. Look for pairs of automations that touch the same records or send similar messages.

The same logic applies to the alerts around automations. The Site Reliability Engineering chapter on [monitoring distributed systems](https://sre.google/sre-book/monitoring-distributed-systems/) recommends keeping monitoring simple and treating rules and signals that are rarely exercised as candidates for removal. Alerts on obsolete automations are noise that trains people to ignore alerts in general.

## Confirm before switching off

A signal is not proof. Some automations run rarely by design, such as year-end tasks or disaster recovery steps. Before switching anything off, ask the current process owner whether they rely on it, check whether any other automation or report depends on its output, and note when it last ran successfully. If there is doubt, use a scream test with a safety net: pause it, tell the affected teams, and wait for a full business cycle before deleting.

## An illustration

Consider a hypothetical Durban freight forwarder with fifty-two automations in its register. A quarterly review found that nine had not run in sixty days, six produced reports nobody had opened since the previous financial year, and four duplicated features of a new customer portal launched six months earlier. One of those duplicates was still emailing customers shipment updates that the portal also sent, so customers were receiving two messages with slightly different times. After confirming with process owners, the forwarder paused sixteen automations, deleted twelve after a month, and kept four that turned out to be needed at year-end, now clearly labelled as seasonal.

## Build obsolescence into change

The best moment to catch an obsolete automation is when the process it serves changes. Add a question to every process change and every system upgrade: which automations does this affect, and are they still needed? Our article on [when to retire an automation](/insights/when-to-retire-an-automation/) covers the retirement decision and steps, while [measuring whether an automation is still valuable](/insights/how-to-measure-whether-an-automation-is-still-valuable/) helps with automations that are used but may not be worth their cost. Related reading is under our [AI and automation topic](/topics/ai-and-automation/), and our [managed digital operations service](/services/managed-digital-operations/) includes regular estate reviews of this kind.

## Practical next actions

1. Export run counts for every automation for the last ninety days and flag those running far less than before.
2. Check whether each automation's outputs are opened or acted on.
3. Compare the automation register with recent process changes, system upgrades and staff departures.
4. Confirm candidates with process owners, then pause rather than delete, and wait a full business cycle.
5. Add an automation impact question to every process change and system upgrade.

## Common questions

### Is it safe to leave an unused automation running?

It is rarely harmless. It still costs money, can fail and trigger alerts, holds connections and permissions, and may act on live data in ways a newer process does not expect.

### What about automations that only run once a year?

Label them clearly as seasonal in the register, with the month they run and their owner, so they are not mistaken for obsolete ones. Test them shortly before they are due.

### Should we delete or archive obsolete automations?

Archive first where the platform allows it, with a note of why it was retired. Delete once you are confident nothing depends on it, keeping the documentation for reference.
