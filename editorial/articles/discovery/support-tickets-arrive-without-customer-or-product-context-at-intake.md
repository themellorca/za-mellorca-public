---
hub: discovery
record_id: DISC-177
slug: support-tickets-arrive-without-customer-or-product-context-at-intake
title: Support tickets arrive without customer or product context
description: When a new channel opens without intake questions or customer matching, agents start every ticket by asking who the customer is. How to set a minimum ticket standard.
lead: When a new channel opens without intake questions or customer matching, agents start every ticket by asking who the customer is. How to set a minimum ticket standard.
category: Customer Service & Support Operations
published_date: 2026-12-23
updated_date: 2026-12-23
eyebrow: Customer Service & Support Operations
problem_domain: Customer Service & Support Operations
problem_owner: Customer service or support operations lead
budget_owner: COO or customer experience director
sources:
  - Identify customers automatically | https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/record-identification-rule
  - Creating conditional ticket fields | https://support.zendesk.com/hc/en-us/articles/4408834799770-Creating-conditional-ticket-fields
related:
  - Support cannot tell which product changes are creating new tickets | /discovery/support-cannot-tell-which-product-changes-create-new-ticket-demand/
  - When one customer problem becomes three support cases across email, chat and phone | /discovery/email-chat-and-phone-contacts-that-become-duplicate-support-cases/
  - Customer updates are written by hand for every open case | /discovery/customer-case-updates-written-by-hand-for-every-open-case/
summary: When a new channel opens without intake questions or customer matching, agents start every ticket by asking who the customer is. How to set a minimum ticket standard.
layout: plain
---
A home-internet provider in Durban launches WhatsApp support to sit alongside email and its call centre. Within a week the new channel is the busiest one. Most conversations open with a single line: "my internet is down again". There is no account number, no address, no indication of whether the customer has fibre, a fixed-wireless router or a mobile data bundle. Agents spend the first five minutes of every conversation asking who the customer is and what they bought, then search the billing system by hand. Some customers give up before they are identified. Others are matched to the wrong account because two people share a surname and a suburb.

The provider did not lose context because agents were careless. It never designed the new channel to collect context in the first place.

## The problem in plain language

A support ticket needs two kinds of context before anyone can work it: who the customer is, and which product, service or order the problem concerns. Email and web forms can collect some of this automatically, because the sender's address can be matched to a customer record and forms can ask for an order number. Chat, messaging and phone channels often arrive with nothing but a phone number or a free-text sentence. When that happens, every ticket starts with an identification step done by a person, and the quality of that step depends on who picks it up.

The symptoms are long first replies, tickets that sit in a general queue because nobody can tell which team should take them, reports that show a large "other" or "unknown product" category, and customers who are asked for the same details again when the ticket moves on.

## What support leaders are actually trying to solve

Support managers describe this as "half the ticket is admin" or "we cannot route anything because we do not know what it is about". They want each ticket to arrive already linked to a customer record and a product or service, so it can be routed, prioritised and reported on without an agent first acting as a receptionist.

## How help desks can attach context at the door

Help desk vendors document two complementary mechanisms. The first is automatic customer matching. Microsoft's guide to [identifying customers automatically](https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/record-identification-rule) explains that answers to pre-conversation questions are used to search the name, email and phone number fields of contacts and accounts, that incoming voice calls can be identified when the caller's number matches a stored phone number, and that a single active case on the identified customer is linked to the conversation automatically. It also states the important limit: if the search returns more than one account, contact or case, the record is not linked. Matching only works as well as the customer data behind it.

The second mechanism is structured questions on the ticket form. Zendesk's article on [creating conditional ticket fields](https://support.zendesk.com/hc/en-us/articles/4408834799770-Creating-conditional-ticket-fields) describes forms that show only the fields relevant to earlier answers, adding sub-fields as the customer responds so that more specific information is collected. A customer who chooses "fibre" is then asked for the installation address; one who chooses "billing" is asked for an invoice number. Conditions can be set separately for what customers see and what agents see, and a field can be made required only when a condition applies.

Neither mechanism is new. What usually goes wrong is that they are set up for the first channel and never extended to the next one.

## Why this becomes urgent

A new channel launch is the usual trigger. Email had a form, the website had a login, and the call centre had a script. The new WhatsApp line, social media inbox or chat widget is switched on quickly because customers asked for it, and the intake questions are left for later. Volume moves to the new channel faster than expected, and the share of tickets without context jumps. Other triggers include adding a second product line, merging two brands into one help desk, and outsourcing first-line support to a partner who does not have access to the billing or order system.

## The economic consequence

The direct cost is agent time spent identifying customers and products instead of solving problems. That time is paid for on every ticket, so it grows with volume. There is a routing cost: tickets without a product cannot go to the specialist team, so they wait in a general queue or bounce between teams. There is a reporting cost: when a large share of tickets has no product or customer attached, managers cannot see which product generates demand or which customers are struggling. And there is a risk cost: a ticket matched to the wrong customer can lead to an agent discussing someone else's account, which is a privacy failure as well as an embarrassing one.

## The root cause

The root cause is that intake is treated as a channel setting rather than a shared design. Each channel was configured by whoever launched it, with its own questions or none at all. There is no single list of the minimum context every ticket must carry, no agreed identifier that links a customer across channels, and no owner who checks that a new channel collects the same minimum before it goes live. A second cause is weak customer data: if phone numbers and email addresses in the customer record are missing or out of date, automatic matching fails and agents fall back to manual searches. The broader principle of collecting the right information once, at the start, is covered in [how to design a new customer intake that collects once and starts right](/insights/how-to-design-a-new-customer-intake-that-collects-once-and-starts-right/).

## A practical intervention

Define the minimum ticket context. Agree, with the support lead and the product or service owners, the three or four facts every ticket must have before it can be routed: typically a customer identifier, the product or service, and the type of request. Write them down as a short standard.

Choose one matching key per channel. For email, it is the sender address. For WhatsApp and phone, it is the mobile number. For chat, it may be a login or an account number asked up front. Check what percentage of customer records actually hold that key in a usable format, and fix the gaps for active customers first.

Ask short, conditional questions. Replace the open "How can we help?" with two or three choices that set the product and request type, and ask follow-up details only where they apply. Keep the list short enough that customers finish it.

Handle the unmatched path deliberately. When matching returns no customer or several, route the ticket to a small identification queue with a clear script, instead of letting it fall into the general queue. Measure how many tickets take that path each week.

Make the standard part of every channel launch. No new channel goes live until it collects the minimum context and has been tested against real customer records. Once tickets arrive with context, the next step is to put related order and billing information beside them, as described in [why support agents cannot see recent orders, billing or service changes](/discovery/support-agents-cannot-see-recent-orders-billing-or-service-changes/).

## Diagnostic questions

- What share of last month's tickets had no customer record or no product attached when they were created?
- Does every support channel collect the same minimum details, or does each ask something different?
- How many customer records have a mobile number stored in a format that a channel could match automatically?
- What happens today when a ticket matches two customers or none?
- Was the intake for your newest channel designed before launch or after complaints started?

## What good looks like

Most tickets arrive already linked to the right customer and product. Agents open a ticket and start on the problem, not on identification. The small share of unmatched tickets goes to a known queue with a clear process, and the number falls as customer data improves. Reports by product and customer are complete enough to guide decisions, and every new channel is launched with intake already in place. The signs that customers are struggling to explain themselves, explored in [reading customer complaints as signs of missing information](/patterns/reading-customer-complaints-as-signs-of-missing-information/), become rarer.

## Where Mellorca fits

Mellorca helps support teams define a minimum ticket standard, connect channels to customer records and build intake forms and matching rules that work across email, chat, messaging and phone, through [systems implementation and integration](/services/systems-implementation-integration/). Related reading is collected under our [sales and customer operations](/topics/sales-and-customer-operations/) topic.

## Practical next actions

1. Pull last month's tickets and count how many had no customer or no product attached, broken down by channel.
2. Agree a written minimum context standard with the support lead and product owners.
3. Pick the matching key for each channel and check how many active customer records hold it in a usable format.
4. Replace open-ended first questions with two or three conditional choices on each channel.
5. Set up a small identification queue for unmatched tickets and track its weekly volume.
6. Add the minimum context standard to the checklist for every future channel launch.

## Common questions

### Will asking customers questions up front put them off?

Two or three short choices rarely do, especially when they replace a longer back-and-forth with an agent. Long forms with many required fields are what drive customers away.

### Can we rely on phone numbers to identify customers on WhatsApp?

Only if your customer records hold current mobile numbers in a consistent format. Check the data first and treat several matches as unmatched rather than guessing.

### Who should own the minimum ticket standard?

The support or customer service lead usually owns it, with input from product owners. What matters is that one person checks every new channel against it before launch.

*Method note: this article uses vendor documentation from Microsoft and Zendesk to illustrate how help desks match customers and collect structured details at intake. Other help desks offer similar features, so check the documentation for the system you use. The scenario is illustrative.*
