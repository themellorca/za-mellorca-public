---
hub: impact
record_id: CPS-346
slug: customers-transferred-between-staff-no-end-to-end-issue-owner-handoff-cost
title: Passed From Desk to Desk: The Cost of Customer Issues Nobody Owns End to End
description: When customer problems cross departments, many businesses transfer the customer instead of owning the issue, so each handoff adds staff time, repetition and delay until the customer escalates or leaves.
lead: When customer problems cross departments, many businesses transfer the customer instead of owning the issue, so each handoff adds staff time, repetition and delay until the customer escalates or leaves.
category: Customer Service
published_date: 2026-12-26
updated_date: 2026-12-26
eyebrow: Customer Service
commercial_domain: Customer Service
primary_pain: Customers with cross-department problems are transferred from person to person because no one takes ownership of resolving the whole issue
primary_cost_mechanism: Staff time lost to re-reading, re-asking and re-checking at each handoff, repeat contacts and escalations, credits offered to close drawn-out disputes and accounts lost after poor experiences
sources:
  - Transfer calls and consult with users | https://learn.microsoft.com/en-us/dynamics365/customer-service/use/voice-channel-transfer-consult
  - Analyzing your Support ticket activity and agent performance | https://support.zendesk.com/hc/en-us/articles/4408835846810-Analyzing-your-Support-ticket-activity-and-agent-performance
related:
  - Support Finds Out Last: The Cost of Hidden Billing, Delivery and Product Problems | /impact/support-unaware-of-billing-delivery-product-problems-repeat-contact-cost/
  - Trapped in the Menu: The Revenue Cost of Service Automation With No Way Out | /impact/customer-service-automation-no-clear-escalation-to-people-trapped-customer-revenue-cost/
  - "Just checking on my order": The labour cost of manual progress updates | /impact/manual-customer-progress-updates-status-message-labour-cost/
summary: When customer problems cross departments, many businesses transfer the customer instead of owning the issue, so each handoff adds staff time, repetition and delay until the customer escalates or leaves.
layout: plain
---
## Five people and one copier invoice

A school bursar in Pretoria phones an office-equipment leasing company about an invoice that charges for copies on a machine that was replaced two months earlier. Reception puts her through to accounts. Accounts says meter readings come from the service department and transfers her. The service desk confirms the swap but says billing is set up by the sales representative who arranged the new contract. The representative is on the road and promises to "look into it". Two days later the bursar phones again and speaks to someone in accounts who has no record of the first call. By the end she has explained the problem five times to five people, and nobody has fixed it.

## The pain: issues that cross desks but belong to nobody

Many customer problems do not fit neatly into one department. A billing query depends on service data, a delivery problem depends on stock, and a contract question involves both sales and finance. In many businesses the default response is to transfer the customer to whoever seems closest to the answer. Each transfer feels helpful to the person making it. For the customer, it is another wait, another introduction and another retelling of the same story.

The pattern has recognisable signs:

- Customers saying "I've already explained this" or asking for a manager on the second or third contact.
- Calls transferred without any summary, so the next person starts from the beginning.
- Emails forwarded between departments with "can you help?" and no named owner.
- Staff who cannot tell a customer who is handling their issue or when they will hear back.

## Why businesses tolerate it

Departments are organised around their own work, not around the customer's problem. Staff are rarely measured on whether the customer's issue was resolved, only on whether they dealt with their part. Transferring is quicker for the person doing it than staying with a problem they do not fully understand. Managers usually see only escalations, not the dozens of handoffs that happen quietly every day. In smaller businesses, people also fear that "owning" an issue means being blamed if another department is slow.

## Operational consequence: every handoff has a cost

Each handoff carries hidden work. The receiving person has to read the history or ask the customer to repeat it, check details that were already checked and decide whether the issue is really theirs. Information is lost at each step, especially when calls are transferred without notes. Problems that need two departments to cooperate get split into separate fragments, none of which resolves the whole issue.

Service tools make the handoff pattern measurable. Zendesk's guide to [analysing Support ticket activity and agent performance](https://support.zendesk.com/hc/en-us/articles/4408835846810-Analyzing-your-Support-ticket-activity-and-agent-performance) includes an efficiency view with the average number of agents and the average number of groups a ticket was assigned to, alongside first and full resolution times. A rising number of agents or groups per ticket is a direct sign that issues are passing between desks. Contact-centre software also offers an alternative to the cold transfer. Microsoft's documentation on [transferring calls and consulting with colleagues](https://learn.microsoft.com/en-us/dynamics365/customer-service/use/voice-channel-transfer-consult) describes a consult, in which the representative handling the customer brings in a colleague or supervisor while staying the primary contact; with consult to a queue, ownership of the conversation does not move unless the representative chooses to transfer it.

## How the pain becomes money

The figures below are illustrative and rest on stated assumptions.

### Handoff labour

Assume a business handles 2,000 customer contacts a month, a quarter of which are transferred at least once, with an average of 2.2 handoffs each. If each handoff costs six minutes of staff time for re-reading, re-asking and re-checking, that is 500 × 2.2 × 6 minutes, about 110 hours a month. At a loaded cost of R230 an hour, that is around R25,300 a month, or roughly R300,000 a year, spent moving issues around rather than resolving them.

### Customer effort and repeat contacts

Every transfer adds waiting time and repetition for the customer. Customers who are passed around tend to call back, follow up by email and escalate, so one issue produces several contacts. Business customers lose their own staff time too, which they remember when choosing suppliers.

### Credits and lost accounts

Problems that bounce between departments take longer to resolve, and the longer a billing or service dispute runs, the more likely the business is to offer credits or discounts simply to close it. A customer who has been passed around repeatedly is also a candidate for leaving at the next contract renewal, which can cost far more than any of the labour above.

## The commercial trigger point

The issue usually surfaces when a significant customer complains to the owner about being passed around, when a customer survey or review mentions it, or when managers notice that a growing share of their time is spent on escalations. A new phone system, helpdesk or CRM project is also a natural moment to fix it, because transfer and assignment rules have to be configured anyway.

## What better looks like

In a business that handles this well, the first competent person to receive an issue owns it until it is resolved or formally handed to a named colleague with a written summary. Owners can consult specialists in other departments without passing the customer on, and the customer always knows who is handling their issue and when they will hear back. Issues that need two departments are handled by one owner coordinating both. Managers watch the number of handoffs per issue and repeat contacts, not just volumes, and look at the most transferred issue types to see whether a rule, a missing piece of information or a training gap is causing them.

This is a core [sales and customer operations](/topics/sales-and-customer-operations/) issue, and redesigning ownership, routing and handoff rules is typical [digital operations improvement](/services/digital-operations-improvement/) work. It is closely related to [support requests without owners](/impact/support-requests-without-clear-owners-cost/), which looks at requests left unassigned in queues and inboxes, and to [customers having to repeat themselves](/impact/pain-of-customers-repeating-information-disconnected-records/), which looks at disconnected records. Where call details are never written down, see [phone calls recorded on notepads](/impact/phone-call-notes-not-recorded-in-shared-system-cost/).

## Practical next actions

1. **Count handoffs.** For a month, record how many people or departments each customer issue passes through, using your helpdesk's reporting where it exists.
2. **Find the most transferred issue types.** Identify the five types of issue that are passed around most often and map who needs to be involved in each.
3. **Set an ownership rule.** Agree that the person who takes an issue keeps it unless they hand it over to a named colleague with a written summary.
4. **Replace cold transfers with consults.** Encourage staff to bring a colleague in, by phone or chat, while staying with the customer.
5. **Tell the customer who owns it.** Give customers a name, a reference and a time for the next update on every issue that cannot be solved immediately.
6. **Review repeat contacts monthly.** Track issues where the customer had to contact you more than once, and fix the cause rather than the individual case.

## Common questions

### Does single ownership mean one person has to know everything?

No. The owner coordinates and keeps the customer informed, while specialists contribute their part. Ownership is about accountability for the outcome, not about doing every task.

### How many handoffs are too many?

There is no universal number, but any issue that passes through more than two people deserves a look. Start by tracking your own average and reducing it for the most common issue types.

### Will owning cross-department issues overload our front-line staff?

It can if they have no way to get help from other departments. Agreed response times for internal consults and a clear escalation route make ownership workable.
