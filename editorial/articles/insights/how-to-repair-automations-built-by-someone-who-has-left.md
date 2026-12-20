---
hub: insights
record_id: INS-173
slug: how-to-repair-automations-built-by-someone-who-has-left
title: How to Repair Automations Built by Someone Who Has Left
description: Inherited automations with no documentation and connections tied to a departed employee are common. A step-by-step way to find them, stabilise them, understand them and bring them under proper ownership.
lead: Inherited automations with no documentation and connections tied to a departed employee are common. A step-by-step way to find them, stabilise them, understand them and bring them under proper ownership.
category: Automation
published_date: 2026-12-20
updated_date: 2026-12-20
eyebrow: Automation
sources:
  - Manage orphaned flows when owner leaves organization - Power Automate | https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/flow-management/manage-orphan-flow-when-owner-leaves-org
  - Change the owner of a cloud flow in Power Automate - Power Automate | https://learn.microsoft.com/en-us/power-automate/change-cloud-flow-owner
  - Section 19 Security measures on integrity and confidentiality of personal information - POPIA | https://popia.co.za/section-19-security-measures-on-integrity-and-confidentiality-of-personal-information/
related:
  - When to Retire an Automation | /insights/when-to-retire-an-automation/
  - What a Mature Business Automation Capability Looks Like | /insights/what-a-mature-business-automation-capability-looks-like/
  - How to Test a Business Automation Before It Goes Live | /insights/how-to-test-a-business-automation-before-it-goes-live/
summary: Inherited automations with no documentation and connections tied to a departed employee are common. A step-by-step way to find them, stabilise them, understand them and bring them under proper ownership.
layout: plain
---
The call usually comes a few weeks after someone resigns. Invoices have stopped going out, or new leads are no longer appearing in the sales pipeline, or the weekly report did not arrive. Someone eventually traces the problem to an automation that the departed staff member built. It ran under their account, used their passwords, and lived in a workspace only they could see. There is no documentation, and the remaining team is not sure what it was supposed to do.

This situation is common in small and mid-sized businesses because automation is often built by capable individuals solving their own problems. Repairing it calmly is a matter of sequence: find, stabilise, understand, then improve.

## Step 1: Find everything they built

The first failure is rarely the only one. Before fixing anything, establish the full list of automations, scripts, scheduled tasks and integrations the person created or owned. Look in every automation platform the business uses, in shared and personal workspaces, in spreadsheet scripts, in email rules, and in the integration settings of your main applications.

Platforms provide administrative tools for this. Microsoft's troubleshooting article on [managing orphaned flows when the owner leaves the organisation](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/flow-management/manage-orphan-flow-when-owner-leaves-org) defines an orphaned flow as one that no longer has a valid owner, notes that such flows can fail if they use connections tied to that user's account, and explains how administrators can find flows with no owner listed in the Power Platform admin center or list all flows created by a given user with PowerShell. Other platforms have equivalents in their admin or team settings. If your business has no administrator access to the platform the person used, that is itself an important finding.

## Step 2: Stabilise before you redesign

The urgent goal is to get essential work flowing again with the least change. Resist the temptation to rebuild immediately. A rebuild based on guesses about what the old automation did will reproduce some behaviours and miss others.

Instead:

- Assign a new owner or co-owner so that someone in the business can see and edit each automation.
- Replace connections that used the departed person's account with connections from a service account or a current employee, and confirm each one works.
- Run each critical automation once under supervision and compare the result with what the business expects.
- Identify work that was missed while it was broken and process it, checking for duplicates.

Ownership transfer is not always straightforward. Microsoft's guidance on [changing the owner of a cloud flow](https://learn.microsoft.com/en-us/power-automate/change-cloud-flow-owner) explains that solution-aware flows can have their owner changed, but that a non-solution flow cannot be changed in place because the owner is part of the flow identity; it has to be added to a solution or recreated by export and import, Save as, or Send a copy. The same page notes licensing consequences: scheduled and automated flows run under the new owner's licence, and if a flow uses premium features and the new owner lacks a premium licence, the flow runs for a 30-day grace period and is then turned off. Check the equivalent rules on your own platform before assuming a transfer is a simple click.

## Step 3: Work out what it actually does

Once things are stable, document the automation as it is, not as anyone thinks it should be. Walk through every step and write down, in plain language, what triggers it, what it reads, what decisions it makes, what it writes and where, and what it does when something goes wrong. Use the run history to see real inputs and outputs.

Talk to the people who received its outputs. They often know behaviours the automation has that nobody designed deliberately, such as a report that is relied on by a manager in another branch, or a field that the finance team uses to filter their month-end list.

Our article on [what happens when the only person who understands the system leaves](/insights/what-happens-when-the-only-person-who-understands-the-system-leaves/) describes the wider pattern; this is the practical recovery.

## Step 4: Check access and data handling

Inherited automations often have broader access than they need, because they were built with the builder's own permissions. They may also copy personal information into personal spreadsheets, private cloud folders or tools the business does not manage. Review each connection's permissions and each place data is written.

For South African businesses, section 19 of the Protection of Personal Information Act, as set out on [popia.co.za](https://popia.co.za/section-19-security-measures-on-integrity-and-confidentiality-of-personal-information/), requires appropriate, reasonable technical and organisational measures to prevent unlawful access to personal information, including identifying foreseeable risks and regularly verifying that safeguards are effective. Credentials of a former employee that still access customer data are a clear risk. This is general guidance, not legal advice.

## Step 5: Decide keep, rebuild or retire

With a clear picture, make a deliberate decision for each automation. Some are well built and need only documentation and proper ownership. Some do valuable work but are fragile and should be rebuilt in a supported way. Some turn out to do work nobody needs any more and can be retired. Make these decisions one at a time, starting with the automations that touch customers or money.

## Step 6: Prevent the next one

The underlying problem is not the person who left; it is that the business allowed critical automation to depend on one person's account and memory. Our article on [why key-person dependency is a systems problem](/insights/key-person-dependency-is-a-systems-problem/) develops this. Practical safeguards include:

- Critical automations owned by a service account or a shared team identity, with at least two people able to edit them.
- A simple inventory of automations, owners and connected systems, reviewed when anyone leaves.
- Offboarding checklists that include transferring automation ownership and connections before an account is closed.
- Short documentation for each automation, kept next to it. Our guide to [documenting integrations so someone else can maintain them](/insights/how-to-document-integrations-so-someone-else-can-maintain-them/) gives a format.

## Practical next actions

1. Use administrator tools on each automation platform to list every automation created or owned by people who have left.
2. Assign a current owner to each, and replace connections that rely on former employees' accounts.
3. Check your platform's ownership-transfer and licensing rules before moving critical automations.
4. Document each inherited automation as it currently behaves, using run history and conversations with output users.
5. Add automation ownership and connection transfer to your staff offboarding checklist.
