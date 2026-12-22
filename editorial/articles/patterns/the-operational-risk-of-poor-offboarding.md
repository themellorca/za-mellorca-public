---
hub: patterns
record_id: PAT-196
slug: the-operational-risk-of-poor-offboarding
title: The Operational Risk of Poor Offboarding
description: Access can be removed perfectly and the business can still lose customers, files, assets and commitments when someone leaves. Here is why exits fail as handovers and how to design continuity in.
lead: Access can be removed perfectly and the business can still lose customers, files, assets and commitments when someone leaves. Here is why exits fail as handovers and how to design continuity in.
category: People Operations & Internal Service
published_date: 2026-12-21
updated_date: 2026-12-21
eyebrow: People Operations & Internal Service
pattern_family: People Operations & Internal Service
observable_condition: After an employee leaves, missed customer follow-ups, lost files, forgotten claims and unreturned keys or cards surface one by one over the following weeks.
primary_identification: Offboarding as a continuity failure: there is no designed handover of work in progress, relationships, information and assets, and no register of what each role holds.
commercial_value_dimensions: Revenue continuity, customer retention, asset recovery, successor productivity and POPIA information security
sources:
  - OneDrive retention and deletion - SharePoint in Microsoft 365 | https://learn.microsoft.com/en-us/sharepoint/retention-and-deletion
  - What are lifecycle workflows? - Microsoft Entra ID Governance | https://learn.microsoft.com/en-us/entra/id-governance/what-are-lifecycle-workflows
  - Section 19 Security measures on integrity and confidentiality of personal information - POPIA | https://popia.co.za/section-19-security-measures-on-integrity-and-confidentiality-of-personal-information/
related:
  - When offboarding leaves digital access behind | /patterns/when-offboarding-leaves-digital-access-behind/
  - When New Roles Expose Weak Access and Permission Processes | /patterns/when-new-roles-expose-weak-access-and-permission-processes/
  - When People Processes Depend on One Person's HR Knowledge | /patterns/when-people-processes-depend-on-one-persons-hr-knowledge/
summary: Access can be removed perfectly and the business can still lose customers, files, assets and commitments when someone leaves. Here is why exits fail as handovers and how to design continuity in.
layout: plain
---
## Observable condition

A Bloemfontein agricultural supplies distributor loses its longest-serving sales representative. She resigns, works her notice and leaves on a Friday with a farewell lunch. Her laptop is returned and IT disables her email account the following week.

Over the next two months, problems surface one at a time. Three large farm customers phone to ask why nobody has followed up on seasonal orders. A supplier rebate claim she was managing is missed. The quote templates she used are in her personal folders, which nobody thought to open before the account was switched off. A branch manager discovers she held the only key to a storeroom and the PIN for a fuel card. Customers ask for the person they trusted and get someone who has to start from nothing.

Her access was removed properly. The business still lost a great deal when she left.

## Realisation

The realisation is that offboarding is usually treated as an access and paperwork task, when the larger operational risk is continuity. A departing employee carries customer relationships, open commitments, files, assets, informal agreements and know-how. If the business only manages the exit, rather than the handover, much of that value walks out with them or sits unseen until something breaks.

The notice period is the most valuable window the business has, and it is often spent on routine work rather than on transferring what only the departing person holds.

**Realisation prompt:** think of the last person who left a customer-facing or administrative role. What problems surfaced in the three months after they left that could have been resolved during their notice period?

## Identification

This is a pattern of poor offboarding as a continuity failure. The visible symptom is a run of small surprises after someone leaves: missed follow-ups, lost files, unreturned items and customers who feel forgotten. The common assumption is that offboarding means disabling accounts and processing final pay. The structural cause is that the business has no designed handover workflow covering work in progress, relationships, information and assets, and no register of what each role holds.

The security side of exits is covered in [why offboarding is a security workflow, not an HR checklist](/patterns/why-offboarding-is-a-security-workflow-not-an-hr-checklist/). This article looks at the operational and commercial continuity that is lost even when access is handled well.

## Diagnosis

- **Work in progress is invisible.** Open quotes, claims, orders and promises are tracked in the person's inbox or memory rather than in a shared system.
- **Files live in personal space.** Templates, price lists and customer notes sit in a personal drive that is closed or deleted with the account.
- **Relationships are not introduced.** Customers and suppliers learn of the change after the fact, or not at all.
- **Assets are not registered.** Keys, cards, tools and devices are issued informally, so nobody knows what to collect.
- **Nobody owns the handover.** HR handles the paperwork and IT handles the account, but nobody is responsible for the work itself.

## Commercial impact

The commercial value at stake is revenue continuity, customer retention, recovered assets and the productivity of whoever inherits the role.

Revenue is exposed first. Customer relationships held by one person are vulnerable when that person leaves, especially if a competitor hires them.

Money leaks through missed claims, unbilled work and commitments nobody knew had been made.

Information is lost or kept too long. [Microsoft's OneDrive retention guidance](https://learn.microsoft.com/en-us/sharepoint/retention-and-deletion) explains that when a user account is deleted, the manager or a nominated secondary owner is given access to that person's OneDrive, by default for 30 days, after which it is moved towards deletion; if access delegation is off or no manager is set, nobody gets automatic access. Without a handover step, files can disappear before anyone has looked at them.

The successor starts slowly. Rebuilding context from scratch costs weeks of productive time and customer patience.

Data protection is also at stake. [Section 19 of POPIA](https://popia.co.za/section-19-security-measures-on-integrity-and-confidentiality-of-personal-information/) requires reasonable technical and organisational measures to prevent loss of personal information. Customer records scattered in personal folders and devices are harder to protect through a transition.

## Common misidentification

The usual misreading is that the departing employee was disorganised. Usually the business never asked anyone to keep work where others could see it.

Another is to rely on an exit interview. Exit interviews gather feedback; they do not transfer work.

A third is to treat each departure as unique. The roles differ, but the categories of what must be handed over are the same every time.

## Possibility

The possibility is a business where a resignation triggers a handover workflow on the day it is received. The manager, the departing employee and the successor work through a list of open work, key contacts, files, assets and recurring tasks. Customers and suppliers are introduced to the new contact before the last day. Files move to shared locations. Assets are checked off against a register. Account changes happen last, after the handover is confirmed.

Tools can schedule parts of this. [Lifecycle workflows](https://learn.microsoft.com/en-us/entra/id-governance/what-are-lifecycle-workflows) can, for example, send email to a manager and run leaver tasks on or around the last day, with a history for auditing. The value comes from the handover design those tasks support, not from the automation alone.

## Intervention

Write a standard handover template with five sections: open work, relationships, information, assets and recurring tasks. Make the line manager its owner.

Start the handover when notice is received, not in the final week. Schedule customer and supplier introductions early.

Keep an asset register for keys, cards, devices and tools, and check it at every exit.

Move role files into shared team locations as a normal practice, so a departure is not the first time anyone looks for them. Confirm that someone is set to receive a departing user's personal files before the account is deleted.

Review each departure a month later: what surfaced that the handover missed? Add it to the template.

## Practical next actions

1. Create a one-page handover template covering open work, relationships, information, assets and recurring tasks.
2. Make the line manager responsible for completing it during the notice period.
3. Build a simple register of keys, cards, devices and tools issued to each person.
4. Move role-related files from personal folders into shared team locations now.
5. Introduce key customers and suppliers to the successor before the last working day.
6. Hold a short review a month after each exit and update the template.

## Common questions

### Is offboarding not mainly an IT and HR task?

IT and HR handle access and paperwork, but the work, relationships and knowledge belong to the business. The line manager is best placed to own that handover.

### When should the handover start?

On the day notice is received. The notice period is the only time the departing person can explain what they hold, so leaving it to the last week wastes most of it.

### What if someone leaves without working notice?

That is where shared files, an asset register and visible work in progress matter most. If those are normal practice, an abrupt exit causes far less damage.

## Diagnostic questions

- What problems appeared after the last three people left, and when were they discovered?
- Could you list today the open commitments of your most customer-facing employee?
- Do you know every key, card and device currently issued to staff?
- Who receives a departing employee's files before their account is removed?

## Bottom line

Disabling an account closes a door, but it does not transfer what the person was carrying. Poor offboarding loses customers, money, files and time long after the farewell. A designed handover, started when notice is given, keeps that value inside the business.

## Article summary

If problems keep surfacing weeks after people leave, your exits are being managed as admin rather than as handovers of work, relationships and assets. A structured handover protects revenue, customer trust and the successor's productivity. [Explore our solutions](/solutions/), or [start a conversation](/contact/) so we can look at how continuity is protected when people leave your business. Related reading is on the [resilience and key-person risk topic page](/topics/resilience-and-key-person-risk/), and our [digital operations improvement service](/services/digital-operations-improvement/) covers this kind of process design.
