---
hub: patterns
record_id: PAT-424
slug: signs-order-operations-need-event-driven-workflows
title: The Signs That Order Operations Need Event-Driven Workflows
description: Paid orders wait until someone notices them, packers tell dispatch by email and customers phone for updates. The order already records each event; nothing lets one event start the next step.
lead: Paid orders wait until someone notices them, packers tell dispatch by email and customers phone for updates. The order already records each event; nothing lets one event start the next step.
category: Orders, Fulfilment & Logistics
published_date: 2027-01-02
updated_date: 2027-01-02
eyebrow: Orders, Fulfilment & Logistics
pattern_family: Orders, Fulfilment & Logistics
observable_condition: Staff refresh reports and inboxes to see which orders were paid, packed, booked or delivered, then email the next person; orders wait between steps until someone notices.
primary_identification: Manual polling instead of events: systems record order events but do not trigger the next step, so people act as the integration and set the pace of the process.
commercial_value_dimensions: Order lead time, throughput, administrative capacity, customer experience and invoicing speed
sources:
  - https://shopify.dev/docs/apps/build/webhooks | https://shopify.dev/docs/apps/build/webhooks
  - https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/api-reference/v2.0/dynamics-subscriptions | https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/api-reference/v2.0/dynamics-subscriptions
  - https://learn.microsoft.com/en-us/power-automate/triggers-introduction | https://learn.microsoft.com/en-us/power-automate/triggers-introduction
summary: Paid orders wait until someone notices them, packers tell dispatch by email and customers phone for updates. The order already records each event; nothing lets one event start the next step.
layout: plain
---
## Observable condition

A Pretoria supplier of office furniture sells through its own website and a sales team. When an order is paid, someone in the office notices it on the payment report, opens the order and emails the warehouse. When the warehouse packs it, the packer tells the dispatch clerk, who books the delivery. When the delivery is booked, a sales administrator copies the date into an email to the customer. When the furniture is delivered, the driver's paperwork comes back a day later and accounts closes the order.

Every handover is a person noticing that something happened and telling the next person. On busy days the noticing slips. Paid orders sit unopened until the afternoon, packed orders wait for a booking, and customers hear nothing until they phone. The team spends much of its day checking lists and screens to find out what has changed since they last looked.

## Realisation

The realisation is that the order already produces the signals the business needs. Payment received, order packed, delivery booked, goods delivered: each is a definite event recorded somewhere. The business is not short of information. It is short of a way for one event to start the next step without someone watching for it.

When people act as the link between events, the speed of the whole process depends on how often they check. Polling by people is slow, inconsistent and invisible, and it consumes time that could be spent on the orders that genuinely need attention.

**Realisation prompt:** how many times a day does someone on your team look at a list or report purely to find out whether something has changed?

## Identification

This is a pattern of order operations run by manual polling instead of events. The signs are recognisable: staff refresh screens or reports to see what is new, handovers happen by email or chat, steps wait for the next time someone checks, customers are updated late or not at all, and work piles up after meetings or lunch when nobody was watching. The common assumption is that the team needs to be more diligent. The structural cause is that the systems that record events are not connected to the steps that should follow them.

The live pattern on [customer enquiries that should become automated events](/patterns/signs-customer-enquiries-should-become-automated-events/) covers the customer-facing side. This article looks at the internal chain of order steps, from payment to delivery to closure.

## Diagnosis

- **Events are recorded but not published.** The payment system, web store and courier portal know when something happens, but nothing tells the next system or person.
- **People act as the integration.** Staff watch one screen and type or email into another, so each handover depends on who is on duty.
- **Checks run on a human schedule.** Orders move when someone looks, not when they are ready, so delays bunch around busy periods.
- **No single status.** Because events are passed along informally, nobody can see at a glance where every order is.
- **Exceptions hide among routine.** The few orders that need judgement wait in the same inboxes as the many that only need to move on.

Modern business platforms are built to publish events. [Shopify's developer documentation on webhooks](https://shopify.dev/docs/apps/build/webhooks) describes apps subscribing to topics such as order creation and receiving near-real-time notifications when they occur, instead of repeatedly polling, and lists uses such as syncing order data to accounting software and notifying shipping partners. It also advises running reconciliation jobs to catch missed deliveries, a sensible design rule for any event-driven process. Microsoft's guidance on [working with webhooks in Business Central](https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/api-reference/v2.0/dynamics-subscriptions) explains how subscribers are notified when entities such as sales orders, sales invoices, customers and items are created, updated or deleted, and notes that these notifications are used to trigger Power Automate flows. Microsoft's introduction to [triggers in Power Automate](https://learn.microsoft.com/en-us/power-automate/triggers-introduction) distinguishes automated flows that run after an event from instant and scheduled flows, which is a useful way to decide which order steps should start themselves.

## Commercial impact

The commercial value at stake is throughput, service quality, staff capacity and cash flow.

Every hour an order waits for someone to notice it is an hour added to lead time. For a business that promises delivery within a few days, those hours decide whether the promise is kept.

Manual relaying consumes skilled time. Sales administrators and dispatch clerks spend part of each day checking and forwarding rather than solving problems or serving customers.

Late customer updates generate calls and emails, which interrupt the same people who are relaying the events. And when the final delivery event reaches accounts a day late, invoicing and order closure are delayed with it.

## Common misidentification

One misreading is that the team needs a shared dashboard. A dashboard helps people see status, but people still have to watch it and act. The handover remains manual.

Another is that event-driven work requires a large integration project. Many platforms the business already uses publish events and support simple automated flows. The first connections are often small.

A third is to automate every step at once. Events that trigger the wrong action, or fire twice, create new confusion. Each automated handover needs a clear rule, a fallback check and someone who owns the exceptions.

## Possibility

In an event-driven state, a paid order creates a picking task in the warehouse automatically. When the order is packed, the courier booking is requested and the customer receives a dispatch message. When delivery is confirmed, the order moves to invoicing or closure. Staff no longer refresh lists; they work from a queue of exceptions: payment failures, stock shortfalls, address problems and delivery failures. A daily reconciliation compares orders across systems and flags any that did not move as expected.

## Intervention

Begin by mapping the order's events and handovers on one page: what happens, which system records it, who currently passes it on and what should happen next. Choose one handover that is frequent, simple and painful, often payment to picking or packing to customer notification, and automate it with a clear rule and a daily check for anything missed. The [integration and disconnected systems](/topics/integration-and-disconnected-systems/) topic page explains why these gaps form, our [business automation service](/services/business-automation/) helps businesses design and build event-driven handovers, and the insight on [APIs, webhooks and integrations for business leaders](/insights/apis-webhooks-and-integrations-what-business-leaders-actually-need-to-know/) explains the concepts in plain language.

## Practical next actions

1. **Map the events.** List each event in the order's life, the system that records it and the person who currently relays it.
2. **Count the polling.** Ask staff how often they check screens, reports or inboxes just to see what has changed.
3. **Pick one handover.** Choose a frequent, rule-based step, such as payment to picking, and automate it first.
4. **Design the exceptions.** Decide what happens when an event fails or arrives incomplete, and who is told.
5. **Add a daily reconciliation.** Compare orders across systems each day to catch anything an event missed.
6. **Measure lead time.** Track the time from payment to dispatch before and after each automated handover.

## Common questions

### Is an event-driven workflow the same as a fully automated one?

No. Events start the next step automatically, but people still handle exceptions and decisions. The aim is to remove watching and relaying, not judgement.

### What if our systems do not support webhooks?

Many systems offer other ways to signal change, such as scheduled exports or connector triggers. A frequent scheduled check by software is still faster and more reliable than a person checking by hand.

### How do we stop an automated step from firing twice or at the wrong time?

Give each automated step a clear condition, record when it has run for each order and add a daily reconciliation. Platform documentation commonly recommends this kind of check because event deliveries can occasionally be missed or arrive out of order.

## Diagnostic questions

- Do order steps start when the previous step finishes, or when someone notices?
- How many handovers in your order process happen by email or chat?
- Can anyone see the status of every open order without asking around?
- Do customers receive updates at the moment something changes, or later?
- Which order events do your systems already record but nobody uses automatically?

## Article summary

When every order step waits for someone to notice that the previous step happened, lead times stretch, skilled staff spend their day relaying and customers hear late. Your systems already record the events that matter; connecting them to the next step, with clear exception handling and a daily reconciliation, lets orders move on their own while people focus on what needs judgement. If this condition is familiar in your business, [explore our solutions](/solutions/) or [start a conversation](/contact/) so we can examine where the constraint sits and how Mellorca may be able to help.
