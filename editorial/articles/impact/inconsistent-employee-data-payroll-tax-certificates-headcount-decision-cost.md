---
hub: impact
record_id: CPS-397
slug: inconsistent-employee-data-payroll-tax-certificates-headcount-decision-cost
title: Wrong Employee Data, Wrong Decisions: Payroll, Tax and Reporting Costs
description: When an employee's ID number, start date, job title or cost centre differs between HR, payroll and operations, the errors surface as rejected tax certificates, wrong headcount reports and staffing decisions based on figures nobody trusts.
lead: When an employee's ID number, start date, job title or cost centre differs between HR, payroll and operations, the errors surface as rejected tax certificates, wrong headcount reports and staffing decisions based on figures nobody trusts.
category: People Operations
published_date: 2026-12-29
updated_date: 2026-12-29
eyebrow: People Operations
commercial_domain: People Operations
primary_pain: Employee details such as identity numbers, job, site and pay differ between HR, payroll and operational systems
primary_cost_mechanism: Payroll errors and corrections, extra reconciliation and submission effort, staffing and budget decisions made on wrong headcount and labour cost figures, and compliance exposure on tax certificates and personal information
sources:
  - A Guide to the Employer Reconciliation Process - South African Revenue Service | https://www.sars.gov.za/guide-to-the-employer-reconciliation-process/
  - Section 16 Quality of information - POPIA | https://popia.co.za/section-16-quality-of-information/
related:
  - Invisible HR Admin: The Cost of Never Measuring People-Operations Time | /impact/hr-repetitive-administration-time-unmeasured-invisible-people-operations-cost/
  - New Starters Cannot Find Policies and Procedures: The Productivity Cost | /impact/new-employees-cannot-find-policies-procedures-information-productivity-cost/
  - Onboarding That Depends on a Manager's Memory Produces Uneven Starts | /impact/onboarding-depends-on-manager-memory-checklists-inconsistent-employee-starts-cost/
summary: When an employee's ID number, start date, job title or cost centre differs between HR, payroll and operations, the errors surface as rejected tax certificates, wrong headcount reports and staffing decisions based on figures nobody trusts.
layout: plain
---
## The reconciliation that would not balance

A Durban manufacturing business with 210 employees prepares its annual tax reconciliation and finds that eleven employee certificates fail validation. Two have income tax numbers keyed with a digit missing. Three have passport numbers that were updated in the HR file when work permits were renewed but never changed in payroll. Others carry incorrect dates of birth. Over the same weeks, the operations director presents a staffing plan based on a headcount of 196 from the shift roster, while payroll pays 210 people and HR's spreadsheet lists 204. Each system is partly right. None can be used on its own, and senior people spend days working out which version to believe.

## One person, several versions

Employee information is usually captured once at hiring and then copied: into payroll, into the time and attendance system, into the access system, into a training register and into a manager's own spreadsheet. Each copy then changes separately. A promotion is updated in payroll but not on the HR file. A transfer between sites is captured in the roster but not in the cost-centre field that drives management accounts. A surname change after marriage reaches HR, but the medical aid and the pension fund still hold the old one.

The symptoms are familiar:

- **Different headcounts** depending on who you ask and which system they open.
- **Payroll corrections** after rate changes, allowances or shift patterns were recorded in one place only.
- **Rejected or corrected tax certificates** because identity or tax details do not match.
- **Labour cost reports by department or site** that finance cannot reconcile to the general ledger.
- **Statutory and benefit submissions** that need manual checking line by line before they can be sent.

## Why accuracy is not optional

Inconsistent HR data is not only an internal nuisance. SARS's [guide to the employer reconciliation process](https://www.sars.gov.za/guide-to-the-employer-reconciliation-process/) explains that the EMP501 reconciliation must balance employees' tax certificates against monthly EMP201 declarations and payments, and that certificate data is used to prepopulate employees' own income tax returns. The guide sets out required employee details such as income tax reference numbers, identity or passport numbers and dates of birth, and notes that invalid certificates must be fixed before the reconciliation can be submitted. An error in an employee record therefore becomes the employee's problem as well as the employer's.

Data protection law adds a second obligation. Section 16 of the Protection of Personal Information Act requires a responsible party to take reasonably practicable steps to ensure personal information is complete, accurate, not misleading and updated where necessary, as summarised on [the section 16 text](https://popia.co.za/section-16-quality-of-information/). Holding four versions of an employee's details, some of them out of date, is hard to square with that duty.

## How poor HR data becomes a financial cost

The figures below are illustrative assumptions for a business of about 200 employees. They show how the cost builds up; they are not a measure of any particular business.

### Payroll errors and corrections

Assume four payroll errors a month caused by data that changed in one system but not another, each taking two hours to investigate, correct and explain. At an assumed blended cost of R300 an hour across payroll, HR and managers, that is about R28,800 a year, before counting overpayments that are never recovered or underpayments that damage trust.

### Reconciliation and submission effort

If each interim and annual tax reconciliation requires three extra days of checking and fixing employee details, plus similar effort for benefit fund and employment equity submissions, an assumed 15 days a year of finance and HR time goes to cleaning data that should have been right in the first place.

### Decisions made on the wrong numbers

The larger cost is harder to see. Staffing plans, overtime approvals, budget allocations and wage negotiations depend on reliable figures for headcount, cost per site and grade mix. A 5% error in labour cost per department can lead to the wrong site being treated as unprofitable, or to hiring where capacity already exists.

### Compliance and employee exposure

Incorrect certificates can leave employees with wrong prepopulated tax returns and the employer with correction work and possible penalties for late or inaccurate submissions. Incorrect personal information also weakens the business's position if a privacy complaint arises.

## Why it is tolerated

Each system was usually bought to solve one problem, and each team owns its own copy of the data. Nobody owns the employee record as a whole. Errors are fixed where they are found, so the same mismatch reappears next month. The structural problem of records held separately is described in [three systems, one employee](/impact/employee-records-held-separately-payroll-hr-access-inconsistent-record-cost/), and the typing that creates many of these differences in [entering employee details into multiple systems](/impact/hr-entering-same-employee-details-into-multiple-systems-duplicate-admin-error-cost/). This article looks at what happens downstream, when those differences reach tax, reporting and decisions.

## The commercial trigger point

The issue becomes urgent at reconciliation season, when an auditor questions labour cost allocations, when a restructuring or wage negotiation needs reliable figures by grade and site, or when the business considers replacing its payroll or HR system and discovers how much cleaning the migration will need.

## What better looks like

A business with reliable employee data has one agreed source for each field: identity and tax details, job and grade, site and cost centre, pay rate and start date. Other systems receive those fields from the source rather than holding their own versions. Changes go through one request that updates every connected system, and a monthly exception report compares key fields across systems so differences are caught before payroll runs. Headcount and labour cost reports are produced from the same data finance uses, so the numbers agree. Connecting HR, payroll and operational systems in this way is the core of [systems implementation and integration](/services/systems-implementation-integration/), and the reporting side belongs under [data, reporting and visibility](/topics/data-reporting-and-visibility/).

## Practical next actions

1. **Compare three systems on ten fields.** Export employee lists from HR, payroll and time and attendance and compare ID number, tax number, start date, job, site and cost centre.
2. **Name a source for every field.** Agree which system is authoritative for each item and record the decision.
3. **Create one change request.** Route promotions, transfers, rate changes and personal detail updates through a single form that updates every system.
4. **Run a monthly exception report.** Check key fields across systems before each payroll run and fix differences at the source.
5. **Validate tax details early.** Check identity and tax numbers when people are hired and when permits are renewed, not at reconciliation time.
6. **Reconcile headcount with finance.** Agree one headcount and labour cost report each month that HR, payroll and finance all sign off.

## Common questions

### Which system should be the source of truth?

Usually the HR system for personal and job details and payroll for pay and tax details. What matters most is that the choice is written down and every other system follows it.

### How often should we check for differences?

Monthly, before payroll runs, is a practical rhythm for most small and mid-sized businesses. Larger or fast-changing workforces benefit from weekly checks on new starters and changes.

### Is a data clean-up worth it if we plan to change systems?

Yes. A migration copies whatever errors already exist, so cleaning the data first reduces the cost and risk of the new system.
