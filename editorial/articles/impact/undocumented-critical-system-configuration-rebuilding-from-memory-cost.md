---
hub: impact
record_id: CPS-169
slug: undocumented-critical-system-configuration-rebuilding-from-memory-cost
title: Rebuilding from memory: The cost of undocumented system configuration
description: Firewall rules, server settings, application integrations and user permissions often exist only on the devices themselves and in one person's head. When a system fails, the business pays for days of guesswork to recreate it.
lead: Firewall rules, server settings, application integrations and user permissions often exist only on the devices themselves and in one person's head. When a system fails, the business pays for days of guesswork to recreate it.
category: Business Continuity
published_date: 2026-12-20
updated_date: 2026-12-20
eyebrow: Business Continuity
commercial_domain: Business Continuity
primary_pain: The settings that make critical systems work, such as firewall rules, server roles, integrations, permissions and licences, are not recorded anywhere outside the systems themselves
primary_cost_mechanism: Extended downtime while systems are reconstructed by trial and error, high emergency support fees, errors and security gaps introduced during rebuilding, and dependency on the one person who remembers how things were set up
sources:
  - SP 800-128, Guide for Security-Focused Configuration Management of Information Systems - CSRC | https://csrc.nist.gov/pubs/sp/800/128/upd1/final
  - Securing Network Infrastructure Devices - CISA | https://www.cisa.gov/news-events/news/securing-network-infrastructure-devices
  - Decommissioning assets | https://www.ncsc.gov.uk/guidance/decommissioning-assets
related:
  - A Recovery Plan That Depends on One Person Is Not a Plan | /impact/recovery-plan-depends-on-one-employee-unavailable-person-financial-risk/
  - Locked out during the emergency: The cost of unreachable recovery credentials | /impact/recovery-credentials-unavailable-during-emergency-delayed-restoration-cost/
  - One building, one point of failure: The cost of a single-site setup | /impact/single-physical-location-critical-equipment-connectivity-site-failure-cost/
summary: Firewall rules, server settings, application integrations and user permissions often exist only on the devices themselves and in one person's head. When a system fails, the business pays for days of guesswork to recreate it.
layout: plain
---
## The firewall nobody could rebuild

An engineering consultancy in Centurion runs its remote access, its accounting server connection and its site-office links through a single firewall. It was configured five years ago by a contractor who has since emigrated. When the firewall fails during a lightning storm, the replacement unit arrives the next day. Then the real problem starts. Nobody knows which ports were open, which addresses were allowed through, how the site offices were connected or what settings the accounting supplier needed. The new IT provider spends three days rebuilding by trial and error, testing each service as staff complain that something else no longer works.

The data was never at risk. Everything was backed up. What was lost was the knowledge of how the system was set up, and that turned a one-day hardware swap into a week of disruption.

## Data backups are not configuration backups

Most businesses understand that files and databases need backing up. Fewer think about configuration: the settings that make a system behave the way the business needs. Examples include:

- **Network equipment.** Firewall rules, VPN settings, Wi-Fi networks and passwords, address ranges and port forwarding.
- **Servers.** Roles, installed applications, scheduled tasks, shared folder permissions and service accounts.
- **Business applications.** Integration settings, user roles, custom fields, approval rules, report definitions and licence keys.
- **Cloud services.** Domain records, email routing, security policies and administrator settings.

When a system is lost, restoring data onto a blank replacement is only half the job. Without the configuration, the replacement does not behave like the original.

## What the standards say

The US National Institute of Standards and Technology treats this as a discipline in its own right. Its [guide to security-focused configuration management](https://csrc.nist.gov/pubs/sp/800/128/upd1/final) describes managing and monitoring system configurations so that systems stay secure, risk stays low and business functions continue to be supported. The idea is simple: know what the correct configuration is, record it, and control changes to it.

For network equipment specifically, CISA's guidance on [securing network infrastructure devices](https://www.cisa.gov/news-events/news/securing-network-infrastructure-devices) advises backing up configurations and storing them offline, alongside changing default settings and checking device configurations regularly. The UK National Cyber Security Centre's guidance on [decommissioning assets](https://www.ncsc.gov.uk/guidance/decommissioning-assets) makes a related point when systems are retired: keep the data needed for recovery, including configuration data, firewall rules and network diagrams.

## How missing configuration records become cost

The figures below are illustrative.

### Days of reconstruction instead of hours of restoration

Restoring a documented configuration onto replacement hardware can take an hour or two. Rebuilding from memory can take days. If a business with 25 staff loses remote access and system connections for three days, at an illustrative R220 an hour employment cost and a 30 percent productivity loss, the wasted wage cost alone is around R40,000.

### Emergency support fees

Trial-and-error rebuilding is billed by the hour, often at after-hours rates. Twenty hours at R950 an hour is R19,000, much of which would have been unnecessary with a saved configuration file and a one-page description.

### Errors and new security gaps

Under pressure, rebuilders open ports more widely than needed, give users broad permissions to stop complaints, or leave default passwords in place to get things working. Each shortcut becomes a risk that persists long after the crisis, as discussed in [delaying security updates until something breaks](/impact/delaying-security-updates-until-something-breaks-known-weakness-financial-risk/).

### Dependence on one person

When the configuration lives in one technician's memory, that person becomes a single point of failure. The wider pattern is described in [key-person operational dependency](/impact/key-person-operational-dependency/).

## Why it stays undocumented

Documentation feels like overhead when systems are working. Configuration changes are made in small steps, often urgently, and nobody updates a record afterwards. Contractors are paid to fix problems, not to write them up. And many owners do not know that configurations can be exported and saved in minutes. The same gap applies to links between systems, covered in [undocumented system connections](/impact/system-connections-undocumented-maintenance-outages-individual-dependency-cost/).

## What better looks like

A well-run business has a short configuration record for each critical system: what it does, how it is set up, which settings matter, who administers it and where the exported configuration file is stored. Network devices have their configuration exported after every change and stored securely away from the device. Application settings are captured in a simple document or screenshots. Administrator access is documented and held in a secure password manager rather than in one person's head. An independent [digital systems audit](/services/digital-systems-audit/) is a practical way to produce the first version, and it fits within wider [resilience and key-person risk](/topics/resilience-and-key-person-risk/) planning.

## Practical next actions

1. **List your critical systems.** Start with the firewall, router, servers, accounting system and any application that runs daily operations.
2. **Export what can be exported.** Most network devices and many applications can save their configuration to a file. Do it now and store copies securely and offline.
3. **Write a one-page record per system.** Purpose, key settings, integrations, administrator accounts and the supplier's support contact.
4. **Make updates part of every change.** Ask your IT provider to update the record and export the configuration whenever they change something.
5. **Keep records where you can reach them in a crisis.** Not only on the server that might fail.
6. **Test once a year.** Ask someone other than the usual technician to explain how they would rebuild one system using only the records.

## Common questions

### Is configuration documentation only relevant to larger businesses?

No. A small business often relies on one firewall and one server, so losing their configuration hurts proportionally more. The record can be short, but it should exist.

### Can our IT provider keep the records for us?

They can maintain them, but the business should hold a copy it can access independently. If the relationship ends or the provider is unavailable, the records still need to be in your hands.

### How detailed does the record need to be?

Detailed enough that a competent technician who has never seen the system could rebuild it. Exported configuration files plus a page of plain-language notes usually achieve that.

A configuration record is cheap to create while systems are working and very expensive to recreate after they fail. It is the difference between restoring a business system and rebuilding it from scratch.
