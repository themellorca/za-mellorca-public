---
hub: discovery
record_id: DISC-024
slug: when-offboarding-relies-on-what-a-manager-remembers
title: When offboarding relies on what a manager remembers about each app
description: HR asks the manager which systems a leaver used, and the answer is a guess. How to build the list from evidence, even when a whole team leaves at once.
lead: HR asks the manager which systems a leaver used, and the answer is a guess. How to build the list from evidence, even when a whole team leaves at once.
category: Identity & Access Lifecycle
published_date: 2026-12-30
updated_date: 2026-12-30
eyebrow: Identity & Access Lifecycle
problem_domain: Identity & Access Lifecycle
problem_owner: IT manager or identity lead, with HR supplying the leaving date
budget_owner: IT director or operations director
sources:
  - Identity and access management | https://www.ncsc.gov.uk/collection/10-steps/identity-and-access-management
  - What are lifecycle workflows? - Microsoft Entra ID Governance | https://learn.microsoft.com/en-us/entra/id-governance/what-are-lifecycle-workflows
  - Cloud app discovery overview - Microsoft Defender for Cloud Apps | https://learn.microsoft.com/en-us/defender-cloud-apps/set-up-cloud-discovery
related:
  - Leavers keep their accounts when offboarding is a manual checklist | /discovery/leavers-keep-their-accounts-when-offboarding-is-a-manual-checklist/
  - Service accounts nobody owns: who answers for the logins your systems use? | /discovery/service-accounts-with-no-business-owner/
  - When HR and IT disagree about whether an employee still works here | /discovery/hr-and-it-disagree-about-whether-an-employee-is-still-active/
summary: HR asks the manager which systems a leaver used, and the answer is a guess. How to build the list from evidence, even when a whole team leaves at once.
layout: plain
---
A manager cannot list every application a team member used, and should not be asked to. The reliable way to offboard someone is to assemble the list from records: sign-in logs, admin consoles, card statements and the network. The manager's part is then to check the list and decide what happens to the work.

Now picture the usual version. HR sends a form headed "Please list all systems used by the employee". The manager writes email, the CRM and the shared drive, and signs. They have forgotten the design tool the person signed up for, the supplier portal where they were the only user, and the messaging group with three customers in it. Nobody was careless. They were asked to recall something they never fully knew.

## The problem with asking a person

Memory covers what is visible from the manager's desk. It misses tools the employee chose alone, access given for a project two years ago, accounts on suppliers' and customers' systems, and anything set up before the manager arrived.

Those who go looking for a fix usually search for an offboarding checklist template. A better template only gives the manager more boxes to guess at. What is needed is a list generated from evidence for this particular person.

## What the evidence can tell you

The UK's National Cyber Security Centre advises having a [joiners, movers and leavers policy](https://www.ncsc.gov.uk/collection/10-steps/identity-and-access-management) so that access can be revoked when no longer needed. It also suggests single sign-on for online services, since access to them can then be withdrawn along with the work account. Each application behind single sign-on is one that nobody has to remember.

The remainder has to be discovered. Microsoft's documentation on [cloud app discovery](https://learn.microsoft.com/en-us/defender-cloud-apps/set-up-cloud-discovery) explains how traffic logs from firewalls, proxies or managed devices are compared with a catalogue of more than 31,000 cloud applications, and that active users are identified as part of the analysis. It adds a caution: applications outside the catalogue are not found by default. Discovery narrows the unknown without removing it.

Once the list exists, automation can act on it. Microsoft Entra's [lifecycle workflows](https://learn.microsoft.com/en-us/entra/id-governance/what-are-lifecycle-workflows) run tasks for leavers automatically, triggered by user attributes, and keep a history for audit. They need an additional governance licence, and on their own they reach only what is connected to the directory. Smaller firms can get most of the benefit from a good list and a disciplined afternoon.

## Whose job is it?

The IT manager or identity lead owns the list and the removal. HR owns the trigger, meaning the leaving date and any change to it. The line manager owns decisions about work: who takes over the customers, files and logins. The IT or operations director pays for it.

Restructuring breaks the memory method outright. Ten people leave in a month and the manager who would have filled in the forms is one of them. A merger adds a second set of applications that no remaining manager has seen. If you are heading into either, build the lists before notices go out, because the people who could answer your questions are about to become unavailable.

## What gets missed, and what it costs

A forgotten account leaves a door open, and you may discover it only by accident. That is the security cost. There are others.

- **Lost work.** Customer conversations, drawings or reports stay in a tool that only the leaver can open.
- **Lost control.** If the leaver was the sole administrator, recovering the account can take weeks of support requests.
- **Wasted spend.** Licences renew for people who have gone.
- **Broken automation.** Workflows that ran under the leaver's login stop without warning, often on a critical day. See [critical workflows run on low-code apps built by leavers](/discovery/critical-workflows-run-on-low-code-apps-built-by-leavers/).

## Why it stays this way

The process was designed when a person had a login, a mailbox and a desk. It put the question to the manager because the manager could answer it. Applications have multiplied since, and buying one no longer needs IT. The form did not change.

There is also no moment at which access is recorded as it is given. If a person's access history is not written down on the way in, it has to be reconstructed on the way out. The effect on new starters is described in [why new employees wait for system access](/discovery/why-new-employees-wait-for-system-access/).

## Build the list from five sources

1. **The sign-in system.** Export every application assigned to the person and those they have signed in to recently.
2. **Admin consoles outside single sign-on.** For each such application, export users and search for the person's email address, including personal addresses.
3. **Money.** Search card statements, expense claims and supplier invoices for subscriptions bought by or for the person.
4. **The mailbox.** With proper authority and in line with your policy, look for welcome messages, password resets and renewal notices. These reveal supplier and customer portals quickly.
5. **The person.** Ask the leaver while they are still there, and make it easy: show the list you have and ask what is missing.

Then sort the result into three groups: remove on the last day, transfer to a named person first, and keep under a new owner. Shared passwords the person knew belong in the first group, because they need changing.

For a restructuring, run the same exports for the whole affected group at once and sort by application instead of by person. One administrator can then clear an application in a single sitting.

## Would your process pass?

- Where does your list of a leaver's applications come from: records or recall?
- Which applications can only be reached with a separate password?
- For each important tool, is there more than one administrator?
- If a manager left tomorrow, who would complete the forms for their team?
- When did you last find an active account belonging to somebody who had left?

## What good looks like

HR enters a leaving date. IT receives a generated list for that person showing access, licences, administrator roles and automations. The manager spends ten minutes confirming who inherits what. Access ends at the agreed hour, and a short record shows what was removed, when and by whom. A month later, a check of the separate consoles finds nothing left behind.

## Where Mellorca fits

Mellorca helps businesses gather their application list, bring more tools behind one sign-in and turn leaving into a repeatable workflow, through [managed digital operations](/services/managed-digital-operations/). Our topic on [security, access and compliance](/topics/security-access-and-compliance/) has related guidance.

## Practical next actions

1. Take the last three people who left and build their lists from the five sources.
2. Compare each list with the form their manager completed, and count what was missed.
3. Close any account that is still active and record how it was overlooked.
4. Name a second administrator for every tool that has only one.
5. Replace the open question on the leaver form with a generated list for the manager to confirm.
6. Before any restructuring, export access for all affected teams and store it securely.

## Common questions

### Should we still involve the line manager?

Yes, but for judgement rather than recall. Managers know who should take over the work and whether something looks odd on the list. They should not be the source of the list.

### We are too small for identity software. What is the minimum?

Keep one sheet of applications with the administrator and sign-in method for each, and export the users from each when somebody leaves. Ask the leaver to review the result before their last day.

### When should access be removed?

Agree a time with HR and the manager, usually the end of the last working day. In sensitive cases it may need to happen during the meeting, which is only possible if the list is ready beforehand.

*Method note: the scenario is illustrative. Product capabilities and licensing are taken from the vendor pages cited and may change. Take advice on privacy and policy before searching any employee mailbox.*
