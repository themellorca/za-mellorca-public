---
hub: impact
record_id: CPS-189
slug: fast-internet-slow-applications-latency-misdiagnosed-network-problem-cost
title: Fast Internet, Slow Applications: The Cost of Fixing the Wrong Network Problem
description: A speed test shows plenty of bandwidth, yet cloud systems freeze and calls break up. Businesses often upgrade the line or the laptops when the real cause is latency, routing or local equipment.
lead: A speed test shows plenty of bandwidth, yet cloud systems freeze and calls break up. Businesses often upgrade the line or the laptops when the real cause is latency, routing or local equipment.
category: IT Infrastructure
published_date: 2026-12-20
updated_date: 2026-12-20
eyebrow: IT Infrastructure
commercial_domain: IT Infrastructure
primary_pain: Speed tests show ample bandwidth but cloud applications and calls still feel slow, so the business spends on the wrong fix
primary_cost_mechanism: Unneeded line upgrades on multi-year contracts, premature hardware replacement, continuing paid waiting time, repeated support call-outs that chase symptoms, and client-facing damage from poor calls
sources:
  - Microsoft 365 network connectivity principles - Microsoft 365 Enterprise | https://learn.microsoft.com/en-us/microsoft-365/enterprise/microsoft-365-network-connectivity-principles
  - Prepare your organization's network for Teams - Microsoft Teams | https://learn.microsoft.com/en-us/microsoftteams/prepare-network
related:
  - When Home Internet Becomes the Office Network: The Cost of Unreliable Remote Work | /impact/remote-employees-unreliable-home-connectivity-inconsistent-productivity-cost/
  - Branches That Wait on Head Office: The Cost of Slow Access to Central Systems | /impact/branch-offices-slow-access-central-business-systems-labour-customer-service-cost/
  - Old Switches and Routers: The Hidden Slowdown in Your Office | /impact/old-network-switches-routers-hidden-office-bottleneck-productivity-cost/
summary: A speed test shows plenty of bandwidth, yet cloud systems freeze and calls break up. Businesses often upgrade the line or the laptops when the real cause is latency, routing or local equipment.
layout: plain
---
## The upgrade that changed nothing

An accounting practice in Bloemfontein had twelve staff working in a cloud accounting platform, a document management system and Microsoft Teams. Every afternoon, screens hung for several seconds whenever someone opened a client file, and video calls with clients broke up. The owner ran a speed test on their own laptop, saw 48 Mbps, and concluded the line was too small. The practice upgraded to a 200 Mbps fibre package at roughly twice the monthly cost. The next speed test showed 190 Mbps. The afternoon freezes continued exactly as before.

The eventual cause was a combination of an overloaded consumer-grade router, a VPN that sent every staff member's cloud traffic through the practice's old on-site server before it reached the internet, and a Wi-Fi network shared with a busy guest connection. None of these show up in a speed test. The practice had paid for six months of a larger line, plus several call-outs, to solve a problem that was never about bandwidth.

## Why a speed test is the wrong instrument

A typical speed test measures how much data can be pushed through a connection in one large transfer, under ideal conditions, to a nearby test server. Most business applications do not behave like that. Opening a cloud document, saving an invoice or loading a customer record involves many small requests that each wait for a reply. What matters for those requests is:

- **Latency:** the round-trip time for each request and reply.
- **Packet loss:** data that has to be resent because it never arrived.
- **Jitter:** variation in delay, which particularly damages voice and video.
- **The path the traffic takes:** whether it goes straight to the service or detours through a VPN, proxy or distant gateway.
- **Local bottlenecks:** overloaded routers, poor Wi-Fi, firewall inspection and DNS resolution.

A line can have excellent bandwidth and still deliver a poor experience if any of these are wrong. Microsoft's [Microsoft 365 network connectivity principles](https://learn.microsoft.com/en-us/microsoft-365/enterprise/microsoft-365-network-connectivity-principles) make the point directly: the primary goal of network design for its cloud services is to minimise latency by reducing round-trip time. The guidance warns that, without optimisation, traffic is subject to latency introduced by packet inspection, network hairpins and connections to geographically distant endpoints, and it recommends local internet egress, local DNS resolution and avoiding routing cloud traffic through VPNs and proxies.

## The common misdiagnoses

Because bandwidth is the one number owners can see, it attracts the blame. The usual sequence is familiar:

- staff complain that "the internet is slow";
- someone runs a speed test, which looks acceptable or nearly so;
- the business either upgrades the line or replaces the laptops;
- the symptoms persist, and the provider is blamed.

Meanwhile the real causes go untouched. Microsoft's guidance on [preparing a network for Teams](https://learn.microsoft.com/en-us/microsoftteams/prepare-network) separates the symptoms clearly: Teams running slowly may point to insufficient bandwidth, but calls that drop point towards firewall or proxy problems, and robotic or breaking audio points to jitter or packet loss. The same page recommends split-tunnel VPN so that Teams traffic bypasses the VPN, notes that VPNs are typically not designed for real-time media, and highlights Wi-Fi channel planning and quality-of-service settings. It also shows how little bandwidth calls need: HD video in under 1.5 Mbps per user. A twelve-person office rarely has a raw bandwidth problem on a modern fibre line.

## How the wrong diagnosis becomes money

The figures below are illustrative and assume a twelve-person office.

### Paying for capacity that does not help

Upgrading from a mid-range to a premium fibre package can easily add R1,000 to R2,000 a month. Over a 24-month contract that is R24,000 to R48,000 spent on bandwidth the business did not need.

### Hardware replaced for the wrong reason

When laptops are blamed, a business may bring forward a refresh. Replacing four machines early at R15,000 each is R60,000 of capital that does not touch the network fault. The broader pattern is discussed in [slow computers and paid waiting time](/impact/slow-computers-paid-waiting-cost/).

### Paid waiting time continues

If each person loses 20 minutes a day to freezes, reconnections and repeated calls, twelve staff lose four hours daily. At a loaded cost of R300 an hour across about 21 working days, that is roughly R25,000 a month of paid time that produces nothing, and it continues every month the diagnosis is wrong.

### Support call-outs that chase symptoms

Repeated call-outs to "check the internet" cost money each time and rarely include path or latency analysis. They also delay the real fix.

### Client-facing damage

For professional services, sales and support teams, broken video calls and slow screens during client conversations affect perceived competence. That cost does not appear on an invoice, but it is real.

## Why the problem persists

Network design in smaller businesses is usually inherited rather than planned. A VPN was set up years ago when files lived on a server; nobody revisited it when the business moved to cloud applications. The router came from the internet provider. The Wi-Fi was extended room by room. Nobody has visibility of how the network behaves during the busy afternoon, a gap described in [network capacity that is not visible](/impact/network-capacity-use-not-visible-slowdowns-cannot-be-diagnosed-cost/) and [performance that is only examined when staff complain](/impact/network-performance-not-monitored-until-staff-complain-reactive-support-cost/).

## The commercial trigger point

The trigger is usually a contract renewal for connectivity, a proposed laptop refresh, or a move to a new cloud system. Each is a moment where the business is about to spend money on the assumption that bandwidth or hardware is the constraint. A short diagnostic before signing is far cheaper than a two-year commitment to the wrong fix.

## What a correct diagnosis looks like

A useful diagnosis measures the experience of the applications staff actually use, at the times they complain, from the places they work. It records latency and packet loss to the specific cloud services, not to a generic test server. It traces the path traffic takes, including any VPN or proxy detours. It checks router load, Wi-Fi channel congestion and DNS response times. Only then does it consider whether bandwidth is genuinely short. Often the fix is a configuration change, such as split tunnelling, a better router or Wi-Fi redesign, rather than a bigger line.

## Practical next actions

1. **Record when and where slowness happens.** Ask staff to note the time, application and location for two weeks.
2. **Measure latency and packet loss to the services you use.** Use the cloud provider's own connectivity tests, not only a general speed test.
3. **Check whether cloud traffic goes through a VPN or proxy.** If it does, ask whether that detour is still needed.
4. **Inspect the router and Wi-Fi.** Check processor load at peak, channel overlap and whether guest devices share the business network.
5. **Hold off on line upgrades and hardware refreshes** until the diagnosis shows bandwidth or devices are actually the constraint.
6. **Set up basic ongoing monitoring** so the next complaint can be checked against data rather than guesswork.

## Bottom line

Bandwidth is the easiest network number to buy and the least likely to be the problem in a modern office. Paying for a faster line without understanding latency, path and local bottlenecks spends money on the symptom and leaves staff waiting on the cause.
