---
hub: discovery
record_id: DISC-239
slug: contractor-records-kept-outside-hr-and-payroll-workforce-register
title: Why contractor records live outside HR and what it costs at payroll time
description: Contractors are tracked in folders, supplier records and spreadsheets, so nobody reviews whether their status still holds. How to build one worker register and record status decisions.
lead: Contractors are tracked in folders, supplier records and spreadsheets, so nobody reviews whether their status still holds. How to build one worker register and record status decisions.
category: HR & Workforce Operations
published_date: 2026-12-24
updated_date: 2026-12-24
eyebrow: HR & Workforce Operations
problem_domain: HR & Workforce Operations
problem_owner: HR manager, working with the financial manager
budget_owner: Financial director or managing director
sources:
  - https://www.sars.gov.za/lapd-intr-in-2012-17-employees-tax-independent-contractors | https://www.sars.gov.za/lapd-intr-in-2012-17-employees-tax-independent-contractors
  - Pay As You Earn - South African Revenue Service | https://www.sars.gov.za/types-of-tax/pay-as-you-earn/
  - Plan cloud HR application to Microsoft Entra user provisioning - Microsoft Entra ID | https://learn.microsoft.com/en-us/entra/identity/app-provisioning/plan-cloud-hr-provision
related:
  - Employee queries lost in a shared HR inbox: moving to tracked cases | /discovery/employee-hr-queries-in-shared-inboxes-without-case-tracking/
  - Why employee documents collected by email attachment get lost and exposed | /discovery/employee-documents-collected-as-email-attachments-scatter-personal-information/
  - When a manager change in HR never reaches approvals, reviews and org charts | /discovery/when-a-manager-change-in-hr-never-reaches-approvals-reviews-and-org-charts/
summary: Contractors are tracked in folders, supplier records and spreadsheets, so nobody reviews whether their status still holds. How to build one worker register and record status decisions.
layout: plain
---
A software and services business in Pretoria employs forty people on payroll and works with eleven contractors. The contractors are not in the HR system. Their agreements sit in a shared folder, their monthly invoices go to accounts payable, and their rates are in a spreadsheet kept by the operations manager. Two of them have worked full time on the help desk for three years, on fixed hours, using company laptops and reporting to the support team lead. When the financial manager prepares the payroll year-end, an auditor asks how the business decided that these two people are not employees for tax purposes. Nobody can find a written assessment, and nobody had looked at their arrangements since they started.

## The problem in plain language

Contractors do real work inside the business, but their records live outside the employee system: a contract in a folder, a supplier record in accounting, a rate in a spreadsheet, a laptop on an asset list. Because they are not in HR or payroll, nobody tracks their start date, how their working arrangement has changed, who manages them, or when their status was last reviewed. Payroll only sees employees, and accounts payable only sees invoices.

The symptoms are a headcount that never matches the number of people actually working, contractors whose agreements expired months ago but who are still invoicing, managers who cannot say who is a contractor and who is an employee, and tax and labour questions that nobody can answer from the records.

## What finance and HR leaders are actually trying to solve

Financial managers usually raise this when a payroll or tax question exposes it. HR managers raise it when they are asked for a full list of people working in the business. Both want the same thing: one register of everyone who works for the business, whatever the contract type, with enough information to show how each person's status was decided and when it was last checked.

## Why contractor status is a payroll question

In South Africa, whether PAYE must be withheld depends on whether the payment is "remuneration" under the Fourth Schedule to the Income Tax Act. SARS [Interpretation Note 17 on employees' tax for independent contractors](https://www.sars.gov.za/lapd-intr-in-2012-17-employees-tax-independent-contractors) explains that amounts paid to a person carrying on an independent trade are generally excluded from remuneration, and sets out two statutory tests followed by the common law "dominant impression" test. The indicators it discusses include control over how and when work is done, control of working hours, use of the employer's tools and premises, integration into the organisation's hierarchy, and the duration of the relationship. The note is clear that there is no simple checklist.

The practical point for record keeping is that these indicators change over time. A contractor engaged for a short project can drift into fixed hours, a company laptop and a place on the team chart. If the business holds no record of the original assessment and no trigger to review it, the drift goes unnoticed. The SARS [PAYE page](https://www.sars.gov.za/types-of-tax/pay-as-you-earn/) sets out what follows for employees: monthly EMP201 declarations, the EMP501 reconciliation and IRP5/IT3(a) certificates, with penalties for late or incorrect reconciliation.

## Why this becomes urgent

Payroll issues are the usual trigger: a year-end reconciliation, a question from an auditor or SARS, a contractor asking for leave pay, or a dispute when an arrangement ends. Growth adds pressure, because businesses often use contractors to add capacity quickly without the full hiring process, and the number of people working outside the employee system grows without anyone deciding it should.

## The economic consequence

If a contractor is later found to be an employee for tax purposes, the business may face PAYE it should have withheld, together with penalties and interest, and corrections to its reconciliations. Labour disputes about status take management time and legal fees. There are operating costs too: paying invoices for contractors whose agreements have lapsed, equipment and system access that is never recovered, and workforce reports that understate the real cost of the people the business depends on.

## The root cause

The root cause is that the business has two front doors for people. Employees come in through HR and payroll; contractors come in through a manager and accounts payable. Each door has its own records, and nothing joins them. A second cause is that the status decision is made once, informally, at the start, and never recorded or revisited. A third cause is that nobody owns the whole workforce list. HR owns employees, finance owns suppliers, and contractors fall between them.

Identity tools already treat this as one population. Microsoft's guide to [planning cloud HR provisioning](https://learn.microsoft.com/en-us/entra/identity/app-provisioning/plan-cloud-hr-provision) describes managing the identity lifecycle of employees, vendors and contingent workers from the HR source, including contractors who report to employee managers. The earlier article on [contractor accounts created without a reliable end date](/discovery/contractor-accounts-created-without-a-reliable-end-date/) covers the access side; this problem is the record behind it.

## A practical intervention

Build a single worker register. If your HR system supports non-employee worker types, use it; if not, keep a controlled register that HR owns. Every person doing work for the business appears once, with worker type, start and end dates, manager, cost centre and the agreement on file.

Record the status assessment. For each contractor, record why the business treats the payments as outside remuneration, with reference to the SARS tests, who made the decision and when. Take professional advice on arrangements that look borderline.

Set review triggers. Review status when a contract is renewed, when hours become fixed, when the person is given company equipment or a place in the team structure, and at least once a year.

Join accounts payable to the register. Only pay contractor invoices for people with a current entry and an agreement that has not expired, so lapsed arrangements surface instead of carrying on. The related impact page on [employee records held separately across payroll, HR and access](/impact/employee-records-held-separately-payroll-hr-access-inconsistent-record-cost/) describes the same split for employees.

## Diagnostic questions

- Can you produce one list of everyone who worked for the business last month, employees and contractors together?
- For each contractor, is there a written record of how their tax status was decided?
- How many contractors have worked fixed hours for more than a year?
- Are any contractor invoices being paid against agreements that have expired?
- Who owns the full workforce list?

## What good looks like

Everyone who works for the business is in one register with a worker type, dates, manager and agreement. Each contractor has a recorded status assessment and a review date. Accounts payable pays only against current entries, and headcount reports show employees and contractors side by side. When an auditor asks how a status decision was made, the answer is on file.

## Where Mellorca fits

Mellorca helps businesses map where contractor records live today, design a single worker register that HR owns, and connect it to accounts payable and access management, starting with a [digital systems audit](/services/digital-systems-audit/). Related reading sits under our [security, access and compliance](/topics/security-access-and-compliance/) topic.

## Practical next actions

1. List every contractor paid through accounts payable in the last six months, with their manager and agreement end date.
2. Create a worker register, in the HR system or a controlled list owned by HR, and add every contractor to it.
3. Record a status assessment for each contractor, referring to the SARS tests, and flag borderline cases for professional advice.
4. Set review triggers for renewals, fixed hours, company equipment and annual review.
5. Require a current register entry before accounts payable pays a contractor invoice.
6. Report employees and contractors together in monthly headcount and workforce cost reports.

## Common questions

### Does a signed contractor agreement settle the tax question?

No. SARS looks at the substance of the working relationship, not only the label in the agreement. A recorded assessment of how the person actually works is more useful than the contract title.

### Should contractors be loaded into payroll?

Not necessarily. They need to be in the same register as employees, with a worker type, but they are paid through payroll only if they are treated as receiving remuneration.

### How often should contractor status be reviewed?

At every renewal and whenever the working arrangement changes, and at least once a year. Arrangements drift, so a decision made at the start can stop being accurate.

*Method note: this article summarises SARS guidance on independent contractors for record-keeping purposes and is not tax advice; take professional advice on specific arrangements. Microsoft documentation is used to illustrate managing non-employees from an HR source. The scenario is illustrative.*
