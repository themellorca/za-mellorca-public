---
hub: moments
record_id: STORY-ANGLE-000252
slug: when-physical-security-depends-on-a-spreadsheet-of-keycards
title: When Physical Security Depends on a Spreadsheet of Keycards
description: A lost stockroom card that nobody can cancel, a leaver's card still active: when building access lives with one administrator, every absence becomes a security gap.
lead: A lost stockroom card that nobody can cancel, a leaver's card still active: when building access lives with one administrator, every absence becomes a security gap.
category: Health, Safety and Wellbeing
published_date: 2026-12-23
updated_date: 2026-12-23
eyebrow: Health, Safety and Wellbeing
thematic_domain: health_safety_and_wellbeing
human_situation: While the office manager of a pharmaceutical wholesaler is on leave, a lost stockroom card cannot be cancelled, a temporary worker borrows a card, a former contractor's card stays active and the floor warden has no reliable list of who is on site.
human_dividend: Predictability: with a second trained administrator, cards tied to joining and leaving, a written lost-card routine and regular reviews, access changes happen the same way whoever is away, and the administrator can take leave undisturbed.
trade_off: More administrators means more powerful access to control; integration may need vendor support; quarterly reviews take time; tighter card control can frustrate staff used to borrowing cards.
epistemic_state: HYPOTHESISED: reasoned from NCSC identity and access management guidance, the Occupational Health and Safety Act framework and POPIA section 19, not from measured access control failures in South African businesses; the worked example is illustrative.
sources:
  - Identity and access management | https://www.ncsc.gov.uk/collection/10-steps/identity-and-access-management
  - Occupational Health and Safety Act 85 of 1993 - South African Government | https://www.gov.za/documents/occupational-health-and-safety-act
  - Section 19 Security measures on integrity and confidentiality of personal information - POPIA | https://popia.co.za/section-19-security-measures-on-integrity-and-confidentiality-of-personal-information/
related:
  - The sleep lost over a system nobody else understands | /moments/the-sleep-lost-over-a-system-only-one-person-understands/
  - Why Security Incidents Carry a Human Cost Too | /moments/the-human-cost-of-a-security-incident-beyond-the-servers/
  - When the Founder's Health Is the Business Continuity Risk | /moments/when-the-founders-health-is-the-business-continuity-risk/
summary: A lost stockroom card that nobody can cancel, a leaver's card still active: when building access lives with one administrator, every absence becomes a security gap.
layout: plain
---
In many smaller workplaces, who can open which door is recorded in a spreadsheet. Card numbers, names, which areas each card opens, and perhaps a note about a lost card or two. It works while the person who maintains it is at their desk. When they are on leave, off sick or away for a family emergency, nobody else is quite sure how to issue a card, cancel one or say for certain who can get into the server room or the stockroom. Physical security quietly becomes a matter of waiting until they are back.

This piece looks at what happens to building access when it depends on one person and one file, and how a business can make it hold up during absences. It is a hypothesis reasoned from national guidance on managing access, South Africa's workplace health and safety law and its data protection law. It does not describe any particular business, and the example is illustrative.

## An illustrative example

An illustrative example, not a real case: a pharmaceutical wholesaler in Midrand has a warehouse, a controlled stockroom and offices on one site. The office manager programmes access cards on a small desktop application linked to the door controllers, and keeps a spreadsheet of who holds which card, because the application's own reports are hard to read.

The office manager goes on two weeks' leave. In the first week, a warehouse supervisor reports a lost card that opens the stockroom. Nobody else knows the password for the application, so the card stays active. A new temporary worker starts and borrows a colleague's card for days. A contractor who finished last month still has a card that nobody remembers to collect. When the fire alarm is tested, the floor warden has no reliable list of who is on site. Nothing bad happens, but several people spend the fortnight uneasy, and the office manager spends part of their leave answering calls.

## Why access breaks down during absence

The weaknesses are not unique to doors. The UK National Cyber Security Centre's guidance on [identity and access management](https://www.ncsc.gov.uk/collection/10-steps/identity-and-access-management) recommends a joiners, movers and leavers process, removing access when it is no longer needed, suspending temporary accounts once their purpose ends and reviewing privileges regularly. That guidance is written for computer systems, but the same disciplines apply to a keycard: issue on a known process, change on role change, revoke promptly, review periodically. When all of these sit with one person, they stop whenever that person is away.

There is also a safety dimension. The [Occupational Health and Safety Act 85 of 1993](https://www.gov.za/documents/occupational-health-and-safety-act) provides for the health and safety of persons at work. Controlled areas, such as stockrooms holding scheduled medicines or plant rooms with machinery, are often restricted precisely for safety reasons. An unrevoked card or a borrowed one undermines that restriction, and not knowing who is on site complicates any emergency response.

Access records are also personal information. Section 19 of the Protection of Personal Information Act, set out on [this annotated copy of POPIA](https://popia.co.za/section-19-security-measures-on-integrity-and-confidentiality-of-personal-information/), requires appropriate, reasonable technical and organisational measures to protect personal information, including identifying foreseeable risks and regularly verifying that safeguards work. A spreadsheet of names, card numbers and movements, emailed around or stored on one laptop, deserves the same care as any other staff record.

## The human tax: safety and wellbeing

The person who maintains the system cannot fully rest when away, because they are the only one who can act. Colleagues left behind feel exposed: a lost card that cannot be cancelled is a small, persistent worry for anyone responsible for what is behind that door. This is a specific case of the broader problem described in [when the person who keeps everything running can't get sick](/moments/when-the-person-who-keeps-everything-running-cant-get-sick/), and of the planning difficulty in [why leave requests turn into coverage puzzles](/moments/why-leave-requests-turn-into-coverage-puzzles/).

## The root operational cause

The cause is a combination of a single administrator, a separate unofficial record and no written routine. The door system holds one version of the truth, the spreadsheet another, and only one person reconciles them. Issuing and revoking cards are not linked to the hiring and leaving process, so they rely on someone remembering. A leaver's card is just one more item in a long exit checklist, a pattern touched on in [why leaving a job shouldn't take weeks of admin](/moments/why-leaving-a-job-shouldnt-take-weeks-of-admin/).

## What could realistically change

- **Train a second administrator.** At least two people should be able to issue, cancel and look up cards, each with their own login.
- **Retire the parallel spreadsheet.** Use the access system's own records as the single source, or connect it to the staff list so there is only one version.
- **Link cards to joining and leaving.** Card issue and revocation become standard steps in onboarding and exit, triggered by the same notice that starts payroll changes.
- **Write a one-page lost card procedure.** Who to call, how to cancel, and how to record it, kept where the on-duty person can find it.
- **Review access quarterly.** Compare active cards with current staff and contractors, and cancel any that no longer match.
- **Know who is on site.** Whether from the access system or a simple sign-in, give the floor warden a reliable list for emergencies.

The wider questions of who may access what, and how that is evidenced, sit on the [security, access and compliance topic page](/topics/security-access-and-compliance/). Connecting a door access system to the staff record is the kind of task covered by [systems implementation and integration](/services/systems-implementation-integration/), but a second trained administrator and a written routine cost almost nothing.

## The human dividend: predictability

The dividend is predictability. A lost card is cancelled within the hour whoever is on leave. A leaver's access ends on their last day as a matter of routine. The office manager can take two weeks off without the phone ringing, and colleagues know who to ask. Physical security stops being one person's private burden and becomes an ordinary, shared process.

## The business outcome

Prompt revocation reduces the risk of theft or unauthorised entry to controlled areas. Accurate records support emergency evacuation and any later investigation. Clean, protected access data makes it easier to show reasonable safeguards over personal information. And the business is no longer exposed every time one person takes leave.

## The trade-off

A second administrator means more people with powerful access, which needs its own controls and audit. Integrating the door system with staff records may require vendor support or an upgrade. Quarterly reviews take time and can feel bureaucratic in a small site. And tighter control over cards may frustrate staff used to borrowing them, so the reasons need explaining.

## Practical next actions

1. **Check who can administer the system.** If the answer is one person, train a second this month.
2. **Reconcile cards with people.** Compare every active card with current staff and contractors and cancel the rest.
3. **Write the lost card steps.** Put them on one page and share them with the on-duty and reception staff.
4. **Add cards to onboarding and exit.** Make issue and return explicit checklist steps with an owner.
5. **Secure the records.** Move any access spreadsheet off personal devices and email into a protected location, or retire it.

## Common questions

### Is a spreadsheet of keycards ever good enough?

For a very small site it can work, provided more than one person maintains it, it matches the door system and it is stored securely. The risk grows when it becomes a parallel record that only one person understands.

### Are access card records personal information?

Records linking named people to cards and entry times relate to identifiable individuals, so they should be protected like other staff records. POPIA requires reasonable safeguards and regular checks that those safeguards work.

### What should happen when a card is lost?

It should be cancelled as soon as the loss is reported, by whoever is on duty, and the cancellation recorded. A replacement can then be issued through the normal process.
