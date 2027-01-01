---
hub: insights
record_id: INS-436
slug: how-to-value-time-saved-without-making-up-roi
title: How to Value Time Saved Without Making Up ROI
description: Hours saved are real, but they only become money if the time is redeployed, avoided or removed. How to measure the baseline honestly, separate cash from capacity, adjust for optimism and present a figure people can trust.
lead: Hours saved are real, but they only become money if the time is redeployed, avoided or removed. How to measure the baseline honestly, separate cash from capacity, adjust for optimism and present a figure people can trust.
category: Automation Governance
published_date: 2026-12-31
updated_date: 2026-12-31
eyebrow: Automation Governance
sources:
  - Green Book supplementary guidance: optimism bias | https://www.gov.uk/government/publications/green-book-supplementary-guidance-optimism-bias
  - Google SRE - What is Toil in SRE: Understanding Its Impact | https://sre.google/sre-book/eliminating-toil/
related:
  - What Should Trigger an Operational Alert? | /insights/what-should-trigger-an-operational-alert/
  - How to Build a Business Case for Automation | /insights/how-to-build-a-business-case-for-automation/
  - How to Decide Whether to Fix, Rebuild or Retire an Automation | /insights/how-to-decide-whether-to-fix-rebuild-or-retire-an-automation/
summary: Hours saved are real, but they only become money if the time is redeployed, avoided or removed. How to measure the baseline honestly, separate cash from capacity, adjust for optimism and present a figure people can trust.
layout: plain
---
Almost every automation proposal includes a line like "saves 20 hours a month, worth R10,000". It sounds convincing, and it is often wrong. Not because the hours are invented, though sometimes they are, but because hours saved do not automatically become money saved. The person whose work was automated is still employed, still paid the same, and now does something else with the time. Whether that something else is valuable is the real question.

Valuing time saved honestly does not mean refusing to put numbers on it. It means measuring carefully, being clear about what kind of value the time represents, and adjusting for the well-documented tendency of every project to overestimate its benefits.

## Step 1: measure the baseline, not a guess

Start with how long the work actually takes today. Ask the people who do it to log their time on the task for two to four weeks, including the interruptions, corrections and follow-ups that never appear in a process description. A task described as "five minutes per order" often turns out to take eight minutes on average and much longer for the awkward cases.

Count volume over a representative period, not a quiet or unusually busy week. Multiply time by volume to get the current monthly effort. Our article on [calculating the real cost of a repetitive task](/insights/how-to-calculate-the-real-cost-of-a-repetitive-task/) walks through this.

## Step 2: estimate what will actually be saved

Automation rarely removes all of a task. Someone still handles exceptions, checks outputs and deals with failures. Estimate the remaining effort honestly: how many cases will still need a person, and how long will monitoring and maintenance take? Subtract that from the baseline. The difference is the realistic saving.

Google's SRE book describes toil as manual, repetitive, automatable work that scales with volume, and its chapter on [eliminating toil](https://sre.google/sre-book/eliminating-toil/) notes that some work is overhead or has lasting value and is not toil at all. That distinction is useful here. Only the toil portion of a task is a candidate for saving.

## Step 3: decide what kind of value the time is

This is the step most business cases skip. Saved hours fall into one of four categories, and only some of them are cash.

- **Cash saving.** Spending actually stops: overtime is no longer paid, a temporary post is not renewed, a contractor's hours are reduced, or a planned hire is no longer needed. This is real money and can be counted as such.
- **Avoided cost.** Growth that would have required extra staff can now be absorbed without them. This is real but conditional on the growth happening.
- **Redeployed capacity.** The person spends the freed time on something more valuable, such as following up leads, serving customers or improving processes. The value is the value of that other work, which should be named specifically.
- **Unallocated capacity.** The time is freed but nothing in particular fills it. It may reduce pressure and improve wellbeing, which matters, but it is not a financial return.

Present each category separately. Mixing them into one rand figure is where most invented ROI comes from.

## Step 4: adjust for optimism

Project benefits are almost always overestimated and costs underestimated. HM Treasury's guidance on [optimism bias](https://www.gov.uk/government/publications/green-book-supplementary-guidance-optimism-bias) describes this as a systematic tendency of appraisers, and recommends making explicit adjustments to estimates of costs, benefits and duration based on the outcomes of similar past projects.

A smaller business can apply the same idea simply. If your last two automation projects delivered about two-thirds of their promised savings and took half as long again to build, apply those factors to the new estimate. If you have no history, apply a cautious discount to benefits and an uplift to costs, and say so. A modest, believable number is far more useful than an impressive one nobody trusts.

## Step 5: count the costs honestly too

Set the adjusted benefit against the full cost: build time, subscription or usage charges, testing, training, and ongoing monitoring and maintenance. Maintenance is the most often forgotten. An automation that needs an hour a month of attention costs twelve hours a year for as long as it runs. Our article on [measuring whether an automation is still valuable](/insights/how-to-measure-whether-an-automation-is-still-valuable/) covers how to keep tracking this after launch.

## Step 6: include the value that is not time

Some of the most important benefits of automation are not hours at all: fewer errors, faster response to customers, better compliance, less dependence on one person. Name these and, where possible, measure them, for example by counting errors before and after. Do not convert them into invented rand values. A clear statement such as "invoice errors fell from about twelve a month to two" is more persuasive than a speculative figure.

## Step 7: check after launch

Measure the same task again three months after the automation goes live. Did the time fall as expected? Where did the freed capacity go? Use the answers to calibrate your next estimate. Over time this builds the kind of reference history the optimism bias guidance recommends.

## A hypothetical example

Consider a hypothetical Bloemfontein insurance brokerage that proposed automating policy renewal reminders, claiming 40 hours a month saved. A two-week time log showed the real baseline was 26 hours. After allowing for exceptions and monitoring, the realistic saving was about 18 hours. None of it was a cash saving, because no one's hours would change, but the brokerage planned to redeploy the time to calling clients whose renewals were at risk. The business case presented 18 hours of redeployed capacity, a named use for it, and an expected reduction in lapsed policies, which it then measured.

Honest valuation is central to responsible [business automation](/services/business-automation/). For more on the human side of time and workload, see our [manual work and admin](/topics/manual-work-and-admin/) topic.

## Practical next actions

1. Log actual time and volume on the task for two to four weeks before estimating savings.
2. Estimate remaining effort for exceptions, checks and maintenance, and subtract it.
3. Classify the saved time as cash saving, avoided cost, redeployed capacity or unallocated capacity, and present each separately.
4. Apply explicit optimism adjustments to benefits and costs, based on past projects where possible.
5. List non-time benefits such as fewer errors or faster response, and measure them rather than converting them to rand.
6. Remeasure three months after launch and record the result for future estimates.

## Common questions

### Can time saved ever be counted as money?

Yes, when spending actually stops or is avoided, such as reduced overtime or a hire no longer needed. Otherwise it is capacity, whose value depends on how it is used.

### What is optimism bias?

It is the well-documented tendency to overestimate a project's benefits and underestimate its costs and duration. Adjusting estimates explicitly, based on past results, counters it.

### How should we present an automation business case?

Show the measured baseline, the realistic saving, each type of value separately, the full costs including maintenance, and any adjustments you applied.
