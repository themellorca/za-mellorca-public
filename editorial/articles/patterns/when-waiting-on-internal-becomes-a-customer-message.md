---
hub: patterns
record_id: PAT-143
slug: when-waiting-on-internal-becomes-a-customer-message
title: When “We’re Waiting on Internal” Becomes a Customer Message
description: Service staff keep telling customers they are waiting on another team. Why that sentence is a sign of an internal queue nobody can see, and how to make it visible and owned.
lead: Service staff keep telling customers they are waiting on another team. Why that sentence is a sign of an internal queue nobody can see, and how to make it visible and owned.
category: Client Onboarding & Service Delivery
published_date: 2026-12-19
updated_date: 2026-12-19
eyebrow: Client Onboarding & Service Delivery
pattern_family: Client Onboarding & Service Delivery
observable_condition: Customer-facing staff regularly tell customers that their request is waiting on another internal team, and cannot say when it will move.
primary_identification: Invisible internal dependencies: work that depends on another team leaves the customer queue but enters no visible internal queue with an owner or response time.
commercial_value_dimensions: Customer experience, retention, service team capacity and response time
sources:
  - Configure service-level agreements in Dynamics 365 Customer Service | https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/define-service-level-agreements
  - How to - Top scenarios with approval flows - Power Automate | https://learn.microsoft.com/en-us/power-automate/approvals-howto
related:
  - When client onboarding starts with a chain of emails | /patterns/when-client-onboarding-starts-with-a-chain-of-emails/
  - When client onboarding becomes a growth constraint | /patterns/when-client-onboarding-becomes-a-growth-constraint/
  - Why does winning a customer create an internal scramble? | /patterns/why-does-winning-a-customer-create-an-internal-scramble/
summary: Service staff keep telling customers they are waiting on another team. Why that sentence is a sign of an internal queue nobody can see, and how to make it visible and owned.
layout: plain
---
## Observable condition

A customer of a Pietermaritzburg insurance broker asks for an amendment to a commercial vehicle policy. The service consultant logs it and replies within the hour. Two days later the customer asks for an update. The consultant writes: "We are waiting on internal for this." A week later the customer asks again and receives the same message with a different wording: "This is with our underwriting team."

The consultant is not hiding anything. They genuinely do not know when underwriting will respond. The request left their hands when they emailed the underwriting desk, and since then it has been invisible to them, to their manager and to the customer.

When "waiting on internal" becomes a routine phrase in customer messages, it is no longer an occasional delay. It is a description of how the business works.

## Realisation

The realisation is that the customer does not distinguish between teams. To them, the business is one organisation, and "internal" is the business. Telling a customer you are waiting on internal is, from their side, telling them you are waiting on yourselves.

It also reveals something about the internal design. Customer-facing teams usually have service standards, a queue and a manager who watches it. The teams they depend on often do not, at least not for requests from colleagues. A request that moves from the customer queue to an internal team can enter a space with no queue, no owner and no clock.

**Realisation prompt:** how often in the last month did your customer-facing staff tell a customer they were waiting on another team, and could anyone say how long those internal waits lasted?

## Identification

This is a pattern of invisible internal dependencies. The visible symptom is a customer message that blames an unnamed internal team. The common assumption is that the other team is slow or under-resourced. The structural cause is that internal requests between teams are handled by email or chat, without a shared queue, a response standard or anyone who sees the total time the customer is waiting.

It overlaps with the Impact note on [customers waiting for internal approvals](/impact/customers-waiting-internal-approvals-simple-answers-slow-service-revenue-cost/). The difference here is that the observable signal is the message itself, which most businesses can count in their own email or ticket history.

## Diagnosis

- **Internal requests travel by email.** The service consultant emails a colleague, and the request sits in an inbox where nobody else can see it.
- **The customer clock stops counting.** Many service teams pause their own targets while a request is with another team, so the waiting disappears from their reports.
- **No internal response standard.** The supporting team has no agreed time for answering colleagues, so internal requests compete with its own priorities.
- **No reassignment path.** When the person who received the request is away, the request waits until they return.
- **The answer does not come back automatically.** When the internal team responds, the customer-facing consultant often has to notice the reply and then relay it.

The second point deserves attention. Service platforms often let teams pause service timers while a case is on hold. [Microsoft's documentation on configuring service-level agreements](https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/define-service-level-agreements) describes how statuses considered "on hold" can pause and resume an SLA. That is useful when the business is genuinely waiting on the customer. If the same pause is used while the business waits on itself, internal delay vanishes from the measures managers look at.

## Commercial impact

The commercial value at stake is customer experience, retention and service capacity.

Customers who hear "waiting on internal" more than once start to doubt the business's competence and to compare it with competitors. In businesses with renewals or recurring contracts, those doubts surface at renewal time.

Service capacity is consumed. Each follow-up from a customer triggers a follow-up from the consultant to the internal team, and then another message back to the customer. None of that work moves the request forward.

The supporting team suffers too. Requests from colleagues arrive in several forms, without priority or context, and interrupt their own work. Without a queue they cannot plan for them.

## Common misidentification

The most common reaction is to coach service staff to phrase the message better. Better wording may soften one conversation, but it does not tell the customer when the request will move.

Another reaction is to escalate to the head of the slow team. Escalation clears the backlog for a week and then the pattern returns, because nothing about how requests arrive has changed.

A third is to give service staff direct access to make the change themselves. Sometimes that is right. Often the dependency exists for a good reason, such as underwriting or credit control, and the answer is to manage it, not remove it.

## Possibility

The possibility is that internal dependencies are treated like customer requests. Requests from service to supporting teams go into a visible queue with an owner, a response standard and a link back to the customer case. The service consultant can see where the request is and when it is due, and can give the customer a real date. Managers can see internal waiting time alongside customer response time.

Tools can help once the design is clear. [Microsoft's guidance on common approval scenarios](https://learn.microsoft.com/en-us/power-automate/approvals-howto) covers reassigning a pending request to someone else and sending a notification as soon as a request is answered, two simple features that address the "away from desk" and "reply not relayed" problems in the diagnosis above. The Insight on [why internal requests vanish](/insights/why-internal-requests-vanish-and-how-to-keep-them-visible/) sets out how to keep them visible without a heavy system.

## Intervention

Start by counting. Search sent messages or case notes for phrases such as "waiting on internal", "with our team" or "with finance" over the last month. Group them by the internal team involved. The result shows which dependency to address first.

For that dependency, agree an internal response standard and a single route for requests. Make sure the service case shows that it is waiting on another team, not on the customer, and keep the customer-facing clock running while it waits.

## Practical next actions

1. **Count the phrase.** Search last month's customer messages for "waiting on internal" and similar wording, grouped by team.
2. **Pick the biggest dependency.** Choose the internal team that appears most often and agree a response standard with its manager.
3. **Create one route for requests.** Replace individual emails with a shared queue or list that the supporting team watches.
4. **Keep the customer clock running.** Separate "waiting on customer" from "waiting on another team" in your service statuses and reports.
5. **Add reassignment and notification.** Make sure requests can be reassigned when someone is away, and that answers flow back to the consultant automatically.
6. **Report internal waiting time.** Show managers how long customer cases spend waiting on each internal team.

## Diagnostic questions

- How many customer messages last month said you were waiting on another team?
- Do your service reports count the time a case spends waiting on internal teams?
- Which internal team receives the most requests from customer-facing staff, and how do those requests arrive?
- Does that team have a response standard for colleagues?
- Can a service consultant see, without asking, when an internal request will be answered?

The Pattern on [why better internal visibility improves external service](/patterns/why-better-internal-visibility-improves-external-service/) explores the wider link between what staff can see and what customers experience.

## Article summary

When "we're waiting on internal" becomes a routine customer message, the business is showing customers a queue it cannot see itself. Giving internal requests a visible route, an owner and a response standard, and keeping the customer clock running while they wait, turns a vague apology into a real date and protects the relationship. If this condition is familiar in your business, [explore our solutions](/solutions/) or [start a conversation](/contact/) so we can examine where your customer requests wait internally and how Mellorca may be able to help.
