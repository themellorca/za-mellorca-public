---
hub: impact
record_id: CPS-267
slug: automation-failures-discovered-by-customer-complaints-weak-monitoring-controls-cost
title: When the Customer Spots the Broken Automation First: The Cost of Weak Controls
description: Statements not sent, orders not confirmed, payments not posted. When an automation breaks and nobody is alerted, a customer complaint becomes the warning system and every day of delay adds to the cost.
lead: Statements not sent, orders not confirmed, payments not posted. When an automation breaks and nobody is alerted, a customer complaint becomes the warning system and every day of delay adds to the cost.
category: Automation and Integration
published_date: 2026-12-23
updated_date: 2026-12-23
eyebrow: Automation and Integration
commercial_domain: Automation and Integration
primary_pain: Automations fail without alerting anyone responsible, so customers or partners discover the failure days later through missing statements, confirmations or payments
primary_cost_mechanism: Delayed collections and revenue while the failure runs undetected, staff time to re-run, reconcile and apologise, and damage to customer trust when the customer notices before the business does
sources:
  - Understand flow failure notifications in Power Automate - Power Automate | https://learn.microsoft.com/en-us/power-automate/understand-flow-failure-notifications
  - Employ robust error handling - Power Automate | https://learn.microsoft.com/en-us/power-automate/guidance/coding-guidelines/error-handling
related:
  - When Customers Find the Broken Integration Before You Do | /impact/integrations-breaking-silently-customers-report-failure-first-cost/
  - Two Hours of Checking Every Morning: The Cost of Manual Monitoring Work | /impact/manual-checks-reconciliations-notifications-not-automated-monitoring-labour-cost/
  - Buying Software Before Asking How It Connects: The Cost of Integration Debt | /impact/new-software-added-without-integration-check-integration-debt-cost/
summary: Statements not sent, orders not confirmed, payments not posted. When an automation breaks and nobody is alerted, a customer complaint becomes the warning system and every day of delay adds to the cost.
layout: plain
---
## Finding out from the customer

A property management company in Pretoria automates its monthly tenant statements. On the first business day of each month, a workflow pulls balances from the accounting system, builds a statement for each tenant and emails it. For eight months it works. Then the accounting system's login is changed during a security update, and the workflow cannot connect. Nothing is sent. Nobody notices until the 11th, when a tenant phones to ask why there is no statement, and a landlord emails to ask why rental collections are behind. Four hundred tenants have not been reminded to pay, and the collections team spends the next two weeks catching up.

The automation failed on the 1st. The business found out on the 11th, from a customer. Those ten days are the real cost of the incident.

## Why discovery time matters more than the failure

Every automation will fail at some point. Passwords expire, connections change, a supplier alters a file format, a mailbox fills up, a system update moves a field. What separates a minor incident from an expensive one is how quickly the business knows. A failure caught within the hour is usually a quick fix and a re-run. A failure found by a customer days later becomes a service problem, a revenue problem and sometimes a reputation problem.

When customers are the monitoring system, three things go wrong at once: the failure runs for longer, the business learns about it in the least favourable way, and the first conversation is an apology rather than a fix.

## Where the controls are usually missing

- **No failure alerts.** The automation stops and nobody is told, or the alert goes to the person who built it, who has since moved roles.
- **No check that the expected outcome happened.** The automation reports success because it ran, even though it processed zero records.
- **No volume expectation.** Nobody has defined what "normal" looks like, such as 400 statements on the first of the month, so a run that sends ten raises no question.
- **Alerts that nobody reads.** Notifications go to a shared inbox full of routine messages, and the important one is lost.
- **No owner.** Even when an alert fires, nobody is clearly responsible for acting on it.

## Built-in notifications are not enough on their own

Many business owners assume their automation platform will tell them when something breaks. Microsoft's documentation on [flow failure notifications in Power Automate](https://learn.microsoft.com/en-us/power-automate/understand-flow-failure-notifications) shows why that assumption is risky. Per-run alert emails are sent only when the system identifies a known, fixable cause, such as a broken connection or a throttled action. General action failures do not trigger a per-run alert. After an alert is sent for a flow, there is a 28-day cooldown before another per-run alert for that flow. Alerts go to owners and co-owners, never to administrators, and the documentation notes that they are not enabled for every flow by default. A weekly digest covers the rest.

None of this is a flaw; it is a design choice to avoid noisy alerts. But it means a business that relies only on default notifications may learn about some failures a week later, and may not learn about a second failure in the same month at all.

## What it costs

The figures below are illustrative.

### Delayed revenue

If statements that normally bring in R3.2 million of rent in the first ten days of the month go out ten days late, collections shift by a similar period. For a business with a working-capital facility at prime plus two, the interest alone on that delay can run to several thousand rand, before any payments are lost entirely.

### Recovery labour

Re-running the process, checking which records were affected, apologising to customers and answering calls might take two staff members a week: roughly R25,000 of salary time.

### Customer trust

Customers who discover a failure before the business does draw conclusions about how well the business is run. Landlords who notice late collections may review their management mandate. When automated customer messages go wrong, the damage is visible, as covered in [automated customer communication without exception handling](/impact/automated-customer-communication-without-exception-handling-bad-experience-revenue-cost/).

## Building controls that catch failures first

### Handle errors inside every automation

Microsoft's [guidance on robust error handling](https://learn.microsoft.com/en-us/power-automate/guidance/coding-guidelines/error-handling) recommends configuring what should happen when an action fails, grouping actions into a try-and-catch structure so failures are handled together, logging error details, and sending a notification to stakeholders. It also recommends retry policies for temporary problems, so brief network issues do not cause failures at all. Comparable features exist in most automation platforms.

### Check outcomes, not just runs

The most useful control asks whether the expected result happened: were 400 statements sent, was the bank file uploaded, did the stock update include all branches? A short daily summary with counts, compared with an expected range, catches failures that report success.

### Send alerts to a named owner

Every important automation should have a business owner who receives its alerts and is expected to act on them, with a backup when that person is away. The risk of unclear ownership is examined in [unowned small automations](/impact/unowned-small-automations-support-failure-cost/).

### Watch the whole estate

Someone should review a central view of automation runs and failures at least weekly. Platform administration tools often provide this; the Microsoft documentation points administrators to a monitoring view that shows every failed run regardless of whether an email was sent.

## The commercial trigger point

The obvious trigger is the first time a customer reports a failure before the business knew. Others include automating anything customer-facing for the first time, a growing number of automations with no central view, or staff changes that leave automations without an owner. Keeping automations monitored and owned is part of [managed digital operations](/services/managed-digital-operations/), and one of the practical disciplines behind safe use of [AI and automation](/topics/ai-and-automation/).

## Practical next actions

1. **List customer-facing automations.** Identify every automation whose failure a customer, supplier or landlord would notice.
2. **Define normal for each.** Write down when it should run and the expected volume of records or messages.
3. **Add error handling and alerts.** Make sure each one notifies a named owner when it fails, not just its original builder.
4. **Add an outcome check.** Send a short daily or per-run summary with counts, and flag anything outside the expected range.
5. **Turn on platform monitoring.** Confirm default failure notifications are enabled and that someone reviews the central failure view weekly.
6. **Run a failure drill.** Deliberately break a test copy of an automation and time how long it takes for the right person to know.

## Common questions

### Doesn't the automation platform already alert us to failures?

Partly. Built-in alerts often cover only certain failure types and may pause after the first one. Treat them as a safety net and add your own checks for critical processes.

### How do we avoid drowning in alerts?

Alert only on failures and on outcomes outside the expected range, and send each alert to the person who can act. Routine success messages belong in a summary, not an alert.

### Which automations need this level of control?

Start with anything that touches customers, money or compliance deadlines. Internal convenience automations can rely on lighter monitoring.
