---
hub: insights
record_id: INS-397
slug: how-to-run-a-monthly-systems-review
title: How to Run a Monthly Systems Review
description: A one-hour monthly meeting that looks back at incidents and changes, forward at vendor deadlines and renewals, and decides what to improve next. Agenda, inputs, attendees and outputs.
lead: A one-hour monthly meeting that looks back at incidents and changes, forward at vendor deadlines and renewals, and decides what to improve next. Agenda, inputs, attendees and outputs.
category: Digital Operations
published_date: 2026-12-27
updated_date: 2026-12-27
eyebrow: Digital Operations
sources:
  - Google SRE - Blameless Postmortem for System Resilience | https://sre.google/sre-book/postmortem-culture/
  - Prepare for Microsoft 365 updates with Message center | https://learn.microsoft.com/en-us/microsoft-365/admin/manage/message-center
related:
  - Why business systems need ongoing stewardship | /insights/why-business-systems-need-ongoing-stewardship/
  - What to do with a software stack nobody fully understands | /insights/what-to-do-with-a-software-stack-nobody-fully-understands/
  - Why uncontrolled configuration changes create operational risk | /insights/why-uncontrolled-configuration-changes-create-operational-risk/
summary: A one-hour monthly meeting that looks back at incidents and changes, forward at vendor deadlines and renewals, and decides what to improve next. Agenda, inputs, attendees and outputs.
layout: plain
---
Most businesses only talk about their systems when something breaks. The conversation happens under pressure, focuses on the immediate fix, and ends as soon as things work again. Nobody steps back to ask whether the same failure happened last month, whether a vendor deadline is approaching, or whether the improvement everyone agreed on in March was ever done.

A monthly systems review creates that step back. It is a short, regular meeting with a fixed agenda that looks at what happened, what is coming and what to do next. For a small or mid-sized business it usually takes an hour and replaces many more hours of reactive firefighting.

## Who should attend

Keep the group small:

- someone with authority to make decisions and approve spend, usually the owner, managing director or operations director;
- whoever looks after the systems day to day, whether an internal administrator or an outside provider;
- one or two business representatives from the teams most affected, rotating if necessary.

The decision-maker is essential. Without them, the review produces a list of recommendations that wait for approval until next month.

## Inputs to prepare

The review only works if the facts are ready before the meeting. The person who looks after the systems should prepare a short pack, ideally no more than two pages:

- the month's incidents, by tier, with how each was found and how long it took to restore;
- the month's changes from the change log, highlighting any that caused problems;
- the operational health measures and their trend;
- upcoming vendor changes, deprecations and renewals in the next 90 days;
- the status of improvements agreed at previous reviews;
- new improvement requests received.

Vendors publish much of the forward-looking information. Microsoft's [Message center](https://learn.microsoft.com/en-us/microsoft-365/admin/manage/message-center), for example, tags retirements and major updates and lets admins filter by timing. Pulling these into the pack each month makes sure deadlines are seen while there is still time to act.

## A one-hour agenda

### 1. Look back: incidents (15 minutes)

Go through the month's significant incidents. For each, ask what happened, how it was found, how quickly it was restored and whether it has happened before. Google's chapter on [postmortem culture](https://sre.google/sre-book/postmortem-culture/) stresses keeping these discussions blameless: assume people acted reasonably with the information they had and focus on what in the system or process allowed the failure. Blame makes people hide problems, which makes the next review less useful.

Pay special attention to repeat incidents and to anything found by a customer rather than by monitoring. Those point to improvements.

### 2. Look back: changes and health (10 minutes)

Skim the change log. Did any change cause an incident? Were there changes nobody expected? Then look at the health measures and their trend. Are outcomes improving or slipping? Is firefighting effort rising?

### 3. Look forward: deadlines and renewals (10 minutes)

Review vendor notices, API deprecations, contract renewals and known business events such as a new branch, a product launch or a peak season. Decide which need action and who will own it. Our article on [using software renewal dates to force better decisions](/insights/how-software-renewal-dates-can-force-better-technology-decisions/) explains why renewals belong here.

### 4. Improvements: status and new requests (15 minutes)

Check progress on previously agreed improvements. Then consider new requests and follow-ups from incidents. Prioritise them against capacity. Our guide on [prioritising operational improvements month by month](/insights/how-to-prioritise-operational-improvements-month-by-month/) describes a simple ranking method. Be honest about capacity: if the team spent most of the month firefighting, agreeing five new improvements is fiction.

### 5. Decisions and actions (10 minutes)

Close by reading back the decisions made, the actions agreed, the owner of each and the date it is due. Record them in one place that everyone can see.

## Outputs

A good review produces three things: a short list of agreed actions with owners and dates; an updated improvement queue in priority order; and a brief record of decisions, including anything deliberately not done and why. That last item is often skipped and is valuable later, when someone asks why a known issue was left alone.

## Keeping it useful

Reviews decay in predictable ways. Watch for these:

- **The pack is not prepared.** The meeting becomes a discussion of half-remembered events. Protect preparation time.
- **The decision-maker stops attending.** Decisions slip. Consider moving the meeting rather than proceeding without them.
- **The same items appear every month.** Either they are not truly priorities or there is no capacity. Decide which and act accordingly.
- **Everything is green.** A review with nothing to discuss may mean monitoring is not catching problems. Check the share of incidents found by users.

## A quarterly variation

Every third month, add 30 minutes for structural questions: are system owners and documentation up to date, are critical integrations still authorised by business-owned accounts, have backups been tested, and is the list of critical systems still right? These change slowly but carry real risk.

## A hypothetical example

Consider a hypothetical East London logistics company whose systems were looked after by a part-time contractor. Issues were handled by phone as they arose. After introducing a monthly review with the managing director, the contractor and the dispatch supervisor, they discovered in the second session that three of the month's incidents had the same cause, a delivery-address field that the courier integration could not handle. Fixing it took a day. Without the review, it would have stayed an occasional nuisance indefinitely.

A monthly review is one of the core rhythms of [managed digital operations](/services/managed-digital-operations/). It also keeps systems aligned with the direction discussed in our [systems strategy and growth](/topics/systems-strategy-and-growth/) topic.

## Practical next actions

1. Schedule a recurring one-hour review with a decision-maker, the systems owner and one or two business representatives.
2. Agree the two-page pack: incidents, changes, health measures, upcoming deadlines, improvement status and new requests.
3. Use the five-part agenda and keep incident discussion blameless.
4. Record actions with owners and dates, an updated improvement queue and a short decision log.
5. Add a quarterly structural check of owners, documentation, accounts and backups.
6. After three months, review whether the meeting is changing outcomes and adjust the format.

## Common questions

### Is monthly too often for a small business?

For most businesses that rely on several connected systems, monthly is about right. Very small or stable setups can move to every two months once the review is working well.

### Should an outside provider run the review?

They can prepare the pack and facilitate, but the business should own the decisions. A provider running the meeting alone tends to turn it into a status report.

### What if there were no incidents this month?

Still hold the review. Use the time for forward-looking items and improvements, and check whether monitoring would actually have caught a failure.
