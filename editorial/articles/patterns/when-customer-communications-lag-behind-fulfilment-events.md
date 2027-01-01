---
hub: patterns
record_id: PAT-421
slug: when-customer-communications-lag-behind-fulfilment-events
title: When Customer Communications Lag Behind Fulfilment Events
description: The parcel leaves at nine, the dispatch email goes out at six, and the failed-delivery note reaches the customer before it reaches you. Messages run on a schedule while fulfilment runs on events.
lead: The parcel leaves at nine, the dispatch email goes out at six, and the failed-delivery note reaches the customer before it reaches you. Messages run on a schedule while fulfilment runs on events.
category: Orders, Fulfilment & Logistics
published_date: 2027-01-01
updated_date: 2027-01-01
eyebrow: Orders, Fulfilment & Logistics
pattern_family: Orders, Fulfilment & Logistics
observable_condition: Dispatch messages go out hours after dispatch when someone runs a batch; failed delivery and delay events stay on the courier site and customers learn of them first.
primary_identification: Communication on a schedule, operations on events: fulfilment and carrier events are not passed to the messaging process as they happen, so a manual export bridges the gap.
commercial_value_dimensions: Customer experience, support capacity, delivery success rate, staff time and repeat purchase
sources:
  - https://help.shopify.com/en/manual/fulfillment/setup/notifications/customer-notifications | https://help.shopify.com/en/manual/fulfillment/setup/notifications/customer-notifications
  - Synchronize and fulfill sales orders - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/shopify/synchronize-orders
  - About webhooks | https://shopify.dev/docs/apps/build/webhooks
related:
  - The Pattern Behind Repeated Delivery Status Enquiries | /patterns/the-pattern-behind-repeated-delivery-status-enquiries/
  - When customers know their order is late before your team does | /patterns/when-customers-know-their-order-is-late-before-your-team-does/
  - When Order Exceptions Are Managed in Email | /patterns/when-order-exceptions-are-managed-in-email/
summary: The parcel leaves at nine, the dispatch email goes out at six, and the failed-delivery note reaches the customer before it reaches you. Messages run on a schedule while fulfilment runs on events.
layout: plain
---
## Observable condition

A Johannesburg online health and beauty retailer sends three messages to every customer: an order confirmation, a dispatch email and, sometimes, a delivery note. The dispatch email is sent by a staff member who exports the day's shipped orders from the warehouse spreadsheet in the late afternoon and triggers the messages in bulk. If the export is missed, customers hear nothing until the next day.

So a parcel can leave the warehouse at nine in the morning and the customer learns about it at six in the evening, or the following morning, by which time it may already be at the local depot. Delays are worse: when the courier reports a failed delivery attempt or a parcel held at a branch, that event appears only on the courier's website. The customer often finds the failed attempt note at the gate before the retailer knows anything happened.

## Realisation

The realisation is that the messages customers receive are not tied to the events they describe. Fulfilment happens in one rhythm, and communication happens in another, set by when someone runs an export or remembers to send an update. The longer the gap, the more often customers know something before the business tells them.

Customer messages are only as timely as the event they depend on. If the system that sends them does not hear about dispatch, delay or delivery when it happens, no amount of message design will make them feel prompt.

**Realisation prompt:** how long after a parcel leaves your warehouse does the customer receive the message saying it has shipped?

## Identification

This is a pattern of communication that runs on a schedule while operations run on events. The visible symptoms are dispatch emails that arrive hours after dispatch, customers learning about failed deliveries before the business, inconsistent messages when the batch is missed, and support queries that a timely message would have prevented. The common assumption is that the message templates need improving. The structural cause is that fulfilment events are not passed to the messaging process as they happen, so a person bridges the gap with exports and batch sends.

It is related to the condition of [customer communication that depends on manual reminders](/patterns/when-customer-communication-depends-on-manual-reminders/). What makes this version distinct is the source of the delay: the information exists in the warehouse and at the courier, but it reaches the customer through a manual, scheduled step rather than when the event occurs.

## Diagnosis

- **Fulfilment status lives outside the platform that messages customers.** Dispatch is recorded in a warehouse spreadsheet or separate system, so the store does not know an order has shipped until someone updates it.
- **Updates are batched.** Shipped orders are marked once or twice a day, so every message waits for the next batch.
- **Carrier events do not flow back.** Out-for-delivery, failed attempt and delivered events stay on the courier's site.
- **Tracking details are missing from messages.** When tracking numbers are not attached at dispatch, the dispatch email cannot tell the customer how to follow the parcel.
- **Exceptions have no message at all.** Delays, holds and partial shipments are communicated only if someone writes a personal email.

Commerce platforms are designed to send messages when events occur, provided they receive the events. [Shopify's help documentation on customer notifications](https://help.shopify.com/en/manual/fulfillment/setup/notifications/customer-notifications) describes a shipping confirmation sent when an order is fulfilled, a shipping update when tracking is added or changed on a fulfilled order, and out-for-delivery and delivered notifications triggered when the carrier or fulfilment app sends a matching tracking event, noting that tracking event sources, accuracy and timing vary by carrier. Where the warehouse runs on a separate business system, the connection matters. [Microsoft's guidance on synchronising and fulfilling Shopify orders in Business Central](https://learn.microsoft.com/en-us/dynamics365/business-central/shopify/synchronize-orders) explains that when a posted sales shipment carries a shipping agent and package tracking number, that information is sent to Shopify and included in the shipping confirmation to the customer, and a tracking URL is added if one is set up for the shipping agent. For custom integrations, [Shopify's developer documentation on webhooks](https://shopify.dev/docs/apps/build/webhooks) describes event notifications that an app subscribes to and receives in near real time, as an alternative to repeatedly polling for changes.

## Commercial impact

The commercial value at stake is customer experience, support capacity, delivery success and repeat purchase.

Late messages create avoidable support queries. A customer who has not heard about dispatch by evening often emails or messages to ask, and each of those enquiries costs staff time.

Missed delivery events cost money. When customers do not know a parcel is out for delivery, they are less likely to be home, and failed attempts lead to redelivery, branch collection or returns.

Inconsistent communication damages trust. If some customers get prompt updates and others get nothing because a batch was missed, the business appears unreliable even when fulfilment itself is fine.

Staff time goes into bridging systems. The person who runs the daily export and bulk send is doing work that the systems could do as events happen.

## Common misidentification

The usual response is to redesign the emails. Better wording and branding do not help if the message arrives after the customer already knows.

Another is to add more messages. More scheduled messages can increase noise without making any of them more timely.

A third is to blame the courier's tracking. Courier data can be imperfect, but the larger delay is often the internal step between dispatch and the first message.

## Possibility

In a better state, the moment an order is dispatched, the shipment record, with carrier and tracking number, updates the commerce platform and the dispatch message goes out. Carrier events such as out for delivery, failed attempt and delivered flow back and trigger their own messages. Delays and holds trigger a clear, honest update rather than silence. Staff handle only the exceptions that need a personal response. The pattern on [proactive communication removing entire support workloads](/patterns/why-proactive-communication-can-remove-entire-support-workloads/) describes the capacity this can free.

## Intervention

Begin by measuring the gap between each fulfilment event and the message about it. Then trace where the event is recorded first and what has to happen for the messaging system to hear about it. Closing that path, usually by connecting the warehouse or accounting system to the commerce platform, is the main work. The [sales and customer operations](/topics/sales-and-customer-operations/) topic page collects related patterns, and our [systems implementation and integration service](/services/systems-implementation-integration/) helps businesses connect fulfilment systems to customer messaging so updates follow events.

## Practical next actions

1. **Measure the lag.** For a sample of orders, compare the dispatch time with the time the dispatch message was sent.
2. **Map the event path.** Identify where dispatch, tracking and delivery events are first recorded, and every manual step before a message goes out.
3. **Attach tracking at dispatch.** Make sure each shipment has a carrier and tracking number before it is marked as shipped.
4. **Connect the systems.** Use your platform's connector or event notifications so shipments update the store as they are posted.
5. **Turn on carrier-driven messages.** Enable out-for-delivery and delivered messages where your carriers support them.
6. **Write exception messages.** Prepare clear templates for delays, holds and partial shipments, and decide what triggers each.

## Common questions

### Our courier is not supported for automatic tracking events. What can we do?

You can still send the dispatch message at the moment of dispatch with a tracking link to the courier's site. That removes the largest delay even if later events remain manual.

### Will more messages annoy customers?

Customers generally welcome messages that tell them something useful at the right time, such as dispatch and out for delivery. Avoid sending updates that carry no new information.

### Do we need a developer to connect our systems?

Not always. Many business systems have standard connectors to commerce platforms that pass shipments and tracking across. Custom work is usually needed only for unusual systems or carriers.

## Diagnostic questions

- How long, on average, between dispatch and the customer's dispatch message?
- Does anyone run a manual export or batch send to notify customers?
- Do customers ever learn about a failed delivery before you do?
- Do your dispatch messages always include a tracking link?
- What message, if any, does a customer receive when an order is delayed?

## Article summary

When customer messages wait for a daily export instead of following fulfilment events, customers hear late, miss deliveries and contact support for information the business already had. Attaching tracking at dispatch, connecting the warehouse to the commerce platform and letting carrier events trigger messages keeps communication in step with what is actually happening. If this condition is familiar in your business, [explore our solutions](/solutions/) or [start a conversation](/contact/) so we can examine how fulfilment events reach your customers and how Mellorca may be able to help.
