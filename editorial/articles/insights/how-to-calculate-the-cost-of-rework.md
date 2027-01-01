---
hub: insights
record_id: INS-438
slug: how-to-calculate-the-cost-of-rework
title: How to Calculate the Cost of Rework
description: Rework is work done twice because it was not right the first time. A step-by-step method to find it, count it, put a defensible rand figure on it and decide which rework is worth removing first.
lead: Rework is work done twice because it was not right the first time. A step-by-step method to find it, count it, put a defensible rand figure on it and decide which rework is worth removing first.
category: Process Improvement
published_date: 2027-01-01
updated_date: 2027-01-01
eyebrow: Process Improvement
sources:
  - DORA - DORA’s software delivery performance metrics | https://dora.dev/guides/dora-metrics/
  - The Government Data Quality Framework | https://www.gov.uk/government/publications/the-government-data-quality-framework/the-government-data-quality-framework
related:
  - How to Calculate the Cost of Slow Handoffs | /insights/how-to-calculate-the-cost-of-slow-handoffs/
  - How to Find Steps That Exist Only Because the System Is Bad | /insights/how-to-find-steps-that-exist-only-because-the-system-is-bad/
  - How to Measure the Cost of Operational Friction | /insights/how-to-measure-the-cost-of-operational-friction/
summary: Rework is work done twice because it was not right the first time. A step-by-step method to find it, count it, put a defensible rand figure on it and decide which rework is worth removing first.
layout: plain
---
Rework is any work that has to be done again because it was not done right, or not done completely, the first time. Re-keying an order that was captured with the wrong product code. Reissuing an invoice with the correct purchase order number. Redoing a quote because the pricing changed after it was sent. Re-running a report because the source data was wrong. Each instance feels minor. Added up, rework is often one of the largest hidden costs in a business.

The Lean Enterprise Institute's definition of [muda](https://www.lean.org/lexicon-terms/muda/), or waste, is any activity that consumes resources without creating value for the customer, and it uses rework as a classic example. Customers do not pay more because you did something twice. This article sets out a practical method to calculate what rework costs your business so you can decide where to act.

## Step 1: define rework for each process

Start with one process, such as order-to-invoice or client onboarding. List the points where work is commonly redone. Typical signals include:

- records that are edited after they were supposedly complete;
- documents that are reissued or have a "revised" version;
- tasks that are sent back to an earlier step;
- queries from the next team asking for missing or corrected information;
- credit notes, cancellations and re-orders;
- automations re-run after a failure or a fix.

Our guide on [finding rework inside a business process](/insights/how-to-find-rework-inside-a-business-process/) covers this step in more detail.

## Step 2: count occurrences

For a representative period, usually four weeks, count each type of rework. Many systems help: audit logs show records edited after completion, accounting systems count credit notes and reissued invoices, ticket systems show items reopened. Where systems do not help, ask the people involved to tally instances with a simple sheet.

Also count total volume for the same period, so you can calculate a rework rate: the share of items that needed rework. Software teams use a similar measure. DORA's [delivery metrics](https://dora.dev/guides/dora-metrics/) include a deployment rework rate, the proportion of deployments that were unplanned and triggered by a production incident. The idea translates: what share of your output had to be redone?

## Step 3: time the rework

For a sample of each rework type, record how long it takes in total, across everyone involved. Include:

- time to notice and diagnose the problem;
- time to correct it in every system it touched;
- time spent communicating, such as calls and emails with customers or colleagues;
- any approvals that must be repeated.

Rework often involves several people for a few minutes each, which makes it look smaller than it is. A reissued invoice might involve the salesperson, the finance clerk and the customer's accounts department.

## Step 4: apply a loaded hourly cost

Convert time into money using a loaded hourly cost for each role: salary plus benefits, employer contributions and a share of overheads, divided by productive hours per year. Use real figures from payroll rather than estimates. Where several roles are involved, apply the right rate to each.

Internal rework cost per month = occurrences × average time per occurrence × loaded hourly cost.

## Step 5: add direct costs

Some rework has costs beyond staff time: courier fees for redelivery, materials scrapped, discounts or credits given to unhappy customers, bank or payment fees for reversed transactions, and penalties for late or incorrect submissions. Add these from your accounts for the same period.

## Step 6: note the harder-to-value effects separately

Rework also delays cash, frustrates customers, distracts staff from productive work and erodes trust in systems. These effects are real but hard to price reliably. List them alongside the calculated figure instead of inventing a number for them. A statement such as "invoice reissues delayed payment by an average of 12 days" is more credible than a speculative rand value.

## Step 7: annualise and rank

Multiply the monthly figure by twelve, adjusting for seasonal patterns if your business has them. Do this for each rework type, then rank them by annual cost. You will usually find that two or three types account for most of the total. Those are your first targets.

## A worked illustration

Consider a hypothetical Johannesburg office furniture supplier. Over four weeks it found:

- 42 orders re-keyed because of product code errors, averaging 15 minutes each across sales and dispatch;
- 18 invoices reissued for missing purchase order numbers, averaging 25 minutes across sales and finance;
- 7 redeliveries due to incomplete addresses, each costing staff time plus a courier fee.

At the loaded rates from its payroll, the internal time alone came to roughly 20 hours a month, before courier fees and payment delays. Annualised, the invoice reissues were the largest single item once payment delays were considered. A required purchase order field at quote acceptance removed most of them.

## From cost to cause

A rework cost figure is only useful if it leads to the cause. For each high-cost rework type, ask why the work was not right the first time. Common causes are missing information at capture, unclear handoffs, inconsistent data between systems and manual re-keying. Fixing the cause, often with validation, a required field or an integration, is usually much cheaper than continuing to pay for the rework. The UK Government's [Data Quality Framework](https://www.gov.uk/government/publications/the-government-data-quality-framework/the-government-data-quality-framework) makes the same point about data problems: treating symptoms rather than root causes leads to ineffective improvements and wasted resources. Our article on [measuring rework](/insights/how-to-measure-rework/) covers how to track improvement over time.

Calculating and removing rework is a core activity in [digital operations improvement](/services/digital-operations-improvement/). For more, see our [manual work and admin](/topics/manual-work-and-admin/) topic.

## Practical next actions

1. Choose one process and list the points where work is commonly redone.
2. Count each type of rework and total volume over four representative weeks.
3. Time a sample of each rework type across everyone involved.
4. Apply loaded hourly costs from payroll and add direct costs from your accounts.
5. List harder-to-value effects such as payment delays separately.
6. Annualise, rank the rework types and investigate the cause of the top two or three.

## Common questions

### What counts as rework?

Any work that must be done again because it was not right or complete the first time, such as re-keying, reissuing documents, or sending tasks back to an earlier step.

### What is a loaded hourly cost?

It is the full cost of an hour of someone's time, including salary, benefits, employer contributions and a share of overheads, divided by productive hours.

### Should we try to eliminate all rework?

No. Focus on the few rework types that cost the most and have fixable causes. Some rework is cheaper to tolerate than to prevent.
