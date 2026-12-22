---
hub: impact
record_id: CPS-196
slug: network-equipment-failure-no-spare-hardware-replacement-plan-downtime-cost
title: When the Firewall Dies: The Cost of No Spare or Replacement Plan
description: One firewall, one switch and one router often carry an entire business. When a discontinued unit fails with no spare and no saved configuration, the office can be offline for days while equipment is sourced and settings are rebuilt.
lead: One firewall, one switch and one router often carry an entire business. When a discontinued unit fails with no spare and no saved configuration, the office can be offline for days while equipment is sourced and settings are rebuilt.
category: Digital Infrastructure
published_date: 2026-12-21
updated_date: 2026-12-21
eyebrow: Digital Infrastructure
commercial_domain: Digital Infrastructure
primary_pain: Critical network devices such as the firewall, core switch and router have no spare, no saved configuration and no planned replacement date
primary_cost_mechanism: Multi-day downtime while equipment is sourced, emergency purchase and courier costs, technician labour to rebuild configurations from memory, and security gaps introduced during rushed recovery
sources:
  - IT Disaster Recovery Plan | https://www.ready.gov/it-disaster-recovery-plan
  - Securing Network Infrastructure Devices - CISA | https://www.cisa.gov/news-events/news/securing-network-infrastructure-devices
  - Obsolete products | https://www.ncsc.gov.uk/collection/device-security-guidance/managing-deployed-devices/obsolete-products
related:
  - Living on Hotspots: The Cost of Working Around a Broken Office Connection | /impact/employees-mobile-hotspots-permanent-office-connectivity-workaround-cost/
  - Every Branch Built Differently: The Cost of Non-Standard Office Networks | /impact/new-offices-without-standard-network-design-multi-site-support-cost/
  - Business data locked in apps nobody understands: The cost of vendor dependency | /impact/business-data-locked-in-applications-nobody-understands-export-vendor-dependency-risk/
summary: One firewall, one switch and one router often carry an entire business. When a discontinued unit fails with no spare and no saved configuration, the office can be offline for days while equipment is sourced and settings are rebuilt.
layout: plain
---
## A Monday morning without a firewall

A property management company in Centurion arrived on a Monday to find nothing working. The firewall that connected the office to the internet had failed over the weekend, possibly after a power surge when supply returned from a scheduled outage. Without it, there was no email, no access to the cloud accounting system, no phones and no tenant portal. The model had been discontinued years earlier. The IT supplier had no spare, the distributor needed three days to bring in a replacement, and nobody had a copy of the old firewall's configuration. When the new unit arrived, every rule, connection and remote access setting had to be rebuilt from memory. The office was effectively closed for most of a week.

That is the pain of network equipment failing without spare hardware or a replacement plan. Most businesses have one firewall, one core switch and one internet router. Each is a single point of failure, and most are only thought about on the day they stop.

## Why the risk is tolerated

Network equipment is reliable for long stretches. A switch can run for years without anyone touching it, which makes it easy to forget that it will eventually fail. Spares feel like money sitting on a shelf. Replacement plans feel unnecessary for something that is working. And because the equipment was often installed by a previous supplier, the current one may not even know its age or support status.

South African conditions add to the risk. Power interruptions, surges when supply returns, heat in poorly ventilated cabinets and lightning-season storms all shorten the life of network hardware. A small, cheap device can stop a whole business when it fails.

## What good practice asks for

Three pieces of established guidance point in the same direction.

The US government's Ready.gov guidance on [IT disaster recovery planning](https://www.ready.gov/it-disaster-recovery-plan) asks businesses to plan for the loss of hardware and of connectivity to a service provider, starting with an inventory of equipment, and notes that standardised hardware makes replacement easier.

The US Cybersecurity and Infrastructure Security Agency's guidance on [securing network infrastructure devices](https://www.cisa.gov/news-events/news/securing-network-infrastructure-devices) recommends backing up device configurations and storing them offline. A saved configuration is what turns a week of rebuilding into an hour of restoring.

The UK NCSC's guidance on [obsolete products](https://www.ncsc.gov.uk/collection/device-security-guidance/managing-deployed-devices/obsolete-products) advises checking how long a vendor will support hardware before buying it, and planning migrations around end-of-support dates rather than continuing at risk indefinitely.

## How a single failure becomes cost

The figures below are illustrative.

### Downtime

If a business with 25 staff and daily revenue of R70,000 loses its network for three working days, the direct cost includes paid time with little output, delayed invoicing and lost or postponed sales. Even if only half of revenue is lost or delayed, that is over R100,000. Working out an hourly figure for your own business, as explained in [not knowing the hourly cost of downtime](/impact/not-knowing-hourly-cost-of-downtime/), makes the comparison with a spare unit obvious.

### Emergency purchasing

When equipment must be found immediately, the business pays premium prices, accepts whatever is in stock and pays for urgent courier delivery and after-hours labour. The same pattern for computers is covered in [buying devices only when they break](/impact/buying-devices-only-when-they-break-emergency-replacement-cost/).

### Rebuild labour

Without a saved configuration, a technician has to recreate firewall rules, internal addresses, Wi-Fi settings, remote access and connections to cloud services. This can take a full day or more, and mistakes are common, leading to further call-outs.

### Security gaps after recovery

A configuration rebuilt in a hurry is often less secure than the original. Rules are opened wide to get things working and never tightened again.

## Why the problem persists

The cost of a spare is visible and immediate; the cost of not having one is hypothetical until the day it is not. Equipment chosen on price, sometimes consumer-grade, may have no replacement path at all, a theme also covered in [consumer-grade networking](/impact/consumer-grade-networking-business-operations-instability-cost/). Nobody owns the question of when each device should be replaced, so it becomes nobody's job.

## What better looks like

A business that has thought this through keeps a short register of network devices with model, installation date, warranty, support end date and location of the latest configuration backup. Configurations are backed up automatically or after every change, and a copy is stored somewhere independent of the device. For the most critical items, usually the firewall and core switch, the business either keeps a pre-configured spare, buys a support contract with a guaranteed replacement time, or uses a design with two devices so one can carry the load. A mobile data router is ready as a temporary internet connection. Replacement dates are budgeted in advance rather than discovered.

These are core concerns within [resilience and key-person risk](/topics/resilience-and-key-person-risk/), and they are the kind of routine care that [managed digital operations](/services/managed-digital-operations/) are designed to keep current.

## The commercial trigger point

Good moments to act are a near miss, such as a device that needed a restart after a power surge, an equipment warranty expiring, a manufacturer announcing end of support, a change of IT supplier or a lease on a new office. Each is a chance to ask what happens if this box fails tomorrow and how long the business could wait.

## Practical next actions

1. **List every network device that would stop the business if it failed.** Usually the firewall, core switch, internet router and main access points.
2. **Record age, warranty and support end dates.** Flag anything already out of support.
3. **Back up every configuration.** Store copies offline and in a location the business controls.
4. **Decide the recovery option for each critical device.** A spare unit, a support contract with replacement time, or a redundant pair.
5. **Prepare a temporary internet fallback.** Keep a mobile data router ready and tested.
6. **Budget replacements.** Add planned replacement dates to the annual budget instead of waiting for failure.
7. **Protect the equipment.** Use surge protection and a UPS sized to ride through short interruptions and shut down safely.

## Common questions

### Is a spare firewall worth the cost for a small business?

Compare the price of the spare or a fast-replacement support contract with a few days of downtime. For most businesses that depend on cloud systems, the downtime is far more expensive.

### How often should network configurations be backed up?

After every change, and on a regular schedule as a safety net. The backup should be stored away from the device itself.

### What if our equipment is already out of support?

Treat it as a priority for replacement, and in the meantime make sure its configuration is saved and a fallback connection is available. Plan the replacement before it fails rather than after.

Network hardware will fail eventually. A business that knows what it has, keeps the configuration and has decided in advance how to replace it turns a week-long outage into a short interruption.
