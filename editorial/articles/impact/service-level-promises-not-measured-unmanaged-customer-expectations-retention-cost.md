---
hub: impact
record_id: CPS-337
slug: service-level-promises-not-measured-unmanaged-customer-expectations-retention-cost
title: Service Promises Nobody Measures: The Cost of Unmanaged Customer Expectations
description: Response times and turnaround commitments are written into proposals and websites to win work, yet many businesses never record whether they are met. Customers keep score, and the business finds out at renewal.
lead: Response times and turnaround commitments are written into proposals and websites to win work, yet many businesses never record whether they are met. Customers keep score, and the business finds out at renewal.
category: Customer Service
published_date: 2026-12-25
updated_date: 2026-12-25
eyebrow: Customer Service
commercial_domain: Customer Service
primary_pain: Service-level promises are made in proposals, contracts and marketing without any definition or measurement of whether they are met
primary_cost_mechanism: Lost renewals and contract revenue, credits and negotiated discounts, escalation and firefighting that displace planned work, inbound chasing calls, and premium service tiers priced without knowing their true cost
sources:
  - Google SRE - Defining slo: service level objective meaning | https://sre.google/sre-book/service-level-objectives/
  - Consumer Protection Act, 2008 (Act No. 68 of 2008) - 54. Consumer's rights to demand quality service - Acts Online | https://www.acts.co.za/consumer-protection/54_consumer_s_rights_to_demand_quality_service
related:
  - Support Finds Out Last: The Cost of Hidden Billing, Delivery and Product Problems | /impact/support-unaware-of-billing-delivery-product-problems-repeat-contact-cost/
  - Phone calls recorded on notepads: The cost of incomplete customer records | /impact/phone-call-notes-not-recorded-in-shared-system-cost/
  - One Problem, Four Tickets: The Cost of Customers Contacting Every Channel | /impact/customers-contacting-several-channels-duplicate-requests-fragmented-communication-cost/
summary: Response times and turnaround commitments are written into proposals and websites to win work, yet many businesses never record whether they are met. Customers keep score, and the business finds out at renewal.
layout: plain
---
## "Four-hour response" was on the website, not in the system

A Pretoria company that installs and maintains access control and CCTV systems for estates and office parks advertised a "four-hour response" to faults on its maintenance contracts. The promise was in its proposals, on its website and in the sales team's pitch. Nobody had ever defined what "response" meant: a phone call back, a technician dispatched, or a technician on site. The job system recorded when a fault was logged and when it was closed, but not when anyone first responded. Over a busy summer, with two technicians on leave, several estates waited a day or more for a technician to arrive. One body corporate's managing agent compared the contract wording with the call history, issued a formal complaint and moved four estates to a competitor at renewal.

The company was not deliberately misleading anyone. In normal weeks it probably met the promise most of the time. The problem was that it had no way of knowing, and therefore no way of noticing when it stopped.

## How unmeasured promises come about

Service-level promises are usually written by sales or marketing to win work. Turnaround times, response windows, delivery dates and availability figures are chosen because they sound competitive or match what a rival offers. Operations is rarely asked whether the systems can measure the promise, let alone whether current staffing can meet it under pressure. Over time the promise appears in proposals, contracts and email signatures, and becomes something everyone repeats and nobody checks. Related problems include [support teams that cannot see what sales promised](/impact/support-cannot-see-sales-promises-handover-gaps-service-failure-cost/) and [support requests without clear owners](/impact/support-requests-without-clear-owners-cost/).

Typical signs include:

- promises written in vague terms such as "same day", "rapid response" or "priority support";
- no agreed start and stop point for the clock;
- systems that record open and close times but not first response or arrival;
- no monthly report comparing actual performance with what was promised;
- customers who know the service level better than the staff delivering it.

## Measure what you promise, and promise what you can measure

Google's site reliability engineering book has a widely cited chapter on [service level objectives](https://sre.google/sre-book/service-level-objectives/) that separates three ideas cleanly. A service level indicator is a carefully defined measure of some aspect of the service. An objective is the target value for that measure. An agreement is a contract with users that includes consequences for meeting or missing the objectives. The chapter warns against setting targets purely from current performance, against absolute promises such as "always", and recommends starting with a looser target and tightening it rather than the reverse. It also stresses that without an objective way of measuring the service, disagreements will arise. The book was written for large online services, but the discipline applies equally to a field service company, a law firm or a logistics business.

## The South African consumer angle

Where services are supplied to consumers, section 54 of the [Consumer Protection Act](https://www.acts.co.za/consumer-protection/54_consumer_s_rights_to_demand_quality_service) gives the consumer a right to timely performance and completion of services, timely notice of any unavoidable delay, and performance of a quality that people are generally entitled to expect, having regard to any specific criteria agreed between the parties. If the supplier falls short, the consumer can require the supplier to remedy the defect or refund a reasonable portion of the price. A business that publishes specific turnaround commitments has, in effect, defined part of what its customers are entitled to expect. Business-to-business contracts are governed mainly by their own terms, but the principle is the same: a written promise is something the other party can hold you to.

## How unmanaged expectations become money

The figures below are illustrative.

### Lost renewals

In the security example, suppose each estate contract was worth R9,000 a month. Losing four of them removes R432,000 of annual revenue, and the margin on maintenance contracts is usually higher than on installation work. Retention losses compound because lost clients also stop buying upgrades.

### Credits, refunds and penalties

Where contracts include service credits or penalties, an unmeasured promise is a liability that cannot be estimated. Where they do not, customers often negotiate discounts after a bad experience anyway.

### Escalation and firefighting

When customers believe a promise has been broken, they escalate. Directors spend time on calls, technicians are pulled off scheduled work to address the loudest complaint, and planned work slips, creating the next round of missed expectations. This pattern is closely related to [urgent issues being queued like routine questions](/impact/urgent-customer-issues-queued-like-routine-questions-prioritisation-revenue-cost/).

### Inbound chasing

Customers who do not trust the service level phone to check. Every chasing call consumes staff time and reinforces the impression of poor service, as described in [customers who do not know the status of their request](/impact/customers-do-not-know-request-status-inbound-follow-up-and-lost-trust-cost/).

### Pricing that ignores the true cost of the promise

If a four-hour response genuinely requires standby capacity, it should be priced accordingly. Without measurement, the business cannot tell whether its premium service tier is profitable.

## The commercial trigger point

The trigger is often a formal complaint, a lost renewal or a large prospect asking for monthly service reports as a condition of contract. Each exposes that the business cannot show its own performance. The better moment is before the next proposal goes out: if a promise cannot be measured, it should be reworded or measured before it is made again.

## What better looks like

Each published promise has a written definition: what starts the clock, what stops it, which hours count and which cases are excluded. The job, ticket or order system captures those timestamps automatically. A monthly report shows performance against each promise, by customer for key accounts. Operations agrees targets with sales before they appear in proposals, and capacity is planned around them. When a promise cannot be met, such as during leave peaks, customers are told early, which is both good practice and, for consumers, a legal expectation. Over time the business can confidently promise more, because it knows what it delivers.

## Practical next actions

1. **Collect every service promise in use.** Check the website, proposals, contracts, email signatures and sales scripts.
2. **Define each one precisely.** Agree what starts and stops the clock, business hours versus calendar hours, and exclusions.
3. **Check that your systems record the right timestamps.** Add a first-response or on-site field if needed.
4. **Produce a simple monthly report.** Show the percentage of cases meeting each promise, overall and for key customers.
5. **Reword promises you cannot measure or meet.** A modest promise kept is worth more than an ambitious one broken.
6. **Tell customers early when a promise is at risk.** Build a notification step into the process for delays.

## Bottom line

A service level that nobody measures is a liability disguised as a selling point. Measuring it costs little more than a few system fields and a monthly report. Not measuring it means the business learns about its own performance from the customers who are about to leave.
