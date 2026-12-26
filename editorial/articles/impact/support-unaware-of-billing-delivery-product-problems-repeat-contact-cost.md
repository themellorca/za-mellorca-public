---
hub: impact
record_id: CPS-342
slug: support-unaware-of-billing-delivery-product-problems-repeat-contact-cost
title: Support Finds Out Last: The Cost of Hidden Billing, Delivery and Product Problems
description: When finance, dispatch or product teams do not share known problems, the support desk learns about them from customers, handling each contact as a new investigation and giving inconsistent answers.
lead: When finance, dispatch or product teams do not share known problems, the support desk learns about them from customers, handling each contact as a new investigation and giving inconsistent answers.
category: Customer Service
published_date: 2026-12-25
updated_date: 2026-12-25
eyebrow: Customer Service
commercial_domain: Customer Service
primary_pain: Support staff learn about billing errors, delivery delays and product faults from customers because the departments that know about them do not share the information
primary_cost_mechanism: Duplicate investigation time across many contacts about one issue, repeat contacts after inconsistent answers, collection and credit problems from conflicting advice, account loss and management time spent on escalations
sources:
  - Working with problem and incident tickets | https://support.zendesk.com/hc/en-us/articles/4408835103898-Working-with-problem-and-incident-tickets
  - Manage Customers Using Dynamics 365 Sales - Business Central | https://learn.microsoft.com/en-us/dynamics365/business-central/marketing-integrate-dynamicscrm
  - What is Statuspage? - Statuspage - Atlassian Support | https://support.atlassian.com/statuspage/docs/what-is-statuspage/
related:
  - When Service Can't See the Customer's History: The Cost of Inconsistent Support | /impact/service-teams-cannot-see-customer-full-history-inconsistent-support-cost/
  - Support Desks Acting as Switchboards: The Cost of Manual Ticket Triage | /impact/support-staff-manually-routing-tickets-other-departments-triage-labour-delay-cost/
  - Service That Depends on Who Answers: The Financial Cost of Inconsistent Support | /impact/support-quality-depends-on-which-employee-answers-inconsistent-service-cost/
summary: When finance, dispatch or product teams do not share known problems, the support desk learns about them from customers, handling each contact as a new investigation and giving inconsistent answers.
layout: plain
---
## The customer knew before the support desk did

On a Tuesday morning a Durban packaging distributor's billing run sends 140 customers an invoice with last month's fuel surcharge applied twice. Finance spots the error by eleven o'clock and starts preparing credit notes. Nobody tells the four people on the support line. By lunchtime they have taken more than thirty calls and emails about the same invoice. Each one is handled as if it were the first. Some customers are told the invoice is correct, others are promised a call-back from finance that finance knows nothing about. The same week a supplier delay holds back one product line in the warehouse, and the support team learns about it from customers asking where their orders are.

## What the pain looks like day to day

Support teams sit where every other department's problems surface. A billing error, a late truck, a faulty batch, a website outage or a price change all show up first as customer contacts. When the department that knows about a problem does not tell the people answering the phone, support works blind. The symptoms are easy to recognise:

- Several agents investigating the same issue at the same time, each starting from scratch.
- Customers given different answers about the same problem on the same day.
- Agents phoning the warehouse or finance to ask whether "something is going on", interrupting those teams as well.
- Call-backs promised on behalf of another department that was never told about the promise.
- Support learning that an issue has been fixed only when customers stop calling about it.

## Why businesses put up with it

Each department has its own system and its own sense of urgency. Finance works in the accounting package, dispatch works in a courier portal or warehouse system, and product problems are discussed in a WhatsApp group that support is not part of. Nobody's job description says "tell support". The cost is also hidden from managers: the extra contacts are absorbed as general busyness and never appear as a line item. In businesses that grew from a small team sharing one room, the habit of calling across the office simply stopped working as the company spread over more people, sites and systems, and nothing replaced it.

## One problem, many contacts

The core mechanism is multiplication. A single fault upstream produces dozens of customer contacts, and without a shared view each contact becomes a separate investigation. Service software is designed around this pattern. Zendesk's guide to [working with problem and incident tickets](https://support.zendesk.com/hc/en-us/articles/4408835103898-Working-with-problem-and-incident-tickets) describes linking many customer reports of one issue to a single problem ticket, so that solving the problem ticket automatically solves the linked tickets and the closing comment is copied to them. The tool matters less than the principle: a known issue should be recorded once, with one owner and one current answer, and every related contact should be attached to it.

Visibility of billing and delivery status matters just as much. Microsoft's documentation on [using Dynamics 365 Sales with Business Central](https://learn.microsoft.com/en-us/dynamics365/business-central/marketing-integrate-dynamicscrm) describes how shipping, invoicing and payment information can flow from the finance and operations system to the customer-facing one: shipped orders are marked as fulfilled, posted invoices arrive with a billed status that changes to paid, and balance figures can be refreshed. Other combinations of accounting, order and helpdesk software offer similar connections, so it is worth checking what yours can already do. Where nothing is connected, an agent must either ask someone else or guess.

## How the pain becomes money

The figures below are illustrative and rest on stated assumptions. They are not benchmarks; replace them with your own numbers.

### Duplicate investigation time

Assume a business has three upstream incidents a month, such as a billing error, a delivery delay and a product fault, each producing 40 customer contacts. If an agent who cannot see the known issue spends 12 minutes per contact investigating, against 4 minutes when the agreed answer is visible, the difference is 8 minutes across 120 contacts, or 16 hours a month. At a loaded support cost of R250 an hour that is R4,000 a month, or R48,000 a year, before counting the finance and dispatch staff interrupted with the same question again and again.

### Repeat contacts

Customers who receive a vague answer come back. If a third of affected customers make a second contact, 120 contacts become 160, and the second ones take longer because the customer is now frustrated and wants a firm commitment.

### Credits, collections and lost accounts

Inconsistent answers create their own costs. An agent who tells one customer to ignore an invoice and another to pay it creates a collections problem a month later. A customer who hears about a late delivery from their own client, rather than from their supplier, starts to question the relationship. Losing a single account that contributes R30,000 a month in gross profit outweighs every other figure in this section.

### Management attention

Each incident tends to end with managers reconstructing what was said to whom, issuing apologies and handling escalations that one clear internal message on the first morning would have prevented.

## The commercial trigger point

The problem usually becomes visible after one painful incident: a billing error that sets off a wave of complaints, a stock shortage during a peak period, or a key account escalating to the owner because nobody in support could explain a delay. Other triggers include moving to a new accounting or warehouse system, opening a new support channel such as WhatsApp, or requests for extra support staff that grow faster than the customer base.

## What better looks like

In a business that handles this well, any department that finds a problem affecting customers posts it in one agreed place that support can see. The post gives a plain description, who is affected, what to tell customers and who owns the fix. Support links incoming contacts to that known issue instead of opening fresh investigations, and agents can see order, delivery and invoice status in the system they already work in. For wider problems, affected customers receive a short message before they need to ask. Atlassian's [Statuspage documentation](https://support.atlassian.com/statuspage/docs/what-is-statuspage/) describes this approach for outages and planned maintenance and lists reducing incoming support requests during incidents as one of its purposes. The same thinking applies to a billing correction or a delivery delay sent by email or SMS.

This is a [sales and customer operations](/topics/sales-and-customer-operations/) problem that is usually solved by connecting systems the business already owns rather than buying new ones, which is the work of [systems implementation and integration](/services/systems-implementation-integration/). It is related to [departments keeping separate customer records](/impact/departments-separate-customer-records-financial-impact/) and to [customers waiting while staff search several systems](/impact/customers-waiting-staff-search-several-systems-service-payroll-cost/). Where customers keep phoning to ask where a single order is, see [customers who cannot see where their request stands](/impact/customers-do-not-know-request-status-inbound-follow-up-and-lost-trust-cost/).

## Practical next actions

1. **Review your last three upstream incidents.** For each, note when the responsible department knew, when support found out and how many customer contacts arrived in between.
2. **Create one known-issues channel.** Agree where departments post customer-affecting problems and what each post must include: who is affected, what to tell customers, the owner and the expected fix date.
3. **Link contacts to known issues.** Use your helpdesk's linking or tagging feature so that contacts about one problem are grouped and closed together.
4. **Give support read access to order, delivery and invoice status.** List the questions agents most often have to ask another team, and check whether an existing integration could answer them.
5. **Agree when customers are told first.** Set a simple threshold, such as ten or more affected customers, above which a proactive message goes out.
6. **Measure the change.** Track contacts per incident and repeat contacts before and after the new routine.

## Common questions

### Which department should be responsible for telling support about a problem?

The department that discovers the problem should post it, because it knows first and understands it best. Support should own linking customer contacts to the issue and confirming that customers were told when it was resolved.

### Do we need a new helpdesk system to fix this?

Usually not. Many helpdesk and CRM products already support grouping related tickets, and the main gap is often configuration and habit rather than missing software.

### Should we tell customers about a problem before they notice it?

For problems that affect many customers, a short and honest message tends to reduce incoming contacts and protect trust. For an isolated issue, a direct call or email from the person who manages the account is often the better choice.
