---
hub: patterns
record_id: PAT-350
slug: why-resilient-digital-operations-start-before-the-incident
title: Why Resilient Digital Operations Start Before the Incident
description: When nobody knows who leads, who fixes and who tells clients, a four-hour outage becomes a day of chaos. Resilience is decided by preparation, not improvisation.
lead: When nobody knows who leads, who fixes and who tells clients, a four-hour outage becomes a day of chaos. Resilience is decided by preparation, not improvisation.
category: Cloud, Infrastructure & Reliability
published_date: 2026-12-26
updated_date: 2026-12-26
eyebrow: Cloud, Infrastructure & Reliability
pattern_family: Cloud, Infrastructure & Reliability
observable_condition: During outages nobody is clearly in charge, several people change systems at once, managers interrupt the fixer and clients hear nothing for hours.
primary_identification: Reactive-only resilience: no defined incident roles, declaration criteria, prepared communication or practice, so every incident is organised from scratch.
commercial_value_dimensions: Resilience, uptime, client trust and reputation
sources:
  - SP 800-61 Rev. 3, Incident Response Recommendations and Considerations for Cybersecurity Risk Management: A CSF 2.0 Community Profile - CSRC | https://csrc.nist.gov/pubs/sp/800/61/r3/final
  - Google SRE - Incident Management: Key to Restore Operations | https://sre.google/sre-book/managing-incidents/
related:
  - When nobody knows which services depend on which systems | /patterns/when-nobody-knows-which-services-depend-on-which-systems/
  - When one unmonitored component can stop a critical service | /patterns/when-one-unmonitored-component-can-stop-a-critical-service/
  - The Pattern Behind Recurring Outages Nobody Permanently Fixes | /patterns/the-pattern-behind-recurring-outages-nobody-permanently-fixes/
summary: When nobody knows who leads, who fixes and who tells clients, a four-hour outage becomes a day of chaos. Resilience is decided by preparation, not improvisation.
layout: plain
---
## Observable condition

A medical billing company in Bloemfontein processes claims for over a hundred practices. One Thursday afternoon its claims platform stops submitting to medical schemes. The developer on duty starts investigating. The operations manager phones the hosting provider. The managing director, hearing from a client, calls the developer every fifteen minutes for an update. Two staff members restart servers they believe might help. A practice manager posts on social media that claims are not going through. Nobody is sure who should tell clients what, or when.

The fault, a failed connection certificate, is fixed after four hours. The post-incident conversation focuses on the certificate. Nobody discusses why the developer was interrupted constantly, why servers were restarted without agreement, why clients heard nothing for three hours, or why there was no list of who to call at the scheme switch. The next incident, a month later, unfolds the same way.

## Realisation

The realisation is that resilience is mostly decided before the incident starts. The quality of the response depends on preparation: who is in charge, who fixes, who communicates, where people coordinate and what has already been practised. A business that only thinks about incidents while they are happening relies on improvisation under pressure, and improvisation is slow, noisy and inconsistent.

NIST makes this point in its updated incident response guidance. [NIST SP 800-61 Revision 3](https://csrc.nist.gov/pubs/sp/800/61/r3/final), published in April 2025, frames incident response as part of broader cybersecurity risk management and argues that integrating it helps organisations prepare for incidents, reduce how often they happen and how much damage they cause, and respond and recover more efficiently. The emphasis has shifted from the response itself to the preparation around it.

**Realisation prompt:** think of your last outage and write down who decided what to do, who told clients and how they knew it was their job.

## Identification

This is a pattern of reactive-only resilience. The visible symptom is incidents that feel chaotic: duplicated effort, constant interruptions, uncoordinated changes and silence towards customers. The common assumption is that the chaos is caused by the severity of the fault. The structural cause is the absence of prepared roles, procedures, communication templates and practice, so each incident is organised from scratch by whoever happens to be present.

It differs from [why backups do not equal business resilience](/patterns/why-backups-do-not-equal-business-resilience/). That pattern is about recovering data and systems. This one is about the human and organisational response: how the business coordinates, decides and communicates when something goes wrong.

## Diagnosis

- **No defined incident roles.** It is unclear who leads, who fixes and who communicates, so senior people step in informally and interrupt the fixers.
- **No agreed point to declare an incident.** Problems simmer for hours before anyone treats them as serious.
- **Uncontrolled changes.** Several people make changes at once without telling each other, sometimes making the problem worse.
- **No prepared communication.** There are no templates or channels for telling clients what is happening.
- **No practice.** The response has never been rehearsed, so the first time people use it is during a real incident.
- **Learning limited to the fault.** Reviews fix the technical cause but not the response problems.

## Commercial impact

The commercial value at stake is resilience, uptime and client trust. Poorly coordinated incidents last longer. Every hour of an outage in a claims, booking or payment platform is revenue delayed or lost for the business and often for its clients.

Reputation is shaped by communication more than by the fault. Clients tend to forgive a well-handled outage; they remember being left uninformed. Silence pushes them to phone, email and post publicly, adding load and damaging trust.

Costs compound. Uncoordinated changes can turn a small fault into a larger one. Senior staff are drawn into every incident. And because the response is never improved, each incident costs roughly the same as the last.

## Common misidentification

The first misreading is that better technology will prevent the next incident. Prevention matters, but no system is perfect, and the response will be needed eventually.

The second is that incident procedures are only for large organisations. A smaller business needs a lighter version, but the questions of who leads, who fixes and who communicates still apply.

The third is that writing a plan is enough. A plan nobody has practised is rarely followed under pressure.

## Possibility

The possibility is to prepare a simple, practised incident response before it is needed. Google's site reliability engineers describe in [managing incidents](https://sre.google/sre-book/managing-incidents/) a small set of roles: an incident commander who holds the overall picture, an operations lead who is the only person changing systems, and a communications lead who keeps stakeholders informed. They recommend a single place to coordinate, a live incident document, clear criteria for declaring an incident, and preparing and practising procedures in advance.

In a smaller business, one person may hold more than one role, but separating fixing from communicating and coordinating already removes most of the chaos.

## Intervention

Define the roles and name people for them, including deputies. Agree that only the fixing role changes systems during an incident and that managers seek updates from the communications role, not the fixer.

Agree when an incident is declared, for example when clients are affected or a problem is unsolved after an hour. Set up one coordination channel and a simple incident record.

Prepare communication in advance: templates for client notices, a list of key contacts at providers and partners, and a schedule for updates.

Practise. Run a short tabletop exercise each quarter using a realistic scenario. After every real incident, review the response as well as the technical cause, and update the procedure.

## Practical next actions

1. Name an incident lead, a fixer and a communicator, with deputies for each.
2. Agree the criteria for declaring an incident.
3. Set up one coordination channel and an incident record template.
4. Prepare client notification templates and a contact list for key providers.
5. Run a one-hour tabletop exercise on a realistic outage this quarter.
6. Include the response, not only the fault, in every post-incident review.

## Common questions

### We are a small team. Can one person do all the roles?

In very small teams, roles will overlap. Even so, separating the person fixing from the person communicating, even if that is the owner, prevents the fixer from being interrupted constantly.

### How often should we practise?

A short exercise each quarter is a reasonable start. Proficiency fades when procedures are not used, so regular practice matters more than a long annual session.

### What should we tell clients during an outage?

Tell them what is affected, that you are working on it and when they will next hear from you. Regular honest updates are more valuable than detailed technical explanations.

## Diagnostic questions

- In your last incident, who was in charge, and did everyone know it?
- How long did it take before clients received their first update?
- Were systems changed by more than one person without coordination?
- Do you have contact details for key providers ready before you need them?
- When did you last practise your incident response?

## Bottom line

Resilience is built before the incident. Defined roles, a declared starting point, prepared communication and regular practice turn chaotic outages into coordinated responses that end sooner and protect client trust. The fault will be different each time; the preparation is what makes the response reliable.

## Article summary

If your outages feel chaotic, the problem is preparation as much as technology. A simple, practised incident response protects uptime, revenue and reputation. Read more on [resilience and key-person risk](/topics/resilience-and-key-person-risk/), see how our [managed digital operations](/services/managed-digital-operations/) service supports incident readiness, or read [the hidden commercial cost of fragile infrastructure](/patterns/the-hidden-commercial-cost-of-fragile-infrastructure/). If this sounds familiar, [start a conversation](/contact/).
