---
hub: discovery
record_id: DISC-184
slug: one-outage-creates-hundreds-of-separate-support-tickets
title: One outage, hundreds of tickets: handling a shared incident in the help desk
description: When a shared fault hits many customers, a one-ticket-per-contact help desk answers each separately. How to declare an incident, link tickets and tell customers once.
lead: When a shared fault hits many customers, a one-ticket-per-contact help desk answers each separately. How to declare an incident, link tickets and tell customers once.
category: Customer Service & Support Operations
published_date: 2026-12-23
updated_date: 2026-12-23
eyebrow: Customer Service & Support Operations
problem_domain: Customer Service & Support Operations
problem_owner: Support team lead or customer service manager
budget_owner: COO or operations director
sources:
  - Working with problem and incident tickets | https://support.zendesk.com/hc/en-us/articles/4408835103898-Working-with-problem-and-incident-tickets
  - Create an incident - Statuspage - Atlassian Support | https://support.atlassian.com/statuspage/docs/create-an-incident/
related:
  - Customer sentiment is detected but never changes how tickets are routed | /discovery/customer-sentiment-is-detected-but-never-changes-routing/
  - When support cases bounce between regional teams and nobody owns them | /discovery/support-cases-bounce-between-regional-teams-with-no-clear-owner/
  - Support cannot tell which product changes are creating new tickets | /discovery/support-cannot-tell-which-product-changes-create-new-ticket-demand/
summary: When a shared fault hits many customers, a one-ticket-per-contact help desk answers each separately. How to declare an incident, link tickets and tell customers once.
layout: plain
---
A payments provider in Johannesburg serves several thousand small merchants. On a Friday afternoon its card terminal network starts declining transactions in one region because of a fault at a connectivity partner. Within an hour the help desk has more than three hundred new tickets, arriving by email, phone and WhatsApp. Each is opened, read and answered separately. Agents type slightly different explanations, some promise a fix "within the hour", others say they are investigating. When the fault is fixed at nine that evening, someone has to work through every ticket to tell each merchant. Many are not told until Monday. Several merchants who lost a Friday night's trade move to a competitor the following month.

There was one incident. The help desk treated it as three hundred separate problems.

## The problem in plain language

When a shared service fails, such as an outage, a system error, a delivery partner problem or a billing run that goes wrong, many customers are affected at once and many of them contact support. A help desk built around one ticket per customer contact has no natural way to recognise that these tickets are the same event. Each gets its own agent, its own investigation, its own reply and its own closure. The result is duplicated effort, inconsistent messages and slow, uneven communication when the incident ends.

The symptoms are a sudden flood of near-identical tickets, agents asking each other in chat what to tell customers, contradictory answers to different customers, and a long tail of tickets left open after the fault was fixed.

## What support and operations leaders are actually trying to solve

Support managers describe this as "every outage buries us" or "we spend the day after an incident closing tickets". They want to recognise a shared incident quickly, group all related tickets under it, send one consistent message to affected customers, and close everything together when the fault is resolved.

## How help desks group tickets under one incident

Help desk vendors have long supported this. Zendesk's article on [working with problem and incident tickets](https://support.zendesk.com/hc/en-us/articles/4408835103898-Working-with-problem-and-incident-tickets) describes creating one problem ticket for the underlying issue and changing every ticket reporting the same issue to the incident type, linked to that problem. When the problem ticket is solved, all linked incident tickets are automatically set to solved and receive a comment, and the article advises against solving incident tickets directly. It also notes limits worth knowing: reopening a solved problem ticket does not reopen its incidents, and customers on the messaging channel are not notified through that channel when incidents are solved this way.

The second part of the answer is to reduce the number of tickets in the first place by telling customers before they ask. Atlassian's guide to [creating an incident on a status page](https://support.atlassian.com/statuspage/docs/create-an-incident/) describes posting an incident when services are down or unavailable, choosing which components are affected, moving through statuses from investigating and identified to monitoring and resolved, and choosing whether to notify subscribers. A merchant who receives a status notification has less reason to phone.

## Why this becomes urgent

Customer churn is what makes this a leadership issue. After a badly handled outage, the customers who leave are often not the ones who experienced the longest disruption, but the ones who felt ignored or misinformed. Other triggers include growth in the customer base, which turns a manageable fifty tickets into an unmanageable five hundred for the same fault, dependence on outside partners whose failures the business cannot prevent, and load-shedding or network disruptions that cause regional incidents several times a year.

## The economic consequence

The labour cost is the most obvious: hundreds of tickets each read, answered and closed by hand, often with overtime. The less visible cost is in customer trust. Inconsistent answers make the business look disorganised, and slow notification of the fix extends the customer's disruption beyond the actual outage. Backlogs created by the incident delay every other customer's request for days. And because each ticket is closed separately, reporting cannot show how many customers one incident affected or what it cost, so the case for investing in prevention or better partners is never made. Separating these incident floods from ordinary demand is covered in [how to tell a demand spike from a growing backlog](/discovery/support-managers-cannot-tell-a-demand-spike-from-a-growing-backlog/).

## The root cause

The root cause is that the help desk has no incident mode. There is no agreed trigger for declaring a shared incident, no person responsible for declaring it, no prepared way to group tickets, and no prepared customer messages. Each agent sees only their own ticket, so the pattern becomes visible only when someone notices the queue growing. Even then, grouping tickets is a manual job nobody has practised. Communication responsibilities are also unclear: support, operations and management may each assume someone else is telling customers what is happening, a gap discussed in [who tells customers what during an outage](/discovery/who-tells-customers-what-during-an-outage/).

## A practical intervention

Define when to declare an incident. Agree a simple trigger, such as five or more tickets describing the same symptom within thirty minutes, and name who can declare an incident on each shift: usually the support team lead on duty.

Create a master record immediately. When an incident is declared, open one problem ticket or parent case that describes the symptom, affected customers or regions, and the current status. Link new and existing tickets to it as they arrive, using a view or rule that finds matching tickets.

Prepare messages in advance. Write short templates for each stage: acknowledged, cause identified, fix in progress, resolved. Agents send the current one rather than composing their own, so every customer hears the same thing.

Tell customers before they ask. Post the incident on a status page or send a proactive message to affected customers as soon as it is confirmed, and update it at each stage. Every customer who reads it is one fewer ticket.

Close together and check the edges. When the fault is fixed, solve the master record so linked tickets close with the resolution message, and check how customers on each channel are notified, since some channels may need a separate message. Afterwards, record the number of linked tickets, the duration and the cost. The wider case for proactive updates is made in [why proactive communication can remove entire support workloads](/patterns/why-proactive-communication-can-remove-entire-support-workloads/).

## Diagnostic questions

- During your last outage, how many tickets were created, and how long did it take to close them all after the fix?
- Who on each shift is allowed to declare a shared incident?
- Do agents have prepared messages for an incident, or do they write their own?
- Can customers find out about an incident without contacting support?
- Can your reports show how many customers a single incident affected?

## What good looks like

Within minutes of a pattern appearing, a team lead declares an incident and opens a master record. New tickets are linked to it as they arrive, and agents send prepared, consistent updates. Customers learn about the incident and its resolution through a status page or proactive message, so far fewer of them contact support. When the fault is fixed, all linked tickets close together with the same message, and the incident's size and cost are recorded for review.

## Where Mellorca fits

Mellorca helps support and operations teams set up incident triggers, master records, ticket linking, message templates and status communication, and keeps them working as part of [managed digital operations](/services/managed-digital-operations/). Related reading is collected under our [sales and customer operations](/topics/sales-and-customer-operations/) topic.

## Practical next actions

1. Review your last two outages and count the tickets, agent hours and time to close after the fix.
2. Agree a written trigger for declaring a shared incident and name who can declare one on each shift.
3. Configure problem-and-incident linking or parent and child cases in your help desk and test it.
4. Write four short message templates for the stages of an incident.
5. Set up a status page or proactive message list for customers affected by outages.
6. Run a short practice incident with the support team and fix what did not work.

## Common questions

### Should we merge all the duplicate tickets into one?

Linking is usually better than merging for incidents, because each customer keeps their own ticket and receives the resolution message. Merging suits one customer who raised the same issue several times.

### Does a status page replace telling customers directly?

It reduces the number of customers who need to ask, but customers who already raised a ticket should still receive the resolution on that ticket or channel.

### Who should declare an incident when it happens after hours?

Whoever leads the support shift on duty, with clear permission to do so. Waiting for a manager to approve the declaration only lets the ticket flood grow.

*Method note: this article uses Zendesk and Atlassian documentation to illustrate ticket linking and status communication during incidents. Other help desks and status tools offer similar features, so check the documentation for the system you use. The scenario is illustrative.*
