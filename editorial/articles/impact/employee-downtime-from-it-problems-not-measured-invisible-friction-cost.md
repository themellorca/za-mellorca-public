---
hub: impact
record_id: CPS-218
slug: employee-downtime-from-it-problems-not-measured-invisible-friction-cost
title: Invisible IT Friction: The Cost of Not Measuring Employee Downtime
description: Most businesses track sales and stock to the rand but have no idea how many working hours are lost to slow logins, crashing apps and waiting for IT help. What is not measured is never budgeted for or fixed.
lead: Most businesses track sales and stock to the rand but have no idea how many working hours are lost to slow logins, crashing apps and waiting for IT help. What is not measured is never budgeted for or fixed.
category: Technology Operations
published_date: 2026-12-21
updated_date: 2026-12-21
eyebrow: Technology Operations
commercial_domain: Technology Operations
primary_pain: The business does not measure how many working hours employees lose to technology problems, so the cost is invisible and never prioritised
primary_cost_mechanism: Paid working time lost to slow devices, crashes, sign-in problems and waiting for support; investment decisions made without the cost of the problem; recurring issues left unfixed because nobody can show what they cost
sources:
  - Endpoint analytics overview - Microsoft Intune | https://learn.microsoft.com/en-us/intune/endpoint-analytics/
  - Self-service password reset deep dive - Microsoft Entra ID | https://learn.microsoft.com/en-us/entra/identity/authentication/concept-sspr-howitworks
related:
  - Days Before a New Laptop Is Ready: The Cost of Slow Device Provisioning | /impact/new-computers-slow-provisioning-zero-touch-onboarding-it-labour-cost/
  - IT Support Fixing the Same Device Problems Every Month: The Cost of Recurring Incidents | /impact/it-support-fixing-same-device-problems-repeatedly-recurring-incidents-cost/
  - Supporting Laptops by Phone and Courier: The Cost of No Remote Management | /impact/no-remote-device-management-distributed-employees-manual-support-cost/
summary: Most businesses track sales and stock to the rand but have no idea how many working hours are lost to slow logins, crashing apps and waiting for IT help. What is not measured is never budgeted for or fixed.
layout: plain
---
## The number nobody has

Ask the managing director of a 50-person engineering consultancy in Centurion how many hours a month the team loses to technology problems and the answer is usually a shrug. The same person can tell you last month's billable hours to one decimal place, the debtor days and the fuel bill. Yet the morning when the file server was slow, the week when the accounting package kept crashing and the afternoon when three engineers could not sign in after a password change all cost billable time. It simply never appeared in a report.

That gap matters because decisions follow numbers. A R90,000 laptop refresh is easy to see on a quote. The hours it would save are invisible, so the refresh is postponed, and the business keeps paying for the problem in salaries.

## Why lost time goes uncounted

- **It arrives in small pieces.** Five minutes waiting for a laptop to start, ten minutes restarting a frozen application, twenty minutes on hold to support. No single incident seems worth recording.
- **It is absorbed by the employee.** People stay later, skip a break or rush the next task. The time is lost, but output looks roughly normal.
- **Support logs count tickets, not impact.** If there is a ticket system at all, it records that a problem was closed, not how long the person was unable to work.
- **Nobody owns the question.** IT is measured on fixing things; managers are measured on output. Lost time falls between the two.

## Where the data already exists

Many businesses already pay for tools that collect useful evidence. Microsoft's documentation on [endpoint analytics in Intune](https://learn.microsoft.com/en-us/intune/endpoint-analytics/) describes reports on device startup times, application crashes and stability trends, intended to help IT teams find and fix issues that affect productivity before staff complain. Comparable reporting exists in other device management platforms. If the business has device management in place, a first measurement may be a matter of switching the reporting on and reading it.

Some causes of lost time are also well understood by the vendors who address them. Microsoft's [self-service password reset documentation](https://learn.microsoft.com/en-us/entra/identity/authentication/concept-sspr-howitworks) explains that letting users reset their own passwords reduces help desk calls and the loss of productivity when someone cannot sign in. Sign-in lockouts are a good example of downtime that is common, measurable and fixable.

## A simple way to estimate the cost

The figures below are illustrative.

### Step 1: sample the lost time

For two weeks, ask a representative group of ten employees to note each time a technology problem stops or slows their work, and roughly for how long. Add the support log for the same period. Suppose the sample shows an average of 25 minutes a day per person.

### Step 2: scale it up

For 50 employees, 25 minutes a day over about 21 working days is roughly 440 hours a month. At an average employment cost of R300 an hour, that is around R130,000 a month, or more than R1.5 million a year in paid time that produced nothing.

### Step 3: split by cause

Group the log by cause: slow or ageing devices, application crashes, sign-in and password problems, network and Wi-Fi, printing, and waiting for support. In most businesses a handful of causes account for most of the time. That is where the first money should go.

Even if the true figure is half the estimate, it is usually large enough to change how technology spending is discussed. It also connects naturally to the hourly value of outages explored in [not knowing the hourly cost of downtime](/impact/not-knowing-hourly-cost-of-downtime/).

## What goes wrong without the number

Without a measure, the business makes three predictable mistakes. First, it underinvests in fixes, because a quote is compared with nothing. Second, it fixes the loudest problem rather than the most expensive one, because the complaint that reaches the owner wins. Third, it cannot tell whether a change worked. A new laptop policy, a different support provider or a Wi-Fi upgrade is judged on impressions rather than on hours recovered. Specific causes such as [slow computers](/impact/slow-computers-paid-waiting-cost/) and [routine IT support delays](/impact/routine-it-support-delays-productivity-cost/) are well documented, but they are only addressed when someone can show their size.

## The commercial trigger point

Good times to start measuring are before a hardware refresh, when choosing or renewing an IT support provider, after a run of complaints about a particular system, or during budgeting. A two-week sample costs very little and turns a debate about opinions into a decision about numbers. Building measures like this into routine reporting is part of the wider theme of [data, reporting and visibility](/topics/data-reporting-and-visibility/).

## What better looks like

A business that measures technology friction keeps a small set of indicators: average device startup time, application crash counts, sign-in lockouts, support tickets by cause and the time employees wait for a fix. These are reviewed monthly alongside other operating numbers. Each quarter the top two causes are chosen for action, and the next quarter's figures show whether the action worked. Spending on devices, software and support is justified by recovered hours, not only by price.

## Practical next actions

1. **Run a two-week time sample.** Ask ten employees across different roles to log technology interruptions and their length.
2. **Read the data you already have.** Check whether your device management or support tools report startup times, crashes and ticket volumes, and switch the reporting on.
3. **Put a rand value on it.** Multiply the hours by an average employment cost and present it with the next technology budget.
4. **Rank causes by cost.** Pick the two largest and agree a fix for each, such as self-service password reset or replacing the slowest devices.
5. **Repeat the sample after the fix.** Compare the before and after figures to confirm the improvement.
6. **Make it routine.** Add a small set of friction indicators to monthly management reporting.

An independent [digital systems audit](/services/digital-systems-audit/) can help if you want an outside view of where the time is going.

## Common questions

### Will asking staff to log interruptions not waste more time?

A short sample of two weeks with a simple tally sheet takes a minute or two a day. The information it produces is worth far more than the time spent collecting it.

### Is an estimate good enough to make decisions?

Yes, provided the assumptions are stated. The aim is not precision but scale: knowing whether the problem costs tens of thousands or hundreds of thousands of rand a year changes the decision.

### Do we need special software to measure this?

No. A spreadsheet and a support log are enough to start. Device management reporting makes ongoing measurement easier, but it is not a precondition.
