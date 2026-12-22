---
hub: impact
record_id: CPS-242
slug: infrastructure-only-one-supplier-understands-dependency-negotiating-power-cost
title: Infrastructure Only One Supplier Understands: The Cost of Dependency
description: The firewall, network and servers were set up by one provider in a way nobody else can easily follow. Prices creep up and service slips, but changing supplier feels impossible because the business does not hold the keys or the documentation.
lead: The firewall, network and servers were set up by one provider in a way nobody else can easily follow. Prices creep up and service slips, but changing supplier feels impossible because the business does not hold the keys or the documentation.
category: Digital Infrastructure
published_date: 2026-12-22
updated_date: 2026-12-22
eyebrow: Digital Infrastructure
commercial_domain: Digital Infrastructure
primary_pain: Network, server and security infrastructure has been designed, configured and documented in a way that only one supplier or technician understands, and the business does not hold its own credentials or configuration copies
primary_cost_mechanism: Above-market pricing and weak negotiating power, high switching costs when changing provider, slow recovery if the supplier is unavailable, and continuity risk if the supplier fails or the technician leaves
sources:
  - Managing technical lock-in in the cloud | https://www.gov.uk/guidance/managing-technical-lock-in-in-the-cloud
  - Securing Network Infrastructure Devices - CISA | https://www.cisa.gov/news-events/news/securing-network-infrastructure-devices
related:
  - Business data locked in apps nobody understands: The cost of vendor dependency | /impact/business-data-locked-in-applications-nobody-understands-export-vendor-dependency-risk/
  - Software that grew by accident: The price of complexity nobody designed | /impact/software-environment-grew-by-accident-complexity-duplication-lost-productivity-cost/
  - Who decides on technology? The cost of unclear accountability for IT choices | /impact/unclear-accountability-technology-decisions-cost/
summary: The firewall, network and servers were set up by one provider in a way nobody else can easily follow. Prices creep up and service slips, but changing supplier feels impossible because the business does not hold the keys or the documentation.
layout: plain
---
## “Only Johan knows how it works”

A 60-person legal practice in Pretoria has used the same small IT supplier for eleven years. The owner of that company, Johan, personally designed the network, chose an unusual firewall brand he likes, configured the file server and set up remote access. The practice does not have the administrator passwords; Johan's company holds them. There is no network diagram. Over the years the monthly fee has risen faster than inflation, response times have slowed as the supplier took on bigger clients, and the partners have discussed changing provider twice. Both times they backed off, because nobody could say what a new provider would find or how long a handover would take.

The practice is not locked in by a contract. It is locked in by not understanding its own infrastructure.

## How dependency builds up

- **Personal preferences become architecture.** A supplier uses the brands, tools and methods they know best, which may be uncommon in the market.
- **Credentials stay with the supplier.** Administrator accounts are created in the supplier's name or stored only in their systems.
- **Configuration lives on the devices.** There are no copies of firewall rules, switch settings or server configurations held by the business.
- **Documentation is never delivered.** It was never part of the agreement, so it was never written.
- **Custom fixes accumulate.** Workarounds and scripts that only the original technician understands become part of daily operation.

## What lock-in guidance says

UK government guidance on [managing technical lock-in](https://www.gov.uk/guidance/managing-technical-lock-in-in-the-cloud) describes lock-in as a situation in which switching becomes difficult, time-consuming and disproportionately expensive. It distinguishes commercial lock-in, from long or inflexible contracts, from technical lock-in, which comes from provider-specific technology, architecture choices and skills gaps. It also notes that limited skills often drive lock-in, and recommends retaining ownership of data, planning for exit, favouring open standards and reassessing arrangements regularly. Although written about cloud services, the same logic applies to an office network built around one supplier's preferences.

Basic device guidance points in the same direction. The US Cybersecurity and Infrastructure Security Agency's guidance on [securing network infrastructure devices](https://www.cisa.gov/news-events/news/securing-network-infrastructure-devices) recommends changing default credentials and backing up device configurations and storing them offline. A business that holds its own configuration backups and credentials can recover or switch supplier far more easily than one that depends on someone else to produce them.

## How dependency becomes cost

The figures below are illustrative.

### Weak negotiating power

When a supplier knows the client cannot easily leave, there is little pressure on price or service. If a business pays R35,000 a month and comparable providers would charge R27,000 for the same scope, the gap is close to R100,000 a year. Without the ability to switch, the business has no way of testing whether that gap exists.

### High switching cost

A new provider facing an undocumented, unfamiliar environment will quote for discovery, rebuild work and risk. That one-off cost can be large enough to deter a change that would save money over time.

### Slow recovery

If the supplier is unavailable during an outage, nobody else can act. Every hour of waiting costs the business directly. The pattern is examined in [undocumented system connections](/impact/system-connections-undocumented-maintenance-outages-individual-dependency-cost/).

### Continuity risk

Small suppliers close, sell, or lose key staff. If the business does not hold its own credentials and documentation, the departure of one person can leave it unable to manage its own network. The knowledge side of this risk is covered in [technology knowledge held only by an outside provider](/impact/technology-knowledge-held-only-by-outside-provider-supplier-lock-in-cost/).

## Why businesses accept it

The relationship is usually built on trust, and the supplier has often been genuinely helpful for years. Asking for passwords and documentation can feel like preparing to leave. Nobody on the business side is technical enough to know what to ask for. And because things mostly work, the dependency only becomes visible when service slips or a crisis arrives. Forgotten equipment adds to the uncertainty, as described in [servers running that nobody remembers](/impact/servers-running-nobody-remembers-why-forgotten-infrastructure-cost-risk/).

## The commercial trigger point

Common triggers are a price increase, slowing response times, a contract renewal, the supplier's key person leaving, an outage during which the supplier could not be reached, or a due-diligence question during an investment or sale. The safest time to fix the dependency is while the relationship is still good, because cooperation is easier to obtain.

## What better looks like

A business with a healthy supplier relationship owns the essentials: administrator credentials held in its own password manager, with the supplier granted access rather than holding sole control; a current network diagram and system list; regular configuration backups of firewalls, switches and servers stored where the business can reach them; and infrastructure built on widely supported products and standard designs. Documentation is a contract deliverable, updated after changes. Every few years the business tests the market, not necessarily to switch but to confirm that price and service are fair. Reducing this kind of single-point dependency is central to [resilience and key-person risk](/topics/resilience-and-key-person-risk/), and an independent [digital infrastructure](/services/digital-infrastructure/) review can establish what you own and what is missing.

## Practical next actions

1. **Ask for the keys.** Request all administrator credentials for your network, servers, firewall and cloud accounts, and store them in a business-owned password manager.
2. **Request documentation.** Ask the supplier for a network diagram, system list and configuration backups, and agree a date.
3. **Make it contractual.** At the next renewal, include documentation, configuration backups and handover cooperation as deliverables.
4. **Favour standard designs.** When equipment is replaced, prefer widely supported products that many providers can manage.
5. **Test the market.** Ask one or two other providers to review the documentation and quote, to benchmark price and service.
6. **Review annually.** Check once a year that credentials and documents are current and that you could change provider if you needed to.

## Common questions

### Will asking for passwords damage the relationship?

Framed as good governance, most reputable suppliers accept it. The business owns the infrastructure and should hold its own credentials; the supplier keeps its access to do the work.

### What if the supplier refuses?

A refusal is a strong signal of risk in itself. Seek advice before the next renewal and plan a managed transition.

### Is using an uncommon product always a problem?

Not if it is well documented and the business holds the configurations and credentials. The risk arises when an unusual design is combined with knowledge held by one person.
