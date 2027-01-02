---
hub: impact
record_id: CPS-436
slug: website-outages-discovered-by-customers-before-business-weak-monitoring-revenue-reputation-cost
title: Customers Find Your Website Outage First: The Cost of Weak Monitoring
description: When a store, booking page or form fails at the weekend, the first alert is often a customer message on Monday. Without external monitoring, the delay before anyone notices drives most of the cost.
lead: When a store, booking page or form fails at the weekend, the first alert is often a customer message on Monday. Without external monitoring, the delay before anyone notices drives most of the cost.
category: Digital Infrastructure
published_date: 2027-01-02
updated_date: 2027-01-02
eyebrow: Digital Infrastructure
commercial_domain: Digital Infrastructure
primary_pain: Website, online store and booking outages are discovered by customers before the business because nobody monitors customer-facing services from the outside
primary_cost_mechanism: Downtime cost and revenue loss during undetected outages, paid campaign spend sent to broken pages, longer outages caused by detection delay, reputational damage and possible loss of search visibility
sources:
  - https://sre.google/sre-book/monitoring-distributed-systems/ | https://sre.google/sre-book/monitoring-distributed-systems/
  - https://docs.cloud.google.com/monitoring/uptime-checks/introduction | https://docs.cloud.google.com/monitoring/uptime-checks/introduction
summary: When a store, booking page or form fails at the weekend, the first alert is often a customer message on Monday. Without external monitoring, the delay before anyone notices drives most of the cost.
layout: plain
---
## Hearing about it from a customer

On a Saturday morning, the online store of a Johannesburg homeware retailer stops loading. A hosting certificate has expired, and browsers show a security warning instead of the shop. Nobody at the business notices. On Monday, the marketing manager sees a direct message from a customer asking whether the company has closed down. By then the store has been unreachable for most of a weekend that included a paid social campaign sending traffic to a page nobody could open.

This sequence is common. A website, booking page, customer portal or online store fails, and the business learns about it from a customer, a staff member trying to use it, or a sudden drop in orders noticed days later. The site was business-critical, but nobody was watching it from the outside.

## Why outages go unnoticed

- **The website sits outside internal IT.** It may be built by an agency, hosted by a third party and managed by marketing, so no one treats it as infrastructure to be monitored.
- **Staff do not use it.** Employees work in internal systems. They rarely visit the public site, especially after hours and on weekends.
- **"Up" is not the same as "working".** A homepage can load while checkout, the enquiry form, the login page or the payment step fails.
- **Nobody is set to receive alerts.** Even where a hosting provider sends warnings, they go to an old email address or a developer who has moved on.
- **Problems arrive slowly.** Certificates, domain registrations and hosting plans expire on a date, and the reminder emails are easy to miss.

The existing piece on [infrastructure that is not monitored](/impact/infrastructure-not-monitored-users-report-outages-reactive-operations-downtime-cost/) covers internal systems such as servers and networks. Customer-facing web services need a different kind of monitoring, because the people who notice first are outside the business.

## Watching from the customer's side

Google's site reliability engineering book draws a useful distinction in its chapter on [monitoring distributed systems](https://sre.google/sre-book/monitoring-distributed-systems/). Black-box monitoring tests externally visible behaviour, as a user would experience it, and tells you that something is broken now. White-box monitoring looks at internal measures such as logs and resource use, and helps explain why. The same chapter describes four signals worth watching on any user-facing service: latency, traffic, errors and saturation. It also argues that alerts should be actionable, so people trust them and respond.

For a smaller business, the practical starting point is black-box monitoring: an external service that visits key pages every few minutes from outside the business and raises an alert if they fail. Cloud providers offer this as standard. Google Cloud's documentation on [uptime checks](https://docs.cloud.google.com/monitoring/uptime-checks/introduction) describes checks that send HTTP, HTTPS or TCP requests from locations around the world, validate the response, and trigger alerting policies when a check fails. Many independent monitoring services provide similar checks without needing a cloud account.

## How undetected downtime costs money

### Lost sales and enquiries during the outage

For an online store, every hour of downtime is an hour of lost orders. For a service business, it is enquiries that never arrive. Some customers come back later; many simply go to a competitor whose site works.

### Wasted marketing spend

Paid campaigns and email sends keep running when the site is down. The business pays for clicks that land on an error page, and campaign reports later look like the channel failed.

### Longer outages because detection is late

The time between failure and detection is often longer than the time to fix. An expired certificate may take minutes to renew but stays broken for two days if nobody knows. Detection delay multiplies every other cost.

### Reputation and trust

A broken site, or a security warning, makes customers wonder whether the business is still operating or safe to buy from. When customers report the problem before the business knows about it, it signals that nobody is minding the shop.

### Search visibility

Extended or repeated outages can affect how search engines crawl and rank a site, adding a slower, longer-term cost to the immediate loss.

## An illustrative calculation

These figures are hypothetical. An online store that averages R18,000 of sales a day suffers an outage on a Friday evening that is not detected until Monday morning, about 60 hours. If it loses 70 percent of the sales it would have made in that period, the cost is about R31,500. Add R4,000 of paid campaign spend sent to a dead page, and the outage costs over R35,000. With external monitoring alerting someone within ten minutes, and a fix in an hour, the same failure might have cost a few hundred rand. The value of monitoring lies almost entirely in shortening the detection delay.

## Why it is tolerated

Websites usually work, so monitoring feels like insurance against something rare. The costs of an outage are spread across sales, marketing and reputation, so no single budget owner feels them. And where an agency built the site, the business may assume the agency is watching it, when the agency assumes the business will report problems.

## What better looks like

A business that takes its web services seriously knows which of them matter: the website, online store, booking page, payment page, enquiry forms and customer portal. Each has an external check every few minutes, including checks that confirm key pages contain expected content, not just that they respond. Alerts go to named people by more than one route, with a clear rule for who acts outside office hours. Certificate, domain and hosting renewals are tracked with dates and owners. Form submissions are tested regularly, a problem described in the piece on [website forms failing silently](/impact/website-forms-failing-silently/).

Responsibility is written down, including what the agency or host monitors and what the business monitors. This kind of ongoing oversight is the core of [managed digital operations](/services/managed-digital-operations/), and it connects to wider thinking about [resilience and key-person risk](/topics/resilience-and-key-person-risk/).

## Practical next actions

1. **List your customer-facing web services.** Include the website, store, booking, payment, forms and portal, with who hosts and maintains each.
2. **Set up external uptime checks.** Monitor each key page every few minutes from outside your network, including a content check where possible.
3. **Route alerts to people who will act.** Send alerts to at least two named people by email and phone or messaging, and agree who responds after hours.
4. **Track expiry dates.** Record domain, certificate and hosting renewal dates with an owner and a reminder well before each one.
5. **Test critical journeys weekly.** Submit a test enquiry and, where relevant, walk through checkout to confirm the full journey works.
6. **Agree responsibilities with suppliers.** Confirm in writing what your agency or host monitors, how quickly they respond and how they will tell you.

## Common questions

### Does my hosting provider not already monitor my website?

Hosts usually monitor their servers, not whether your specific pages, forms or checkout work. Ask what they check and who they notify, and assume nothing beyond what is written down.

### How often should a website be checked?

For a business-critical site, every one to five minutes is typical for external checks. The aim is to know about a failure within minutes, not hours.

### Is uptime monitoring expensive?

Basic external checks are inexpensive and sometimes free for a small number of pages. The larger effort is deciding what to check and making sure alerts reach someone who will act.

Every website will fail at some point. The difference between a minor incident and an expensive one is usually how long the business takes to find out, and that is something any business can control.
