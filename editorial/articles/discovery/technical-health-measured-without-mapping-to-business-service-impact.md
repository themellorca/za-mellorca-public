---
hub: discovery
record_id: DISC-325
slug: technical-health-measured-without-mapping-to-business-service-impact
title: Green dashboards, failing services: linking technical health to business impact
description: Servers can be healthy while a business service fails. How to name critical services, rate them, map their dependencies and monitor what users experience.
lead: Servers can be healthy while a business service fails. How to name critical services, rate them, map their dependencies and monitor what users experience.
category: Cloud, Infrastructure & Platform Operations
published_date: 2026-12-21
updated_date: 2026-12-21
eyebrow: Cloud, Infrastructure & Platform Operations
problem_domain: Cloud, Infrastructure & Platform Operations
problem_owner: Infrastructure or cloud platform lead, with business service owners
budget_owner: CIO or CTO
sources:
  - Google SRE - Defining slo: service level objective meaning | https://sre.google/sre-book/service-level-objectives/
  - https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf | https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf
  - What are service tiers? - Jira Service Management Cloud - Atlassian Support | https://support.atlassian.com/jira-service-management-cloud/docs/what-are-service-tiers/
related:
  - Why critical services end up depending on one cloud region by accident | /discovery/critical-services-depend-on-one-cloud-region-by-accident/
  - Why infrastructure changes get made without recording the business impact | /discovery/infrastructure-changes-without-recorded-business-impact/
  - Why cloud resource quotas are only discovered when a deployment fails | /discovery/cloud-resource-quotas-discovered-when-deployments-fail/
summary: Servers can be healthy while a business service fails. How to name critical services, rate them, map their dependencies and monitor what users experience.
layout: plain
---
The infrastructure dashboard on the wall of the IT office is green. Servers are up, CPU is comfortable, disk space is fine, the backup jobs completed overnight. At the same moment, the branch staff in Polokwane cannot finalise vehicle finance applications because a document service that the application depends on is timing out. Nobody in IT knows until the branch manager phones, because nothing on the dashboard measures whether a finance application can be completed. Everything being monitored is healthy. The business service is not.

Then the compliance request arrives. A customer contract, an insurer's questionnaire or a sector regulation asks the business to name its critical services, show how their health is monitored, and explain how quickly an outage would be detected. The IT team can list servers and their uptime. It cannot say which of them a finance application depends on.

## The problem in plain language

Technical health is usually measured component by component: this server, that database, this network link. Business services, such as taking an order, approving a loan, paying suppliers or dispatching a delivery, depend on several of those components at once, plus external services and integrations. When nobody has mapped which components each business service depends on, two things go wrong. Healthy components can hide an unhealthy service, as in the example above. And an alert on a component cannot be ranked, because nobody knows which business service it affects or how much that service matters.

## What infrastructure leaders are actually trying to solve

Infrastructure and platform leads tend to describe this as "monitoring that does not tell us what matters" or "we find out from users". Under pressure from a compliance requirement, they search for ways to classify critical services and report on them. The underlying need is a short list of business services, each with an owner, a criticality rating, a map of what it depends on, and a small number of measures that show whether the service is working for its users.

## Evidence and system mechanism

### Measure what users experience

Google's site reliability engineering book makes the core point in its chapter on [service level objectives](https://sre.google/sre-book/service-level-objectives/): start by thinking about what users care about, not what you can measure. It suggests a handful of representative indicators, such as latency, error rate and availability, defined as the fraction of time a service is usable. A server's CPU load is easy to measure and rarely tells you whether a customer could complete a task. A measure of how many finance applications were completed without error in the last fifteen minutes does.

### Know which services matter and what they depend on

The NIST [Cybersecurity Framework 2.0](https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf) treats this mapping as part of governance, not an optional extra. Its organisational context outcomes include understanding the critical objectives, capabilities and services that external stakeholders depend on, and understanding the outcomes, capabilities and services the organisation itself depends on. Its asset management outcomes include maintaining inventories of systems and supplier services, and prioritising assets based on classification, criticality, resources and impact on the mission. In plain terms: you should be able to name your critical services, the systems behind them, and rank them by business impact.

### Rate services by criticality

Service management tools give this a practical form. Atlassian's documentation on [service tiers](https://support.atlassian.com/jira-service-management-cloud/docs/what-are-service-tiers/) describes labelling every service by how critical it is, with tier 1 reserved for services whose failure would significantly affect customers or the company's bottom line, and lower tiers for services with progressively smaller impact. It also shows tiers driving automation, for example notifying a named person when work is raised against a tier 1 service. Once tiers exist, alerts and incidents can be prioritised by the service they affect, not by whichever component shouted loudest.

## Why this becomes urgent

A new compliance requirement is the most common trigger, because it asks a question the component view cannot answer: which services are critical, and how do you know they are working? Other triggers include a serious outage that monitoring missed, a move to cloud or managed services that changes what IT can see directly, and growth that adds systems faster than anyone documents how they fit together. Recovery planning raises the same question; see [why recovery plans should be organised around business services, not servers](/discovery/why-recovery-plans-should-be-organised-around-business-services-not-servers/).

## The economic consequence

When technical health is not mapped to business services, outages are detected by customers and staff rather than by monitoring, so they last longer. Incident response wastes time working out what is affected. Alerts on low-impact components get the same urgency as alerts on revenue-critical services, which wears out the team. Infrastructure spending is hard to justify or prioritise, because nobody can say which investments protect which services. And compliance responses take weeks of specialist time to assemble, with answers that are hard to defend under scrutiny.

## The root cause

Monitoring was built bottom-up. Each system was monitored when it was installed, using the measures its tools offered by default. Nobody stepped back to define the services the business actually delivers, because that requires business input that infrastructure teams cannot supply alone. A second cause is that dependencies change faster than documentation: a new integration or a supplier service quietly becomes part of a critical path and never appears on any diagram.

## A practical intervention

Name the services first. Work with business leaders to list ten to twenty business services in their language: "process a vehicle finance application", "pay suppliers", "dispatch orders". Give each an accountable business owner and a technical owner.

Rate each service. Use three or four criticality tiers with written definitions based on customer, revenue and regulatory impact. Agree the tiers with the business owners, not just IT.

Map dependencies for the top tier. For each tier 1 service, trace the applications, databases, integrations, network paths and supplier services it relies on. Keep the map in a tool or register that can be updated when things change, not a one-off diagram.

Add one or two user-level measures per critical service. A synthetic transaction, a count of completed business events, or an error rate at the service's front door tells you whether the service is working. Keep component monitoring, but link each component alert to the services it affects.

Report by service. Replace the server-by-server dashboard for management with a short service view: tier, current status, recent incidents and trend. This is also the view compliance requests ask for. The question of [which business systems should be actively monitored](/insights/which-business-systems-should-be-actively-monitored-and-which-can-wait/) becomes easier to answer once tiers exist.

## Diagnostic questions

- Can you list your ten most critical business services and name an owner for each?
- For your most critical service, could you draw every system and supplier it depends on today?
- How did you learn about your last three outages: from monitoring, staff or customers?
- Does an alert tell the on-call person which business service is affected?
- How long would it take to answer a regulator or customer asking how you monitor critical services?

## What good looks like

The business has a short, agreed list of services with owners and tiers. Each critical service has a dependency map and one or two measures of whether it works for its users. Component alerts carry the name of the services they affect and are prioritised by tier. Management sees service health, not server health. A compliance request is answered from an existing register in days, not assembled from scratch over weeks.

## Where Mellorca fits

Mellorca helps businesses define their business services, rate their criticality, map dependencies and set up service-level monitoring through [digital infrastructure](/services/digital-infrastructure/) work, and keeps that view current as part of [managed digital operations](/services/managed-digital-operations/). For related reading, see our [cloud, infrastructure and software](/topics/cloud-infrastructure-and-software/) topic.

## Practical next actions

1. Hold a two-hour workshop with business leaders to list your business services in their own words.
2. Agree three or four written criticality tiers and assign one to each service.
3. Name a business owner and a technical owner for every tier 1 service.
4. Map the dependencies of your top three services, including integrations and supplier services.
5. Add one user-level measure for each of those services and link component alerts to them.
6. Produce a one-page service health report for management and review it monthly.

## Common questions

### Do we need a full configuration management database before we can do this?

No. Start with a simple register of services, owners, tiers and dependencies for the most critical services. A dedicated tool becomes worthwhile once the register is in regular use and changes often.

### Should we stop monitoring servers and databases?

No. Component monitoring remains essential for diagnosis. The change is to link component alerts to the services they affect and to add measures of whether each critical service works for its users.

### Who should decide which services are critical?

Business owners should decide, using written tier definitions, with IT advising on dependencies and feasibility. Criticality set by IT alone tends to reflect technical complexity rather than business impact.

*Method note: this article draws on the Google SRE book, the NIST Cybersecurity Framework 2.0 and one service management vendor's documentation. It does not interpret any specific South African regulation; confirm sector obligations with your compliance adviser. The scenario is illustrative.*
