---
hub: insights
record_id: INS-456
slug: how-to-prepare-digital-systems-before-a-growth-push
title: How to Prepare Digital Systems Before a Growth Push
description: A campaign, a new branch or a big contract can push systems past limits nobody knew existed. What to check in capacity, integrations, data, processes and support before growth arrives.
lead: A campaign, a new branch or a big contract can push systems past limits nobody knew existed. What to check in capacity, integrations, data, processes and support before growth arrives.
category: Implementation Planning
published_date: 2026-12-18
updated_date: 2026-12-18
eyebrow: Implementation Planning
sources:
  - Architecture strategies for capacity planning - Microsoft Azure Well-Architected Framework | https://learn.microsoft.com/en-us/azure/well-architected/performance-efficiency/capacity-planning
  - Microsoft Graph throttling guidance - Microsoft Graph | https://learn.microsoft.com/en-us/graph/throttling
  - Design principles - Reliability Pillar | https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/design-principles.html
related:
  - How to Decide What Goes Into Phase One | /insights/how-to-decide-what-goes-into-phase-one-of-a-systems-project/
  - What to Test Before a New System Goes Live | /insights/what-to-test-before-a-new-system-goes-live/
  - Why growth breaks systems that worked when the business was smaller | /insights/why-growth-breaks-systems-that-worked-when-the-business-was-smaller/
summary: A campaign, a new branch or a big contract can push systems past limits nobody knew existed. What to check in capacity, integrations, data, processes and support before growth arrives.
layout: plain
---
A Johannesburg online retailer of baby products planned its biggest ever Black Friday campaign. Marketing booked the advertising, buying ordered three times the usual stock, and the warehouse hired temporary pickers. On the day, the online store held up well. What failed was everything behind it. The integration that sent orders to the warehouse system hit its supplier's request limit and started queuing. The courier booking step slowed to a crawl. Customer service, working from a shared inbox, received 1,400 "where is my order?" emails in two days. The campaign sold well and then generated refunds, complaints and a week of overtime.

Growth pushes, whether a campaign, a seasonal peak, a new branch, a large new client or an acquisition, test digital systems in ways ordinary trading does not. Problems that are minor inconveniences at normal volume become serious at two or three times that volume. The time to find them is before the push, not during it.

## Translate the growth plan into numbers

Start by turning the business plan into operational volumes. How many more orders, invoices, customer enquiries, deliveries, users or transactions per day, at peak and on average? For how long? Microsoft's Well-Architected guidance on [capacity planning](https://learn.microsoft.com/en-us/azure/well-architected/performance-efficiency/capacity-planning) recommends doing this before predicted changes in usage such as seasonal variations, marketing campaigns, special events, business model changes and acquisitions. It also points out that capacity is not only technical: it includes the personnel needed to manage systems, handle customer support and keep operations running.

Write the numbers down per process. "Three times normal orders over four days, with the peak in the first six hours" is far more useful than "a big weekend".

## Find the weakest link in each process

For each core process, trace the work through every system and every person involved, and ask what limits throughput at each step. The same guidance recommends identifying the specific components likely to become bottlenecks as load grows and understanding their limits. In a small business the bottleneck is rarely the main application. It is more often:

- An integration with a per-minute or per-day request limit.
- A scheduled job that runs every fifteen minutes and takes longer than fifteen minutes at high volume.
- A licence or user limit that prevents adding temporary staff.
- A manual step, such as approving orders or capturing payments, that one person does.
- A third-party service, such as a courier, payment provider or SMS gateway, with its own limits.

Our article on [finding the real bottleneck in a digital operation](/insights/how-to-find-the-real-bottleneck-in-a-digital-operation/) covers tracing methods.

## Check external limits and agreements

Most businesses depend on outside services they do not control. Check each provider's documented limits and what happens when they are exceeded. Microsoft's own [throttling guidance](https://learn.microsoft.com/en-us/graph/throttling) for its Graph API is a typical example: when limits are exceeded, the service rejects further requests with a "too many requests" response and a suggested wait time, and it advises reducing call frequency, avoiding immediate retries and using change notifications instead of constant polling. Your providers will have similar rules. Ask them about temporary limit increases for planned events, and confirm your integrations wait and retry correctly rather than failing or hammering the service. Our piece on [why rate limits become operations problems](/insights/why-rate-limits-become-business-operations-problems-and-how-to-plan-for-them/) goes deeper.

## Test at the expected volume

Estimates are a starting point; tests are evidence. Where possible, run a load test of the critical path in a test environment at the expected peak. Where that is not practical, run a scaled rehearsal: push a day's worth of orders through in an hour and watch where queues form. AWS's reliability [design principles](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/design-principles.html) include "stop guessing capacity" and "test recovery procedures": monitor demand, and deliberately test how the system fails and recovers before a real failure does it for you.

## Clean the data before volume multiplies it

Data problems scale with volume. A duplicate customer record that causes one confused email a week causes dozens at three times the volume. Before a growth push, fix known data issues in the systems that will carry the load: duplicate customers, incorrect product data, missing stock locations, outdated price lists. Our guide on [why small operational problems become expensive at scale](/insights/why-small-operational-problems-become-expensive-at-scale/) explains the multiplication effect.

## Prepare the people side of the systems

Temporary or new staff need accounts, permissions and training before the first day, not on it. Check licence availability and the time it takes to create accounts. Prepare short, task-specific guides rather than full manuals. Decide who temporary staff can ask when something looks wrong.

Customer service capacity also needs a plan. The retailer's flood of "where is my order?" emails was a systems problem in disguise: customers had no automatic order status updates. Proactive notifications at key steps, a clear status page and templated replies can reduce enquiry volume more than extra staff can absorb it.

## Decide in advance what to do when things break

Even good preparation will not prevent every problem. For each critical dependency, write down the fallback: if courier bookings fail, batch them and book manually from a list; if the payment provider slows, show a message and queue orders; if the warehouse integration stalls, switch to exported pick lists. Name who decides to switch to the fallback. Our article on [which systems should be actively monitored](/insights/which-business-systems-should-be-actively-monitored-and-which-can-wait/) helps choose where to watch most closely.

## Freeze unnecessary changes

A growth push is the wrong time to release new features, change integrations or update core configurations. Set a change freeze for the critical systems for a period before and during the push, with an emergency exception process. Many incidents during peak periods are caused by well-meant changes made just beforehand.

## Watch closely, then review

During the push, monitor the measures that show trouble early: orders received versus orders sent to the warehouse, queue lengths, error counts, response times, customer enquiry volume. Assign someone to watch them, with authority to invoke fallbacks. Afterwards, hold a short review: where did queues form, which limits were hit, what did customers complain about, and what should be fixed before the next push?

## What the retailer did the following year

The retailer mapped its order process and found three limits: the warehouse integration's request limit, the courier booking rate and the shared inbox. It negotiated a temporary limit increase with the warehouse system provider and changed the integration to batch orders. It introduced automatic order status messages and a tracking page. It ran a rehearsal at double the previous peak volume two weeks before the event, froze changes for ten days, and assigned a duty manager to watch a simple dashboard. The next Black Friday was larger, and customer service enquiries per order fell by more than half.

## Practical next actions

1. Translate the growth plan into expected daily and peak volumes for each core process, including support and staffing.
2. Trace each core process across systems and people and identify the step most likely to become a bottleneck.
3. Check the documented limits of every external service involved and confirm your integrations wait and retry correctly.
4. Run a load test or scaled rehearsal at expected peak volume and fix the queues it reveals.
5. Clean known data problems, prepare accounts and short guides for temporary staff, and add proactive customer status updates.
6. Write fallbacks for each critical dependency, set a change freeze, assign someone to monitor during the push and hold a review afterwards.
