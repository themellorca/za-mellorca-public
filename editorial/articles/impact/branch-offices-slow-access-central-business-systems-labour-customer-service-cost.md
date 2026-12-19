---
hub: impact
record_id: CPS-188
slug: branch-offices-slow-access-central-business-systems-labour-customer-service-cost
title: Branches That Wait on Head Office: The Cost of Slow Access to Central Systems
description: Branch staff who wait for the stock system, the CRM or the accounting package to respond spend paid time staring at screens while customers wait at the counter. The cause is usually network design, not the people.
lead: Branch staff who wait for the stock system, the CRM or the accounting package to respond spend paid time staring at screens while customers wait at the counter. The cause is usually network design, not the people.
category: IT Infrastructure
published_date: 2026-12-18
updated_date: 2026-12-18
eyebrow: IT Infrastructure
commercial_domain: IT Infrastructure
primary_pain: Branch and satellite offices experience slow, unreliable access to central and cloud business systems
primary_cost_mechanism: Paid staff time lost waiting for systems, slower customer service and lost walk-in sales, duplicated workarounds such as paper and spreadsheets, and support time spent on problems that are blamed on users or devices
sources:
  - Microsoft 365 network connectivity principles - Microsoft 365 Enterprise | https://learn.microsoft.com/en-us/microsoft-365/enterprise/microsoft-365-network-connectivity-principles
  - Network connectivity in the Microsoft 365 Admin Center | https://learn.microsoft.com/en-us/microsoft-365/enterprise/office-365-network-mac-perf-overview
related:
  - Old Switches and Routers: The Hidden Slowdown in Your Office | /impact/old-network-switches-routers-hidden-office-bottleneck-productivity-cost/
  - When Home Internet Becomes the Office Network: The Cost of Unreliable Remote Work | /impact/remote-employees-unreliable-home-connectivity-inconsistent-productivity-cost/
  - One Metric, Three Definitions: The Cost of Systems That Count Differently | /impact/systems-different-definitions-same-business-metric-conflicting-reports-cost/
summary: Branch staff who wait for the stock system, the CRM or the accounting package to respond spend paid time staring at screens while customers wait at the counter. The cause is usually network design, not the people.
layout: plain
---
## Fast at head office, slow everywhere else

A building supplies group runs a head office in Johannesburg and four branches across Gauteng and the North West. At head office, the stock and invoicing system responds instantly. At the Rustenburg branch, looking up an item takes several seconds, printing an invoice can take a minute, and on busy Saturday mornings the system sometimes times out altogether. Counter staff have learnt to keep a paper price list and write quotes by hand when the system is slow. Customers wait, and some leave.

Head office sees good performance and assumes the branches are exaggerating. Branch managers assume nothing can be done because they are far away. Both are wrong about the cause.

## Why branches suffer more

Branch performance usually reflects decisions made when the network was first built:

- **All traffic routed through head office.** Branch connections are linked back to the main office, and every request to the internet or the cloud travels there first.
- **A central firewall or proxy inspecting everything.** Every branch request waits its turn behind the same security device.
- **Undersized branch links.** A connection chosen years ago for email now carries cloud applications, calls and card payments.
- **DNS resolved centrally.** Branch devices are pointed to service entry points that suit head office, not the branch.
- **No measurement by location.** Nobody compares how each branch experiences the same system.

## What the platform guidance says

Microsoft's [Microsoft 365 network connectivity principles](https://learn.microsoft.com/en-us/microsoft-365/enterprise/microsoft-365-network-connectivity-principles) describe the traditional pattern directly: enterprise networks often backhaul traffic to a central head office for inspection before it reaches the internet. For cloud services, Microsoft recommends local internet egress and local DNS so that users connect to the nearest service entry point, and warns against network hairpins, where traffic detours through an intermediate location and picks up delay. It also lists incremental improvements, from local egress and regional egress points to bypassing proxies for trusted cloud traffic and moving from a traditional wide area network to SD-WAN. Most cloud platforms behave similarly, so the same thinking applies beyond Microsoft.

Measurement is the other half. Microsoft's documentation on [network connectivity in the Microsoft 365 admin center](https://learn.microsoft.com/en-us/microsoft-365/enterprise/office-365-network-mac-perf-overview) explains how administrators can define office locations and see a network assessment for each one, along with specific insights and recommendations. It notes that a long distance between an office and its internet egress location can indicate significant WAN backhaul, and that businesses with multiple office locations are the ones most likely to benefit.

## How slow access becomes cost

The model below is illustrative.

### Waiting time

Assume 20 branch staff each lose 25 minutes a day to slow screens, retries and timeouts. Over 21 working days that is 175 hours a month. At a loaded cost of R180 an hour, the business pays R31,500 a month, or about R378,000 a year, for staff to wait.

### Lost counter sales

If slow quoting means two walk-in customers a day per branch leave before buying, and the average sale carries R400 of gross margin, four branches lose roughly R67,000 of margin a month. The exact numbers will differ, but the mechanism is real wherever customers stand in front of staff who are waiting on a screen. A related pattern appears in [customers waiting while staff search several systems](/impact/customers-waiting-staff-search-several-systems-service-payroll-cost/).

### Workarounds and errors

Paper price lists go out of date. Handwritten quotes are re-typed later, sometimes with errors. Stock sold offline is not deducted until someone remembers. Each workaround creates its own rework.

### Misdirected support

When branch complaints arrive, support teams often replace computers or reset accounts because the network is not visible to them. Time and money go to the wrong fix, a problem also seen in [network performance that is not monitored until staff complain](/impact/network-performance-not-monitored-until-staff-complain-reactive-support-cost/).

## Why it is tolerated

Branch staff are rarely in the room when network decisions are made. Their complaints arrive as anecdotes rather than data, and head office does not experience the problem. Distance is accepted as an explanation, even though modern network design can largely remove it. Over time, slow systems become part of branch culture, and new staff learn the workarounds instead of reporting the problem.

## The commercial trigger point

The usual triggers are opening another branch, moving a central system to the cloud, or a pattern of complaints from customers at one location. Each is a moment when the cost of the current design is about to grow. Opening a branch on an unexamined network pattern copies the problem, as described in [opening new branches by copying inconsistent processes](/impact/opening-new-branches-copying-inconsistent-processes-scaling-bad-operations-cost/).

## What better looks like

In a well-designed multi-site network, each branch reaches cloud services through its own local internet breakout, with security enforced on devices and at the cloud edge rather than only at head office. Traffic that genuinely needs to reach an on-premises system at head office has a properly sized and monitored path. Each location's performance is measured and compared, so a slow branch is visible before customers notice. Branches have a backup connection for critical systems, the theme of [one internet line for a cloud-dependent business](/impact/one-internet-line-cloud-dependent-trading-stops-failover-cost/). Branch staff experience the same systems at roughly the same speed as head office.

## Practical next actions

1. **Time three common tasks at every site.** For example, an item lookup, an invoice print and a customer search, at a quiet and a busy hour.
2. **Map how branch traffic travels.** Ask your provider whether branch internet and cloud traffic is routed through head office.
3. **Measure by location.** Use your platform's network reporting or a connectivity test at each branch, and compare results.
4. **Ask about local internet breakout.** Find out whether trusted cloud traffic can leave the branch directly, with security applied on devices.
5. **Check branch link sizes against current use.** Include card payments, calls and cloud applications, not just email.
6. **Put the waiting cost in front of decision-makers.** Use your own timings and labour rates to show what slow access costs each month.

Distance is no longer a good reason for a branch to work more slowly than head office. When it does, the cause is usually a network built for a different era, and the cost is being paid quietly in wages and lost sales.
