---
hub: impact
record_id: CPS-336
slug: customers-waiting-internal-approvals-simple-answers-slow-service-revenue-cost
title: Waiting for a Manager to Say Yes: The Cost of Approvals on Simple Answers
description: A customer asks for a small refund, a minor change or a standard discount, and the staff member who could answer has to wait for a manager. The customer waits too, and some do not wait long.
lead: A customer asks for a small refund, a minor change or a standard discount, and the staff member who could answer has to wait for a manager. The customer waits too, and some do not wait long.
category: Customer Service
published_date: 2026-12-18
updated_date: 2026-12-18
eyebrow: Customer Service
commercial_domain: Customer Service
primary_pain: Customers wait for internal approvals before front-line staff can give simple answers on refunds, credits, changes and discounts
primary_cost_mechanism: Lost sales and cancelled orders while customers wait, churn and negative reviews from slow service, staff time spent chasing approvals and handling follow-up contacts, and manager time absorbed by low-value decisions
sources:
  - Get started with Power Automate approvals - Power Automate | https://learn.microsoft.com/en-us/power-automate/get-started-approvals
  - Consumer Protection Act 68 of 2008 - South African Government | https://www.gov.za/documents/consumer-protection-act
related:
  - Online Customers Who Cannot Find Basic Answers: The Cost of Weak Self-Service | /impact/online-customers-cannot-find-basic-answers-weak-self-service-support-cost/
  - Phone calls recorded on notepads: The cost of incomplete customer records | /impact/phone-call-notes-not-recorded-in-shared-system-cost/
  - When Service Can't See the Customer's History: The Cost of Inconsistent Support | /impact/service-teams-cannot-see-customer-full-history-inconsistent-support-cost/
summary: A customer asks for a small refund, a minor change or a standard discount, and the staff member who could answer has to wait for a manager. The customer waits too, and some do not wait long.
layout: plain
---
## A two-minute answer that takes two days

A customer of a Pietermaritzburg furniture retailer phones to ask whether the delivery date on her order can move by three days because she will be away. The consultant who answers can see the delivery schedule and knows that moving it is easy. But changes to confirmed orders need a branch manager's approval. The manager is at another store. The consultant promises a call back. The customer phones again the next morning, speaks to someone else, and repeats the request. By the afternoon, after a third call, she cancels and buys from a competitor who confirmed the change on the spot.

The approval rule was meant to prevent costly mistakes. In this case, it turned a simple request into a lost sale.

## Where approvals slow customers down

Approval steps tend to accumulate around customer requests that involve money, exceptions or commitments:

- **Small refunds and credits**, even when the amount is far below the cost of handling the complaint.
- **Minor changes to orders, bookings or deliveries**.
- **Standard discounts** that are offered routinely but still need sign-off each time.
- **Goodwill gestures** after a service failure the business has already acknowledged.
- **Simple confirmations**, such as whether an item can be returned or a warranty applies.

Each approval adds a wait, and the wait depends on whether the approver is available, not on the complexity of the request. The internal side of this problem is covered in [approval queues blocking capacity](/impact/approval-queues-blocked-capacity-cost/) and [work stalling when a decision-maker is unavailable](/impact/work-stalls-when-decision-maker-unavailable-cost/).

## Customers expect clear, fair answers

South Africa's [Consumer Protection Act](https://www.gov.za/documents/consumer-protection-act) sets out to promote a fair and accessible consumer market, improve the standard of information available to consumers and prohibit unfair business practices. A business that cannot tell a customer whether a return or change is possible until a manager is found is not necessarily breaking the law, but it is falling short of the clear, timely information customers increasingly expect. Where a customer is entitled to a remedy, delay adds frustration without changing the outcome.

## Approvals can be fast when they are needed

Some requests do need a second person. The aim is to make those approvals quick and to remove approval from requests that do not need it. Microsoft's documentation on [Power Automate approvals](https://learn.microsoft.com/en-us/power-automate/get-started-approvals) describes approval flows that notify approvers and let them respond directly from an Outlook email or a Microsoft Teams card. It also describes approval types such as first to respond, where any one of several assigned approvers can complete the request. Used well, that means a request does not wait for one specific manager to return to a desk. Many CRM and helpdesk tools offer similar features.

## How the delay becomes cost

The model below is illustrative.

### Lost and cancelled sales

Assume a retailer handles 400 customer requests a month that require approval, and that 5 percent of those customers cancel or buy elsewhere while waiting. That is 20 lost orders. At an average gross margin of R1,500 per order, the business loses R30,000 of margin a month, or R360,000 a year.

### Repeat contacts

Customers who are told to wait often call back. If each delayed request generates one extra contact of eight minutes, 400 requests add more than 50 hours of staff time a month, plus the time spent chasing the approver.

### Manager time

If a manager approves 400 small requests a month at two minutes each, that is more than 13 hours spent on decisions that a clear policy could delegate.

### Reputation

Slow answers to simple questions are a common theme in negative reviews. The cost appears later as lower conversion from people who read them.

## Why the approvals persist

Approval rules are usually introduced after a specific mistake, and then applied to every request of that type. Nobody measures how long customers wait for approved answers, so the cost is invisible. Managers may also feel that approving is part of staying in control. Front-line staff learn to escalate everything to protect themselves. Over time, the business ends up with a service model where the people talking to customers cannot help them. A related problem, customers not knowing the status of their request while they wait, is described in [customers not knowing their request status](/impact/customers-do-not-know-request-status-inbound-follow-up-and-lost-trust-cost/).

## What better looks like

A business that handles this well has a written delegation of authority for customer-facing staff. It sets clear limits, such as refunds or credits up to a certain amount, standard discounts from an agreed list, and changes to orders that have not yet been dispatched. Within those limits, staff decide on the spot and record the decision. Above the limits, requests go to a pool of approvers through a tool that notifies them on their phone and lets any one of them respond, with a target response time. Decisions are reviewed monthly in aggregate, so the business can see whether limits are being used sensibly and adjust them. Urgent cases are flagged rather than queued, an issue covered in [urgent issues queued like routine questions](/impact/urgent-customer-issues-queued-like-routine-questions-prioritisation-revenue-cost/).

## The commercial trigger point

Common triggers are a spike in cancellations or complaints that mention waiting, a manager who realises how much of the day goes to signing off small requests, or growth that adds branches and channels faster than managers can be everywhere at once.

## Practical next actions

1. **List every customer request type that needs approval.** Record the volume, the typical value and how long customers wait.
2. **Identify the low-risk, high-volume requests.** These are the first candidates for delegated authority.
3. **Write a delegation of authority.** Set clear monetary and situational limits for front-line staff, and train them on it.
4. **Route remaining approvals to a pool.** Use a tool that notifies several approvers on mobile and accepts the first response.
5. **Set and measure an approval response target.** Track how long customers wait for approved answers each month.
6. **Review delegated decisions monthly.** Adjust limits based on what was approved, what went wrong and what customers said.

Control matters, but control that makes customers wait for simple answers costs more than the mistakes it prevents. Clear limits and fast escalation keep both the control and the customer.
