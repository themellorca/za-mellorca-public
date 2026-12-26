---
hub: patterns
record_id: PAT-345
slug: when-infrastructure-knowledge-lives-with-one-technical-person
title: When Infrastructure Knowledge Lives With One Technical Person
description: One IT person or contractor knows how the servers, cloud accounts, firewall and backups fit together. Nothing is written down, the passwords are theirs, and every outage waits until they answer the phone.
lead: One IT person or contractor knows how the servers, cloud accounts, firewall and backups fit together. Nothing is written down, the passwords are theirs, and every outage waits until they answer the phone.
category: Cloud, Infrastructure & Reliability
published_date: 2026-12-25
updated_date: 2026-12-25
eyebrow: Cloud, Infrastructure & Reliability
pattern_family: Cloud, Infrastructure & Reliability
observable_condition: One IT person or contractor knows how the network, servers, cloud accounts and backups fit together and holds the admin passwords; outages and changes wait for them, and nothing is written down.
primary_identification: Concentrated infrastructure knowledge: infrastructure built and changed by hand over years with no documentation, shared access or second person, so the business depends on one individual to operate and recover its systems.
commercial_value_dimensions: Uptime, resilience, continuity, control of business accounts and capacity for growth
sources:
  - Google SRE Onboarding Guide with a Suggested Learning Path | https://sre.google/sre-book/accelerating-sre-on-call/
  - Architecture strategies for using infrastructure as code - Microsoft Azure Well-Architected Framework | https://learn.microsoft.com/en-us/azure/well-architected/operational-excellence/infrastructure-as-code-design
related:
  - When nobody knows which services depend on which systems | /patterns/when-nobody-knows-which-services-depend-on-which-systems/
  - Why Business Continuity Depends on Dependency Mapping | /patterns/why-business-continuity-depends-on-dependency-mapping/
  - When your website is up but the business process behind it is down | /patterns/when-your-website-is-up-but-the-business-process-behind-it-is-down/
summary: One IT person or contractor knows how the servers, cloud accounts, firewall and backups fit together. Nothing is written down, the passwords are theirs, and every outage waits until they answer the phone.
layout: plain
---
## Observable condition

An engineering consultancy in Gqeberha with about sixty staff has relied on the same IT person for eleven years. He set up the office network, the file server, the firewall, the cloud email tenant, the backup system and the remote access the engineers use on site. He knows which old server still runs the timesheet database, why one firewall rule must never be removed and which cloud account the domain is registered under. None of this is written down. Most of the administrator passwords are in his personal password manager.

The arrangement has worked because he is reliable and always answers. Then he took three weeks' leave overseas. In the second week, remote access stopped working for the site teams. The directors discovered that nobody else could sign in to the firewall, that the outside support company they called had no documentation to work from, and that renewing the security certificate that had expired required access to an account only he controlled. Site reports were delayed for four days.

## Realisation

The realisation is that the business does not fully own its own infrastructure. It owns the hardware and pays for the subscriptions, but the knowledge of how they fit together, and often the access to change them, belongs to one person. That person is not the problem; they are usually the reason things work. The problem is that the business has made its continuity depend on one individual's memory, availability and goodwill.

Infrastructure is a particularly sharp case of key-person risk, because it underpins everything else. When the person who understands the network or the cloud accounts is unavailable, a small fault can stop the whole business, and nobody else can even begin to diagnose it.

**Realisation prompt:** ask who, other than your IT person, could sign in to your firewall, cloud admin console and domain registrar today.

## Identification

This is a pattern of concentrated infrastructure knowledge. The visible symptom is that every infrastructure question, change and outage goes to one person, and that work waits when they are unavailable. The common assumption is that this is the natural arrangement for a smaller business that cannot afford an IT team. The structural cause is that infrastructure was built and changed by hand over many years, with no documentation, no shared access and no second person ever expected to understand it.

It is a specific form of the problem described in [why procedure knowledge disappears when someone leaves](/patterns/why-procedure-knowledge-disappears-when-someone-leaves/). The difference is the blast radius: when infrastructure knowledge is concentrated, the risk is not one slow process but the availability of every system at once, and often the business's ability to reach its own accounts.

## Diagnosis

- **Undocumented configuration.** How the network, servers and cloud services are set up exists only in the systems themselves and in one person's head.
- **Personal control of admin access.** Administrator passwords, recovery email addresses and registrar accounts are held by an individual rather than the business.
- **Changes made by hand.** Infrastructure is built and adjusted manually, so there is no record of what was changed, when or why.
- **No second person.** Nobody else has ever been expected or trained to handle an outage, even with guidance.
- **Single supplier relationships.** Vendor and support contacts go through one person, so others do not know who to call or what is covered.

## Commercial impact

The commercial value at stake is uptime, resilience and continuity. Outages last longer when the one person who understands the infrastructure is on leave, ill or busy, and some cannot be resolved at all without them. For a consultancy whose engineers depend on remote access from site, days of disruption mean delayed reports, frustrated clients and fees at risk.

There is also exposure the business may not see. If the person leaves on bad terms, falls ill or simply moves on, the business may lose access to its own domain, email tenant or backups. Recovering control of accounts held in an individual's name can take weeks.

Growth suffers too. New offices, new systems and security improvements all wait for one person's capacity, and that person is usually also handling every day-to-day support request.

## Common misidentification

The first misreading is to see the IT person as the risk and plan to replace them. Their knowledge is the business's most valuable infrastructure asset; the aim is to capture and share it, ideally with their full involvement.

The second is to ask them to write everything down in their spare time. Documentation produced as an afterthought is rarely finished. It needs dedicated time and a clear structure.

The third is to assume an outside support contract solves the problem. A support company cannot help quickly with infrastructure it has never seen and has no documentation for.

## Possibility

The possibility is infrastructure that the business owns in knowledge as well as in hardware: documented, accessible to more than one person and, where possible, defined in code so its configuration is recorded by default.

Large technology teams treat compartmentalised expertise as a known risk. The Google Site Reliability Engineering book chapter on [accelerating engineers to on-call](https://sre.google/sre-book/accelerating-sre-on-call/) lists creating experts whose knowledge is compartmentalised as an anti-pattern, and describes practical remedies such as checklists that name the systems, experts and documents for each technology, shadowing and regular practice scenarios. Microsoft's Well-Architected guidance on [infrastructure as code](https://learn.microsoft.com/en-us/azure/well-architected/operational-excellence/infrastructure-as-code-design) recommends deploying infrastructure and configuration changes through code and minimising and clearly documenting any manual steps, which also leaves a record anyone authorised can read.

## Intervention

Secure access first. Move administrator accounts, registrar logins and recovery addresses into a business-owned password vault, with at least two people able to reach them in an emergency. Make sure the domain, email tenant and cloud accounts are registered to the business, not an individual.

Then capture the knowledge with the person who holds it. Give them dedicated time to document the essentials: a network diagram, a list of systems and what they do, supplier and support contacts, renewal dates and step-by-step procedures for the most likely failures.

Next, add a second person. That can be an internal staff member or an outside provider who shadows the work, handles changes under guidance and takes the lead in a practice outage while the primary person observes.

Over time, move routine changes into documented, scripted or code-defined processes, so the configuration is recorded as it changes rather than reconstructed afterwards.

## Practical next actions

1. List every administrator account, registrar and cloud console, and record who can access each one today.
2. Move critical credentials into a business-owned vault with emergency access for at least two people.
3. Confirm your domain, email tenant and cloud accounts are registered to the business.
4. Give your IT person dedicated time to produce a network diagram, system list and failure procedures.
5. Nominate a second person or provider to shadow infrastructure work and practise handling an outage.
6. Agree that future infrastructure changes are documented or scripted as they are made.

## Common questions

### We are a small business. Is one IT person not normal?

It is common and often sensible. The risk is not having one person but having only one person who knows and can access everything. Shared access and basic documentation remove most of that risk at modest cost.

### How do we raise this without seeming to distrust our IT person?

Frame it as protecting them as well as the business: they should be able to take leave without being called. Involve them in designing the documentation and choosing the second person.

### What should be documented first?

Start with access and recovery: where admin accounts are, who can reach them, how to restore the most critical systems and who to call for each supplier. Detail can follow.

## Diagnostic questions

- Who else could sign in to your firewall, cloud admin console and domain registrar today?
- Are any critical accounts registered to a personal email address?
- Is there a current diagram of your network and a list of your systems?
- Has anyone other than your IT person ever handled an outage?
- Could an outside provider take over your infrastructure tomorrow with what is written down?

## Bottom line

When infrastructure knowledge lives with one person, the whole business runs on their availability. The fix is not to replace them but to share what they know: secure business-owned access, documentation written with their help, a trained second person and changes recorded as they happen. Then a holiday or a resignation stops being a risk to every system at once.

## Article summary

If every outage waits for one technical person to answer the phone, your infrastructure depends on an individual rather than the business. Sharing access and knowledge protects uptime and continuity. Read more on [resilience and key-person risk](/topics/resilience-and-key-person-risk/), see how our [managed digital operations](/services/managed-digital-operations/) service can act as a documented second pair of hands, or request an [infrastructure review](/infrastructure-review/). If this sounds familiar, [start a conversation](/contact/) about reducing your dependence on one person.
