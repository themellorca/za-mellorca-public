---
hub: impact
record_id: CPS-338
slug: customers-contacting-several-channels-duplicate-requests-fragmented-communication-cost
title: One Problem, Four Tickets: The Cost of Customers Contacting Every Channel
description: When email, phone, WhatsApp and social media are answered separately, one customer problem becomes several requests, handled by different people who duplicate work and contradict each other.
lead: When email, phone, WhatsApp and social media are answered separately, one customer problem becomes several requests, handled by different people who duplicate work and contradict each other.
category: Customer Service
published_date: 2026-12-25
updated_date: 2026-12-25
eyebrow: Customer Service
commercial_domain: Sales and Customer Operations
primary_pain: Customers contact the business through several channels about one problem and each contact is handled as a separate request
primary_cost_mechanism: Staff time spent handling the same problem repeatedly, duplicated call-outs, credits and replacements, conflicting promises that damage trust and renewals, and planning decisions based on inflated request volumes
sources:
  - Merging tickets | https://support.zendesk.com/hc/en-us/articles/4408882445594-Merging-tickets
  - Identify customers automatically | https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/record-identification-rule
related:
  - Phone calls recorded on notepads: The cost of incomplete customer records | /impact/phone-call-notes-not-recorded-in-shared-system-cost/
  - What Sales Promised: The Cost of Support Working Blind | /impact/support-cannot-see-sales-promises-handover-gaps-service-failure-cost/
  - Service Promises Nobody Measures: The Cost of Unmanaged Customer Expectations | /impact/service-level-promises-not-measured-unmanaged-customer-expectations-retention-cost/
summary: When email, phone, WhatsApp and social media are answered separately, one customer problem becomes several requests, handled by different people who duplicate work and contradict each other.
layout: plain
---
## One inverter fault, four conversations

On a Monday morning a homeowner in Gqeberha finds that her solar inverter has stopped charging the batteries. She sends a WhatsApp message to the technician who installed it, emails the company's info address, phones the office and, by lunchtime, posts a comment on the company's Facebook page. Four different people at the installer pick up the problem. The office books a call-out for Wednesday. The technician, unaware of that booking, promises to pass by on Tuesday. The social media coordinator replies publicly that someone will be in touch within 24 hours. Two vehicles are eventually dispatched to the same house, and the customer receives three different explanations of what happens next.

## Why customers use every channel at once

Customers rarely contact a business through several channels because they enjoy it. They do it because the first contact gave them no confidence. A message with no acknowledgement, an email with no reference number or a phone call that ends with “someone will call you back” leaves the customer unsure whether anything is happening. Trying another channel feels like insurance. Every channel that is answered separately teaches customers that hedging works, so the behaviour grows.

Businesses tolerate it because each channel arrived on its own. The office phone came first, then a shared mailbox, then a WhatsApp Business number on someone's phone, then social media. Each has its own person and its own habits, and none of them can see what the others are doing. The situation where requests simply disappear is covered in [customer requests lost in shared inboxes](/impact/customer-requests-lost-shared-inbox-missed-service-work/). This article deals with the opposite problem: the same request handled several times over.

## How duplication shows up

- Two staff members reply to the same customer within minutes, sometimes with different answers.
- Technicians, couriers or callbacks are booked twice for one problem.
- A refund or credit is processed by one person while another is still investigating.
- Request volumes look higher than they are, because one problem is counted as three or four.
- Customers quote whichever answer suited them best, and staff cannot see what was promised elsewhere.

## What duplicate requests cost

The figures below are illustrative and rest on stated assumptions.

### Handling the same problem several times

Suppose a service team receives 1,200 requests a month and 15% of them are duplicates of a problem already being handled. That is 180 extra requests a month. If each one takes 12 minutes to read, look up, reply to and close, the team spends 36 hours a month, close to a week of one person's time, on work that adds nothing.

### Double dispatch and duplicate actions

When a physical response is involved the cost rises sharply. If ten call-outs a month are duplicated and each costs R900 in fuel, vehicle wear and technician time, that is R108,000 a year spent visiting customers who were already booked. Duplicate credits or replacement parts carry similar direct losses.

### Conflicting answers and lost trust

A customer who is told Tuesday by one person and Wednesday by another stops believing either. Contradictory promises lead to escalations, complaints and, for service businesses with maintenance contracts, cancellations at renewal. These costs are harder to measure but often larger than the wasted labour.

### Planning on inflated volumes

Duplicates distort the numbers managers use to plan. If request volumes are overstated by 15%, the business may hire to meet demand that does not exist or misjudge which problems are most common.

## Linking every contact to one request

The fix is not to close channels. Customers expect to choose how they get in touch. The fix is to make every channel land in one place and attach each new contact to the customer and the request already open. Service platforms support this directly. Microsoft's documentation on [identifying customers automatically in Dynamics 365](https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/record-identification-rule) explains that an incoming conversation can be matched to an existing contact or account by name, email or phone number, and that when the identified customer has one active case, the case is linked to the conversation automatically. The same page notes that if the search returns more than one matching record, nothing is linked, which is why clean customer records matter; [how duplicate customer records are created](/insights/how-duplicate-customer-records-are-created/) explains where those duplicates come from. Where duplicates still get through, Zendesk's guidance on [merging tickets](https://support.zendesk.com/hc/en-us/articles/4408882445594-Merging-tickets) describes combining two requests about the same issue from the same person so that one conversation and one history remain.

Technology does half the job. The other half is giving customers a reason not to repeat themselves: an immediate acknowledgement with a reference number, a realistic time for the next step and the same answer whichever channel they use next.

## The commercial trigger point

A double-booked technician, a public reply that contradicts a private one, a complaint that says “I contacted you four times” or a request to hire more support staff are all good moments to measure how many requests are duplicates before acting on the volume figures.

## What better looks like

All customer channels feed one shared queue. Each new message is matched to the customer record and, where one exists, to the open request. Staff see the whole conversation, whichever channel it arrived on, and one named person owns the request until it is resolved. Customers receive an acknowledgement and a reference immediately, so the urge to try another channel fades. Bringing channels into one system is typical [systems implementation and integration](/services/systems-implementation-integration/) work, and it is one of the most visible gains in tackling [integration and disconnected systems](/topics/integration-and-disconnected-systems/). Customers who keep phoning simply to check progress are a related but separate problem, covered in [customers who cannot see where their request stands](/impact/customers-do-not-know-request-status-inbound-follow-up-and-lost-trust-cost/).

## Practical next actions

1. **Sample a week of requests.** Check how many customers contacted the business more than once about the same problem, and through which channels.
2. **List every channel and who watches it.** Include personal WhatsApp numbers and social media accounts.
3. **Acknowledge every request immediately.** Send a reference number and the expected next step on whichever channel the customer used.
4. **Bring channels into one queue.** Route email, chat, messaging and phone notes into a single system with customer matching.
5. **Merge before acting.** Make checking for an open request the first step before booking, refunding or replying.
6. **Correct the volume figures.** Report unique customer problems alongside raw request counts.

## Common questions

### Should we reduce the number of channels customers can use?

Usually not, because customers choose the channel that suits them. It is better to keep the channels and make sure they all feed one shared record.

### Can a small business do this without an expensive contact centre platform?

Yes. Many help desk and CRM tools for small teams can combine email, chat and messaging into one queue. The bigger change is the habit of checking for an open request before responding.

### How do we know whether duplicates are a big problem for us?

A one-week sample is usually enough. Match requests by customer and issue and count how many were raised more than once.
