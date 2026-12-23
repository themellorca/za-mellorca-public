---
hub: moments
record_id: STORY-ANGLE-000243
slug: when-the-founders-health-is-the-business-continuity-risk
title: When the Founder's Health Is the Business Continuity Risk
description: When one person holds every login, bank mandate and approval, illness stalls the business and recovery gets cut short. How to spread authority safely.
lead: When one person holds every login, bank mandate and approval, illness stalls the business and recovery gets cut short. How to spread authority safely.
category: Health, Safety and Wellbeing
published_date: 2026-12-23
updated_date: 2026-12-23
eyebrow: Health, Safety and Wellbeing
thematic_domain: health_safety_and_wellbeing
human_situation: The founder of a small engineering consultancy, told by a doctor to rest for three weeks, keeps answering payment, account and signature requests from bed because they hold the only administrator login, bank signature and approval rights.
human_dividend: Optionality and predictability: with second administrators, an updated bank mandate and written approval limits, the founder can follow medical advice or plan time away while staff, suppliers and clients get decisions on time.
trade_off: Sharing access and signing authority adds misuse and error risk that controls only partly offset; dual approval adds steps; some founders find letting go uncomfortable and planning for illness unpleasant.
epistemic_state: HYPOTHESISED: reasoned from Ready.gov continuity planning guidance, Microsoft's emergency access account recommendations and WHO/ILO findings on long working hours, not from measured outcomes in South African businesses; the worked example is illustrative.
sources:
  - Business Continuity Planning | https://www.ready.gov/business/emergency-plans/continuity-planning
  - Manage emergency access admin accounts - Microsoft Entra ID | https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/security-emergency-access
  - Long working hours increasing deaths from heart disease and stroke: WHO, ILO | https://www.who.int/news/item/17-05-2021-long-working-hours-increasing-deaths-from-heart-disease-and-stroke-who-ilo
related:
  - The Weekend Recovery That Gets Cut Short | /moments/the-weekend-recovery-that-gets-cut-short/
  - Why Phishing Training Isn't Enough Without Better Systems | /moments/why-phishing-training-isnt-enough-without-better-systems/
  - The Mental Load of Remembering Every Deadline | /moments/the-mental-load-of-remembering-every-deadline/
summary: When one person holds every login, bank mandate and approval, illness stalls the business and recovery gets cut short. How to spread authority safely.
layout: plain
---
In many small businesses the founder is not only the leader but also the only person who can sign off a payment, reset the email administrator account, approve a large order or speak to the bank. That arrangement can run for years without trouble. Then the founder is admitted to hospital, or simply needs to rest after a health scare, and the business discovers that its continuity plan was one person staying well. The founder carries that knowledge too, and it can make stepping away for treatment or recovery feel impossible.

This piece looks at why a founder's health becomes a continuity risk, what it costs, and what a small or mid-sized business could reasonably change. It is a hypothesis reasoned from public continuity planning guidance, vendor documentation on emergency administrative access and World Health Organization findings on long working hours. It is not a study of any particular business, and the example below is illustrative.

## An illustrative example

An illustrative example, not a real case: the founder of a small engineering consultancy in Durban holds the only administrator login for the company's email and file storage, is the sole signatory on the business bank account and approves every invoice above a modest amount. The accountant, two engineers and an office administrator are capable, but none of them can act on those things.

After months of long days, the founder is told by a doctor to take three weeks off and avoid work stress. For the first few days, the office manages. Then a supplier payment falls due, a new engineer needs an email account and a client asks for a signed variation order. Each request comes to the founder's phone in a hospital ward or at home. The founder answers them, because no one else can, and the rest the doctor prescribed becomes a working week in bed.

## Why founder dependency becomes a health issue

Continuity planning is usually discussed in terms of fires, floods and system failures. The US government's [Ready.gov guidance on business continuity planning](https://www.ready.gov/business/emergency-plans/continuity-planning) sets out a process that includes identifying and prioritising risks and their impacts, developing continuity strategies, defining teams and tasks, and testing the plan. Those steps apply just as well to people. A founder who holds every critical authority is a risk that can be identified, prioritised and planned for in the same way.

Access to systems is a particularly sharp version. Microsoft's guidance on [emergency access administrator accounts](https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/security-emergency-access) recommends at least two such accounts, not tied to any one individual, with credentials stored securely where more than one authorised person can reach them. Among the reasons it gives is the case where the person with the most recent administrator access leaves the organisation. A founder who is too unwell to sign in creates the same lock-out in practice.

The health side is not abstract either. The World Health Organization and International Labour Organization [reported in 2021](https://www.who.int/news/item/17-05-2021-long-working-hours-increasing-deaths-from-heart-disease-and-stroke-who-ilo) that working 55 or more hours a week was associated with a 35% higher risk of stroke and a 17% higher risk of dying from ischaemic heart disease, compared with 35 to 40 hours. They suggested that employees could share work so that no one regularly exceeds 55 hours a week. When the business is built around one person, that sharing is structurally hard.

## The human tax: wellbeing and optionality

The first cost is to wellbeing. A founder who knows the business stops without them may delay medical appointments, cut recovery short or keep answering messages through illness. The concern is reasonable, which makes it harder to set aside.

The second cost is optionality. A founder in this position has fewer real choices: about whether to take leave, whether to reduce hours, whether to step back, or whether to sell. Those choices are explored in [the founder who wants to step back but can't](/moments/the-founder-who-wants-to-step-back-but-cant/). Staff lose options too, because capable people cannot act even when they could.

## The root operational cause

The cause is rarely a lack of trust. It is usually that authority and access were set up when the founder did everything, and never redistributed as the business grew. Administrator accounts were created in the founder's name. The bank mandate was never updated. Approval limits were never written down. There is no list of what only the founder can do, so the gap appears only when the founder is absent. The live Moment on [an owner facing illness with no one who knows the systems](/moments/the-owner-facing-illness-with-no-one-who-knows-the-systems/) looks at the knowledge side; this piece is about the authority and access side.

## What could realistically change

- **List the founder-only actions.** Write down every task, login and signature that currently needs the founder personally.
- **Add a second administrator.** For email, file storage and finance systems, give a trusted second person administrator access, and set up separate emergency access with stored credentials.
- **Update the bank mandate.** Add a second signatory or a dual-approval rule with defined limits, using the bank's own process.
- **Write approval limits down.** Let managers approve within agreed amounts without asking.
- **Record where things are.** Keep a short, secured document of key accounts, suppliers, contracts and renewal dates.
- **Test it.** Have the founder take a planned week off with the arrangements in place, and note what still reaches them.

These are mostly decisions, not software. Where systems are involved, a [digital systems audit](/services/digital-systems-audit/) can map who holds which access. The wider subject of single points of failure is collected on the [resilience and key-person risk topic page](/topics/resilience-and-key-person-risk/), and the hardest version of it is described in [when a death reveals who held the passwords](/moments/when-a-death-reveals-who-held-the-passwords/).

## The human dividend: optionality and predictability

The dividend is optionality. A founder who knows the business can run for three weeks can follow medical advice, take a holiday, reduce hours or plan an exit on their own terms. Predictability follows: staff know what they can decide, suppliers are paid on time and clients get answers whether or not the founder is reachable.

## The business outcome

Spreading authority and access reduces the chance of a stalled business during illness, and it makes the company easier to insure, finance and eventually sell, because it no longer depends entirely on one person. Decisions speed up because routine approvals no longer queue behind the founder.

## The trade-off

Giving others administrator access or signing authority adds real risk: more people who could make mistakes or misuse access. Controls such as dual approval, limits and audit logs reduce that risk but add steps. Some founders value being involved in every decision and will find letting go uncomfortable. Planning for one's own illness can also feel morbid. The aim is not to remove the founder from the business but to make their presence a choice rather than a requirement.

## Practical next actions

1. **Spend an hour on the founder-only list.** Include logins, bank actions, approvals and client relationships.
2. **Pick the riskiest three.** Usually email administration, bank payments and payroll approval.
3. **Add a second person to each.** Use the system's own administrator and approval features and the bank's mandate process.
4. **Store emergency access securely.** Keep credentials where two authorised people can reach them, and record who can.
5. **Run a planned absence.** Book a week away and review what still needed the founder.

## Common questions

### Isn't this only a concern for older founders?

No. Illness, injury and family emergencies can affect anyone at any age. The question is whether the business can operate for a few weeks without one person, whatever the reason.

### How do we share access without weakening security?

Use named second administrators rather than shared passwords, keep separate emergency accounts with securely stored credentials, and monitor their use. Vendor guidance recommends at least two emergency accounts not tied to one person.

### Where should a small business start if it has never planned for this?

Start with a written list of what only the founder can do. Then deal with bank authority and system administration first, because those stop the business fastest when they are unavailable.
