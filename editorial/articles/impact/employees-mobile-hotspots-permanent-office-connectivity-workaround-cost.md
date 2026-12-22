---
hub: impact
record_id: CPS-197
slug: employees-mobile-hotspots-permanent-office-connectivity-workaround-cost
title: Living on Hotspots: The Cost of Working Around a Broken Office Connection
description: When the office connection is unreliable, staff switch to their phones' data and carry on. The workaround hides the fault, fragments data spending and pushes work devices outside the business's own network protections.
lead: When the office connection is unreliable, staff switch to their phones' data and carry on. The workaround hides the fault, fragments data spending and pushes work devices outside the business's own network protections.
category: Digital Infrastructure
published_date: 2026-12-21
updated_date: 2026-12-21
eyebrow: Digital Infrastructure
commercial_domain: Digital Infrastructure
primary_pain: Staff rely on personal mobile hotspots every day because the office connection is unreliable, so the underlying fault is never reported or fixed
primary_cost_mechanism: Duplicated and fragmented mobile data spend, lost time from dropped calls and reconnections, poor client impressions, and security exposure from work devices operating outside the business network
sources:
  - Prepare your organization's network for Teams - Microsoft Teams | https://learn.microsoft.com/en-us/microsoftteams/prepare-network
  - Network security fundamentals | https://www.ncsc.gov.uk/guidance/network-security-fundamentals
related:
  - When the Firewall Dies: The Cost of No Spare or Replacement Plan | /impact/network-equipment-failure-no-spare-hardware-replacement-plan-downtime-cost/
  - The Network Under Everything: Why Connectivity Is Business Infrastructure | /impact/reliable-connectivity-business-infrastructure-not-it-convenience-network-bottleneck-cost/
  - Untested network changes: The cost of outages nobody saw coming | /impact/network-changes-without-testing-business-systems-preventable-outage-cost/
summary: When the office connection is unreliable, staff switch to their phones' data and carry on. The workaround hides the fault, fragments data spending and pushes work devices outside the business's own network protections.
layout: plain
---
## Half the office is on someone's phone

At a recruitment agency in Sandton, the shared office connection drops several times a week and slows to a crawl most afternoons. Staff stopped complaining months ago. Instead, the senior consultants switch on a hotspot from their phones whenever an interview call starts. Two junior staff share one consultant's hotspot because they do not have enough data of their own. The office manager keeps a mobile router in her drawer for the directors' meetings. The business pays a growing bill for data bundles, some of it through expense claims and some through company phone contracts, and the original connection has never been fixed.

This is the pain of mobile hotspots becoming a permanent fix for office connectivity problems. It starts as a sensible emergency measure and quietly becomes the way the business works, hiding the real problem while adding cost, security exposure and unreliability of its own.

## How a workaround becomes the system

Mobile data is the obvious backup when the office connection fails. It is fast to switch on, it usually works and it puts the employee back in control. The trouble begins when the workaround is used every day. Each person solves their own problem, so nobody escalates the shared one. Managers see work getting done and assume the issue has been resolved. The underlying fault, whether it is the line, the router, the Wi-Fi design or the internet provider, stays in place.

Workaround culture also spreads. New staff learn on their first day that the office Wi-Fi is unreliable and that serious work needs a hotspot. Expectations drop, and the business loses the ability to tell what normal performance should look like.

## Why hotspots are a poor permanent answer

Mobile hotspots are designed for occasional use by one or two devices, not for running an office. Several problems follow:

- **Inconsistent quality.** Mobile signal varies by location in the building, time of day and network congestion, so call quality and upload speeds swing widely.
- **Battery and device strain.** Phones running hotspots all day drain quickly and overheat, interrupting both the connection and the employee's ability to take calls.
- **Unmanaged connections.** Work laptops connected to personal hotspots bypass the office firewall, filtering and monitoring entirely.
- **Weak hotspot security.** Hotspot passwords are often simple, shared among colleagues and never changed.
- **Hidden spend.** Data costs are spread across personal claims, phone contracts and ad hoc bundles, so nobody sees the total.

Microsoft's guidance on [preparing a network for Teams](https://learn.microsoft.com/en-us/microsoftteams/prepare-network) shows why the office network, not a phone, should carry this load. It describes how dropped calls, static and robotic voices point to specific network problems such as firewall settings, jitter and packet loss, and it recommends monitoring call quality with Microsoft's own dashboards and planning Wi-Fi for real-time media. Those diagnostic tools only help if calls run over a network the business manages. When half the calls are on personal hotspots, the evidence needed to fix the office network never accumulates.

Security guidance points the same way. The UK NCSC's [network security fundamentals](https://www.ncsc.gov.uk/guidance/network-security-fundamentals) stress knowing every asset and connection, noting that attackers often enter through systems the organisation is not aware of. A laptop that spends its day on an unknown personal hotspot is outside the controls the business has put in place.

## How workaround culture becomes cost

The figures below are illustrative.

### Duplicated connectivity spend

If twelve staff each use around R400 a month in extra data for work, that is R4,800 a month, or R57,600 a year, on top of the office line the business is already paying for. Because the spend is fragmented, it rarely gets compared with the cost of fixing the office network properly.

### Lost time and dropped calls

Switching to a hotspot, reconnecting after a drop and repeating parts of a call all take time. Ten minutes a day for twenty people is over three hours of paid time daily. At R250 an hour, that is more than R16,000 a month.

### Customer impression

Frozen interviews, failed screen shares and calls that drop mid-sentence affect how clients see the business. The broader cost of unreliable calls is discussed in [video calls freezing and dropping](/impact/video-calls-freezing-dropping-communication-cost/).

### Security exposure

Devices working outside the office network miss its protections. If an incident occurs, the business may not even know which connection a laptop was using at the time.

## Why the problem persists

The workaround works well enough that the problem never becomes urgent. Each person's cost is small. The office connection is owned by nobody in particular, and the internet provider may blame the internal network while the IT supplier blames the line. The same drift towards making do appears in [Wi-Fi dead zones](/impact/wi-fi-dead-zones-staff-searching-for-signal-cost/) and [poor office Wi-Fi](/impact/pain-poor-office-wi-fi-slowing-employees-down/).

## What better looks like

In a well-run office, staff do not need to think about connectivity. The main line is sized for real use, the Wi-Fi covers every working area, and voice and video traffic is prioritised. A managed backup connection, often a business mobile router on a different network, takes over automatically when the main line fails, so there is no need for personal hotspots. Connectivity problems are reported through one channel, logged and fixed. Data spend for work is visible and controlled.

Treating connectivity as part of the business's [digital infrastructure](/services/digital-infrastructure/), rather than as each employee's personal problem, is what breaks the cycle. It is also a foundation for any move further into [cloud infrastructure and software](/topics/cloud-infrastructure-and-software/).

## The commercial trigger point

Useful triggers include a rising total of data claims, a client complaint about call quality, a new phone system or video platform, a contract renewal with the internet provider, or an office expansion. A simple question at any of these points, namely how many people are on hotspots and why, usually reveals the scale of the problem.

## Practical next actions

1. **Count the workaround.** Ask staff how often they use hotspots for work and total the data spend from claims and phone bills.
2. **Log every connectivity problem for a month.** Record time, location, symptom and what the employee did.
3. **Find the actual fault.** Have the line, router, switches and Wi-Fi tested by someone who can measure each one.
4. **Fix the office network first.** Address coverage, capacity and prioritisation before buying more data.
5. **Add a managed backup connection.** Use a business mobile router that fails over automatically instead of personal phones.
6. **Set a clear rule.** Personal hotspots are for emergencies, and every use is reported so recurring problems are visible.

## Common questions

### Is it wrong for staff to use hotspots at all?

No. Hotspots are a sensible emergency fallback. The problem is when they become the normal way of working, because the real fault never gets fixed.

### Should the business pay for staff data used for work?

If staff are using personal data for work, the business is already paying indirectly in lost time or claims. It is usually cheaper to fix the office network and provide one managed backup connection.

### How can we tell whether the internet line or the office network is at fault?

Measurements at different points, such as directly at the router, on a wired desk and on Wi-Fi, usually show where the drop happens. A technician can then fix the right component.

A hotspot is a good spare tyre. Driving on it every day costs more than fixing the wheel.
