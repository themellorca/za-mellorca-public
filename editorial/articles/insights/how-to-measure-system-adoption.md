---
hub: insights
record_id: INS-268
slug: how-to-measure-system-adoption
title: How to Measure System Adoption
description: Logins and licence counts say little about whether a new system is really used. Five layers of adoption measurement, the warning signs to watch for, and how to act on what you find.
lead: Logins and licence counts say little about whether a new system is really used. Five layers of adoption measurement, the warning signs to watch for, and how to act on what you find.
category: Systems Implementation
published_date: 2026-12-22
updated_date: 2026-12-22
eyebrow: Systems Implementation
sources:
  - Microsoft Fabric adoption roadmap maturity levels - Power BI | https://learn.microsoft.com/en-us/power-bi/guidance/fabric-adoption-roadmap-maturity-levels
  - Microsoft Fabric adoption roadmap: Data culture - Power BI | https://learn.microsoft.com/en-us/power-bi/guidance/fabric-adoption-roadmap-data-culture
  - How to set performance metrics for your service | https://www.gov.uk/service-manual/measuring-success/how-to-set-performance-metrics-for-your-service
related:
  - What Belongs in an Implementation Plan | /insights/the-parts-of-a-sound-systems-implementation-plan/
  - How to Migrate Systems in Stages | /insights/how-to-migrate-systems-in-stages/
  - What to Test Before a New System Goes Live | /insights/what-to-test-before-a-new-system-goes-live/
summary: Logins and licence counts say little about whether a new system is really used. Five layers of adoption measurement, the warning signs to watch for, and how to act on what you find.
layout: plain
---
Three months after a new CRM, job-management or accounting system goes live, someone asks whether people are using it. The usual answer comes from the vendor's admin screen: 38 of 40 licensed users logged in this month. That sounds like success. It may hide a sales team that logs in once a week to update a few fields while running the real pipeline from a spreadsheet, or a workshop that records jobs after they are finished because the screens do not fit how the work flows.

Adoption is not the same as activity. A system is adopted when the work it was bought for actually runs through it, the information in it is good enough to rely on, and decisions are made from it. Measuring that takes a little more than counting logins, but not much more.

## Why usage counts mislead

Microsoft's guidance on [adoption maturity levels](https://learn.microsoft.com/en-us/power-bi/guidance/fabric-adoption-roadmap-maturity-levels) for its analytics platform makes the point directly: high usage does not necessarily mean adoption is effective. Usage metrics tell you what happened, but you also need to evaluate business value, quality, risk and user behaviour. It lists warning signs that can coexist with high activity, such as people frequently exporting data because the published solution does not support their questions or workflows, and teams duplicating content because they cannot find or trust what exists. It recommends treating such patterns as signals to investigate, not as proof of poor performance.

The same guidance distinguishes user adoption, which is whether people are actively and effectively using the tools, from solution adoption, which is the impact and business value a particular solution delivers. Both matter, and neither is captured by a login count.

## Five layers of adoption to measure

### 1. Access

Does everyone who should use the system have an account, appropriate permissions and the training to start? This is the layer vendors report. It is necessary but proves little.

### 2. Coverage

What share of the work that should go through the system actually does? For a CRM, compare new deals in the system with deals that finance invoices. For a job-management system, compare jobs created with jobs billed. For a helpdesk, compare tickets logged with calls and emails received. Coverage below about 90% usually means a parallel process exists somewhere.

### 3. Timeliness

Is information entered when the work happens, or reconstructed later? Compare the time a record was created or updated with the time the event occurred. Jobs entered on the day they are invoiced, or deal stages changed in a burst before the Monday meeting, show a system used for reporting rather than for running the work.

### 4. Completeness and quality

Are the fields that matter filled in correctly? Sample twenty records a month and check the handful of fields downstream teams rely on. Our article on [why teams stop trusting the CRM](/insights/why-teams-stop-trusting-the-crm/) explains how poor data quality and low adoption feed each other.

### 5. Reliance

Are decisions made from the system? Do managers run meetings from its reports, or from a spreadsheet someone built from an export? Are people still keeping side trackers? Count the spreadsheets, notebooks and WhatsApp groups that hold information the system was supposed to hold. Our piece on [why teams build their own trackers](/insights/why-teams-build-their-own-trackers/) covers what those side systems usually signal.

## Set targets and a baseline

Before go-live, decide what adoption means for this system in measurable terms, for example: 95% of quotes created in the CRM within a month; jobs opened in the system before work starts, not after; no weekly sales spreadsheet after month three. The UK government's service manual on [setting performance metrics](https://www.gov.uk/service-manual/measuring-success/how-to-set-performance-metrics-for-your-service) recommends a small number of key indicators that answer whether the service is working, a baseline of current performance, and continuous measurement so a trend line shows the effect of changes. That approach suits system adoption well: three or four measures tracked monthly beat twenty measured once.

## Measure by team, not just in total

An average of 80% coverage may mean two teams at 100% and one at 40%. Break each measure down by team, branch or role. Low adoption is usually concentrated, and the cause is usually specific: a screen that does not fit a branch's workflow, a team lead who never bought in, a missing integration that makes double capture unavoidable.

## Talk to people, then decide what to fix

Numbers show where adoption is weak; conversations show why. Spend an hour with the lowest-adopting team, watching how they work. You will usually find one of four causes: the system makes their work slower, it lacks something they need, they were not trained on the part they use, or nobody uses the information they enter so it feels pointless. Microsoft's [guidance on data culture](https://learn.microsoft.com/en-us/power-bi/guidance/fabric-adoption-roadmap-data-culture) observes that successful adoption takes far more than providing software and licences, and that people who cannot get appropriate access are pushed into inefficient workarounds.

The response depends on the cause. Slow screens and missing fields are configuration problems. Training gaps need targeted help. A team whose data nobody uses needs its manager to start running meetings from the system. Mandates without fixes tend to produce compliance on paper and a spreadsheet on the side.

## A hypothetical example

Consider a hypothetical Cape Town HVAC installer that introduced a field-service app for its 12 technicians. Licence reports showed every technician logging in daily. Coverage told another story: only 60% of jobs had a completed checklist and photos before the invoice was raised. Broken down by team, the commercial installation crew was at 25%. A morning spent with them showed why: their jobs ran over several days, and the app assumed one visit per job. Once multi-visit jobs were configured, coverage rose above 90% within six weeks, and the office stopped phoning technicians for job details.

## Practical next actions

1. Write down three or four adoption targets for the system, expressed as coverage, timeliness, quality and reliance.
2. Measure coverage by comparing records in the system with an independent count, such as invoices or calls.
3. Check timeliness by comparing record timestamps with when the work actually happened.
4. Sample twenty records a month for the fields downstream teams depend on.
5. Break every measure down by team or branch and visit the lowest-adopting group to see why.
6. Fix the cause you find before issuing mandates, and keep measuring monthly until the targets hold.

If adoption is stalling after an implementation, our [systems implementation and integration](/services/systems-implementation-integration/) work covers post-go-live fixes, and related articles sit under [systems strategy and growth](/topics/systems-strategy-and-growth/).

## Common questions

### Is low adoption always a training problem?

Rarely. Training helps when people do not know how to use a feature, but most persistent low adoption comes from a system that does not fit the work or information that nobody downstream uses.

### When should we start measuring adoption?

Set targets before go-live and start measuring in the first month. Early measurement catches workarounds before they become habits.

### Should we force people to stop using spreadsheets?

Find out what each spreadsheet does first. If it fills a real gap, fix the system so the spreadsheet becomes unnecessary, then retire it with the team rather than by decree.
