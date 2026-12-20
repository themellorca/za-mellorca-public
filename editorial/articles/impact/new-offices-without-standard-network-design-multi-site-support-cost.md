---
hub: impact
record_id: CPS-194
slug: new-offices-without-standard-network-design-multi-site-support-cost
title: Every Branch Built Differently: The Cost of Non-Standard Office Networks
description: When each new branch gets whatever equipment and settings a local installer prefers, support, security and every later project cost more. A simple site template stops the business paying to relearn each network.
lead: When each new branch gets whatever equipment and settings a local installer prefers, support, security and every later project cost more. A simple site template stops the business paying to relearn each network.
category: Digital Infrastructure
published_date: 2026-12-20
updated_date: 2026-12-20
eyebrow: Digital Infrastructure
commercial_domain: Digital Infrastructure
primary_pain: Each new office is set up with different equipment, address ranges, security settings and suppliers, so no two sites work the same way
primary_cost_mechanism: Extra technician time to understand each site, slower and more expensive multi-site projects, uneven security across connected sites, and duplicate equipment and support contracts without volume pricing or shared spares
sources:
  - IT Disaster Recovery Plan | https://www.ready.gov/it-disaster-recovery-plan
  - Securing Network Infrastructure Devices - CISA | https://www.cisa.gov/news-events/news/securing-network-infrastructure-devices
  - Network security fundamentals | https://www.ncsc.gov.uk/guidance/network-security-fundamentals
related:
  - No map of the network: The support and downtime cost of guesswork | /impact/no-documented-network-map-equipment-connections-support-downtime-cost/
  - Premium plans for basic work: The cost of overbuying software | /impact/premium-software-plans-basic-needs-overbuying-cost/
  - Old computers kept too long: The false saving on hardware | /impact/ageing-computers-false-hardware-savings-cost/
summary: When each new branch gets whatever equipment and settings a local installer prefers, support, security and every later project cost more. A simple site template stops the business paying to relearn each network.
layout: plain
---
## Three branches, three different networks

A medical supplies distributor opened its head office in Pretoria ten years ago, a Durban branch five years later and a Cape Town depot last year. Each site was set up in a hurry by whichever local installer was available. Pretoria runs business-grade switches and a firewall chosen by its first IT contractor. Durban uses an internet provider's router with two consumer access points added later. Cape Town has a different brand of firewall, its own address range that clashes with head office, and Wi-Fi names and passwords nobody at head office knows. When the business wanted to connect all three sites to its stock system, the project took months instead of weeks, because each network had to be understood from scratch.

This is the pain of opening new offices without a standard network design. Every site works on its own terms, but the business pays for that independence every time something needs support, changing or securing.

## Why each site ends up different

Branch openings are driven by leases, staff and customers. The network is one item on a long list, often handled in the final week before opening. The quickest route is to let a local installer supply whatever they normally use. Nobody writes down a standard because nobody has been asked to. Over time the differences compound:

- **Different equipment brands**, each with its own management console, passwords and update process.
- **Different address schemes**, which clash when sites are linked to each other or to a central system.
- **Different security settings**, so one site may separate guests and payment devices while another does not.
- **Different suppliers**, each holding the only copy of the configuration for their site.
- **Different naming**, so support staff cannot tell from a device name what it is or where it sits.

## What standardisation offers

The US government's Ready.gov guidance on [IT disaster recovery planning](https://www.ready.gov/it-disaster-recovery-plan) begins with an inventory of hardware, software and data, and notes that standardised hardware makes it easier to replicate and reimage replacement equipment. The same logic applies to networks. When every branch uses the same design, a failed device can be replaced from a known template, and a technician who understands one site understands them all.

Security guidance points the same way. The US Cybersecurity and Infrastructure Security Agency's advice on [securing network infrastructure devices](https://www.cisa.gov/news-events/news/securing-network-infrastructure-devices) recommends segmenting networks by function, changing vendor default settings and backing up device configurations offline. Applying those controls once, in a standard design, is far cheaper than retrofitting them site by site. The UK NCSC's [network security fundamentals](https://www.ncsc.gov.uk/guidance/network-security-fundamentals) add that knowing every asset on the network is a basic step towards security and resilience, which is much easier when every site follows the same pattern.

## How inconsistency becomes cost

The figures below are illustrative.

### Support that starts from zero every time

If a support call at an unfamiliar branch takes an extra hour of discovery, and a business with four branches logs ten network-related calls a month, that is ten hours of avoidable technician time. At R650 an hour, that is R6,500 a month, or R78,000 a year, before counting the waiting time of the staff who are affected.

### Projects that cost more and take longer

Linking sites, rolling out a new phone system or moving to a cloud application all touch every network. With four different designs, each change is effectively four projects. Clashing address ranges alone can require re-addressing an entire site before it can join a shared network.

### Uneven security

The weakest site sets the level of risk for the whole business if the sites are connected. A branch with default passwords on its router or no separation for card machines exposes systems at head office too.

### Duplicate spending and lost buying power

Buying different equipment for every site means no volume pricing, no shared spares and multiple support contracts. A failed switch at one branch cannot be replaced from another branch's spare stock because the models differ.

## Why the problem persists

Each branch was a reasonable decision at the time. The cost of inconsistency is spread across many small support calls and slow projects, so it never appears as one line in the accounts. Head office may not even know how different the sites are until a project forces a comparison. The same pattern of copying whatever exists into each new location appears in [opening new branches with inconsistent processes](/impact/opening-new-branches-copying-inconsistent-processes-scaling-bad-operations-cost/), and the effect on users at outlying sites is described in [branch offices with slow access to central systems](/impact/branch-offices-slow-access-central-business-systems-labour-customer-service-cost/).

## What better looks like

A business with a standard design has a short site template: approved firewall, switch and access point models; a defined address plan that leaves room for each site; standard network segments for staff, guests, payment devices and equipment; naming conventions; and a documented configuration baseline. A new branch is built from the template, and the configuration is stored centrally rather than with the installer. Where possible, devices are managed from one console, so updates and changes can be applied across all sites.

Standardisation is a design decision more than a purchasing one. It fits naturally into a [systems architecture roadmap](/services/digital-systems-architecture-roadmap/) and is part of the wider question of [systems strategy and growth](/topics/systems-strategy-and-growth/), because the template is what allows the next five branches to open without repeating the same problems.

## The commercial trigger point

The best moment is before the next branch opens. Other triggers include a project to connect sites to a central system, a change of IT provider, a security incident at one location, or equipment reaching end of support at several sites at once. Each of these creates spending that can be redirected towards the standard rather than adding another variation.

## Practical next actions

1. **Document what each site has today.** Record equipment models, address ranges, segments, internet providers and who holds the logins.
2. **Write a one-page site standard.** Choose approved equipment, an address plan, standard segments and naming rules.
3. **Build the next site from the standard.** Give the installer the template and require the configuration to be handed back.
4. **Bring existing sites into line as equipment is replaced.** Use natural refresh cycles rather than replacing working equipment early.
5. **Centralise configuration backups and logins.** Store them where the business, not a single supplier, controls them.
6. **Review the standard once a year.** Update it when products are discontinued or requirements change.

## Common questions

### Do we have to replace all existing equipment to standardise?

No. Most businesses adopt the standard for new sites and bring older sites into line when equipment is due for replacement anyway. The address plan and documentation can usually be fixed sooner.

### Is a standard design only worth it for large businesses?

Even two or three sites benefit, because every support call and project gets simpler. The template also makes the next opening faster and cheaper.

### Should one supplier install every site?

It helps, but it is not essential if every installer works from the same written standard and hands back the configuration. The business should own the design, not the supplier.

A branch network built from a template is cheaper to support, easier to secure and ready for the next site. A network rebuilt from scratch at every location is a cost the business pays again with each expansion.
