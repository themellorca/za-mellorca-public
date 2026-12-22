---
hub: impact
record_id: CPS-195
slug: buying-more-internet-bandwidth-internal-network-design-problem-wasted-capacity-cost
title: Faster Internet, Same Slow Office: When Bandwidth Is Not the Problem
description: Businesses often upgrade their fibre package when systems feel slow, only to find nothing improves. The bottleneck is usually inside the building, in Wi-Fi, switches and uncontrolled traffic, and the extra bandwidth becomes a recurring waste.
lead: Businesses often upgrade their fibre package when systems feel slow, only to find nothing improves. The bottleneck is usually inside the building, in Wi-Fi, switches and uncontrolled traffic, and the extra bandwidth becomes a recurring waste.
category: Digital Infrastructure
published_date: 2026-12-21
updated_date: 2026-12-21
eyebrow: Digital Infrastructure
commercial_domain: Digital Infrastructure
primary_pain: Slow systems are blamed on the internet line, so the business buys more bandwidth while the real bottleneck sits in Wi-Fi, switches, cabling and unmanaged traffic inside the office
primary_cost_mechanism: Recurring spend on unused internet capacity under fixed-term contracts, continued staff productivity loss from the unresolved bottleneck, and delayed diagnosis that prolongs the cost
sources:
  - Prepare your organization's network for Teams - Microsoft Teams | https://learn.microsoft.com/en-us/microsoftteams/prepare-network
  - Network security fundamentals | https://www.ncsc.gov.uk/guidance/network-security-fundamentals
related:
  - Business data locked in apps nobody understands: The cost of vendor dependency | /impact/business-data-locked-in-applications-nobody-understands-export-vendor-dependency-risk/
  - The Network Under Everything: Why Connectivity Is Business Infrastructure | /impact/reliable-connectivity-business-infrastructure-not-it-convenience-network-bottleneck-cost/
  - Premium plans for basic work: The cost of overbuying software | /impact/premium-software-plans-basic-needs-overbuying-cost/
summary: Businesses often upgrade their fibre package when systems feel slow, only to find nothing improves. The bottleneck is usually inside the building, in Wi-Fi, switches and uncontrolled traffic, and the extra bandwidth becomes a recurring waste.
layout: plain
---
## The upgrade that changed nothing

An accounting practice in Bloemfontein had complaints every week: video calls froze, the cloud accounting system was sluggish in the afternoons and large files took ages to open. The internet provider suggested an upgrade from 100 Mbps to 500 Mbps fibre, and the partners agreed. The monthly bill went up by a little over a thousand rand. The complaints did not stop. When a technician finally looked inside the office, the cause was clear within an hour: a ten-year-old unmanaged switch with slow ports, a single consumer Wi-Fi router in the corner serving thirty people, and a backup job copying files to the cloud every afternoon at full speed. The bigger pipe from the street was feeding a bottleneck inside the building.

This is the pain of paying for more internet bandwidth when the real problem is internal network design. It is one of the most common technology purchases made on the wrong diagnosis, because the internet line is the only part of the network most businesses know how to buy.

## Why bandwidth gets the blame

When systems feel slow, the instinctive explanation is that the internet is too small. Speed tests run from one desk seem to confirm it, and the internet provider is happy to sell a faster package. But a speed test measures one moment on one device. It does not show what happens when thirty people share a congested wireless channel, when an old switch cannot keep up, or when a backup job saturates the upload in the middle of the working day.

Microsoft's guidance on [preparing an organisation's network for Teams](https://learn.microsoft.com/en-us/microsoftteams/prepare-network) is useful here, because it separates the symptoms. It notes that slow performance may come from insufficient bandwidth, that dropped calls can come from firewall or proxy settings, and that calls with static or robotic-sounding voices usually point to jitter or packet loss. It also states that Teams can deliver HD video in under 1.5 Mbps per user, and recommends quality of service settings and Wi-Fi planning, including access point placement, channel choice and use of the 5 GHz band. In other words, the vendor's own guidance treats internal network quality as just as important as raw capacity.

## Where the real bottlenecks usually are

- **Wi-Fi design.** Too few access points, overlapping channels, interference on the 2.4 GHz band and walls in the wrong places.
- **Old switching equipment.** Ports limited to 100 Mbps, or unmanaged switches that cannot prioritise anything.
- **Cabling.** Damaged or old cables that negotiate low speeds or drop packets.
- **Uncontrolled traffic.** Backups, updates and streaming running at full speed during business hours, competing with calls and transactions.
- **No prioritisation.** Voice and video treated the same as a large download.
- **A flat network.** Guests, cameras and staff all sharing the same segment, with no way to control who uses what.

The UK NCSC's [network security fundamentals](https://www.ncsc.gov.uk/guidance/network-security-fundamentals) describe segmentation as splitting a network into smaller parts so that traffic flow can be controlled. Although written for security, the same design work gives a business the ability to manage which traffic gets priority.

## How the wrong purchase becomes cost

The figures below are illustrative.

### Paying for capacity that is not used

An upgrade costing R1,200 a month more is R14,400 a year, often on a contract of 12 to 24 months. If the line was never the constraint, every rand of that is waste, and it continues until someone reviews the contract.

### The original problem keeps costing

The productivity loss that triggered the upgrade does not go away. If twenty staff each lose fifteen minutes a day to frozen calls, slow systems and reconnecting, that is five hours of paid time daily. At R250 an hour, that is R1,250 a day, or roughly R27,000 a month, which is far larger than the bandwidth bill.

### Delayed diagnosis

Every month spent on the wrong fix is another month before the right one. Staff lose confidence in the technology, start working around it and stop reporting problems. The pattern of blaming the visible part of the network is discussed in [old switches and routers as a hidden office bottleneck](/impact/old-network-switches-routers-hidden-office-bottleneck-productivity-cost/) and [poor office Wi-Fi slowing employees down](/impact/pain-poor-office-wi-fi-slowing-employees-down/).

## Why the problem persists

Internet packages are easy to compare and buy; internal network design is invisible and technical. Internet providers are not responsible for the equipment inside the building, so their advice naturally focuses on the line. Without monitoring, nobody can see how much of the existing line is used, which is the gap described in [network capacity use that is not visible](/impact/network-capacity-use-not-visible-slowdowns-cannot-be-diagnosed-cost/). So the business keeps buying the one thing it can see.

## What better looks like

Before any upgrade, the business measures how much of its current line is actually used at peak times and where the delays occur. If the line regularly sits near its limit, an upgrade may be right. If it does not, the money goes into the internal network instead: properly placed business-grade access points, current switches, prioritisation for voice and video, separate segments for guests and equipment, and scheduling of heavy jobs such as backups outside working hours. Many businesses find the result is better performance on the existing line, sometimes even allowing a downgrade.

This is a core part of a well-designed [digital infrastructure](/services/digital-infrastructure/), and it matters more as more work moves to [cloud infrastructure and software](/topics/cloud-infrastructure-and-software/), where every task depends on the network performing consistently.

## The commercial trigger point

The trigger is any proposal to upgrade the internet line because things feel slow. Other moments are a contract renewal, an office move, a growing headcount or the rollout of cloud phones or video meetings. Each of these is a chance to test where the bottleneck really is before committing to a larger monthly bill.

## Practical next actions

1. **Measure before buying.** Ask for a week of usage data from the router or provider, showing peak use against the line's capacity.
2. **Test from inside the office.** Compare wired and wireless speeds at several desks, and compare them with a test run directly at the router.
3. **Inspect the internal equipment.** Note the age and speed of switches, access points and cabling.
4. **Schedule heavy traffic.** Move backups and large updates outside working hours, or limit their speed.
5. **Prioritise calls and key systems.** Configure quality of service where the equipment supports it.
6. **Review the line last.** Upgrade only if measurements show the line is the constraint.

## Common questions

### How do we know if our internet line is really too small?

Look at usage over a full working week. If the line regularly runs near its maximum at busy times, capacity may be the issue; if it rarely does, the problem is almost certainly inside the office.

### Can a better Wi-Fi setup really make more difference than faster internet?

Often, yes. Many slowdowns come from congestion, interference and weak coverage inside the building, which no internet upgrade can fix.

### Should we downgrade our line after fixing the internal network?

Possibly. Once traffic is measured and managed, some businesses find they can move to a smaller package, but the decision should follow the data and any growth plans.

Bandwidth is easy to buy and easy to sell. Performance comes from how the whole network is designed, and that is where the money usually does the most good.
