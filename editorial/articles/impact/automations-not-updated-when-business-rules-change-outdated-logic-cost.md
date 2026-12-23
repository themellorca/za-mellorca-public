---
hub: impact
record_id: CPS-273
slug: automations-not-updated-when-business-rules-change-outdated-logic-cost
title: When Business Rules Change but Automations Do Not: The Cost of Outdated Logic
description: Commission scales, discounts, approval limits and tax thresholds change, but the automations that apply them keep running last year's logic until a costly error exposes the gap.
lead: Commission scales, discounts, approval limits and tax thresholds change, but the automations that apply them keep running last year's logic until a costly error exposes the gap.
category: Automation and Integration
published_date: 2026-12-23
updated_date: 2026-12-23
eyebrow: Automation and Integration
commercial_domain: Automation and Integration
primary_pain: Business, commercial and regulatory rules change while the automations that apply them keep running outdated logic
primary_cost_mechanism: Incorrect commission, pricing and payment outcomes applied at scale, correction and reconciliation effort, adviser fees and possible penalties where tax or payroll is affected, and damaged trust with staff and customers
sources:
  - Rates of Tax for Individuals - South African Revenue Service | https://www.sars.gov.za/tax-rates/income-tax/rates-of-tax-for-individuals/
  - Use environment variables in Power Platform solutions - Power Apps | https://learn.microsoft.com/en-us/power-apps/maker/data-platform/environmentvariables
related:
  - When Customers Find the Broken Integration Before You Do | /impact/integrations-breaking-silently-customers-report-failure-first-cost/
  - No Register of What Is Automated: The Hidden Cost of Automation Sprawl | /impact/no-central-register-of-business-automations-automation-sprawl-risk-cost/
  - Automations Tied to Employee Logins: What Breaks When People Move On | /impact/automations-running-on-employee-accounts-not-service-identities-staff-change-failure-cost/
summary: Commission scales, discounts, approval limits and tax thresholds change, but the automations that apply them keep running last year's logic until a costly error exposes the gap.
layout: plain
---
## The rule changed in March. The automation did not.

An East Rand manufacturer automated its sales commission calculations two years ago. Each month a workflow pulled invoiced sales from the accounting system, applied the commission scale and sent a schedule to payroll. In March the sales director introduced a new scale that paid less on heavily discounted deals and more on new accounts. The change was announced at a sales meeting and confirmed by email. Nobody told the person who maintained the workflow. For five months commission was calculated on the old scale. Some representatives were overpaid, others underpaid, and recovering the overpayments soured relations with the sales team for the rest of the year.

## Business rules live inside automations

Every automation embeds decisions: who qualifies for a discount, which invoices need approval, how much to deduct, when a reminder goes out, which supplier receives an order. These rules change for many reasons:

- **Regulatory change.** Tax tables, thresholds and statutory rates are revised by government, often every year.
- **Commercial change.** Pricing, discounts, commission scales, credit terms and approval limits shift with strategy.
- **Organisational change.** Approvers move roles, branches open or close, and responsibilities are reassigned.
- **Supplier and customer change.** Contract terms, delivery rules and service levels are renegotiated.

When a rule changes in the business but not in the automation, the automation keeps applying the old logic consistently and at scale. The consistency that made automation valuable is exactly what makes outdated logic expensive.

## Some rules change on a calendar

Some changes are predictable. The South African Revenue Service publishes [rates of tax for individuals](https://www.sars.gov.za/tax-rates/income-tax/rates-of-tax-for-individuals/) by tax year, running from 1 March to the end of February, with rebates and thresholds that are revised in line with the national budget. Payroll software vendors update their own tables, but a custom automation that estimates deductions, checks thresholds or calculates allowances outside the payroll system does not update itself. The same applies to any rule tied to the tax year, statutory minimums or regulated rates.

## Why automations fall behind

Rules are often written directly into the automation, so changing them needs the builder. Rule changes are communicated in meetings, emails or policy documents, not to the person who maintains the workflow. And there is rarely a list linking each business rule to the automations that apply it. Microsoft's guidance on [environment variables in Power Platform](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/environmentvariables) describes the alternative design: storing parameter values separately from the flows and apps that use them, so a value can be changed in one place without editing each component, and it describes leaving hard-coded values inside components as often problematic. The same principle applies in any tool: keep rates, thresholds and lists in one visible settings location that the responsible manager can read.

## How outdated logic becomes cost

The figures below are illustrative.

### Wrong payments

A commission overpayment of 1.5% on R3 million of monthly sales for five months is R225,000 paid out that should not have been. Recovering it costs management time and goodwill; writing it off costs margin.

### Wrong prices and terms

An automation applying last year's discount or credit terms gives away margin or extends credit that the business no longer intends to offer.

### Corrections and penalties

Where outdated rules affect tax, payroll or regulated reporting, the cost includes corrections, adviser fees and possible penalties.

### Reconciliation effort

Finance teams spend days reconciling the difference once the error surfaces. Two people for three days at R500 an hour is R24,000 for a single correction exercise, before any recovery from customers or staff.

## The commercial trigger point

Natural checkpoints include the start of the tax year in March, annual price reviews, a new commission or incentive scheme, changed approval limits and any restructuring. Each is a moment when automations applying the affected rule should be reviewed before the change takes effect, not after an error is found. The related risk of automations that only one person understands is described in [automations understood by one employee](/impact/automation-understood-by-one-employee-continuity-maintenance-cost/), and the knock-on effect between systems in [changing one application and breaking other processes](/impact/changing-one-application-breaks-other-processes-undocumented-dependency-cost/).

## What better looks like

In a business that keeps automations current, every rule an automation applies, such as a rate, threshold, approver or list, is held in one settings location rather than buried in the logic. Each rule has a business owner. When a rule changes, the change process includes a question: which automations use this rule, and who will update and test them before the effective date? A calendar of predictable changes, such as tax year-end and annual price increases, prompts a review in advance. A handful of test cases with known answers are rerun after each change to confirm the output. This is standard practice in well-run [business automation and AI workflows](/services/business-automation-ai-workflows/), and it protects the reliability of automation across [finance and revenue operations](/topics/finance-and-revenue-operations/).

## Practical next actions

1. **List the rules your automations apply.** For each automation, record the rates, thresholds, approvers and lists it depends on.
2. **Move rules into settings.** Replace hard-coded values with a single settings list or table that owners can see.
3. **Give each rule an owner.** The person who decides the rule should know which automations use it.
4. **Add an automation question to change processes.** Every policy, pricing or approval change should ask which automations are affected.
5. **Build a change calendar.** Schedule reviews ahead of tax year-end, annual price changes and other predictable dates.
6. **Keep test cases.** Rerun a few known examples after every rule change to confirm the results.

## Common questions

### Will our software vendor update the rules for us?

Vendors usually update rules built into their own products, such as statutory tables in payroll software. Custom automations, spreadsheets and workflows your business built itself have to be updated by you.

### How can we tell whether an automation is using outdated logic?

Compare its output for a few recent cases with what the current policy says should happen. Any difference points to a rule that was not updated.

### Is it worth redesigning automations to use settings tables?

For rules that change at least once a year, it usually is. One visible place to change a value is faster and less error-prone than editing several workflows.
