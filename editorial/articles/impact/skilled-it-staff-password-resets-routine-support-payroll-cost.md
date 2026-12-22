---
hub: impact
record_id: CPS-224
slug: skilled-it-staff-password-resets-routine-support-payroll-cost
title: Engineers Resetting Passwords: The Payroll Cost of Routine IT Support
description: Your most expensive technical person spends the morning unlocking accounts, adding printers and answering the same how-do-I questions. The routine gets done, but the projects that would actually improve the business wait.
lead: Your most expensive technical person spends the morning unlocking accounts, adding printers and answering the same how-do-I questions. The routine gets done, but the projects that would actually improve the business wait.
category: Technology Operations
published_date: 2026-12-22
updated_date: 2026-12-22
eyebrow: Technology Operations
commercial_domain: Technology Operations
primary_pain: Senior or expensive technical staff spend a large part of their time on password resets, account unlocks and other repetitive support requests
primary_cost_mechanism: High hourly cost applied to low-complexity work, delayed improvement projects, longer waits for staff with routine problems when the senior person is busy, and burnout or turnover of scarce technical people
sources:
  - Self-service password reset deep dive - Microsoft Entra ID | https://learn.microsoft.com/en-us/entra/identity/authentication/concept-sspr-howitworks
  - Technique 1.1: Capture Knowledge in the Moment | https://library.serviceinnovation.org/KCS/KCS_v6/KCS_v6_Practices_Guide/030/030/010/010
related:
  - When Only One Technician Knows: The Cost of Undocumented IT Support | /impact/it-support-knowledge-one-technician-undocumented-continuity-risk-cost/
  - Same Job, Different Setup: The Cost of Inconsistent Employee Technology | /impact/inconsistent-employee-technology-setups-same-role-productivity-support-cost/
  - Old Printers, Endless Tickets: The Support Cost of Ageing Peripherals | /impact/old-printers-peripherals-disproportionate-support-time-maintenance-cost/
summary: Your most expensive technical person spends the morning unlocking accounts, adding printers and answering the same how-do-I questions. The routine gets done, but the projects that would actually improve the business wait.
layout: plain
---
## A senior engineer's Monday

A software and services company in Cape Town employs one senior systems engineer on a salary that reflects scarce skills. Her job description mentions security improvements, a cloud migration and automating new-starter setup. Her Monday looks different: four password resets for people back from leave, two locked accounts, a request to add a printer, a question about sharing a folder and a laptop that will not connect to the meeting-room screen. By lunch she has done nothing on the migration. By Friday, the pattern has repeated every day.

None of these requests is unreasonable. Staff need to sign in and print. But the business is paying senior rates for work that could be done by the user themselves, a junior person or a written guide.

## Why routine work flows to the expensive person

- **She is the one everyone knows.** Requests go to whoever is most visible and competent.
- **There is no first line.** In small businesses, there is often no help desk tier, so all requests land in the same place.
- **Self-service is not enabled.** Tools that would let users reset their own passwords exist but have never been switched on.
- **Fixes are not written down.** Simple answers live in her head, so only she can give them.
- **Interruptions are unrecorded.** Requests arrive by chat, phone and corridor conversation, so nobody sees the volume.

## Self-service is designed for exactly this

Password problems are the classic example. Microsoft's documentation on [self-service password reset](https://learn.microsoft.com/en-us/entra/identity/authentication/concept-sspr-howitworks) describes how users can change or reset their password, or unlock their account, with no administrator or help desk involvement, and states that this reduces help desk calls and the loss of productivity when a user cannot sign in. Users register authentication methods in advance, and the reset follows a guided process. Other identity platforms offer comparable features.

Beyond passwords, the same principle applies to known fixes. The Knowledge-Centered Service method recommends [capturing knowledge in the moment](https://library.serviceinnovation.org/KCS/KCS_v6/KCS_v6_Practices_Guide/030/030/010/010) while requests are being worked. Once a fix for adding a printer or connecting to the meeting-room screen is written down, it can be followed by a junior colleague or by the user, and the senior engineer is no longer the only route.

## How the mismatch becomes cost

The figures below are illustrative.

### Senior rates on simple work

If a senior engineer costs the business R900,000 a year including benefits, her time is worth roughly R470 an hour. If 40% of her week goes on routine requests, the business spends around R360,000 a year on work that a self-service tool, a written guide or a junior person costing a third of the rate could handle. The same arithmetic applies to an outsourced provider billing senior hourly rates for password resets.

### Projects that never finish

The bigger cost is the opportunity cost. The cloud migration that would cut infrastructure spend, the automated setup that would save days per new hire and the security work that would reduce risk are delayed month after month. This is the IT version of the problem described in [specialists pulled into routine requests](/impact/specialists-pulled-into-routine-requests-expertise-cost/).

### Waiting staff

When the senior person is in a meeting or on leave, a locked-out employee simply waits. That lost time is examined in [routine IT support delays](/impact/routine-it-support-delays-productivity-cost/).

### Burnout and turnover

Skilled technical people who spend their days on repetitive tickets tend to leave. Replacing them is expensive and slow, especially in a tight South African skills market.

## Why businesses accept it

The routine work gets done, quickly and well, so nothing appears broken. Hiring a junior person feels like extra cost, while the senior person's time is already paid for. And because requests are informal, nobody has counted them. Weak password habits add to the load, as explored in [reused passwords](/impact/reused-passwords-single-credential-business-risk/), since lockouts and resets multiply when people juggle many credentials.

It also helps to be honest about what the senior person enjoys and what they are best at. Most experienced engineers would rather design a better system than unlock the same accounts every Monday, and a support model that respects that tends to keep them longer. Retention of scarce technical skills is a financial argument in its own right, because the cost of recruiting and onboarding a replacement is far higher than the cost of a self-service tool and a few written guides.

## The commercial trigger point

Typical triggers include a strategic project that keeps slipping, a senior technical person signalling frustration or resignation, a sharp rise in support requests after growth, or an IT provider invoice dominated by small tickets. If the business cannot say what share of technical time goes on routine work, that is the first thing to find out.

## What better looks like

A well-run support model has three tiers. Users solve the simplest problems themselves through self-service password reset and short how-to guides. A first-line person, internal or outsourced, handles routine requests using documented fixes. Senior technical staff handle complex problems, improvements and projects, and protect blocks of time for them. Requests come through one channel so that volume and causes can be seen, and repeated requests trigger either automation or a guide. Removing routine admin in this way is a recurring theme in [manual work and admin](/topics/manual-work-and-admin/), and much of it can be automated with help from a [business automation](/services/business-automation/) service.

## Practical next actions

1. **Count the requests.** For two weeks, record every support request the senior technical person handles and how long it takes.
2. **Switch on self-service password reset.** Configure it, require users to register their methods and announce it to staff.
3. **Write the top ten guides.** Turn the most frequent requests into short step-by-step guides that users or a junior person can follow.
4. **Create one request channel.** Route all requests through a single form or ticket system so volume is visible.
5. **Introduce a first line.** Assign routine requests to a junior person or outsourced help desk at a lower rate.
6. **Protect project time.** Block regular time in the senior person's calendar for improvement work and track progress.

## Common questions

### Is self-service password reset secure?

When configured to require registered authentication methods, it verifies the user before allowing a reset. It is often more consistent than a person verifying a caller over the phone.

### We are too small for a help desk. What then?

Self-service and written guides remove much of the load on their own. An outsourced first-line service billed per request can cover the rest without a new hire.

### How do we know if it worked?

Compare the two-week request count before and after. Fewer routine requests reaching the senior person, and visible progress on projects, are the signs that matter.
