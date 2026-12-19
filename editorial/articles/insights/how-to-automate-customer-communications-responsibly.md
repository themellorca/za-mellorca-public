---
hub: insights
record_id: INS-165
slug: how-to-automate-customer-communications-responsibly
title: How to Automate Customer Communications Responsibly
description: Automated messages save time but can breach POPIA, annoy customers and hide problems. A practical guide to consent, opt-outs, tone, escalation and monitoring for South African businesses.
lead: Automated messages save time but can breach POPIA, annoy customers and hide problems. A practical guide to consent, opt-outs, tone, escalation and monitoring for South African businesses.
category: Customer Operations
published_date: 2026-12-18
updated_date: 2026-12-18
eyebrow: Customer Operations
sources:
  - https://inforegulator.org.za/popia/ | https://inforegulator.org.za/popia/
  - Section 69 Direct marketing by means of unsolicited electronic communications - POPIA | https://popia.co.za/section-69-direct-marketing-by-means-of-unsolicited-electronic-communications/
  - WhatsApp Business Messaging Policy | https://whatsappbusiness.com/policy/
related:
  - Why customers keep being asked for the same information | /insights/why-customers-are-asked-to-repeat-their-details/
  - How to Automate Customer Onboarding Without Making It Impersonal | /insights/how-to-automate-client-onboarding-and-keep-the-human-touch/
  - How to Track Onboarding Progress Without Chasing People | /insights/how-to-track-onboarding-progress-without-chasing-people/
summary: Automated messages save time but can breach POPIA, annoy customers and hide problems. A practical guide to consent, opt-outs, tone, escalation and monitoring for South African businesses.
layout: plain
---
A Pretoria vehicle service centre set up automated WhatsApp and SMS reminders for services, licence renewals and promotions. Bookings went up in the first month. By the third month, the owner was fielding angry calls: a customer who had sold his car still received reminders, a widow received a birthday discount addressed to her late husband, and several people complained that they could not find a way to stop the promotional messages. One of them mentioned the Information Regulator.

Automation was not the problem. The service centre had automated sending without automating the responsibilities that come with sending. Responsible automation of customer communications means building consent, accuracy, escape routes and oversight into the system from the start.

## Separate service messages from marketing

The first design decision is to classify every automated message. A booking confirmation, an invoice, a delivery notice or a reminder of an appointment the customer made is a service message: it relates to something the customer asked for. A discount, a newsletter, a new-product announcement or a "we miss you" nudge is marketing.

The distinction matters legally. The Information Regulator's [POPIA resource page](https://inforegulator.org.za/popia/) explains that direct marketing by means of unsolicited electronic communication falls under section 69 of the Protection of Personal Information Act, while other forms of direct marketing fall under a different section. Section 69, as set out on [popia.co.za](https://popia.co.za/section-69-direct-marketing-by-means-of-unsolicited-electronic-communications/), prohibits electronic direct marketing unless the person has consented or is an existing customer, and in the existing-customer case only for your own similar products or services, with a chance to object when the details were collected and on every message. Every marketing message must identify the sender and give contact details for opting out.

This is not legal advice, and you should confirm your position with a qualified adviser. The operational point is simpler: your system needs to know which category each message belongs to, because the rules differ.

## Record consent as data, not as a memory

Consent that lives in someone's recollection, or in a paper form in a filing cabinet, cannot control an automation. For each customer, store the consent status per channel and per message category, the date it was given or withdrawn, and how it was obtained. Your automation should check that record before every marketing send, not just when the customer was first added to a list.

Channel providers expect this too. WhatsApp's [Business Messaging Policy](https://whatsappbusiness.com/policy/) says businesses may only contact people who have given their number and opted in, must honour requests to block or stop communications whether made on WhatsApp or elsewhere, and recommends separate opt-ins per message category. It also requires a clear escalation path to a human when automated replies are used.

## Make stopping easy and effective

An opt-out that does not work is worse than none, because it tells the customer you ignored them. Check three things:

- **Every channel honours every opt-out.** If someone replies STOP to an SMS, their email and WhatsApp marketing should stop too, unless you have a clear reason and their agreement to treat channels separately.
- **Opt-outs are processed immediately.** A batch job that updates the suppression list weekly means a week of messages the customer has refused.
- **Imports cannot override opt-outs.** When someone uploads a list from an event or a partner, the system should suppress anyone who previously opted out.

## Keep the data behind the message accurate

Most embarrassing automated messages are data problems, not messaging problems. The service centre's reminder to a former car owner and the message to a deceased customer both came from records nobody had updated. Before you automate, decide which events should change or stop communications: a vehicle sold, an account closed, a complaint opened, a bereavement noted. Then make sure those events are recorded in the system the automation reads from. Our article on [preparing CRM data for automation](/insights/how-to-prepare-crm-data-for-automation-and-ai/) covers the clean-up that makes this possible.

## Write for the person receiving it

Automated messages should read as if a careful staff member wrote them, because the customer experiences them that way. Keep them short, specific and useful. Say who is sending, why, and what the customer can do next. Avoid false urgency, and avoid pretending a message is personal when it is not. If a message is triggered by a customer's action, reference that action so they understand why they received it.

Frequency matters as much as wording. Set limits on how many messages one customer can receive in a week across all automations, and pause promotional messages while a customer has an open complaint or an unpaid query. Our guide on [rules, sequences and stop conditions for follow-up](/insights/how-to-reduce-manual-customer-follow-up-rules-sequences-and-stop-conditions/) explains how to design those pauses.

## Always provide a way to reach a person

Automated replies and chatbots are useful for simple questions, but customers must be able to reach a human when the automation cannot help. Put a phone number, a reply route or a handover option in every automated conversation, and make sure someone actually monitors it. A handover that lands in an unattended inbox fails the customer twice.

## Decide what should never be automated

Some communications carry enough risk or emotion that a person should review them first: debt collection notices with legal consequences, messages about a complaint or a service failure, anything involving bereavement or health, and price increases for long-standing customers. Automation can draft these and queue them for approval, but a person should press send. Our piece on [CRM actions that should stay with a person](/insights/crm-actions-that-should-stay-with-a-person/) offers a broader list.

## Monitor what was actually sent

Automated communications fail quietly. A template variable stops populating and hundreds of messages go out addressed to "Dear {first_name}". A trigger fires twice and customers receive duplicates. A provider rejects messages and nobody notices for a week.

Keep a log of every automated message: who received it, which template and version, which trigger, and whether delivery succeeded. Review a sample each week, watch opt-out and complaint rates by template, and set an alert for sudden spikes in volume or failures. A rising opt-out rate on one template is an early warning that its content or frequency is wrong.

## What the service centre changed

The service centre split its messages into service and marketing categories, added a consent field per channel to each customer record, and linked opt-outs across SMS, email and WhatsApp. It added a "vehicle sold" status that stopped all reminders for that vehicle, and a "do not contact" flag staff could set after a bereavement. Promotional messages were capped at two a month. Complaints dropped to almost none within two months, and bookings from reminders held steady, because the reminders that remained were the ones customers wanted.

## Practical next actions

1. List every automated customer message you send and label each one as a service message or marketing.
2. Add consent fields per channel and message category to your customer records, with the date and source of each consent or opt-out.
3. Test an opt-out on each channel and confirm it stops marketing on all channels immediately and survives the next list import.
4. Identify the life events that should stop or change messages and make sure staff can record them in the system the automation reads.
5. Set a weekly cap on messages per customer and pause marketing while a complaint is open.
6. Log every automated send, review a weekly sample, and alert on spikes in volume, failures or opt-outs.
