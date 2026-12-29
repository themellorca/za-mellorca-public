---
hub: insights
record_id: INS-416
slug: why-system-dependencies-need-to-be-visible
title: Why System Dependencies Need to Be Visible
description: Hidden dependencies turn ordinary changes into outages and make troubleshooting guesswork. What visibility actually means, the questions it answers, and a simple way to make it part of everyday operations.
lead: Hidden dependencies turn ordinary changes into outages and make troubleshooting guesswork. What visibility actually means, the questions it answers, and a simple way to make it part of everyday operations.
category: Systems Integration
published_date: 2026-12-29
updated_date: 2026-12-29
eyebrow: Systems Integration
sources:
  - Architecture strategies for performing failure mode analysis - Microsoft Azure Well-Architected Framework | https://learn.microsoft.com/en-us/azure/well-architected/reliability/failure-mode-analysis
  - Google SRE monitoring ditributed system - sre golden signals | https://sre.google/sre-book/monitoring-distributed-systems/
  - Section 19 Security measures on integrity and confidentiality of personal information - POPIA | https://popia.co.za/section-19-security-measures-on-integrity-and-confidentiality-of-personal-information/
related:
  - Batch sync vs real-time sync: Which does the business actually need? | /insights/batch-or-real-time-sync-how-fast-does-each-data-flow-need-to-be/
  - Why Rate Limits Become Business Operations Problems | /insights/why-rate-limits-become-business-operations-problems-and-how-to-plan-for-them/
  - How to Review External Platform Changes Before They Break Workflows | /insights/how-to-review-external-platform-changes-before-they-break-workflows/
summary: Hidden dependencies turn ordinary changes into outages and make troubleshooting guesswork. What visibility actually means, the questions it answers, and a simple way to make it part of everyday operations.
layout: plain
---
Every business system depends on other things. The CRM depends on the email platform to send messages and on the accounting system to show balances. The online store depends on the payment provider, the courier integration and the stock system. Automations depend on accounts, fields, schedules and each other. None of this is a problem in itself. Dependencies are what make connected systems useful.

The problem is when dependencies are invisible: known only to the person who set them up, or to nobody at all. Invisible dependencies turn ordinary decisions into outages, make troubleshooting slow, and make it impossible to judge the risk of a change.

## What goes wrong when dependencies are hidden

### Ordinary changes cause unexpected failures

Someone renames a field in the CRM to make it clearer. Two automations and a report that used the old name stop working. Someone archives an "old" shared folder. A scheduled export that wrote to it starts failing. Someone deactivates a former employee's account, as good security practice requires. Three integrations authorised by that account stop. Each person acted reasonably. Each failure happened because nobody could see what depended on what they changed.

### Troubleshooting becomes guesswork

When an integration fails, the first question is which of its dependencies changed or failed. If those dependencies are not recorded, the person investigating has to rediscover them under pressure. Google's chapter on [monitoring distributed systems](https://sre.google/sre-book/monitoring-distributed-systems/) distinguishes between the symptom, what is broken, and the cause, why. Hidden dependencies leave you staring at the symptom with no map to the cause.

### Vendor changes land without warning

Vendors announce changes, but those notices only help if you know which of your workflows rely on the feature being changed. Without a dependency record, a deprecation notice is just noise.

### Risk is impossible to judge

Should the business move to a new email platform? Retire an old tool? Change accounting packages? The honest answer to "what will this affect?" requires knowing what depends on each system. Without that, every decision is either reckless or paralysed.

## What visibility means in practice

Visible dependencies means that, for any important system, account, field, file or automation, someone can quickly answer:

- What depends on this?
- What does this depend on?
- Which of those dependencies are essential and which are optional?
- Who owns each one?

The Azure Well-Architected guidance on [failure mode analysis](https://learn.microsoft.com/en-us/azure/well-architected/reliability/failure-mode-analysis) recommends exactly this: identify and document internal and external dependencies, include them in flow documentation, and classify them as strong or weak according to whether the workflow can function without them. That classification is what lets you decide how much attention each dependency deserves.

## A simple way to make dependencies visible

You do not need specialist tools. Most smaller businesses can get a long way with three things.

### 1. An inventory with dependency columns

Extend your application and automation inventory to record, for each item, the systems it connects to, the account it uses, and the fields or files it relies on. Our article on [building a useful application inventory](/insights/how-to-build-a-business-application-inventory-that-is-actually-useful/) covers the base. Add columns for "depends on" and "used by".

### 2. A simple flow diagram per critical process

For each critical business flow, draw boxes for systems and arrows for data moving between them, labelled with what moves and how. Keep it to one page. This is the picture people need when something breaks. Our guide on [mapping information flow between systems](/insights/how-to-map-the-flow-of-information-between-business-systems/) shows how.

### 3. Labels inside the systems themselves

Where platforms allow it, add descriptions to fields, folders and connections that note which automations use them: "Used by quote automation and monthly sales report. Do not rename without checking." This puts the warning exactly where the change would be made.

## Keep it current through the change process

A dependency map that is out of date can be worse than none, because people trust it. The way to keep it current is to tie updates to change. Whenever an integration or automation is added, altered or retired, the person making the change updates the inventory and, if needed, the flow diagram. Add this to your change log as a required step.

Also use the map before changes: before renaming, deleting, deactivating or replacing anything, check what depends on it. The check takes a minute and prevents most of the failures described above.

## Visibility supports security too

Dependency records show which accounts have access to which systems and which integrations move what data where. That is valuable for security reviews and for privacy obligations. In South Africa, [section 19 of POPIA](https://popia.co.za/section-19-security-measures-on-integrity-and-confidentiality-of-personal-information/) requires responsible parties to identify foreseeable risks to personal information and maintain safeguards against them. You cannot identify the risks of data flows you cannot see.

## A hypothetical example

Consider a hypothetical Pietermaritzburg furniture manufacturer planning to replace its email marketing tool. The owner assumed it only sent newsletters. A one-afternoon dependency check found it was also used by the website contact form, the order confirmation automation and a weekly customer feedback request. Without that check, switching tools would have silently stopped order confirmations. With it, the migration was planned to move all four uses together.

Making dependencies visible is a standard part of a [digital systems audit](/services/digital-systems-audit/). For related reading, see our [integration and disconnected systems](/topics/integration-and-disconnected-systems/) topic.

## Practical next actions

1. Add "depends on" and "used by" columns to your application and automation inventory.
2. Draw a one-page flow diagram for each critical business process.
3. Classify each dependency of critical flows as essential or optional.
4. Add descriptions inside systems to fields, folders and connections used by automations.
5. Make updating the dependency record a required step in your change log.
6. Check the record before renaming, deleting, deactivating or replacing anything.

## Common questions

### What is a system dependency?

It is anything a system or automation needs in order to work, such as another platform, an account, a field, a file or a schedule.

### Do we need software to map dependencies?

Not at first. An inventory with dependency columns and a simple diagram per critical process covers most needs for a smaller business.

### How do we find dependencies nobody documented?

Check each platform's list of connected apps and active integrations, review automation tools for the accounts and fields they use, and ask the people who built them.
