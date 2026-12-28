---
hub: insights
record_id: INS-412
slug: why-important-business-changes-should-not-be-tested-in-production
title: Why Important Business Changes Should Not Be Tested in Production
description: Trying changes on live systems puts customers, money and data in the blast radius. The specific harms, why the usual shortcuts fail, and safer ways to test on a small-business budget.
lead: Trying changes on live systems puts customers, money and data in the blast radius. The specific harms, why the usual shortcuts fail, and safer ways to test on a small-business budget.
category: Systems Implementation
published_date: 2026-12-28
updated_date: 2026-12-28
eyebrow: Systems Implementation
sources:
  - Deploying software regularly | https://www.gov.uk/service-manual/technology/deploying-software-regularly
  - Google SRE - Stress Testing: Build Confidence in System | https://sre.google/sre-book/testing-reliability/
  - Section 19 Security measures on integrity and confidentiality of personal information - POPIA | https://popia.co.za/section-19-security-measures-on-integrity-and-confidentiality-of-personal-information/
related:
  - How to Think About Environments, Production and Testing | /insights/how-to-think-about-environments-production-and-testing/
  - What to Test Before a New System Goes Live | /insights/what-to-test-before-a-new-system-goes-live/
  - What Belongs in an Implementation Plan | /insights/the-parts-of-a-sound-systems-implementation-plan/
summary: Trying changes on live systems puts customers, money and data in the blast radius. The specific harms, why the usual shortcuts fail, and safer ways to test on a small-business budget.
layout: plain
---
"We'll just try it and see." It is one of the most common phrases in small-business systems work, and for small things it is fine. For important changes, those that touch payments, invoicing, customer communication, personal information or integrations, it is one of the most expensive habits a business can have. Testing in production means using real customers, real money and real data as the test subjects.

This article explains what can go wrong, why the usual reasons for doing it anyway do not hold up, and what to do instead without a large budget.

## What actually goes wrong

The harms of testing important changes in production are rarely dramatic outages. They are usually quieter and harder to undo:

- **Messages that cannot be recalled.** A test automation sends quotes, reminders or statements to real customers. Some will be wrong, some will be confusing, all of them are visible.
- **Data that is overwritten.** A test import or mapping change updates real records. Unless you have a clean backup and a way to restore only the affected fields, the original values may be gone.
- **Money that moves.** A test of a payment rule, discount or refund automation processes real transactions. Reversing them takes time and may incur fees.
- **Integrations that spread the error.** A change in one system flows through connections into accounting, stock or reporting before anyone notices.
- **Personal information sent to the wrong place.** A test notification includes a customer's details and goes to the wrong recipient. In South Africa that may raise obligations under POPIA, which requires responsible parties under [section 19](https://popia.co.za/section-19-security-measures-on-integrity-and-confidentiality-of-personal-information/) to take reasonable measures to prevent unauthorised access to personal information.

## Why "we'll be careful" is not enough

The usual defences of production testing are that the change is small, that the person doing it is experienced, or that it will be switched off quickly. Each has a weakness.

Small changes in connected systems can have large effects, because the change does not stay where it was made. Experience helps, but experienced people still make typos, select the wrong filter or forget that an automation also fires on updates, not just new records. And "switch it off quickly" assumes someone is watching closely enough to notice. Many automations run on schedules or triggers that fire when nobody is looking.

Software teams learned this long ago. The UK Government's service manual guidance on [deploying software regularly](https://www.gov.uk/service-manual/technology/deploying-software-regularly) recommends deploying to a staging environment first, running quick smoke tests after each deployment and, ideally, not sending real traffic to a new version until it passes them. The principle applies just as much to a CRM workflow as to a web application.

## But production is where the real problems show up

There is a fair counterpoint. Some problems only appear with real data, real volumes and real users. Google's SRE chapter on [testing for reliability](https://sre.google/sre-book/testing-reliability/) describes production probes and canaries, where a change is released to a small fraction of traffic first and watched before going further. That is a form of testing in production, but a controlled one: the change has already passed earlier tests, exposure is limited, and there is a fast way back.

The lesson is not "never touch production". It is: do not use production as the first place a change is tried. Test first somewhere safe, then release to production in a limited, watched way.

## Safer options on a small-business budget

You do not need an enterprise test lab. Most businesses can use some combination of these:

- **Platform sandboxes and test modes.** Many CRMs, accounting and payment platforms include one. Payment providers almost always offer a test mode with simulated transactions. Check what your plan includes before assuming you have none.
- **Test records with internal recipients.** Where no sandbox exists, create clearly labelled test customers whose email addresses and phone numbers belong to your own staff. Make sure automations cannot reach real customers during the test.
- **Limited release.** Switch a new automation on for one branch, one product line or one internal team first. Watch it for a cycle before extending it.
- **Dry runs.** Configure the automation to log what it would do, or to send its output to an internal mailbox, before letting it act for real.
- **Backups before bulk changes.** Export the affected records before any import, mass update or merge, and confirm you know how to restore them.

Our guide to [testing a business automation before it goes live](/insights/how-to-test-a-business-automation-before-it-goes-live/) covers the scenarios to run once you have a safe place to run them.

## Deciding what counts as important

A simple rule: if a change could reach a customer, move money, alter many records at once, touch personal information or affect an integration, it is important and should not be tried first in production. Changes to internal views, labels and reports usually are not.

Write this rule down and share it with everyone who has admin access. Many production incidents in small businesses are caused not by the main administrator but by a well-meaning colleague who had more access than they needed.

## A hypothetical example

Picture a hypothetical Kimberley medical practice that tried a new appointment reminder automation directly in its live practice system. A mistake in the date filter sent reminders for appointments that had already happened, to about 300 patients, some of whom phoned in confusion. The practice switched to testing in a separate test location within the system, using staff as test patients, and released new reminders to one doctor's list for a week before extending them.

Testing discipline is part of good [systems implementation and integration](/services/systems-implementation-integration/). For more on the platforms involved, see our [cloud infrastructure and software](/topics/cloud-infrastructure-and-software/) topic and our article on [why automations that worked in the demo stop working in production](/insights/why-automations-that-worked-in-the-demo-stop-working-in-production/).

## Practical next actions

1. Write a one-line rule defining which changes are important enough to require testing outside production.
2. Check each important platform for sandboxes, test modes or test locations already included in your plan.
3. Set up labelled test records that only reach internal staff, for platforms with no separate environment.
4. Use dry runs and limited releases for new automations before switching them on fully.
5. Export affected records before any bulk import, update or merge, and confirm how to restore them.
6. Review admin access so only people who need it can make important changes.

## Common questions

### Is it ever acceptable to test in production?

Yes, for low-risk changes and for controlled releases of changes that have already been tested elsewhere. The problem is using production as the first test.

### What if our platform has no sandbox?

Use labelled test records with internal recipients, dry runs that log instead of act, and limited releases. These cover most of the risk at little cost.

### How do we undo a bad change made in production?

That depends on the change, which is why exports before bulk changes and a recorded rollback plan matter. Without them, undoing it may mean manual correction record by record.
