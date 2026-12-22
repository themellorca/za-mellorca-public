---
hub: impact
record_id: CPS-214
slug: it-support-fixing-same-device-problems-repeatedly-recurring-incidents-cost
title: IT Support Fixing the Same Device Problems Every Month: The Cost of Recurring Incidents
description: A restart, a reinstall or a cleared cache makes the problem go away for a week. When support treats every repeat as a new ticket, the business pays for the same fix many times and staff keep losing the same working hours.
lead: A restart, a reinstall or a cleared cache makes the problem go away for a week. When support treats every repeat as a new ticket, the business pays for the same fix many times and staff keep losing the same working hours.
category: Technology Operations
published_date: 2026-12-21
updated_date: 2026-12-21
eyebrow: Technology Operations
commercial_domain: Technology Operations
primary_pain: IT support restores service each time a device fault returns but never identifies or removes its cause
primary_cost_mechanism: Repeated support fees or technician hours for the same fault, staff downtime each time it recurs, and growing frustration that leads to workarounds and shadow IT
sources:
  - What Is Problem Management? - IBM | https://www.ibm.com/think/topics/problem-management
  - Endpoint analytics overview - Microsoft Intune | https://learn.microsoft.com/en-gb/intune/endpoint-analytics/
related:
  - Supporting Laptops by Phone and Courier: The Cost of No Remote Management | /impact/no-remote-device-management-distributed-employees-manual-support-cost/
  - Days Before a New Laptop Is Ready: The Cost of Slow Device Provisioning | /impact/new-computers-slow-provisioning-zero-touch-onboarding-it-labour-cost/
  - When Only One Technician Knows: The Cost of Undocumented IT Support | /impact/it-support-knowledge-one-technician-undocumented-continuity-risk-cost/
summary: A restart, a reinstall or a cleared cache makes the problem go away for a week. When support treats every repeat as a new ticket, the business pays for the same fix many times and staff keep losing the same working hours.
layout: plain
---
## Thursday mornings at the accounts desk

At a Port Elizabeth freight forwarding company, the accounts team had a running joke: every second Thursday the accounting application froze during the weekly payment run. Someone logged a ticket with the outsourced IT provider. A technician connected remotely, cleared a local cache, restarted the application and closed the ticket within forty minutes. The provider's monthly report showed excellent response times. Over a year the same fault was logged twenty-three times, across three machines. Nobody asked why it kept happening until a new financial manager reviewed the ticket history and found that the cause was a scheduled update on the database server that clashed with the payment run. Moving the update to the weekend ended the problem.

Each fix had worked. None had addressed why the fix was needed.

## Incidents and problems are different things

IT service management draws a distinction that many smaller businesses and their providers ignore. An incident is a single disruption: this laptop will not connect, that printer is offline. A problem is the underlying cause, which may produce many incidents. IBM's overview of [problem management](https://www.ibm.com/think/topics/problem-management) describes incident management as restoring service quickly and problem management as finding a permanent fix through root cause analysis. Once a cause is understood and documented, it becomes a known error with a recorded workaround, and the aim is to remove it so it can no longer recur. IBM lists fewer repeat incidents, lower costs and staff time freed from repeatedly fixing the same issues among the benefits.

When support only does incident management, the help desk becomes efficient at repetition. Tickets close quickly, response times look good and the same faults return.

## How to spot the pattern

Recurring incidents rarely announce themselves. Common signs include:

- the same user or device appearing in the ticket log every few weeks;
- fixes described as "restarted", "reinstalled" or "cleared cache" without a stated cause;
- staff who have learned their own workaround and no longer log the fault;
- problems that cluster around a time of day, a software update or a particular model of laptop;
- support reports that show volumes and response times but never repeat rates.

Modern device management tools make this easier to see. Microsoft's documentation for [endpoint analytics in Intune](https://learn.microsoft.com/en-gb/intune/endpoint-analytics/) describes reports that identify devices with slow boot times and the factors that delay startup, and that monitor application crashes and stability trends across managed devices, so that IT teams can proactively find and remediate issues. A business that already pays for device management may have this view available without using it.

## How recurring incidents turn into money

The figures below are illustrative. Use your own support rates and staff costs.

### Paying for the same fix many times

If an outsourced provider bills R650 an hour and each recurrence takes an average of forty-five minutes, twenty-three repeats of one fault cost about R11,200 in a year. Most businesses have several such faults running at once. Under a fixed-fee contract the cost is hidden in the monthly fee, but it still consumes the capacity that should go to improvements.

### Staff downtime each time

Each recurrence also stops the person affected, and sometimes a whole team. In the freight example, three accounts staff waited about forty minutes every second Thursday. At a loaded rate of R250 an hour, that is around R500 per occurrence in lost time, plus the risk of a late payment run. Over a year, staff time lost often exceeds the support bill. Similar losses are described in [paid time spent waiting on slow computers](/impact/slow-computers-paid-waiting-cost/).

### Workarounds and shadow IT

When staff conclude that support will not solve a problem, they stop reporting it. They save files locally to avoid a slow network drive, use personal email when the business mailbox misbehaves, or install their own tools. Each workaround creates new risk and makes the real fault invisible to the people who could fix it.

### Problems that grow

Some recurring faults are early warnings: a failing disk, an underpowered laptop, an unpatched driver. Treated as one-off incidents, they continue until they cause a larger failure. The cost of replacing hardware only when it breaks is covered in [ageing computers and false hardware savings](/impact/ageing-computers-false-hardware-savings-cost/).

## Why businesses tolerate it

Each individual incident is small and quickly resolved, so nobody feels a crisis. Support contracts and internal targets usually reward response time and closure rate, not prevention. Root-cause work takes longer and does not show up as a closed ticket, so neither the provider nor an internal technician has much incentive to do it. Owners rarely read ticket histories, and providers rarely volunteer the pattern. Inconsistent device builds make root causes harder to find, as explored in [inconsistent technology setups for the same role](/impact/inconsistent-employee-technology-setups-same-role-productivity-support-cost/).

## The commercial trigger point

The trigger is usually a support contract renewal, a review of IT spend, or a recurring fault that finally lands on a critical moment: a payroll run that misses its deadline, a tender submission that cannot be uploaded, or a client meeting where the presentation laptop will not connect. Another common trigger is a new manager who looks at the ticket log for the first time and sees the same names and words repeated month after month.

## What better looks like

In a business with working problem management, the support provider or internal technician reviews the ticket log each month and groups incidents by cause, device and user. Any fault that recurs three times is opened as a problem with a named owner and a target date for a permanent fix or a documented reason why one is not possible. Known errors are recorded so the help desk can apply the workaround quickly while the fix is pending. Device health reports are used to find slow or unstable machines before users complain. Updates are applied consistently, avoiding the issues described in [updates that are not applied automatically](/impact/operating-system-application-updates-not-automatic-outdated-devices-cost/).

Support reporting includes repeat rate alongside response time, and the owner sees a short monthly list of problems closed. The provider is valued for reducing ticket volume, not only for answering quickly.

## Practical next actions

1. **Export twelve months of tickets.** Ask your internal team or provider for a list with dates, users, devices and resolution notes.
2. **Group repeats by cause.** Mark any fault that appears three or more times, and estimate the support and staff time each has consumed.
3. **Open a problem record for the top five.** Assign an owner and a date for a root-cause finding and a permanent fix.
4. **Add repeat rate to support reporting.** Require monthly figures on recurring incidents, not only response and closure times.
5. **Use the device health data you already have.** If your devices are managed, switch on startup and application reliability reporting and review it monthly.
6. **Write prevention into the support agreement.** At renewal, include root-cause analysis for recurring faults as an expected service.

A help desk that fixes the same fault twenty times is busy, not effective. The saving comes from paying once to remove the cause instead of paying repeatedly to remove the symptom.
