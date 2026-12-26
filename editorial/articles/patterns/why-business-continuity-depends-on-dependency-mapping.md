---
hub: patterns
record_id: PAT-344
slug: why-business-continuity-depends-on-dependency-mapping
title: Why Business Continuity Depends on Dependency Mapping
description: Continuity plans list systems and backups, but a business stops when a sign-in service, a supplier feed or one shared connection fails. Without mapping what each process relies on, plans protect the wrong things.
lead: Continuity plans list systems and backups, but a business stops when a sign-in service, a supplier feed or one shared connection fails. Without mapping what each process relies on, plans protect the wrong things.
category: Cloud, Infrastructure & Reliability
published_date: 2026-12-25
updated_date: 2026-12-25
eyebrow: Cloud, Infrastructure & Reliability
pattern_family: Cloud, Infrastructure & Reliability
observable_condition: Outages keep coming from components the continuity plan never mentioned, such as a sign-in service, an external switch or a single internet link, while the protected main system is fine.
primary_identification: Continuity planning without dependency mapping: plans start from a list of systems rather than business processes, so the shared, external and historical dependencies that actually stop the business are never identified or protected.
commercial_value_dimensions: Uptime, revenue protection, resilience, recovery speed and allocation of continuity spending
sources:
  - https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-34r1.pdf | https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-34r1.pdf
  - Architecture strategies for identifying and rating flows - Microsoft Azure Well-Architected Framework | https://learn.microsoft.com/en-us/azure/well-architected/reliability/identify-flows
related:
  - When one unmonitored component can stop a critical service | /patterns/when-one-unmonitored-component-can-stop-a-critical-service/
  - The Pattern Behind Recurring Outages Nobody Permanently Fixes | /patterns/the-pattern-behind-recurring-outages-nobody-permanently-fixes/
  - When Infrastructure Knowledge Lives With One Technical Person | /patterns/when-infrastructure-knowledge-lives-with-one-technical-person/
summary: Continuity plans list systems and backups, but a business stops when a sign-in service, a supplier feed or one shared connection fails. Without mapping what each process relies on, plans protect the wrong things.
layout: plain
---
## Observable condition

A regional chain of pharmacies in KwaZulu-Natal has a continuity plan that covers its dispensing system in detail. The servers are backed up, there is a standby copy in the cloud and the vendor has a support contract. Then, on a busy Friday, every branch stopped dispensing for three hours. The dispensing system was fine. What failed was the claims switch that checks patients' medical aid cover before dispensing, reached through one internet link at head office that all branches route through.

Nobody had written that dependency down. The continuity plan listed systems, not the chain of services each business process needs to work. The claims switch belonged to a third party, the network route was set up years ago by a former contractor, and the branches had no agreed way to dispense and capture claims later when the check was unavailable.

## Realisation

The realisation is that a business does not run on systems. It runs on processes, and each process depends on a chain of systems, services, suppliers, connections and people. Continuity is only as strong as the weakest link in that chain. A plan that protects the obvious main system while ignoring the sign-in service, the payment gateway, the supplier feed or the single internet line in front of it protects the wrong thing.

Those weak links are usually invisible until they fail, because they are shared, external or set up long ago. Mapping them is unglamorous work, but it is the foundation on which every other continuity decision rests.

**Realisation prompt:** pick your most important daily process and list everything that has to be working for it to complete, including outside services, connections, devices and people.

## Identification

This is a pattern of continuity planning without dependency mapping. The visible symptom is outages that the continuity plan did not anticipate, often caused by something other than the main business system. The common assumption is that protecting the core system protects the business. The structural cause is that planning starts from a list of systems rather than from business processes, so the supporting services, shared components and external providers each process needs are never identified or protected.

It builds on [when nobody knows which services depend on which systems](/patterns/when-nobody-knows-which-services-depend-on-which-systems/), which describes the technical blind spot. This pattern is about what that blind spot does to continuity planning: recovery effort and money go to the components people know about, while the business actually stops at the ones nobody mapped.

## Diagnosis

- **System-first planning.** The continuity plan is organised around servers and applications rather than the processes the business must keep running.
- **Shared services overlooked.** Sign-in services, internet links, email, DNS and payment gateways support many processes but appear in no plan.
- **External providers assumed.** Third-party switches, banks, couriers and software services are treated as always available, with no fallback.
- **No manual fallback.** There is no agreed way for a process to keep going, even in reduced form, when one dependency fails.
- **Undocumented history.** Connections and integrations set up by former staff or contractors exist only in configuration, not in any document.

## Commercial impact

The commercial value at stake is uptime, revenue protection and resilience. When a hidden dependency fails, the whole process stops, not just one component. For a pharmacy chain, every hour of stopped dispensing is lost sales, patients sent elsewhere and pressure on staff at every branch at once.

Continuity spending is misallocated. Money goes into redundancy for the main system while a single unprotected link takes everything down. The business believes it is resilient, so the real exposure is never funded.

Recovery is slower. Without a map, diagnosis starts from scratch during the incident, with staff guessing which of many services has failed and who to call about it.

## Common misidentification

The first misreading is to treat the incident as bad luck with a supplier. The supplier failure was predictable; what was missing was knowledge of the dependency and a plan for it.

The second is to add redundancy everywhere. Without a map that ranks processes by business impact, spending follows whichever failure happened most recently rather than where the risk is greatest.

The third is to hand the mapping to IT alone. Technical staff know the systems, but process owners know which steps the business cannot do without and what a workable fallback looks like.

## Possibility

The possibility is continuity planning that starts from business processes and maps down to every dependency. Each critical process gets a clear picture of what it needs, which links are single points of failure, which are outside the business's control and what the fallback is when each one fails.

Recognised guidance follows this order. The US National Institute of Standards and Technology's [contingency planning guide, SP 800-34](https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-34r1.pdf), describes a business impact analysis that first identifies business processes and the impact of disruption, then the resources and interdependencies needed to resume them, and then recovery priorities. Microsoft's Well-Architected guidance on [identifying and rating flows](https://learn.microsoft.com/en-us/azure/well-architected/reliability/identify-flows) recommends mapping each flow step by step, documenting dependencies on shared platform services such as identity, networking and messaging, and assigning each flow a criticality rating based on business impact.

## Intervention

Start with processes, not systems. With the managers who run them, list the five or six processes the business cannot stop for more than a few hours, such as taking orders, dispensing, invoicing or paying staff, and agree how long each can tolerate an outage.

For each process, walk through it step by step and record every dependency: applications, sign-in services, internet links, devices, external providers, data feeds and the people with the knowledge to run them. Mark which are shared across processes and which have no alternative.

Then decide, for each single point of failure, whether to add redundancy, agree a manual fallback or accept the risk knowingly. A second internet link, an offline capture procedure or an alternate supplier is often cheaper than further protection for the main system.

Finally, keep the map alive. Update it when systems, suppliers or integrations change, and use it to guide recovery exercises.

## Practical next actions

1. List the processes your business cannot stop for more than a few hours and agree tolerable downtime for each.
2. Walk each process step by step and record every system, service, connection, provider and person it needs.
3. Highlight shared dependencies, such as sign-in and internet links, that affect several processes at once.
4. Identify single points of failure and choose redundancy, a manual fallback or knowing acceptance for each.
5. Write simple fallback procedures so staff can keep critical processes going in reduced form.
6. Review the map whenever systems, suppliers or integrations change.

## Common questions

### How detailed does a dependency map need to be?

Detailed enough to show every link a critical process cannot work without. Start with the most important processes and keep it simple; a clear table or diagram is more useful than an exhaustive inventory nobody maintains.

### What about services we do not control?

You cannot prevent their failures, but you can plan for them. Know their support contacts and service commitments, consider alternatives for critical ones, and agree a manual fallback for when they are down.

### Who should own the dependency map?

Ownership works best when shared: process owners confirm what each process needs, and technical staff or a provider maintain the system detail. One person should be responsible for keeping it current.

## Diagnostic questions

- Is your continuity plan organised around processes or around systems?
- Which outside services would stop your most important process if they failed?
- How many of your processes depend on a single internet link or sign-in service?
- Do staff have an agreed fallback when a critical dependency is unavailable?
- When was your list of dependencies last updated?

## Bottom line

Business continuity fails at the dependencies nobody mapped. Starting from processes, tracing every system, service, provider and person they rely on, and planning for each single point of failure lets the business protect what actually stops it, rather than only what it already knows about.

## Article summary

If your continuity plan protects your main system but outages keep coming from somewhere else, you are missing a dependency map. Mapping what each critical process relies on protects uptime and directs resilience spending where it matters. Read more on [resilience and key-person risk](/topics/resilience-and-key-person-risk/), see [why a small technical failure can stop the whole business](/patterns/why-does-a-small-technical-failure-stop-the-whole-business/), or ask about our [digital systems audit](/services/digital-systems-audit/). If this sounds familiar, [start a conversation](/contact/) about mapping the dependencies your business runs on.
