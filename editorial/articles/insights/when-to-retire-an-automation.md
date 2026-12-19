---
hub: insights
record_id: INS-172
slug: when-to-retire-an-automation
title: When to Retire an Automation
description: Automations outlive the processes they were built for. The signs that one should be switched off, and a safe sequence for retiring it without losing data, access control or work in flight.
lead: Automations outlive the processes they were built for. The signs that one should be switched off, and a safe sequence for retiring it without losing data, access control or work in flight.
category: Automation
published_date: 2026-12-19
updated_date: 2026-12-19
eyebrow: Automation
sources:
  - Google SRE - Operational Simplicity: Stability and Agility | https://sre.google/sre-book/simplicity/
  - Turn a flow on or off, and delete a flow - Power Automate | https://learn.microsoft.com/en-us/power-automate/disable-flow
  - Section 19 Security measures on integrity and confidentiality of personal information - POPIA | https://popia.co.za/section-19-security-measures-on-integrity-and-confidentiality-of-personal-information/
related:
  - What Should Happen When an Automation Fails? | /insights/what-should-happen-when-an-automation-fails/
  - How to Test a Business Automation Before It Goes Live | /insights/how-to-test-a-business-automation-before-it-goes-live/
  - Why automation projects fail after the demo | /insights/why-automations-that-worked-in-the-demo-stop-working-in-production/
summary: Automations outlive the processes they were built for. The signs that one should be switched off, and a safe sequence for retiring it without losing data, access control or work in flight.
layout: plain
---
Businesses are good at adding automations and poor at removing them. Each one was built for a reason, and switching one off feels risky: what if something depends on it? So automations accumulate. Some still do useful work. Others run against processes that no longer exist, duplicate features that a newer system now provides, or hold connections to accounts nobody monitors. Every one of them is something that can fail, cost money or expose data.

Retiring an automation is a normal part of its life cycle, not an admission that it was a mistake. This article covers how to recognise when it is time and how to do it safely.

## Why fewer automations is often better

Google's Site Reliability Engineering book, in its chapter on [simplicity](https://sre.google/sre-book/simplicity/), treats code as a liability as well as an asset, because every additional line is a potential source of defects. It recommends routinely removing dead code rather than commenting it out or hiding it behind flags, and it values predictable, unsurprising systems. Automations behave the same way. An automation that nobody needs still has credentials, still runs on a schedule, still consumes platform allowances and can still surprise you.

Our article on [avoiding a fragile automation stack](/insights/how-to-avoid-creating-a-fragile-automation-stack/) describes how unused and half-used automations add to fragility.

## Signs an automation should be retired

- **The process has changed.** The product, service, form or team the automation was built for no longer exists, or works differently.
- **Another system now does it.** A CRM, accounting or HR platform has added a native feature that covers the same job, often with better support.
- **Volume has fallen away.** It runs a handful of times a month, or not at all, but still needs attention when it breaks.
- **Nobody owns it.** The builder has left, nobody can explain what it does, and nobody would notice if it stopped.
- **Correction effort exceeds the saving.** The time spent fixing its output, handling its exceptions or maintaining it is greater than the work it removes.
- **It works against a policy.** It copies personal information to places the business no longer wants it stored, or uses a personal account that should have been closed.

A periodic value review is the natural place to spot these signs. Our guide to [deciding which software to remove](/insights/how-to-decide-which-software-to-remove/) applies a similar test to whole applications.

## Find out what depends on it

Before switching anything off, establish what the automation actually does today, which may differ from what it was built to do. Read its current definition step by step and list every system it reads from and writes to. Check its run history for the last few months to see what records it has touched. Then ask the teams who use those systems whether they rely on any of its outputs: a field it populates, a report it builds, a message it sends.

Look especially for hidden downstream dependencies: another automation that triggers on a field this one sets, a dashboard that counts records it creates, or a customer who has come to expect a message it sends.

## Switch off before you delete

Retirement should happen in two stages. First, disable the automation and watch for a period long enough to cover its normal cycle, which for a monthly process means at least one month-end. Microsoft's guidance on how to [turn a flow on or off and delete a flow](https://learn.microsoft.com/en-us/power-automate/disable-flow) in Power Automate makes two practical points: if you turn off a flow while it is running, runs already in progress continue until they complete, and before deleting a flow you should review its runs and cancel pending ones, because some pending runs may otherwise continue. Other platforms behave differently, so check how yours handles work already in flight.

During the disabled period, anything that breaks or any complaint that arrives tells you about a dependency you missed. If nothing happens, you have good evidence that the automation is no longer needed.

## Close the access, not just the workflow

An automation's connections are credentials to your business systems. Disabling the workflow does not necessarily revoke them. After retirement, remove or revoke the connections it used, delete API keys or app passwords created for it, and close any service account that existed only for it.

For South African businesses, this is part of protecting personal information. Section 19 of the Protection of Personal Information Act, as published on [popia.co.za](https://popia.co.za/section-19-security-measures-on-integrity-and-confidentiality-of-personal-information/), requires a responsible party to take appropriate, reasonable technical and organisational measures to prevent loss of, damage to, or unlawful access to personal information, including identifying foreseeable risks and keeping safeguards up to date. An unused connection with access to customer data is exactly the kind of foreseeable risk that should be removed. This is not legal advice; check your specific obligations with a qualified adviser.

## Deal with the data it left behind

Automations often leave data behind: log tables, intermediate spreadsheets, copied files in shared folders, records in a staging system. Decide what needs to be kept for business or legal reasons, where it should live, and what can be deleted. Avoid leaving orphaned copies of personal information in places that nobody will look after.

## Record the retirement

Finally, write a short note: what the automation did, why it was retired, when it was switched off and deleted, where its final export is archived, and which connections were revoked. Keep the export for an agreed period in case the decision needs to be reversed. Update your automation inventory so that it reflects what actually runs. Our [maintenance plan for existing automations](/insights/a-maintenance-plan-for-the-automations-you-already-run/) builds retirement review into the routine.

## Practical next actions

1. Review your automation list against the six retirement signs and shortlist candidates.
2. For each candidate, list every system it reads from and writes to, and ask the affected teams what they rely on.
3. Disable the candidate for at least one full business cycle and record any issues that arise.
4. After deletion, revoke its connections, keys and any dedicated service account.
5. Decide what to do with the data it left behind, and record the retirement in your automation inventory.
