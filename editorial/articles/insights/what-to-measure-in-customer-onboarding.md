---
hub: insights
record_id: INS-296
slug: what-to-measure-in-customer-onboarding
title: What to Measure in Customer Onboarding
description: Onboarding is where new customers decide whether the sale was a good idea. Here are the handful of measures that show whether yours works: completion, elapsed time, effort, rework, cost and early satisfaction.
lead: Onboarding is where new customers decide whether the sale was a good idea. Here are the handful of measures that show whether yours works: completion, elapsed time, effort, rework, cost and early satisfaction.
category: Customer Operations
published_date: 2026-12-23
updated_date: 2026-12-23
eyebrow: Customer Operations
sources:
  - Measuring completion rate | https://www.gov.uk/service-manual/measuring-success/measuring-completion-rate
  - Data you must publish | https://www.gov.uk/service-manual/measuring-success/data-you-must-publish
  - Measuring user satisfaction | https://www.gov.uk/service-manual/measuring-success/measuring-user-satisfaction
related:
  - How to Track Onboarding Progress Without Chasing People | /insights/how-to-track-onboarding-progress-without-chasing-people/
  - How to Find Where Customers Drop Out of an Onboarding Process | /insights/how-to-find-where-customers-drop-out-of-an-onboarding-process/
  - Why customers keep being asked for the same information | /insights/why-customers-are-asked-to-repeat-their-details/
summary: Onboarding is where new customers decide whether the sale was a good idea. Here are the handful of measures that show whether yours works: completion, elapsed time, effort, rework, cost and early satisfaction.
layout: plain
---
Ask most owners how their customer onboarding is going and the answer will be a feeling. "Mostly fine." "A bit slow lately." "Better since we hired Thandi." Feelings are not useless, but they cannot tell you whether last month was better than the month before, which step is causing the complaints, or whether the new form you introduced actually helped. For that you need a small set of measures that everyone agrees on and that the systems can produce without someone assembling a spreadsheet every Friday.

The temptation is to measure everything. Most onboarding processes generate dozens of possible numbers: emails sent, documents received, calls logged, tasks completed. A long list of numbers hides the few that matter. This article sets out the measures that are worth tracking, how to define them so they cannot be argued about, and the mistakes that make onboarding metrics misleading.

## Start by defining where onboarding begins and ends

Every measure depends on two fixed points: the moment a customer becomes your responsibility and the moment they are fully set up and receiving what they paid for. For an accounting practice the start might be a signed engagement letter and the end the first monthly pack delivered. For an internet service provider in Gauteng it might be the signed order and the line going live. For a software reseller, the end might be the customer's staff logging in and using the product for real work, not the day the licences were issued.

Write both points down in plain words, and make sure each one is recorded in a system with a date. If the end point is "customer is live" but nobody records when that happens, every measure that follows will be an estimate. Our guide on [what should trigger after a customer says yes](/insights/what-should-trigger-after-a-customer-says-yes/) covers how to make the start point a recorded event rather than a conversation.

## The core measures

### 1. Completion rate

Of the customers who started onboarding in a period, what share reached the end point? This is the most basic health measure and the one most businesses do not know. The UK Government Digital Service treats it as one of four mandatory performance indicators for public services, and its guidance on [measuring completion rate](https://www.gov.uk/service-manual/measuring-success/measuring-completion-rate) defines it as completed transactions as a percentage of all transactions started, including partial and failed ones. The same discipline works for a private business: count every customer who started, not just the ones who finished, otherwise the stalled and abandoned cases disappear from view.

### 2. Elapsed time to live

How many calendar days pass between the start and end points? Measure the median and the slowest ten per cent separately. The median tells you what a typical customer experiences. The slow tail tells you where the complaints, cancellations and escalations come from. A median of eight days with a tail of forty is a very different problem from a median of fifteen days with a tail of eighteen.

### 3. Time waiting at each stage

Elapsed time is an outcome. To improve it you need to know where the time goes. Record when each stage starts and ends, and separate time spent working from time spent waiting: waiting for the customer to send documents, waiting for credit approval, waiting for a technician slot, waiting for someone to notice that the previous step is done. In most onboarding processes the waiting dwarfs the working. Our piece on [what to measure at each stage of a business workflow](/insights/what-to-measure-at-each-stage-of-a-business-workflow/) explains how to set up stage timestamps without burdening the team.

### 4. Customer effort

Count how many times the customer was asked for something: a document, a signature, a clarification, the same detail twice. Every request is a chance for delay and a small withdrawal from their goodwill. A rising count usually means forms are incomplete at the start or information is not moving between teams.

### 5. Rework and exceptions

What share of onboardings needed a step repeated, a record corrected, or a case handled outside the standard path? Rework is the clearest signal that something upstream is broken, whether it is a sales handover with missing details or a form that lets customers submit incomplete information.

### 6. Cost to onboard

Estimate the staff hours spent per onboarding, by role, and multiply by a loaded hourly cost. It does not need to be precise to be useful. The GOV.UK guidance on [data services must publish](https://www.gov.uk/service-manual/measuring-success/data-you-must-publish) pairs cost per transaction with completion rate and satisfaction for good reason: cost on its own rewards cutting corners, and completion on its own rewards throwing people at the problem.

### 7. Early satisfaction and early value

Ask the customer, at the end point, how the setup went, and include at least one open question about what could have been better. The GOV.UK guidance on [measuring user satisfaction](https://www.gov.uk/service-manual/measuring-success/measuring-user-satisfaction) recommends collecting feedback at the real end of the journey, not just at the end of an online form, and noting where in the process people leave comments. Pair this with one usage measure that shows the customer is actually getting value: first order placed, first report received, staff logged in.

## Measures that mislead

- **Activity counts.** Emails sent and calls made measure effort, not progress. A team chasing a stuck customer ten times looks busy and is failing.
- **Averages without the tail.** A good average can hide a group of customers who waited six weeks and are about to cancel.
- **Completion that ignores the start.** Measuring only finished onboardings makes the process look faster every time a difficult case is quietly abandoned.
- **Stage times recorded by hand after the fact.** If staff fill in dates from memory at month end, the numbers describe what people remember, not what happened.
- **Satisfaction alone.** Customers who had a poor experience often do not answer surveys, so high scores can coexist with high churn.

## Making the measures cheap to produce

Onboarding measures are only sustainable if the systems capture them as a side effect of doing the work. That means each stage change is recorded in one place with a timestamp, the start and end points are system events, and requests to the customer are logged rather than sent from personal mailboxes. If onboarding is spread across a CRM, a shared inbox, a spreadsheet and a project tool, the first improvement is usually to decide which system holds the onboarding status, and to have the others update it. The articles in our [data, reporting and visibility](/topics/data-reporting-and-visibility/) topic cover how to get there without a large reporting project.

## A hypothetical example

Consider a hypothetical Durban payroll bureau onboarding about thirty new clients a month. Before measuring, the owner believed onboarding took "about two weeks". Once stage dates were recorded in the CRM, the median turned out to be nineteen days, with a slow tail beyond forty. Two thirds of the elapsed time was spent waiting for employee data from the client, and the average client was asked for missing information three times. The bureau redesigned its intake form to require the full employee list in a set template before the start date was confirmed. Within two months the median fell to eleven days and the number of follow-up requests per client halved. No extra staff were hired; the measure showed where the time was going.

## Practical next actions

1. Write down the start and end points of onboarding in one sentence each, and confirm both are recorded with a date in a system.
2. Calculate completion rate for the last quarter, counting every customer who started, including those who stalled.
3. Record a timestamp at each stage change and separate waiting time from working time.
4. Count the requests made to each customer during onboarding and track the number monthly.
5. Ask every customer one satisfaction question and one open question at the real end point.
6. Review the median and the slowest ten per cent together each month, and pick one cause of delay to fix.

## Common questions

### How many onboarding measures should a small business track?

Five to seven is enough for most businesses. Completion rate, elapsed time, waiting time by stage, customer effort and rework cover the operational picture, with cost and early satisfaction added once the basics are reliable.

### Do we need new software to measure onboarding?

Usually not. Most CRMs and project tools can record stage changes with dates; the work is in agreeing the stages and making sure status is updated in one place rather than in several.

### How often should onboarding measures be reviewed?

Monthly is a sensible rhythm for most small and mid-sized businesses. Weekly reviews make sense only when volumes are high enough for the numbers to change meaningfully week to week.

If you would like help setting up measures like these inside the systems you already use, our [digital operations improvement](/services/digital-operations-improvement/) work starts with exactly this kind of baseline.
