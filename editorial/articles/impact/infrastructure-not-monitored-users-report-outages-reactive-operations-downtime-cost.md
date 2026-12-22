---
hub: impact
record_id: CPS-245
slug: infrastructure-not-monitored-users-report-outages-reactive-operations-downtime-cost
title: Finding Out About Outages From Customers: The Cost of Reactive IT Operations
description: When servers, websites and hosted systems are not monitored, the first sign of trouble is a complaint. Outages run longer, warnings that could have prevented them go unseen, and support and service teams absorb the clean-up.
lead: When servers, websites and hosted systems are not monitored, the first sign of trouble is a complaint. Outages run longer, warnings that could have prevented them go unseen, and support and service teams absorb the clean-up.
category: Technology Operations
published_date: 2026-12-22
updated_date: 2026-12-22
eyebrow: Technology Operations
commercial_domain: Technology Operations
primary_pain: Infrastructure and hosted services are not monitored, so the business learns about outages, slowdowns and capacity problems from staff and customers
primary_cost_mechanism: Longer outages because detection waits for a complaint, preventable incidents from unseen capacity and expiry warnings, extra support hours spent reconstructing what happened, and customer service time spent handling the fallout
sources:
  - Google SRE monitoring ditributed system - sre golden signals | https://sre.google/sre-book/monitoring-distributed-systems/
  - Synthetic monitoring (canaries) - Amazon CloudWatch | https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries.html
related:
  - Undocumented Servers and Cloud Systems: The Cost of Slow Fixes and Risky Changes | /impact/undocumented-server-hosting-cloud-architecture-slow-troubleshooting-risky-change-cost/
  - Connected but Undocumented: The Cost of Integrations Only One Person Understands | /impact/system-connections-undocumented-maintenance-outages-individual-dependency-cost/
  - When Only One Technician Knows: The Cost of Undocumented IT Support | /impact/it-support-knowledge-one-technician-undocumented-continuity-risk-cost/
summary: When servers, websites and hosted systems are not monitored, the first sign of trouble is a complaint. Outages run longer, warnings that could have prevented them go unseen, and support and service teams absorb the clean-up.
layout: plain
---
## The first alert is a customer phone call

A medical billing company in Pretoria runs its claims portal on a hosted server. One Tuesday the disk on the database server fills up with log files. The portal keeps loading, but every claim submission fails with an error. Nobody inside the business notices, because staff work through a different screen. At 10:40 the first practice manager phones to complain. By the time the support partner has been contacted, has found the cause and has cleared space, it is after one o'clock. Two and a half hours of submissions from more than a hundred practices have failed, and the call centre spends the rest of the week helping clients resubmit and explaining what went wrong.

The disk had been filling steadily for three weeks. A simple warning at 80% would have turned a half-day crisis into a ten-minute maintenance task.

## Reactive operations, defined

Reactive operations means the business learns about infrastructure problems from the people affected by them: staff who cannot work, customers who cannot buy, partners whose integrations fail. It is the default in many small and mid-sized businesses, because monitoring is something nobody asked for and nobody pays for until a serious incident. Typical signs include:

- Outages are reported by users, not detected by systems.
- Nobody can say how the main systems performed last month, or whether they are getting slower.
- Disks, certificates, licences and domain names occasionally run out or expire without warning.
- The support partner's first question in every incident is "when did it start?", and nobody knows.
- The same problem recurs because nobody saw the pattern building.

## What good monitoring watches

Google's site reliability engineering book, in its chapter on [monitoring distributed systems](https://sre.google/sre-book/monitoring-distributed-systems/), suggests that if you can only measure four things about a user-facing system, you should measure latency, traffic, errors and saturation, which it calls the four golden signals. Latency is how long requests take; traffic is how much demand there is; errors are the requests that fail; saturation is how full the system is, such as disk, memory or processing capacity. The chapter also distinguishes symptoms (what is broken, from the user's point of view) from causes (why it is broken), and recommends alerting people mainly on symptoms while keeping internal measurements for diagnosis.

The billing company's disk is a classic saturation problem, and failed submissions are a classic error signal. Either would have caught the problem before the first phone call.

For the user's point of view, the major cloud platforms offer synthetic checks. Amazon's documentation on [CloudWatch Synthetics canaries](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries.html) describes scheduled scripts that follow the same routes and perform the same actions as a customer, so that the experience is verified even when there is no customer traffic, and states plainly that the purpose is to discover issues before customers do. Comparable services exist on other platforms and as independent tools, many with free or low-cost tiers suitable for small businesses.

## How reactive operations become cost

The figures below are illustrative.

### Longer outages

An outage that is detected by a customer has usually been running for some time already. In the example, the first hour and forty minutes of failed submissions happened before anyone knew. If monitoring would have cut detection time from an average of 90 minutes to 5 minutes across ten incidents a year, the business would avoid about fourteen hours of downtime. At an estimated R15,000 an hour in disrupted work and customer impact, that is around R210,000 a year. The method for working out your own hourly figure is described in [not knowing the hourly cost of downtime](/impact/not-knowing-hourly-cost-of-downtime/).

### Avoidable outages

Many incidents give warning. Disks fill gradually, certificates have known expiry dates, memory use creeps upward, response times degrade for days before a system stops. Without monitoring, none of these warnings is seen, so preventable incidents become real ones.

### Support cost and slower diagnosis

Without history, every investigation starts from scratch. A support partner billing R750 an hour who spends an extra two hours per incident establishing when and where a problem began adds R15,000 over ten incidents, plus the business's own staff time chasing updates.

### Customer service load

When customers find the problem first, they also need to be told, apologised to and helped afterwards. Front-line staff absorb that work, often for days after the technical fix. The same reactive pattern at the network level is described in [network performance that is not monitored](/impact/network-performance-not-monitored-until-staff-complain-reactive-support-cost/).

## Why businesses stay reactive

Monitoring has an upfront cost and no visible output when things are working. Responsibility is unclear: the hosting provider may monitor its own hardware but not your applications, while the support partner may only act when called. Some businesses tried monitoring once, received hundreds of meaningless alerts and switched it off. And because problems are eventually fixed, the cost of late detection is never added up.

## What proactive monitoring looks like

A proportionate setup for a small or mid-sized business has a few layers:

- **Outside-in checks** on the customer-facing services, such as the website, portal, online shop and key integrations, running every few minutes and testing a real action, not just whether the home page loads.
- **Capacity warnings** on disk, memory and processing for each server and database, set well before the limit.
- **Expiry tracking** for certificates, domains, licences and contracts.
- **Error and response-time trends** for the main applications, reviewed monthly.
- **A clear routing rule** for alerts: who receives them, during which hours, and what they are expected to do.

The aim is a small number of alerts that each mean something and lead to an action. Running this routine and reviewing it is part of [managed digital operations](/services/managed-digital-operations/), and it sits within the broader [cloud infrastructure and software](/topics/cloud-infrastructure-and-software/) topic.

## The commercial trigger point

Good moments to act include an outage that customers reported first, a change of support partner, a new customer-facing service going live, or growth that has made downtime more expensive than it used to be. If your support partner cannot show you a monitoring dashboard for your systems today, that is a trigger in itself.

## Practical next actions

1. **Ask who is watching.** Find out exactly what your hosting provider and support partner monitor, how they are alerted and what they do with an alert.
2. **List your critical services.** Identify the customer-facing and staff-facing systems where an outage costs the most.
3. **Add outside-in checks.** Set up scheduled checks that perform a real user action on each critical service.
4. **Set capacity and expiry warnings.** Configure early warnings for disk, memory, certificates and domains on every server and service.
5. **Agree alert routing.** Decide who receives which alerts, in and out of hours, and what response time is expected.
6. **Review monthly.** Look at incidents, near misses and trends each month, and remove alerts that nobody acts on.

## Common questions

### Is monitoring expensive for a small business?

Basic external checks and capacity alerts are often available free or at low cost, and many hosting platforms include monitoring tools. The larger cost is the time to configure them sensibly and to agree who responds.

### Won't we just get flooded with alerts?

Only if every possible measurement triggers a notification. Alert on symptoms that affect users and on capacity that is close to running out, and keep other data for diagnosis rather than alerts.

### Isn't this our hosting provider's job?

Providers usually monitor their own infrastructure, not whether your applications work for your customers. Check your agreement, and assume nothing is monitored until you have seen it.
