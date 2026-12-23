---
hub: insights
record_id: INS-291
slug: how-to-design-customer-status-updates
title: How to Design Customer Status Updates
description: Good status updates answer the customer's real questions before they ask. How to choose the moments that matter, what each update should say, and how to handle delays honestly.
lead: Good status updates answer the customer's real questions before they ask. How to choose the moments that matter, what each update should say, and how to handle delays honestly.
category: Customer Operations
published_date: 2026-12-23
updated_date: 2026-12-23
eyebrow: Customer Operations
sources:
  - Confirmation pages – GOV.UK Design System | https://design-system.service.gov.uk/patterns/confirmation-pages/
  - Visibility of System Status | https://www.nngroup.com/articles/visibility-system-status/
  - Consumer Protection Act, 2008 (Act No. 68 of 2008) - 54. Consumer's rights to demand quality service - Acts Online | https://www.acts.co.za/consumer-protection/54_consumer_s_rights_to_demand_quality_service
related:
  - How to Design Better New-Customer Intake | /insights/how-to-design-a-new-customer-intake-that-collects-once-and-starts-right/
  - How to Track Onboarding Progress Without Chasing People | /insights/how-to-track-onboarding-progress-without-chasing-people/
  - When Customer Onboarding Needs Redesign Rather Than More Staff | /insights/when-customer-onboarding-needs-redesign-rather-than-more-staff/
summary: Good status updates answer the customer's real questions before they ask. How to choose the moments that matter, what each update should say, and how to handle delays honestly.
layout: plain
---
Most "where is my order?" calls are not really about the order. They are about uncertainty. The customer does not know whether anything is happening, whether the date still holds, or whether they need to do something. Every call, email and WhatsApp message asking for an update is a sign that the business has not told them what they needed to know at the moment they needed it.

Status updates are the cheapest way to remove that uncertainty, but only when they are designed rather than bolted on. A stream of generic messages ("Your request has been updated") creates as many questions as it answers. This article sets out how to design updates that customers actually find useful.

## Start from the customer's questions, not your internal stages

The most common mistake is to send an update every time an internal status changes. Customers do not care that a job moved from "allocated" to "scheduled" to "parts requested". They care about a handful of questions:

- Did you receive my request, and is it complete?
- When will it happen?
- Is anything wrong, or is it on track?
- Do I need to do anything?
- Is it finished, and what happens now?

Map your internal stages against these questions. Several internal stages will collapse into one customer-facing status, and some internal changes will not need a message at all. Write the customer-facing statuses in plain language: "Booked for Tuesday 14 May, between 8:00 and 12:00" rather than "Scheduled".

## Confirm receipt properly

The first update sets the tone for everything after it. The UK government's design system pattern for [confirmation pages](https://design-system.service.gov.uk/patterns/confirmation-pages/) lists what a good confirmation contains: a reference number if there is one, what happens next and when, contact details, and a way to keep a record. That checklist works for a business confirming an order, a repair or a service request just as well as for a government form.

A confirmation that says only "Thank you, we have received your request" leaves the customer with the most important question unanswered: when will I hear from you again? Always state the next step and when it is expected.

## Choose the moments that matter

Usability research treats [visibility of system status](https://www.nngroup.com/articles/visibility-system-status/) as a basic principle: people feel in control and make better decisions when they can see what is happening, and a lack of information feels like a lack of control. The same applies to a customer waiting for a service. But visibility does not mean volume. For most processes, four to six updates cover what customers need:

1. **Received**, with reference, next step and expected timing.
2. **Action needed from you**, sent only when the customer must do something, with a clear deadline.
3. **Scheduled or confirmed date**, once you can commit to it.
4. **Imminent**, such as "the technician is on the way" or "your delivery is out today".
5. **Delayed or changed**, whenever the expected date moves.
6. **Completed**, with what was done and what happens next, such as an invoice or a warranty period.

Our article on [automating notifications without creating noise](/insights/how-to-automate-notifications-without-creating-noise-tiers-recipients-and-channels/) covers how to choose channels and recipients once you know which moments matter.

## Handle delays early and honestly

The delay update is the one most businesses avoid, and the one customers value most. Section 54 of South Africa's Consumer Protection Act, as set out on [this reproduction of the section](https://www.acts.co.za/consumer-protection/54_consumer_s_rights_to_demand_quality_service), refers to the consumer's right to timely notice of an unavoidable delay in the performance of services. Whether or not the Act applies to a given customer, the principle is sound practice.

Design delay updates to trigger from data, not from someone remembering. If a job's planned date passes without completion, or a dependency such as a supplier delivery slips, the system should prompt the owner to send an update, or send one automatically with a revised date. A good delay message says what changed, the new expected date, whether the customer needs to do anything, and how to reach a person.

## Write each message to stand on its own

Customers read updates on phones, between other tasks, often days apart. Each message should make sense without the previous ones. Include the reference, what the update is about in the first line, the status in plain words, the date or time window, any action required, and a way to get help. Avoid internal codes and jargon. If an update is automated, it should still read as if a careful person wrote it.

## Give customers a place to check for themselves

For processes that run over days or weeks, a simple status page or portal, linked from every message, reduces calls further. It does not need to be elaborate: the current status, the expected date, what is outstanding from the customer and a contact route. The important thing is that it reads from the same data your team uses, so the page and the phone answer always agree. Our piece on [reducing manual status checking](/insights/how-to-reduce-manual-status-checking-across-your-team/) describes the internal side of the same problem.

## Make the data trustworthy first

Automated updates are only as good as the status data behind them. If technicians close jobs at the end of the week instead of when the work is done, customers will receive "on its way" messages for work already finished. Before switching on automation, check that each status is updated by the event it represents, ideally by the person or system closest to that event. Fix the recording first, then automate the messages. The [sales and customer operations topic page](/topics/sales-and-customer-operations/) collects related guidance.

## A hypothetical example

Consider a hypothetical appliance repair business in Durban that received around forty "any news?" calls a day. Its system sent a message at every internal stage change, including "parts ordered", "parts received" and "allocated", but none said when the repair would be done. The business reduced customer-facing statuses to five, added an expected completion date to every message, and set an automatic prompt when a job passed its planned date. Calls asking for updates fell sharply within two months, and the staff who had been answering them moved to booking work.

## Practical next actions

1. Log a week of incoming update requests and note which question each customer was really asking.
2. Map internal stages to five or six customer-facing statuses written in plain language.
3. Rewrite your confirmation message so it includes a reference, the next step and when to expect it.
4. Add an automatic trigger for delay updates when a planned date passes or a dependency slips.
5. Check that each status is recorded at the moment the event happens before automating messages.
6. Track update-request calls and messages monthly to see whether the design is working.

If you want help designing and automating these updates across your systems, our [business automation service](/services/business-automation/) covers this kind of work.

## Common questions

### How many status updates is too many?

If customers start ignoring or opting out of your messages, you are sending too many. Most processes need four to six well-timed updates, plus a delay message whenever the expected date moves.

### Should status updates go by SMS, email or WhatsApp?

Use the channel the customer chose and actually reads, and keep urgent, time-sensitive updates on the fastest channel. Whatever the channel, each message should link to the same status information.

### What if we cannot give an exact date?

Give a range or the date by which you will confirm, and say what you are waiting for. A clear "we will confirm by Thursday" is more useful than silence or a vague promise.
