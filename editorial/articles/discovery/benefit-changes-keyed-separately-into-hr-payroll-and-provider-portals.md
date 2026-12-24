---
hub: discovery
record_id: DISC-237
slug: benefit-changes-keyed-separately-into-hr-payroll-and-provider-portals
title: Why benefit changes get typed into HR, payroll and the provider separately
description: A new dependant or contribution change is captured three times by three people, and one entry is often missed. How to capture benefit changes once and reconcile providers monthly.
lead: A new dependant or contribution change is captured three times by three people, and one entry is often missed. How to capture benefit changes once and reconcile providers monthly.
category: HR & Workforce Operations
published_date: 2026-12-24
updated_date: 2026-12-24
eyebrow: HR & Workforce Operations
problem_domain: HR & Workforce Operations
problem_owner: HR manager or payroll administrator
budget_owner: Financial director or managing director
sources:
  - Medical Credits - South African Revenue Service | https://www.sars.gov.za/types-of-tax/personal-income-tax/medical-credits/
  - Medical Aid - Payroll Help | https://simplepay.co.za/help/payroll-processing/system-items-deductions/medical-aid
  - Guide for Employers in Respect of Employees’ Tax (2027) - South African Revenue Service | https://www.sars.gov.za/guide-for-employers-in-respect-of-employees-tax-2027/
related:
  - Why payroll keeps receiving late or incomplete employee changes | /discovery/payroll-receives-late-or-incomplete-employee-changes/
  - When HR, payroll and finance each hold a different version of the employee | /discovery/employee-headcount-and-staff-cost-differ-between-hr-payroll-and-ledger/
  - Why employee documents collected by email attachment get lost and exposed | /discovery/employee-documents-collected-as-email-attachments-scatter-personal-information/
summary: A new dependant or contribution change is captured three times by three people, and one entry is often missed. How to capture benefit changes once and reconcile providers monthly.
layout: plain
---
An engineering services firm in Durban lets its staff work from home three days a week. Within a year, a dozen people have moved further from the office, several have changed medical aid options after marriages and births, and two have raised their retirement fund contributions. Each change starts with a form emailed to HR. HR updates the employee file, then the payroll administrator keys the same change into payroll, then someone sends the medical scheme or fund administrator a membership amendment through its portal. In March, an employee notices that her payslip still shows medical aid for one member, although her husband and baby were added to the scheme in November. Her PAYE has been too high for four months, and the scheme has been collecting the family premium from a deduction that never changed.

Nobody did anything careless. The same fact was typed three times by three people, and one of the three entries never happened.

## The problem in plain language

A benefit change is one event in an employee's life: a new dependant, a different medical plan, a higher retirement contribution, a cancelled funeral policy. In many small and mid-sized businesses that one event has to be recorded separately in the HR file, in payroll and at the external benefit provider. Each record is kept by a different person on a different timetable. When the three drift apart, the employee pays the wrong deduction, the provider bills the wrong premium, or the tax calculation uses the wrong figures.

The symptoms are familiar: back-pay and refund adjustments on payslips, monthly provider invoices that do not match the payroll deduction report, employees asking HR why their dependants are not on the payslip, and an HR administrator who keeps a personal checklist of changes that still need to reach payroll.

## What HR and payroll leaders are actually trying to solve

HR managers rarely describe this as a systems problem. They say that benefit admin takes far too long, or that payroll keeps getting benefit changes wrong. What they want is simple: one place to capture a benefit change with its supporting document, a clear effective date, and confidence that payroll and the provider will reflect it in the same month.

## Why the details matter for tax

Benefit fields in payroll are not just deductions; they drive the PAYE calculation. SARS explains on its [medical scheme fees tax credit page](https://www.sars.gov.za/types-of-tax/personal-income-tax/medical-credits/) that the employer must take the credit into account when calculating employees' tax, and that the credit grows with the number of dependants. SimplePay's help article on the [medical aid payroll item](https://simplepay.co.za/help/payroll-processing/system-items-deductions/medical-aid) makes the operational consequence explicit: the payroll user enters the total premium, the employer's contribution and the number of members covered, and the tax credit depends on that member count. A dependant added at the scheme but not in payroll therefore changes the employee's tax, not only the deduction.

The SARS [Guide for Employers in respect of Employees' Tax](https://www.sars.gov.za/guide-for-employers-in-respect-of-employees-tax-2027/) also treats employer contributions to medical schemes and retirement funds as taxable fringe benefits deemed to be paid by the employee. When the employer's share changes and payroll is not updated, the fringe benefit value on the payslip and on the IRP5 is wrong too.

## Why this becomes urgent

Hybrid and remote working tends to increase the volume of these changes and remove the informal safety net. Staff who are rarely in the office no longer walk to HR's desk with a form; they email a photo of a scheme letter to whoever they think handles it. Changes arrive through more channels, and fewer people see each other often enough to notice a missing update. Growth adds to the load: every new hire brings a set of benefit elections that must be captured in all three places.

## The economic consequence

The direct cost is administrator time spent keying and checking the same change three times, plus the time to unwind mistakes: recalculating PAYE, processing refunds or recoveries, and arguing with a provider over premiums for members who should have been removed months ago. There is a quieter cost in trust. Employees who see their benefit deductions wrong twice start checking every payslip and raising queries, which adds more work. Where an employer subsidises premiums, a missed cancellation can mean paying for months of cover nobody uses.

## The root cause

The root cause is that no single record is treated as the source of a benefit election. HR holds the signed form, payroll holds the deduction, and the provider holds the membership. Each is updated by hand from an email, and nothing compares them. A second cause is that effective dates are vague. A form signed on the 20th for cover starting on the 1st of next month may be captured in the wrong pay period, so even a correct entry is out of step. A third cause is that the provider's monthly schedule or invoice, which shows exactly who it thinks is covered, is paid without being compared with the payroll deduction report.

## A practical intervention

Make the HR system, or a single benefit change form linked to it, the only entry point. Every change is captured once, with the supporting document and an effective date, and assigned a status: received, captured in payroll, confirmed by provider.

Feed payroll from that record. If your HR and payroll systems integrate, map benefit fields so the change flows across. If they do not, produce a monthly change list from the HR record that payroll works through and signs off before the pay run, instead of relying on forwarded emails.

Reconcile the provider each month. Compare the scheme or fund schedule with the payroll deduction report by employee and member count. Any difference becomes a named exception to resolve before the next payment.

Agree cut-off rules for benefit changes in writing, so employees know which pay period a change will affect. Related guidance on [updating employee details by hand in every system](/patterns/the-cost-of-updating-employee-details-by-hand-in-every-system/) and on [the cost of HR entering the same details into multiple systems](/impact/hr-entering-same-employee-details-into-multiple-systems-duplicate-admin-error-cost/) covers the wider pattern.

## Diagnostic questions

- How many places must a new dependant be captured before payroll, tax and the provider all agree?
- Who compares the medical scheme and retirement fund schedules with payroll each month?
- How many payslip adjustments in the last quarter were caused by late benefit changes?
- Do employees know the cut-off date for a benefit change to apply this month?
- Can you show the supporting document and capture date for every current benefit election?

## What good looks like

A benefit change is captured once, with evidence and an effective date, and its status is visible until payroll and the provider both reflect it. The monthly provider schedule matches the payroll deduction report, or the differences are listed and owned. Employees receive confirmation of when the change takes effect on their payslip, and refund adjustments become rare.

## Where Mellorca fits

Mellorca helps HR and payroll teams design a single route for benefit changes, connect it to payroll where the systems allow, and build the monthly provider reconciliation, through [business automation and AI workflows](/services/business-automation-ai-workflows/). More on reducing repeated keying sits under our [manual work and admin](/topics/manual-work-and-admin/) topic.

## Practical next actions

1. List every benefit your business administers and, for each, the three places a change must be recorded.
2. Pull last quarter's payslip adjustments and mark those caused by benefit changes that arrived late or were missed.
3. Create one benefit change form with a required effective date and supporting document, and route it through HR only.
4. Produce a monthly benefit change list for payroll to sign off before each pay run.
5. Reconcile each provider schedule with the payroll deduction report by employee and member count every month.
6. Publish the cut-off date for benefit changes so employees know when a change will reach their payslip.

## Common questions

### Does a missed dependant change only affect the deduction?

No. Payroll uses the number of members covered to calculate the medical scheme fees tax credit, so a wrong member count also changes the PAYE withheld. Correcting it later means adjusting both the deduction and the tax.

### Do we need an integrated HR and payroll system to fix this?

Integration helps, but it is not the first step. A single entry point, a monthly change list signed off by payroll and a provider reconciliation remove most errors even when the systems are separate.

### Who should own the monthly provider reconciliation?

Usually the payroll administrator, because the deduction report is theirs, with HR resolving any differences in membership. What matters is that one named person signs it off before the provider is paid.

*Method note: this article uses SARS employer guidance and one South African payroll vendor's documentation to show how benefit fields affect PAYE. Other payroll products work similarly, so check the documentation for the system you use. The scenario is illustrative.*
