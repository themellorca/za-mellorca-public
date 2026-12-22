---
hub: insights
record_id: INS-271
slug: why-exception-reporting-is-often-more-useful-than-another-dashboard
title: Why Exception Reporting Is Often More Useful Than Another Dashboard
description: Dashboards wait to be read; exception reports arrive when something needs a decision. When to use each, how to set thresholds that do not cry wolf, and how to route exceptions to an owner.
lead: Dashboards wait to be read; exception reports arrive when something needs a decision. When to use each, how to set thresholds that do not cry wolf, and how to route exceptions to an owner.
category: Reporting and Decision-Making
published_date: 2026-12-22
updated_date: 2026-12-22
eyebrow: Reporting and Decision-Making
sources:
  - Set data alerts in the Power BI service - Power BI | https://learn.microsoft.com/en-us/power-bi/create-reports/service-set-data-alerts
  - What is Fabric Activator? - Microsoft Fabric | https://learn.microsoft.com/en-us/fabric/real-time-intelligence/data-activator/activator-introduction
  - Using control charts to detect common-cause variation and special-cause variation - Minitab | https://support.minitab.com/en-us/minitab/help-and-how-to/quality-and-process-improvement/control-charts/supporting-topics/basics/using-control-charts-to-detect-variation-in-a-process/
related:
  - How to Turn Operational Data Into Management Decisions | /insights/how-to-turn-operational-data-into-management-decisions/
  - How to Create Visibility Without Micromanaging People | /insights/how-to-create-visibility-without-micromanaging-people/
  - How to Design Leading Indicators Instead of Only Lagging Reports | /insights/how-to-design-leading-indicators-instead-of-only-lagging-reports/
summary: Dashboards wait to be read; exception reports arrive when something needs a decision. When to use each, how to set thresholds that do not cry wolf, and how to route exceptions to an owner.
layout: plain
---
When managers feel they lack visibility, the usual response is another dashboard. A few months later the business has a sales dashboard, an operations dashboard, a finance dashboard and a customer service dashboard, each with a dozen charts. Most are opened rarely, and the ones that are opened are scanned quickly for anything red. The problems that matter are still discovered late, usually by a customer.

The trouble is not the dashboards themselves. It is that a dashboard asks a busy person to go looking for problems among many numbers that are fine. Exception reporting reverses that: the system watches the numbers and tells a named person when something falls outside an agreed range. For most operational oversight in a small or mid-sized business, that is the more useful design.

## What exception reporting means

An exception report lists only the items or measures that need attention: orders not dispatched within the promised time, invoices over 60 days, stock below reorder level, jobs without an assigned technician the day before the visit, supplier deliveries short against the purchase order. Everything within tolerance is left out. The idea is often called management by exception: managers agree tolerances in advance and become involved only when those tolerances are breached.

Modern tools support it directly. Microsoft's documentation on [data alerts in Power BI](https://learn.microsoft.com/en-us/power-bi/create-reports/service-set-data-alerts) describes setting a threshold on a dashboard figure and receiving a notification, with a link straight to the data, when the value crosses it, at most once an hour or once a day. Its [Fabric Activator](https://learn.microsoft.com/en-us/fabric/real-time-intelligence/data-activator/activator-introduction) service goes further, watching individual business objects such as shipments or customer accounts and triggering an email, a Teams message or a workflow when a rule is met, for example when a shipment's status has not updated within a set time or a customer falls into arrears.

## Why dashboards alone underperform

- **They depend on someone looking.** A dashboard only helps if the right person opens it at the right time. Problems that develop between viewings go unnoticed.
- **They mix signal with noise.** Most numbers on most days are normal. Scanning them trains people to skim, and skimming misses the one that matters.
- **They show totals, not items.** A dashboard might show that average delivery time is 2.3 days. It does not tell you which five customers are waiting nine days.
- **They rarely say who should act.** A red tile is everyone's problem and therefore nobody's.

Our article on [why more dashboards do not automatically create better decisions](/insights/why-more-dashboards-do-not-automatically-create-better-decisions/) discusses the wider pattern.

## Where dashboards still earn their place

Exception reporting is not a replacement for every chart. Dashboards remain the right tool for trends over time, for planning conversations, for understanding why exceptions are rising, and for questions nobody anticipated. A good arrangement uses exceptions to trigger action day to day, and dashboards to review patterns weekly or monthly. Our guide on [what should be on an operations dashboard](/insights/how-to-decide-what-should-be-on-an-operations-dashboard/) covers that side.

## How to set thresholds that do not cry wolf

The biggest risk with exception reporting is too many exceptions. If the report lists forty items every morning, people stop reading it. Thresholds need care.

Quality-control practice offers a useful distinction. Minitab's guidance on [common-cause and special-cause variation](https://support.minitab.com/en-us/minitab/help-and-how-to/quality-and-process-improvement/control-charts/supporting-topics/basics/using-control-charts-to-detect-variation-in-a-process/) describes common-cause variation as the normal, expected fluctuation in a process and special-cause variation as unexpected variation from unusual events. It warns that trying to eliminate common-cause variation can make a process more erratic. For exception reporting, the lesson is to set thresholds outside normal day-to-day variation, so that exceptions point to something genuinely unusual rather than an ordinary bad day.

In practice:

- Base thresholds on promises and real limits: the delivery time you quote customers, the credit terms you agreed, the stock needed to cover supplier lead time.
- Look at a few months of history to see how often a proposed threshold would have triggered. If it would fire daily, it is too tight or the process has a real problem that needs fixing rather than reporting.
- Start with a small number of exception types, three to five, and add more only when the first ones are handled reliably.

## Route every exception to an owner

An exception without an owner is a dashboard tile in disguise. For each exception type, name the role that must act, the action expected and the time allowed. Send the exception to that person or queue, not to a general mailbox. Where possible, record what was done, so repeat exceptions can be spotted and their causes fixed. Our piece on [what should trigger an operational alert](/insights/what-should-trigger-an-operational-alert/) covers alert design in more depth.

## A hypothetical example

Consider a hypothetical Gqeberha automotive parts wholesaler whose managers had five dashboards and still heard about late deliveries from customers. The operations manager replaced the morning dashboard review with three exception lists, sent at 7am to named owners: orders promised for today not yet picked (to the warehouse supervisor), accounts over their credit limit with open orders (to the credit controller), and fast-moving lines below two weeks of cover (to the buyer). On a typical day each list had between zero and six items. Late deliveries fell within two months, and the dashboards were kept for the monthly review, where they were used to ask why certain exceptions kept recurring.

## Practical next actions

1. List the problems that customers or senior managers discovered before the responsible team did in the last three months.
2. For each, define the condition that would have flagged it earlier and the role that should have acted.
3. Set thresholds from promises and real limits, then test them against past data to check how often they would fire.
4. Start with three to five exception types, each sent to a named owner with an expected action and timeframe.
5. Record actions taken, and review recurring exceptions monthly to fix their causes.
6. Keep dashboards for trends and planning, and retire charts nobody uses.

If you want help designing exception reporting from your existing systems, our [managed digital operations](/services/managed-digital-operations/) service includes it, and more reading is under [data, reporting and visibility](/topics/data-reporting-and-visibility/).

## Common questions

### Do we need a business intelligence tool for exception reporting?

No. Many CRMs, accounting packages and job systems can send filtered lists or alerts, and a scheduled report of overdue items is a perfectly good start.

### What if every day produces dozens of exceptions?

Either the thresholds are tighter than normal variation or the process genuinely is failing that often. Check thresholds against history first; if they are reasonable, fix the process rather than the report.

### Should exceptions go to managers or to staff?

To whoever can act on them, which is usually the person or team doing the work. Managers can receive a summary of exceptions that stay open past their agreed timeframe.
