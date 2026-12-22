---
hub: impact
record_id: CPS-198
slug: critical-systems-not-separated-from-employee-traffic-flat-network-financial-security-cost
title: One Open Network: Why Critical Systems Need Their Own Space
description: When finance servers, payment devices, production controllers and backups share one network with everyday staff laptops, a single infected computer can stop the whole business and reach the backups meant to save it.
lead: When finance servers, payment devices, production controllers and backups share one network with everyday staff laptops, a single infected computer can stop the whole business and reach the backups meant to save it.
category: Information Security
published_date: 2026-12-21
updated_date: 2026-12-21
eyebrow: Information Security
commercial_domain: Information Security
primary_pain: Finance, payment, production, backup and management systems share one flat network with ordinary staff and guest devices
primary_cost_mechanism: Incidents spreading from one device to critical systems, lost production and sales during wider outages, slower and costlier recovery when backups are also affected, and larger personal information breaches
sources:
  - Securing Network Infrastructure Devices - CISA | https://www.cisa.gov/news-events/news/securing-network-infrastructure-devices
  - Network security fundamentals | https://www.ncsc.gov.uk/guidance/network-security-fundamentals
  - Offline backups in an online world | https://www.ncsc.gov.uk/blog-post/offline-backups-in-an-online-world
related:
  - Backup admin accounts left unguarded: The risk of attackers switching off recovery | /impact/backup-administrator-accounts-not-separately-protected-attackers-disable-recovery-risk/
  - One Click, Real Rands: What Weak Phishing Awareness Costs a Business | /impact/employees-clicking-fraudulent-links-weak-security-awareness-phishing-fraud-interruption-cost/
  - Printers, Cameras and Smart Devices: The Unmanaged Risk on Your Network | /impact/printers-cameras-smart-devices-unmanaged-network-devices-security-financial-risk/
summary: When finance servers, payment devices, production controllers and backups share one network with everyday staff laptops, a single infected computer can stop the whole business and reach the backups meant to save it.
layout: plain
---
## One click in reception, a stopped factory floor

A food packaging manufacturer outside Paarl runs its production line controllers, its accounting server, its backup storage and thirty staff computers on one network. A receptionist opens an attachment that looks like a courier notice. Within hours, malicious software has spread from her computer to the file server, the backup drive in the server room and the computer that schedules the production line. The factory stops. Orders slip. The backups that should have made recovery straightforward are encrypted along with everything else, because they sat on the same network as the computer that was first infected.

Nothing in that chain required a sophisticated attack. It required only that every system could reach every other system. That is the pain of not separating critical systems from ordinary employee and guest traffic: a flat network, where the computer used to browse the web and the server that holds the accounts are neighbours with an open door between them.

## What makes a network flat

Most small business networks grow organically. A router from the internet provider, a switch, some access points and devices added as needed. By default, everything joins one network segment. Staff laptops, the accounting server, payment terminals, production controllers, backup storage, cameras and visitors' phones can all see one another. Administrative interfaces for the firewall and switches are reachable from any desk.

This is convenient, which is why it persists. But it means the security of the most valuable system depends on the weakest device on the network, usually an ordinary staff computer that opens email and browses the web all day.

## What separation looks like in established guidance

The US Cybersecurity and Infrastructure Security Agency's guidance on [securing network infrastructure devices](https://www.cisa.gov/news-events/news/securing-network-infrastructure-devices) recommends segmenting and segregating networks and functions by role, applying the principle of least privilege when designing segments, and limiting unnecessary communication between hosts. It notes that proper segmentation limits how far an intruder can spread. It also recommends managing network devices over a separate path from ordinary user traffic.

The UK NCSC's [network security fundamentals](https://www.ncsc.gov.uk/guidance/network-security-fundamentals) describe segmentation as splitting a network into smaller parts so traffic flow and access between them can be controlled, and say segmentation should inform how administrative management interfaces are protected.

For backups specifically, the NCSC's article on [offline backups in an online world](https://www.ncsc.gov.uk/blog-post/offline-backups-in-an-online-world) recommends keeping at least one backup disconnected at any time and keeping copies logically separated so that one compromised copy does not take out the rest. On a flat network, the backup is just another reachable target.

## Which systems count as critical

Separation starts with knowing what matters most. For most South African small and mid-sized businesses, the critical group includes:

- **Finance and payroll systems**, including any on-site accounting server.
- **Payment devices** such as card terminals and point-of-sale systems.
- **Production or operational equipment**, such as machine controllers, cold-room monitoring or dispatch systems.
- **Backup storage**, which must survive whatever affects the rest.
- **Network management** interfaces for firewalls, switches and access points.
- **Servers holding personal information** about customers and employees.

Ordinary staff computers, guest devices, cameras and printers belong in other segments, with only the specific connections they need to reach critical systems.

## How a flat network becomes cost

The figures below are illustrative.

### Wider incidents

On a separated network, an infected staff laptop is a contained problem: one device to clean. On a flat network, the same infection can reach servers, production systems and backups. The difference between a one-day disruption and a two-week recovery is largely a matter of how far the problem can travel.

### Production and revenue loss

For the manufacturer above, a stopped line producing R150,000 of goods a day costs R750,000 over a working week, before penalties for late delivery. Businesses that trade through card terminals face a similar loss when payment systems go down with everything else.

### Recovery without a clean backup

If backups are reachable from the infected network, they may be lost too. Recovery then means rebuilding systems and re-entering data, a far slower and more expensive process. The related risk is covered in [backups kept in the same environment](/impact/backups-same-environment-losing-both-copies-risk/).

### Personal information exposure

When an attacker can reach systems holding personal information from any compromised device, the business faces a larger breach, notification duties and harder questions about whether its safeguards were reasonable.

## Why the problem persists

Flat networks keep working until the day they fail badly. Separation sounds like enterprise engineering. The equipment may not support it, especially if it is consumer-grade. And security is often treated as a technical matter rather than a business risk, as described in [cybersecurity treated as an IT problem](/impact/cybersecurity-treated-as-it-problem-not-business-risk-operations-revenue-cost/). Guest separation, covered in [guest devices sharing the business network](/impact/guest-devices-sharing-network-with-business-systems-poor-network-separation-financial-security-risk/), is often the first step businesses take; separating critical systems from their own staff traffic is the step that limits the damage of an internal infection.

## What better looks like

A separated network has a small number of segments based on function: staff devices, critical business systems, payment devices, operational equipment, backups and management, cameras and printers, and guests. Firewall rules allow only the traffic each group needs. Staff reach the accounting system through the application, not through open access to the whole server. Backups are reachable only by the backup system, with at least one copy offline. Network management is accessible only from designated devices. The design is documented, reviewed when systems change and tested by trying to reach critical systems from an ordinary laptop.

Network separation is one of the most valuable controls under [security, access and compliance](/topics/security-access-and-compliance/), and a [digital systems audit](/services/digital-systems-audit/) is a practical way to map which systems are critical and who needs to reach them.

## The commercial trigger point

Triggers include an infection on a single computer that turns out to have spread, an insurer's questionnaire asking about segmentation, a new payment or production system, an equipment refresh, or a near miss with ransomware at a supplier or competitor.

## Practical next actions

1. **Identify the critical systems.** List the systems whose loss would stop trading, payment, production or payroll.
2. **Map who needs to reach them.** Record which users and devices connect to each critical system, and how.
3. **Create separate segments.** Place critical systems, backups and management interfaces away from staff and guest traffic.
4. **Allow only required connections.** Set firewall rules between segments based on what each group actually needs.
5. **Protect the backups.** Restrict backup storage to the backup system and keep one copy offline.
6. **Test the separation.** From an ordinary laptop, try to reach critical systems directly; anything that succeeds needs a rule.

## Common questions

### Is a guest Wi-Fi network enough separation?

It is a good start, but it only protects against visitors. Most infections begin on staff computers, so critical systems also need separating from ordinary employee traffic.

### Will separation make systems harder for staff to use?

Done properly, staff notice little difference, because they still reach the applications they need. What changes is that their computers can no longer reach everything else.

### Can our existing equipment support segmentation?

Many business-grade firewalls and switches already can. Consumer routers often cannot, which is a good reason to plan an upgrade.

A flat network means one mistake anywhere can become a crisis everywhere. Separating what matters most is how a business decides, in advance, how far a problem is allowed to go.
