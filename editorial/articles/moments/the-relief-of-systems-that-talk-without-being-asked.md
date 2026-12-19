---
hub: moments
record_id: STORY-ANGLE-000158
slug: the-relief-of-systems-that-talk-without-being-asked
title: The Relief of Systems That Talk Without Being Asked
description: Somebody checks the payment portal, then updates the accounts, then emails the warehouse. When systems tell each other what happened, that relay disappears, and so does the effort of remembering to run it.
lead: Somebody checks the payment portal, then updates the accounts, then emails the warehouse. When systems tell each other what happened, that relay disappears, and so does the effort of remembering to run it.
category: Relief from Friction
published_date: 2026-12-18
updated_date: 2026-12-18
eyebrow: Relief from Friction
thematic_domain: relief_from_friction
human_situation: A bookkeeper spends her mornings relaying payments from the gateway to invoices and the warehouse, and orders stall whenever she is away.
human_dividend: Time and attention: systems notify each other automatically, exceptions go to a short list, and she stops carrying an all-day checklist.
trade_off: Automations can fail quietly; setup needs skill; integration tools cost money; staff may lose visibility without summaries.
epistemic_state: HYPOTHESISED: reasoned from vendor documentation on automated flows and event notifications, not from measured time savings; the worked example is illustrative.
sources:
  - Overview of cloud flows - Power Automate | https://learn.microsoft.com/en-us/power-automate/overview-cloud
  - Receive Stripe events in your webhook endpoint | https://docs.stripe.com/webhooks
related:
  - The Supplier Payment That Needs Seven Steps | /moments/the-supplier-payment-that-needs-seven-steps/
  - The Relief of Knowing an Order Actually Went Through | /moments/the-relief-of-knowing-an-order-actually-went-through/
  - When ordering supplies takes five emails | /moments/when-ordering-supplies-takes-five-emails/
summary: Somebody checks the payment portal, then updates the accounts, then emails the warehouse. When systems tell each other what happened, that relay disappears, and so does the effort of remembering to run it.
layout: plain
---
Every morning, the bookkeeper opens the online payment portal and looks for new payments. For each one, she marks the matching invoice as paid in the accounting system. Then she emails the warehouse so they can release the order. If she is ill or on leave, payments still arrive, but nobody tells anyone, and orders wait. Customers who paid on Monday ask on Thursday why nothing has shipped.

This piece looks at the relief that comes when systems pass information to each other automatically, instead of relying on a person to carry it. It is a hypothesis reasoned from vendor documentation on automated workflows and event notifications, not a measurement of time saved in any business.

## The human relay

Many small businesses run on people acting as messengers between systems. The pattern is the same everywhere: something happens in one system, a person notices, and that person updates another system or tells a colleague. The work itself takes minutes. The real burden is remembering to check and keeping it all in mind, the burden described in [the attention spent remembering what systems should remember](/moments/the-attention-spent-remembering-what-systems-should-remember/).

An illustrative example, not a real case: an online supplier of school uniforms in Vereeniging. Payments come through an online gateway. Orders are tracked in a spreadsheet. Invoices are in an accounting package. The bookkeeper is the link. In January, when school orders peak, she spends most of her mornings relaying payment information instead of doing the bookkeeping she was hired for. The role of human connector is explored in [the engineer who became the link between two systems](/moments/the-engineer-who-became-the-link-between-two-systems/).

## The human tax: time and cognitive load

The time cost is easy to see: minutes per transaction, multiplied by volume. The cognitive cost is harder to see but often heavier. The person in the relay carries an open list of things to check, all day. Leave is complicated, because nobody else knows the routine. Errors happen when attention slips, and those errors reach customers.

## How systems can talk

Modern business tools increasingly offer ways to notify each other when something happens. Microsoft's [overview of cloud flows in Power Automate](https://learn.microsoft.com/en-us/power-automate/overview-cloud) describes automated flows triggered by an event, such as the arrival of an email, as well as scheduled flows and flows started with a button, with connectors that let different services exchange information. Payment providers offer similar mechanisms. Stripe's documentation on [receiving events at a webhook endpoint](https://docs.stripe.com/webhooks) explains that the provider pushes data to a business's system when events happen, such as a bank confirming a payment, so that the integration can react automatically. It also notes that the provider retries delivery for a period if the receiving system does not respond, and that events may occasionally arrive more than once, so the receiving side must handle duplicates.

The important design choice is what happens when the automatic route fails. A payment with a missing reference, an order for a product that is out of stock or a refund that crosses a payment cannot simply be ignored. A good flow handles the routine case without help and sends the unusual case to a person with enough detail to act on it. That keeps people in charge of judgement while removing them from routine message-carrying.

Many accounting packages and online stores used by small businesses have built-in integrations that do the same thing without technical setup. The principle is consistent: the system where something happens tells the systems that need to know, without waiting to be asked.

## What changes when systems talk

- **Payments update invoices.** A confirmed payment marks the invoice as paid in the accounting system automatically.
- **Orders release themselves.** The warehouse receives a notification when payment is confirmed, with the order details.
- **Exceptions surface.** Payments that cannot be matched go to a short exceptions list for a person to review.
- **Nothing waits for one person.** The flow runs whether or not the bookkeeper is at her desk.

The result can feel like what is described in [the joy of a process that finishes itself](/moments/the-joy-of-a-process-that-finishes-itself/), but the particular relief here is not having to be the messenger.

## Practical next actions

1. **Map your relays.** List every task where someone checks one system and updates another or tells a colleague.
2. **Check built-in integrations.** For your most frequent relay, see whether the tools you already use offer a direct integration.
3. **Automate one flow.** Start with a single, high-volume relay, such as payments to invoices, and run it alongside the manual process for a few weeks.
4. **Design an exceptions list.** Send anything the automation cannot handle to a short list that a named person reviews daily.
5. **Monitor the automation.** Check regularly that flows are running, so failures do not go unnoticed, a concern raised in [the morning check that overnight jobs ran](/moments/the-morning-check-that-overnight-jobs-ran/).

## The business outcome

Automated hand-offs speed up order fulfilment, reduce errors in matching payments and free skilled staff for more valuable work. The business becomes less dependent on one person's routine, which reduces risk when people are ill, on leave or leave the business. Customers notice the difference in faster dispatch and fewer queries.

## The human dividend

The dividend is time and attention. The bookkeeper's mornings go back to bookkeeping. She no longer carries an all-day list of things to check, and she can take leave without worrying that orders will stall. The relief is not only in minutes saved but in the mental space freed when a responsibility that never belonged to her is finally carried by the systems.

## The trade-offs

- **Automations can fail quietly.** If nobody monitors them, missed events can go unnoticed for days.
- **Setup takes skill.** Some integrations need technical help, and poor setup can create duplicate or missing records.
- **Costs add up.** Integration tools and premium connectors can carry subscription fees.
- **People lose visibility.** When the relay disappears, staff may know less about what is happening unless exceptions and summaries are shared.

## Why it matters

People should not have to act as cables between systems. When tools tell each other what has happened, the person who used to carry those messages gets back both time and attention, and the business stops depending on one person remembering to check.
