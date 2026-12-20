---
hub: impact
record_id: CPS-190
slug: no-documented-network-map-equipment-connections-support-downtime-cost
title: No map of the network: The support and downtime cost of guesswork
description: Many offices have no diagram of their routers, switches, access points and cabling. Every fault starts with someone tracing cables and guessing which device does what, and every change risks breaking something unseen.
lead: Many offices have no diagram of their routers, switches, access points and cabling. Every fault starts with someone tracing cables and guessing which device does what, and every change risks breaking something unseen.
category: Digital Infrastructure
published_date: 2026-12-20
updated_date: 2026-12-20
eyebrow: Digital Infrastructure
commercial_domain: Digital Infrastructure
primary_pain: There is no current diagram or inventory of the business's routers, switches, access points, cabling and connections, so nobody knows exactly how the network is built
primary_cost_mechanism: Longer fault-finding and higher support fees, extended downtime when equipment fails, accidental outages from changes made without understanding dependencies, unknown and unsecured devices, and dependency on whoever installed the network
sources:
  - Network security fundamentals | https://www.ncsc.gov.uk/guidance/network-security-fundamentals
  - Securing Network Infrastructure Devices - CISA | https://www.cisa.gov/news-events/news/securing-network-infrastructure-devices
  - Decommissioning assets | https://www.ncsc.gov.uk/guidance/decommissioning-assets
related:
  - Every Branch Built Differently: The Cost of Non-Standard Office Networks | /impact/new-offices-without-standard-network-design-multi-site-support-cost/
  - Untested network changes: The cost of outages nobody saw coming | /impact/network-changes-without-testing-business-systems-preventable-outage-cost/
  - Premium plans for basic work: The cost of overbuying software | /impact/premium-software-plans-basic-needs-overbuying-cost/
summary: Many offices have no diagram of their routers, switches, access points and cabling. Every fault starts with someone tracing cables and guessing which device does what, and every change risks breaking something unseen.
layout: plain
---
## Tracing cables at seven in the morning

A dental group in Somerset West loses network access in two of its four treatment rooms. The practice manager calls the IT provider. The technician who arrives has never been to the site. He finds a switch in the reception cupboard, another under a desk in the back office and a third that nobody can locate. Cables are unlabelled. There is a wireless access point in the ceiling that nobody remembers installing. It takes three hours to discover that a cleaner unplugged a small switch in a storage room to charge a vacuum cleaner. The fix takes two minutes. The diagnosis took a morning of patient appointments.

The network was not badly built. It simply was not written down, so every problem started from zero.

## How networks become undocumented

Small business networks usually grow rather than being designed:

- **The first installer** sets up the router and a switch, then moves on.
- **Extra devices are added** as the office grows, including switches under desks, extenders and access points.
- **Different providers** work on it over the years, each leaving their own changes.
- **Cables are run in a hurry** and never labelled.
- **Equipment is replaced** without updating any record, because there is no record to update.

After a few years, nobody can say with confidence how many devices are on the network, where they are, how they are connected or who has the administrator passwords.

## Why knowing your network matters

The UK National Cyber Security Centre's guidance on [network security fundamentals](https://www.ncsc.gov.uk/guidance/network-security-fundamentals) treats knowing your assets as a foundation for both security and resilience, and warns that attackers often get in through systems on the network that the organisation is not aware of, which may be unsecured or not properly decommissioned. An undocumented network almost guarantees there are such systems.

CISA's guidance on [securing network infrastructure devices](https://www.cisa.gov/news-events/news/securing-network-infrastructure-devices) recommends segmenting networks, changing default passwords and settings, and backing up configurations and storing them offline. None of those steps is practical if the business does not know which devices it has. The NCSC's guidance on [decommissioning assets](https://www.ncsc.gov.uk/guidance/decommissioning-assets) also lists network diagrams, firewall rules and configuration data among the information to keep for recovery, which assumes such diagrams exist.

## How the missing map becomes cost

The figures below are illustrative.

### Slower fault-finding

Every network fault begins with discovery. If a technician spends an extra two hours per call tracing equipment and connections, and the business has two network calls a month at R850 an hour, that is around R40,000 a year spent learning the same network again and again.

### Longer downtime

While the technician investigates, staff wait. Ten people unable to work for three hours, at an illustrative employment cost of R250 an hour, costs R7,500 per incident, plus lost appointments or sales.

### Changes that break things

Without a map, nobody knows what depends on a particular switch, cable or setting. Moving a device or changing a setting can take down the card machines, the phones or a connection to a branch. Monitoring that only reacts once staff complain, as described in [network performance not monitored until staff complain](/impact/network-performance-not-monitored-until-staff-complain-reactive-support-cost/), makes this worse.

### Unknown and unsecured devices

Forgotten access points, old routers and consumer equipment left in place keep default passwords and outdated firmware. The risks of such equipment appear in [consumer-grade networking](/impact/consumer-grade-networking-business-operations-instability-cost/).

### Dependence on the installer

If only one provider understands the network, switching providers or getting a second opinion becomes expensive. The pattern is described in [technology knowledge held only by an outside provider](/impact/technology-knowledge-held-only-by-outside-provider-supplier-lock-in-cost/).

## Why it is tolerated

The network works most of the time, so documentation seems unnecessary. Owners do not see the extra hours on each support invoice as a pattern. Providers are paid to fix faults, not to document. And a network map sounds like a technical drawing that only large companies need.

## What better looks like

For a small business, a network map can be one page: the internet connection, the router or firewall, each switch and access point, where each is physically located, what connects to what, and which devices are critical, such as servers, card machines, phones and printers. Alongside it sits an inventory listing each device's make, model, location, firmware version, warranty date and where its administrator credentials are stored. Ports and cables in the main cabinet are labelled. Configurations are exported and stored safely. The map is updated whenever equipment is added or changed. This is basic [digital infrastructure](/services/digital-infrastructure/) hygiene and a sensible starting point for anyone looking at [cloud, infrastructure and software](/topics/cloud-infrastructure-and-software/) decisions.

## Practical next actions

1. **Walk the premises.** Find every router, switch, access point, extender and network cabinet, and note where each one is.
2. **Draw the connections.** A hand-drawn sketch is fine to start: internet line to router, router to switches, switches to rooms and key devices.
3. **Build an inventory.** Make, model, location, firmware, warranty and who holds the administrator access for each device.
4. **Label the main cabinet.** Label patch cables and switch ports serving critical devices.
5. **Remove what you do not need.** Unknown or redundant devices should be identified, secured or decommissioned.
6. **Make updates part of every change.** Ask your provider to update the map and inventory whenever they add, move or replace equipment.

## Common questions

### Do we need special software to map our network?

No. A clear diagram in any drawing tool or even on paper, plus a simple spreadsheet inventory, is enough for most small offices. Discovery tools can help later.

### Who should own the network map?

Your IT provider can maintain it, but the business should keep a current copy. That way you are not dependent on one provider to understand your own network.

### How often should the map be updated?

Every time equipment is added, moved or replaced, and checked once a year with a walk-through. An outdated map can mislead as much as having no map at all.

A network map is one of the cheapest pieces of documentation a business can create. It shortens every fault, makes changes safer and turns the network from a mystery into something the business actually controls.
