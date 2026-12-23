---
hub: moments
record_id: STORY-ANGLE-000253
slug: the-peace-of-mind-of-knowing-who-has-access
title: The Peace of Mind of Knowing Who Has Access
description: Former bookkeepers with live logins, shared banking passwords and owners using admin rights daily breed quiet unease. A current user list and regular reviews replace guesswork with confidence.
lead: Former bookkeepers with live logins, shared banking passwords and owners using admin rights daily breed quiet unease. A current user list and regular reviews replace guesswork with confidence.
category: Health, Safety and Wellbeing
published_date: 2026-12-23
updated_date: 2026-12-23
eyebrow: Health, Safety and Wellbeing
thematic_domain: health_safety_and_wellbeing
human_situation: A new financial manager at a family-owned engineering supplier finds a former bookkeeper with payroll access, an accountant with full admin rights, a shared banking login and the owner using every permission daily, while the owner admits to unease whenever a suspicious email arrives.
human_dividend: Predictability and confidence: with a current user list, individual logins and scheduled reviews, people know exactly who can act in each finance system, actions are attributed fairly and delegation becomes easier.
trade_off: Per-user licences cost more; reviews take time and removals can break hidden dependencies; tighter permissions can slow work and feel like distrust if unexplained; automated review tools may need higher licence tiers.
epistemic_state: HYPOTHESISED: reasoned from Microsoft Entra access review documentation, the NIST definition of least privilege and NCSC identity and access management guidance, not from measured access drift in South African businesses; the worked example is illustrative.
sources:
  - What are access reviews? - Microsoft Entra - Microsoft Entra ID Governance | https://learn.microsoft.com/en-us/entra/id-governance/access-reviews-overview
  - least privilege - Glossary - CSRC | https://csrc.nist.gov/glossary/term/least_privilege
  - Identity and access management | https://www.ncsc.gov.uk/collection/10-steps/identity-and-access-management
related:
  - The Small Business Owner Carrying Risk Alone | /moments/the-small-business-owner-carrying-risk-alone/
  - The Mental Load of Remembering Every Deadline | /moments/the-mental-load-of-remembering-every-deadline/
  - When a Single Point of Failure Is a Person's Health | /moments/when-a-single-point-of-failure-is-a-persons-health/
summary: Former bookkeepers with live logins, shared banking passwords and owners using admin rights daily breed quiet unease. A current user list and regular reviews replace guesswork with confidence.
layout: plain
---
Ask the owner of a small business who can currently log in to the bank portal, the accounting system and the payroll package, and the answer is often a pause followed by a best guess. A former bookkeeper might still have a login. The external accountant was given administrator rights during a busy year end. A shared password was set up once for convenience. Nobody has looked closely because nothing has gone wrong. Yet not knowing produces a low, steady unease, and when someone finally checks, the relief of having a clear answer is out of proportion to the effort it took.

This piece looks at access to finance and administration systems, why it drifts, and what it gives people to know who has it. It is a hypothesis reasoned from national guidance on identity and access management, a standards body's definition of least privilege and vendor documentation on access reviews. It does not describe any business, and the example is illustrative.

## An illustrative example

An illustrative example, not a real case: a family-owned engineering supplier in Vereeniging has about forty staff. Over ten years, access to its online banking, cloud accounting system and payroll software has been granted as needed and rarely removed. When a new financial manager joins and asks for a list of users, it takes a week to compile.

The list includes a bookkeeper who left three years earlier, still able to view payroll; an external accountant with full administrator rights; two staff sharing one banking login; and the owner's own account with every permission in every system, used daily for routine work. None of this has caused harm, as far as anyone knows. But as far as anyone knows is exactly the problem. The owner admits to an unspoken worry every time a suspicious email arrives, because there is no way to be sure who could act on it.

## Why access drifts

Access tends to accumulate. People join, change roles and leave; helpers are added for a deadline and forgotten. Microsoft's documentation on [access reviews in Microsoft Entra](https://learn.microsoft.com/en-us/entra/id-governance/access-reviews-overview) frames the questions plainly: how to make sure old access is removed when people move or leave, and why excessive access rights can lead to compromises and to audit findings that show a lack of control. It describes recurring reviews in which resource owners confirm or remove each person's access.

The principle behind those reviews is old and simple. NIST's glossary defines [least privilege](https://csrc.nist.gov/glossary/term/least_privilege) as restricting each user's access to the minimum needed to perform their assigned tasks. The UK National Cyber Security Centre's guidance on [identity and access management](https://www.ncsc.gov.uk/collection/10-steps/identity-and-access-management) adds practical steps: a joiners, movers and leavers process, regular reviews for unnecessary privileges, separate accounts for administrative and everyday work, and multi-factor authentication on administrator accounts.

## The human tax: safety, wellbeing and confidence

Not knowing who has access weighs on several people. Owners carry a general unease that surfaces with every fraud warning. Finance staff may worry that if something does go wrong, suspicion will fall on them because logins are shared and actions cannot be attributed. Departing staff sometimes worry that their old access might be misused in their name. The confidence to act, approve and sign off is harder to sustain when the basic question of who could have done something has no clear answer. The protective side of clear records is discussed in [why audit trails protect people, not just companies](/moments/why-audit-trails-protect-people-not-just-companies/).

## The root operational cause

Access is granted through ad hoc requests and almost never reviewed. There is no single list of systems and users, no owner for each system and no routine for removal. Shared logins hide who did what. Administrator rights are used for daily tasks because separating them seemed like extra trouble. When the one person who knows all the passwords is unavailable, the gaps become obvious, as [when a death reveals who held the passwords](/moments/when-a-death-reveals-who-held-the-passwords/) describes in its starker form.

## What could realistically change

- **Make one list.** Record each finance and admin system, its owner and every user with their level of access.
- **Remove what is not needed.** Close accounts for people who have left and reduce rights that exceed someone's current role.
- **End shared logins.** Give each person their own account so actions can be attributed and individuals protected.
- **Separate everyday and administrator use.** Keep full rights for occasional administrative tasks, with multi-factor authentication switched on.
- **Review on a calendar.** A quarterly or half-yearly check, done by each system owner, keeps the list true. Many tools can send reminders; a diary entry works too.
- **Tie access to joining and leaving.** Grant and remove access as standard steps in the same process that handles contracts and payroll.

Questions of permissions, oversight and compliance are gathered on the [security, access and compliance topic page](/topics/security-access-and-compliance/). Producing a first clear picture of who can reach which systems is a natural part of a [digital systems audit](/services/digital-systems-audit/).

## The human dividend: predictability and confidence

The dividend is a clear answer. When the owner is asked who can release payments, the list is current and short. When a phishing email arrives, the finance manager knows which accounts could be affected. Staff each have their own login, so their work is attributed to them and nobody else's mistakes can be. That knowledge is quietly reassuring, and it supports better decisions about delegation, as [when access controls feel like distrust](/moments/when-access-controls-feel-like-distrust/) explores from the other side, where controls are applied without explanation.

## The business outcome

Removing stale and excessive access reduces the routes available to fraud and misuse. Individual logins make investigations faster and fairer. Audits and due diligence go more smoothly when the business can show who has access and when it was last checked. And the owner can delegate with confidence, knowing exactly what each person can do.

## The trade-off

Individual accounts may cost more where software is licensed per user. Reviews take time, and removing access sometimes breaks a workflow nobody knew depended on it. Tighter permissions can slow people down and may feel like a loss of trust if introduced without explanation. Some tools for automated reviews require higher licence tiers; a spreadsheet and a diary reminder are a reasonable start for a small business.

## Practical next actions

1. **List the finance systems.** Bank portal, accounting, payroll and any payment apps, each with a named owner.
2. **Export the users.** Ask each system owner for the current user list and access levels.
3. **Remove leavers today.** Close any account belonging to someone who no longer works with the business.
4. **Replace shared logins.** Set up individual accounts for anyone currently sharing one.
5. **Book the next review.** Put a recurring date in the diary and assign it to each system owner.

## Common questions

### How often should we review who has access?

Many businesses choose quarterly or half-yearly reviews, plus an immediate check whenever someone leaves or changes role. The right frequency depends on how often staff and helpers change.

### Is it wrong for the owner to have full access everywhere?

Owners often need it, but using administrator rights for daily work increases risk if that account is compromised. A separate everyday account with fewer rights, and multi-factor authentication on the administrator account, is a common approach.

### What about our external accountant?

Give them their own account with the access their work requires, and review it like any other. Temporary higher access for year end should be reduced once the work is done.
