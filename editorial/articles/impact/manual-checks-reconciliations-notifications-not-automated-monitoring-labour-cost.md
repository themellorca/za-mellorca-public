---
hub: impact
record_id: CPS-265
slug: manual-checks-reconciliations-notifications-not-automated-monitoring-labour-cost
title: Two Hours of Checking Every Morning: The Cost of Manual Monitoring Work
description: Matching payments, watching stock levels, chasing failed debit orders and confirming that jobs ran are rule-based checks. Done by hand, they absorb skilled hours daily and find problems late.
lead: Matching payments, watching stock levels, chasing failed debit orders and confirming that jobs ran are rule-based checks. Done by hand, they absorb skilled hours daily and find problems late.
category: Automation and Integration
published_date: 2026-12-22
updated_date: 2026-12-22
eyebrow: Automation and Integration
commercial_domain: Automation and Integration
primary_pain: Staff spend hours each day manually checking bank receipts, stock levels, failed payments, expiring items and job completions that follow simple, writable rules
primary_cost_mechanism: Salary hours spent looking at data that is usually fine, problems found up to a day late, checks skipped when the responsible person is away, and skilled attention diverted from exceptions that need judgement
sources:
  - Run a cloud flow on a schedule in Power Automate - Power Automate | https://learn.microsoft.com/en-us/power-automate/run-scheduled-tasks
  - Google SRE monitoring ditributed system - sre golden signals | https://sre.google/sre-book/monitoring-distributed-systems/
related:
  - When Customers Find the Broken Integration Before You Do | /impact/integrations-breaking-silently-customers-report-failure-first-cost/
  - Buying Software Before Asking How It Connects: The Cost of Integration Debt | /impact/new-software-added-without-integration-check-integration-debt-cost/
  - Export, Fix, Import: The Hidden Cost of Spreadsheets Connecting Core Systems | /impact/spreadsheet-exports-imports-connecting-core-systems-manual-integration-cost/
summary: Matching payments, watching stock levels, chasing failed debit orders and confirming that jobs ran are rule-based checks. Done by hand, they absorb skilled hours daily and find problems late.
layout: plain
---
## The first two hours of every day

At a building supplies wholesaler in Polokwane, the finance administrator starts each morning the same way. She downloads the bank statement, ticks off customer payments against open invoices, checks yesterday's card settlements against the point-of-sale totals, looks at which debit orders bounced, and emails three branch managers about anything that does not match. Then she checks the stock system for items below their reorder level and sends a list to the buyer. None of it is difficult. It takes close to two hours, every working day, and on the days she is on leave most of it simply does not happen.

This is monitoring work: looking at data to see whether something needs attention. In most businesses it is done by people, by hand, on a schedule held in their heads.

## What counts as avoidable monitoring work

The pattern shows up across every function:

- **Finance:** matching bank receipts to invoices, checking card settlements, spotting failed debit orders, watching for overdue accounts.
- **Operations:** checking stock levels against reorder points, confirming deliveries were dispatched, looking for orders stuck in a status.
- **Administration:** watching for expiring contracts, licences, certificates and vehicle registrations.
- **Customer service:** scanning inboxes or ticket queues for anything older than the promised response time.
- **Technology:** checking that backups ran, that disk space is not running out, that a nightly import completed.

Each check follows a rule a person could write down in a sentence: if a payment is received, match it to the invoice with the same reference; if stock falls below the reorder level, tell the buyer. That is exactly the kind of rule software can apply every hour without tiring.

## How small checks become a large cost

The figures below are illustrative.

### Direct labour

Two hours a day of a R28,000-a-month administrator's time is roughly a quarter of her working week, around R7,000 a month or R84,000 a year. Across a finance clerk, a branch manager and an operations coordinator each doing an hour of checks a day, the total easily passes R200,000 a year in salary spent looking at screens to see whether anything has changed. The wider cost of rule-based manual effort is discussed in [repeatable manual work on the payroll](/impact/repeatable-manual-work-payroll-cost-automation/).

### Late detection

A check done once a day finds problems up to a day late. A failed debit order spotted on Tuesday instead of Monday is a day later to follow up. A stock-out noticed at the morning check may already have cost an afternoon of sales.

### Gaps when people are away

Manual checks depend on one person's routine. Leave, illness or a busy month-end means checks are skipped, and the problems they would have caught grow quietly. This is the same weakness behind [manual deadline and renewal monitoring](/impact/manual-deadline-renewal-monitoring-late-action-cost/).

### Attention spent in the wrong place

When most of a skilled person's morning goes on checking items that are fine, less attention is left for the exceptions that need judgement. On most days, the majority of checks find nothing wrong.

## What automating the checks looks like

The aim is not to remove people from the process, but to have software do the looking and people do the deciding. A well-designed automated check runs on a schedule or reacts to an event, applies the rule, and only involves a person when something does not match.

### Scheduled checks

Most workflow tools can run a task at a set interval. Microsoft's guidance on [running a cloud flow on a schedule in Power Automate](https://learn.microsoft.com/en-us/power-automate/run-scheduled-tasks) shows how a flow can run once a day, an hour or a minute, on a chosen date or at a chosen interval, and gives the example of sending a weekly reminder automatically. The same approach can pull a stock report every morning, compare it with reorder levels and send the buyer only the items that need ordering.

### Reconciliation rules in existing software

Many accounting packages used in South Africa already offer bank feeds and matching rules that suggest or apply matches for recurring payments. Often the capability is there but has never been set up beyond the basics.

### Exception-only notifications

The real saving comes from reporting exceptions, not everything. A notification that says "three payments could not be matched" is useful. A daily email listing all 200 matched payments is just a new thing to read. Google's site reliability engineering guidance on [monitoring distributed systems](https://sre.google/sre-book/monitoring-distributed-systems/) makes the same point about alerts: they should be kept to a minimum and every alert should be actionable, otherwise people learn to ignore them.

### Failure handling

An automated check that silently stops running is worse than a manual one, because people stop looking. Every automation should report its own failures. The risk of automations that fail without anyone noticing is covered in [silent automation failures](/impact/silent-automation-failures-financial-impact/).

## Why the checks stay manual

Each check looks too small to automate. It takes "only ten minutes", and nobody adds up all the ten-minute checks across the business. The person doing the work often values the routine because it gives them a sense of control. And the people who could build the automation are rarely told the checks exist, because they are seen as part of someone's job rather than as a process.

## The commercial trigger point

Good moments to act are when a key administrator resigns or goes on extended leave, when transaction volumes grow, when a missed check causes a visible problem such as a stock-out or an unpaid account, or when a role is being redesigned. Turning recurring checks into rule-based automation is a typical first project in [business automation](/services/business-automation/), and one of the most common forms of [manual work and admin](/topics/manual-work-and-admin/) that can be removed without changing core systems.

## Practical next actions

1. **Inventory the checks.** Ask each team to list every recurring check they do, how often, and how long it takes.
2. **Write the rule for each.** Express each check as "if this, then that", and note what a person does when it fails.
3. **Add up the hours.** Total the weekly time spent on checks and put a rand value on it.
4. **Look at existing tools first.** Check whether your accounting, stock or helpdesk software already offers matching rules, alerts or scheduled reports.
5. **Automate one high-volume check.** Start with the check that takes the most time and has the clearest rule.
6. **Notify only on exceptions.** Design every automated check to report what needs action, and to alert someone if the check itself fails.

## Common questions

### Will automating checks replace the people who do them?

Usually not. It removes the routine looking and leaves the exceptions, which need judgement. Most teams use the time for follow-up and customer work that was being squeezed.

### Do we need new software to do this?

Often not. Accounting, stock and productivity tools many businesses already pay for include scheduling, matching rules and alerts that are simply not configured.

### What if the automated check gets it wrong?

Start by having the automation flag items for a person to confirm, then increase its authority once the results are consistently correct. Keep a simple log of what it checked each run.
