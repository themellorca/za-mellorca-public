---
hub: impact
record_id: CPS-166
slug: no-alternative-communication-method-during-internet-outage-revenue-cost
title: When phones, email and payments all go down together: The cost of no fallback
description: Cloud phones, email, card machines and order systems now share the same internet connection, so one outage silences the business completely. Without a planned way to reach staff and customers and keep taking money, a few hours offline becomes lost sales and anxious clients.
lead: Cloud phones, email, card machines and order systems now share the same internet connection, so one outage silences the business completely. Without a planned way to reach staff and customers and keep taking money, a few hours offline becomes lost sales and anxious clients.
category: Business Continuity
published_date: 2026-12-20
updated_date: 2026-12-20
eyebrow: Business Continuity
commercial_domain: Business Continuity
primary_pain: Phones, email, messaging, card payments and order systems all depend on one connection, and there is no planned alternative way to communicate or trade when it fails
primary_cost_mechanism: Lost sales and bookings during outages, missed customer calls, idle staff time, delayed deliveries and service failures, and reputational damage when customers cannot reach the business
sources:
  - Direct Routing SBA - Microsoft Teams | https://learn.microsoft.com/en-us/microsoftteams/direct-routing-survivable-branch-appliance
  - Business Continuity Planning | https://www.ready.gov/business/emergency-plans/continuity-planning
related:
  - Critical Suppliers With Untested Continuity Plans: When Their Outage Becomes Yours | /impact/critical-suppliers-unproven-continuity-arrangements-supplier-downtime-becomes-your-downtime-cost/
  - Insurance pays later, downtime costs now: Why cover is not a recovery plan | /impact/insurance-not-substitute-for-tested-recovery-capability-downtime-cost/
  - Backups in the same place as the data: The risk of losing both | /impact/backups-same-environment-losing-both-copies-risk/
summary: Cloud phones, email, card machines and order systems now share the same internet connection, so one outage silences the business completely. Without a planned way to reach staff and customers and keep taking money, a few hours offline becomes lost sales and anxious clients.
layout: plain
---
## The afternoon the shop went silent

A Pietermaritzburg furniture retailer replaced its old landlines with a cloud phone system, moved its card machines onto Wi-Fi and ran orders through a web-based platform. It was cheaper and more flexible. Then a contractor digging outside cut the fibre cable on a Saturday morning, the busiest trading day of the month.

The phones stopped ringing because they could not connect. The card machines would not process payments. The sales team could not see stock or place orders. Staff were not sure whether to send customers away or ask them to wait. The manager tried to call the owner, but the owner's number was saved only in the cloud phone system. Customers who phoned heard nothing and assumed the shop had closed. The business lost a full day of sales, and several customers who had been about to buy went elsewhere.

## How everything ended up on one connection

Over the past decade, small businesses have consolidated communication onto the internet. Voice calls run through cloud phone platforms or collaboration tools. Staff coordinate on messaging apps and email. Card machines, point-of-sale systems and online stores all need connectivity. Each move made sense. Together they created a single point of failure that many owners never noticed, because the old landline used to keep working when the computers were down.

The dependency is recognised by the vendors themselves. Microsoft documents a [Survivable Branch Appliance for Teams Phone](https://learn.microsoft.com/en-us/microsoftteams/direct-routing-survivable-branch-appliance) whose purpose is to keep public telephone calls working at a site that loses its internet connection. The fact that such an appliance exists, and requires specific equipment and configuration, shows that cloud calling does not keep working through an outage by default. A business without a planned alternative should assume its phones will fail with its internet.

## What continuity planning asks for

The US government's [Ready.gov continuity planning guidance](https://www.ready.gov/business/emergency-plans/continuity-planning) sets out a straightforward sequence: prepare a continuity team, define objectives, identify and prioritise risks and impacts, develop continuity strategies, define teams and tasks, and test the plan. Applied to connectivity, those steps produce a short list of questions that most small businesses can answer in an afternoon. How will staff reach each other? How will customers reach us? How will we take payment? How will we tell people what is happening? Who decides when to switch to the fallback?

## The fallbacks that matter

A business does not need a second head office to cope with an outage. It needs a few prepared alternatives:

- **Mobile connectivity.** A router or hotspot with mobile data from a different network provider, sized for the essentials rather than everyone.
- **Phone diversion.** A tested way to forward the main business number to mobile phones, set up and documented before it is needed.
- **An offline contact list.** Staff, key customers and supplier numbers kept on paper and on personal phones, not only inside a cloud system.
- **Payment alternatives.** Card machines that can switch to a SIM connection, or a mobile payment option ready for use.
- **A customer message.** A prepared status note for the website, social media and WhatsApp Business explaining how to reach the business.
- **Manual procedures.** A simple paper order form or job sheet so work can continue and be captured later.

## How the gap turns into cost

The figures below are illustrative.

### Lost sales and bookings

If a retailer takes R60,000 on a typical Saturday and cannot accept card payments for six hours of an eight-hour day, it may lose most of that day's card revenue. A service business that cannot answer the phone loses bookings that are rarely recovered: callers try the next name on the search results.

### Idle and confused staff

Twenty staff unable to work productively for half a day at an average employment cost of R250 an hour costs around R20,000 in wages, before counting the knock-on delays to deliveries and projects.

### Missed obligations

Deliveries cannot be confirmed, technicians cannot be dispatched and suppliers cannot be reached. Missed appointments lead to rescheduling costs and sometimes penalties under service agreements.

### Reputational damage

Customers interpret silence as closure or incompetence. A short, clear message saying the business is open but phones are down protects goodwill far better than an unanswered line.

## Why the gap persists

Outages are intermittent, so planning for them is easy to postpone. When connectivity has been stable for months, the risk feels remote. Discussion also tends to focus on the technical fix of a second line, which is covered in [relying on a single internet connection](/impact/single-internet-connection-business-downtime-risk/) and [one line for cloud-dependent trading](/impact/one-internet-line-cloud-dependent-trading-stops-failover-cost/). A backup line helps, but even with one, phones, payments and staff communication need their own prepared fallbacks, because some outages affect the cloud service or the building rather than the line.

## The commercial trigger point

The trigger is usually the first serious outage after moving phones or payments to the cloud, a cable theft in the area, extended power cuts that take down local network equipment, or a major cloud service failure. The cost of that first day is often enough to justify a fallback that would have cost a fraction of it. Knowing the hourly value of trading, explained in [not knowing the hourly cost of downtime](/impact/not-knowing-hourly-cost-of-downtime/), makes that decision straightforward.

## What better looks like

In a prepared business, a short outage triggers a known routine. The manager on duty switches the essential devices to a mobile router, diverts the main number to two mobile phones and posts a status message. Card machines fall back to SIM connectivity. Staff who cannot work on their main systems switch to paper forms. A printed contact list means nobody is hunting for numbers. The routine is practised once or twice a year, as discussed in [never practising a technology outage](/impact/never-practising-technology-outage-operations-confusion-prolonged-interruption-cost/), so people know what to do without waiting for the owner.

## Practical next actions

1. **Map what depends on the connection.** List phones, card machines, order systems, messaging and anything else that stops when the internet does.
2. **Set up and test call diversion.** Confirm how to forward the main number to mobiles and write the steps down.
3. **Add a mobile data fallback.** Provide a router or hotspot on a different network for the devices that matter most.
4. **Prepare payment alternatives.** Check whether card machines can switch to SIM connectivity, and keep a mobile payment option ready.
5. **Print the contact list.** Keep staff, key client and supplier numbers on paper and on managers' phones.
6. **Draft the outage message.** Prepare wording for the website, social media and WhatsApp so it can be posted in minutes.
7. **Rehearse once a year.** Disconnect the main line briefly and walk through the routine with staff.

An outage cannot always be prevented. Whether it becomes a lost trading day or a minor inconvenience depends on whether the business decided in advance how it will talk, sell and get paid without its main connection.
