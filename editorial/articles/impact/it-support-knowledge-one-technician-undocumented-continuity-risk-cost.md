---
hub: impact
record_id: CPS-223
slug: it-support-knowledge-one-technician-undocumented-continuity-risk-cost
title: When Only One Technician Knows: The Cost of Undocumented IT Support
description: One person knows how the printers are set up, why the accounting package needs a special fix and which password opens the firewall. When that person is ill, on leave or gone, every problem takes longer and some cannot be solved at all.
lead: One person knows how the printers are set up, why the accounting package needs a special fix and which password opens the firewall. When that person is ill, on leave or gone, every problem takes longer and some cannot be solved at all.
category: Technology Operations
published_date: 2026-12-21
updated_date: 2026-12-21
eyebrow: Technology Operations
commercial_domain: Technology Operations
primary_pain: How systems are set up, how recurring problems are fixed and where critical settings and access details live is known only to one technician
primary_cost_mechanism: Longer outages and slower fixes when the technician is unavailable, higher fees for a new provider to rediscover the environment, repeated diagnosis of the same problems, and continuity risk if the person leaves
sources:
  - Technique 1.1: Capture Knowledge in the Moment | https://library.serviceinnovation.org/KCS/KCS_v6/KCS_v6_Practices_Guide/030/030/010/010
  - Developing your IT recovery plan (ITSAP.40.004) - Canadian Centre for Cyber Security | https://cyber.gc.ca/en/guidance/developing-your-it-recovery-plan-itsap40004
related:
  - Connected but Undocumented: The Cost of Integrations Only One Person Understands | /impact/system-connections-undocumented-maintenance-outages-individual-dependency-cost/
  - Change One System, Break Three Others: The Cost of Undocumented Dependencies | /impact/changing-one-application-breaks-other-processes-undocumented-dependency-cost/
  - IT Support Fixing the Same Device Problems Every Month: The Cost of Recurring Incidents | /impact/it-support-fixing-same-device-problems-repeatedly-recurring-incidents-cost/
summary: One person knows how the printers are set up, why the accounting package needs a special fix and which password opens the firewall. When that person is ill, on leave or gone, every problem takes longer and some cannot be solved at all.
layout: plain
---
## The week Sipho was on leave

A 35-person manufacturer in Pinetown has one in-house IT person, Sipho, who has been there for nine years. He set up the network, knows which workstation runs the label printer software and remembers the fix for the stock system when it locks up after a power cut. In the week he took his annual leave, load shedding caused exactly that lock-up. Nobody knew the fix. The outsourced provider they phoned had never seen the system, spent most of a day investigating and finally reached Sipho on his cellphone at the coast. Production labels were delayed for a day and a half.

Sipho is good at his job. The problem is that everything he knows is in his head, and the business has quietly made itself dependent on his availability.

## How knowledge ends up in one head

- **The technician fixes and moves on.** There is always a next problem, so solutions are never written down.
- **Documentation feels like extra work.** Writing a procedure after the fact takes time that nobody has scheduled.
- **Nobody asks for it.** Managers see problems being solved and assume that is enough.
- **Access accumulates.** Administrator passwords, vendor contacts and licence keys are stored wherever the technician put them.
- **Workarounds become permanent.** A temporary fix from three years ago is now part of how the system works, and only one person remembers it.

## Capturing knowledge as work is done

The service management community has a well-tested answer. The Knowledge-Centered Service method published by the Consortium for Service Innovation recommends that knowledge be [captured in the moment](https://library.serviceinnovation.org/KCS/KCS_v6/KCS_v6_Practices_Guide/030/030/010/010), while a request is being worked, rather than documented afterwards. Articles are started from the first description of the problem and refined as the resolution emerges, and the requester's context is captured along with the fix. The practical lesson for a small business is that documentation should be a by-product of support, not a separate project.

Recovery planning guidance makes the same point from the continuity angle. The Canadian Centre for Cyber Security's guidance on [developing an IT recovery plan](https://cyber.gc.ca/en/guidance/developing-your-it-recovery-plan-itsap40004) calls for an inventory of hardware and software, defined roles and responsibilities, and training so that staff know their roles and the order of operations. A plan that only one person can carry out is not much of a plan.

## How the dependency turns into cost

The figures below are illustrative.

### Slower fixes when the technician is away

If a problem that takes the regular technician 30 minutes takes an outsider four hours, every absence multiplies support cost and downtime. Over 25 days of leave and sick leave a year, a handful of such incidents can easily cost R20,000 to R40,000 in external fees and lost work.

### Repeated diagnosis

Without written fixes, recurring problems are diagnosed from scratch, even by the same person after a long gap. This is the technical version of the pattern in [support teams answering the same questions daily](/impact/support-teams-answering-same-questions-daily-undocumented-knowledge-labour-cost/).

### Expensive handovers

When the technician resigns or a new provider takes over, the first months are spent rediscovering how things work. Providers charge for that discovery, and mistakes made during it cause outages.

### Continuity and security risk

If the only person with administrator access is unavailable during a serious incident, recovery stalls. The broader risk is set out in [key-person operational dependency](/impact/key-person-operational-dependency/), and the outsourced variant in [technology knowledge held only by an outside provider](/impact/technology-knowledge-held-only-by-outside-provider-supplier-lock-in-cost/).

## Why businesses tolerate it

The technician is reliable, so the risk feels theoretical. Asking someone to document their knowledge can feel like a vote of no confidence. And writing everything down at once is daunting, so it never starts. Meanwhile the dependency grows with every year of service. Reducing this kind of single-person risk sits at the heart of [resilience and key-person risk](/topics/resilience-and-key-person-risk/).

There is a commercial side too. A business that cannot explain its own systems is in a weak position when negotiating with providers, because whoever holds the knowledge sets the terms. Documentation that the business owns makes it possible to compare quotes, change providers or bring in extra help without paying for weeks of rediscovery first.

## The commercial trigger point

Common triggers are an extended absence, a resignation, a near-miss during an outage, a change of IT provider or a business sale or investment where buyers ask about operational risk. The best trigger is the absence that has not happened yet.

## What better looks like

In a resilient setup, the technician keeps a simple shared knowledge base, written as problems are solved. It includes a network diagram, a list of systems and what they do, recurring problems and their fixes, vendor contacts and support contract numbers, and step-by-step procedures for common tasks. Administrator credentials are stored in a business password manager with emergency access for a second named person. Each quarter, someone other than the technician tries to follow two procedures, and any gaps are fixed. A [managed digital operations](/services/managed-digital-operations/) arrangement can provide that second pair of hands and keep the documentation current.

## Practical next actions

1. **Start a shared knowledge space.** Choose one place, such as a shared notebook or wiki, that the business owns.
2. **Capture as you fix.** Ask the technician to write a short note for every non-trivial problem solved from now on, including the symptom and the fix.
3. **Document the top ten.** List the ten most common or most critical tasks and write a step-by-step procedure for each.
4. **Secure the keys.** Move administrator passwords, licence keys and vendor contacts into a business password manager with a second authorised person.
5. **Test with someone else.** Each quarter, have another person follow two procedures and update them where they fail.
6. **Make it part of the role.** Include documentation in the technician's job description and in any provider contract.

## Common questions

### Will our technician see this as distrust?

Framed properly, it protects them too. Good documentation means fewer calls on leave and less pressure to be always available.

### How much documentation is enough?

Enough for a competent outsider to keep the business running for two weeks without calling the technician. Start with the most critical systems and the most frequent problems.

### Who should own the documentation if IT is outsourced?

The business should own it and hold a copy, even if the provider writes and maintains it. Make access to it a contract requirement.
