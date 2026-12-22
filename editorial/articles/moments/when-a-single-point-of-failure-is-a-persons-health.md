---
hub: moments
record_id: STORY-ANGLE-000231
slug: when-a-single-point-of-failure-is-a-persons-health
title: When a Single Point of Failure Is a Person's Health
description: When only one person can run a key system, their surgery waits for year end. How backups, runbooks and shared access let indispensable people be unwell.
lead: When only one person can run a key system, their surgery waits for year end. How backups, runbooks and shared access let indispensable people be unwell.
category: Health, Safety and Wellbeing
published_date: 2026-12-22
updated_date: 2026-12-22
eyebrow: Health, Safety and Wellbeing
thematic_domain: health_safety_and_wellbeing
human_situation: The only systems administrator at a furniture manufacturer reschedules a doctor-recommended operation twice around year end and a supplier migration, then spends the recovery answering calls.
human_dividend: Predictability: when a trained backup, runbooks and shared emergency access exist, key people can make medical decisions on medical grounds and recover without the business stalling.
trade_off: Training backups takes scarce time; shared admin access raises security exposure if poorly managed; key people may fear losing value; runbooks age; long absences still disrupt.
epistemic_state: HYPOTHESISED: reasoned from the Basic Conditions of Employment Act framework, WHO guidance on psychosocial risk and vendor emergency access guidance, not from measured health outcomes of key staff in South African businesses; the worked example is illustrative.
sources:
  - Basic Conditions of Employment Act 75 of 1997 - South African Government | https://www.gov.za/documents/basic-conditions-employment-act
  - Mental health at work | https://www.who.int/news-room/fact-sheets/detail/mental-health-at-work
  - Manage emergency access admin accounts - Microsoft Entra ID | https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/security-emergency-access
related:
  - The Mental Load of Remembering Every Deadline | /moments/the-mental-load-of-remembering-every-deadline/
  - The Toll of Working in Permanent Catch-Up | /moments/the-toll-of-working-in-permanent-catch-up/
  - The Small Business Owner Carrying Risk Alone | /moments/the-small-business-owner-carrying-risk-alone/
summary: When only one person can run a key system, their surgery waits for year end. How backups, runbooks and shared access let indispensable people be unwell.
layout: plain
---
When a business depends on one person, that person's health stops being private and becomes an operational constraint. They postpone the doctor's appointment because payroll runs on Thursday. They work through a fever because nobody else can approve the stock order. They put off a planned operation for a year because "now is not a good time". The business keeps running, but the cost is paid in someone's body. Spreading knowledge and access is usually discussed as continuity planning; it is just as much a way of giving a person permission to be unwell.

This piece looks at the human side of single points of failure: what happens to the health of the person who cannot be replaced, and what can change. It is a hypothesis reasoned from the South African framework for basic conditions of employment, World Health Organization guidance on mental health at work and vendor guidance on emergency access to business systems. It is not a study of any particular person, and the example below is illustrative.

## An illustrative example

An illustrative example, not a real case: the systems administrator at a family-owned furniture manufacturer in Paarl is the only person who knows how the factory's ordering system, the accounting package and the email accounts connect. The administrator has been told by a doctor to have a minor operation, with two weeks of recovery afterwards.

The operation is booked, then moved twice. The first time, it clashes with the financial year end. The second time, a supplier migration is in progress. When the administrator finally takes the time off, the phone stays on, and recovery is spent answering calls about passwords and a stuck invoice run. Nobody asked for this directly. The administrator simply knew that if they did not answer, the factory would stop.

## Health as a design constraint

South African employment law recognises that people get ill. The [Basic Conditions of Employment Act 75 of 1997](https://www.gov.za/documents/basic-conditions-employment-act) sets basic conditions of employment to give effect to the constitutional right to fair labour practices. But a legal entitlement to time off does not help much if the systems around a role make taking it impractical. The right exists on paper; the operational design decides whether it can be used.

The World Health Organization's fact sheet on [mental health at work](https://www.who.int/news-room/fact-sheets/detail/mental-health-at-work) lists psychosocial risks that include excessive workloads, understaffing, inflexible hours, lack of control over workload and conflicts between home and work demands. A person who is the only one able to run a critical system faces several of these together. The pressure is not only physical, from working while ill, but psychological, from knowing that any absence will cause visible harm to colleagues.

Vendor guidance on access design shows the same risk from the technical side. Microsoft's guidance on [emergency access accounts](https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/security-emergency-access) recommends at least two emergency administrator accounts not tied to any one individual, with credentials stored securely and accessible to more than one authorised person, and checked at least every 90 days. One of the situations it lists is the person with the most recent administrator access leaving the organisation. The same logic applies when that person is simply ill.

## The human tax: safety and wellbeing

The tax is on health directly. Delayed treatment, working while unwell and interrupted recovery can make illnesses last longer and recur. Rest becomes something negotiated against deadlines rather than something the body needs. The worry itself is a load: the person may lose sleep over what happens if they are not there, a pattern described in [the sleep lost over a system only one person understands](/moments/the-sleep-lost-over-a-system-only-one-person-understands/).

There is also an emotional weight in being indispensable. Some people value it at first. Over time it can turn into dread, the feeling explored in [the employee who dreads being the only one who knows](/moments/the-employee-who-dreads-being-the-only-one-who-knows/). When illness strikes the owner rather than an employee, as in [the owner facing illness with no one who knows the systems](/moments/the-owner-facing-illness-with-no-one-who-knows-the-systems/), the same gap threatens the whole business.

## The root operational cause

Single points of failure grow quietly. One capable person sets up a system, understands it best, and becomes the person everyone asks. Documentation never quite gets written because they are busy. Administrator access stays with one account because sharing feels risky. Over years, the business arranges itself around that person's knowledge. Nobody intended to make their health a dependency, but the design did exactly that.

## What could realistically change

- **Ask the health question directly.** For each key role, ask: if this person needed two weeks off tomorrow, what would stop? The answer is a to-do list.
- **Train a named backup.** Pair the key person with one colleague who learns the critical tasks, starting with the ones tied to deadlines such as payroll or year end.
- **Write short runbooks.** A page per critical task, with screenshots, lets someone else do the work in a pinch.
- **Set up shared emergency access.** Follow vendor guidance: emergency admin accounts not tied to one person, credentials stored securely and tested regularly.
- **Plan absences around health, not the other way round.** When someone needs medical time, move the deadline work, not the appointment.
- **Protect recovery time.** Agree that the person on sick leave will not be contacted except for a defined emergency, and make sure the backup can handle the rest.

Reducing dependence on any one person is the theme of the [resilience and key-person risk topic page](/topics/resilience-and-key-person-risk/). Organising roles, runbooks and access so the business can run through absence is part of [digital operations](/services/digital-operations/) work.

## The human dividend: predictability

The dividend is predictability for the person whose health has been on hold. They know that if they need an operation, a check-up or a week in bed, the business will manage. Medical decisions can be made on medical grounds. Recovery can be real recovery. The indispensable person becomes a valued person who is allowed to be human.

## The business outcome

The business becomes less fragile. Payroll, orders and year end no longer depend on one person being well on a given day. Knowledge survives resignations and retirements as well as illness. And people who see that the business protects their health are more likely to stay.

## The trade-off

Training a backup takes time from both people, and in small teams that time is scarce. Sharing administrator access increases security exposure if it is not managed carefully. Some key people feel that sharing their knowledge reduces their value or job security, and that concern needs an honest conversation. Runbooks go out of date. And no plan removes all disruption: a long absence will still be felt. The aim is that it is felt as inconvenience rather than as a reason to put off treatment.

## Practical next actions

1. **List the people the business cannot do without for two weeks.** Include the owner, and be honest.
2. **Name a backup for each.** Agree a regular time each month for the backup to practise the critical tasks.
3. **Write one runbook a week.** Start with the task tied to the next hard deadline.
4. **Review admin access.** Make sure at least two people, or a properly stored emergency account, can reach every critical system.
5. **Agree a sick-leave contact rule.** Define what counts as an emergency worth a call, and leave everything else to the backup.

## Common questions

### Is this just business continuity planning under another name?

It overlaps, but the focus is different. Continuity planning protects the business; this approach also protects the person, so that their health decisions are not shaped by fear of what breaks while they are away.

### How do we share admin access without weakening security?

Vendor guidance suggests emergency access accounts that are not tied to one person, with credentials stored securely, available to more than one authorised person and tested regularly. That gives continuity without handing everyone full rights.

### What if the key person resists sharing what they know?

The resistance often comes from worry about job security or about being blamed for mistakes others make. Being clear that the goal is to let them take time off, and recognising the knowledge they hold, usually helps.
