---
hub: discovery
record_id: DISC-246
slug: moving-staff-between-group-companies-without-duplicate-records
title: Moving staff between group companies without duplicate records
description: A transfer between entities often leaves one person with two HR profiles, two leave balances and two logins. How to keep one person record and move the job.
lead: A transfer between entities often leaves one person with two HR profiles, two leave balances and two logins. How to keep one person record and move the job.
category: HR & Workforce Operations
published_date: 2026-12-31
updated_date: 2026-12-31
eyebrow: HR & Workforce Operations
problem_domain: HR & Workforce Operations
problem_owner: HR manager, jointly with the payroll manager
budget_owner: Financial director or HR director
sources:
  - Overview of the Transfer workers business process - Dynamics 365 | https://learn.microsoft.com/en-us/dynamics365/guidance/business-processes/hire-to-retire-onboard-transfer-employees
  - https://www.sars.gov.za/wp-content/uploads/Ops/Guides/EMP-GEN-02-G01-A-Guide-to-the-Employer-Reconciliation-Process-External-Guide.pdf | https://www.sars.gov.za/wp-content/uploads/Ops/Guides/EMP-GEN-02-G01-A-Guide-to-the-Employer-Reconciliation-Process-External-Guide.pdf
  - Labour Relations Act, 1995 (Act No. 66 of 1995) - 197. Transfer of contract of employment - Acts Online | https://www.acts.co.za/labour/197__transfer_of_contract_of_employment
  - Section 16 Quality of information - POPIA | https://popia.co.za/section-16-quality-of-information/
related:
  - Job changes updated in HR but not in downstream systems | /discovery/job-changes-updated-in-hr-but-not-in-downstream-systems/
  - When a manager change in HR never reaches approvals, reviews and org charts | /discovery/when-a-manager-change-in-hr-never-reaches-approvals-reviews-and-org-charts/
  - Why contractor records live outside HR and what it costs at payroll time | /discovery/contractor-records-kept-outside-hr-and-payroll-workforce-register/
summary: A transfer between entities often leaves one person with two HR profiles, two leave balances and two logins. How to keep one person record and move the job.
layout: plain
---
Treat the person and the job as two separate records. The person has one profile for life in the group: name, identity number, contact details, qualifications. Each employment with a group company is a separate entry beneath it, with its own start date, end date, payroll number and employer. A transfer then closes one employment and opens another, and nobody is created twice.

Most duplicates come from doing it the other way. Say a group has a manufacturing company and a new logistics company. Thandi moves across on the first of the month. The logistics HR administrator completes a new-starter form, because that is the only form there is. Payroll sets up a new employee. IT, seeing a starter, creates a second account. For weeks Thandi has two profiles, a leave balance in one and none in the other, and approval requests going to a manager in the old company.

## One person, two records

Duplicates cause trouble because each copy is partly right. The old profile holds the training history and disciplinary record. The new one holds the current salary and manager. Reports count two people. Any system fed from HR has to guess.

Groups looking for answers ask how to transfer an employee between companies in their payroll, or how to merge duplicate employee records. Merging is the repair. The better question is why the transfer produced a second person at all.

## Why systems and rules push towards a second record

Part of the reason is legitimate. The two companies are separate employers, so some things must start again. Microsoft's guidance on [transferring workers in Dynamics 365 Human Resources](https://learn.microsoft.com/en-us/dynamics365/guidance/business-processes/hire-to-retire-onboard-transfer-employees) says that to move someone from one legal entity to another you first end the employment in the original entity and then rehire the person in the new one, so that leave, benefits and performance information is captured correctly. That is about employments. It need not mean a second person.

Tax follows the employer too. The SARS [guide to the employer reconciliation process](https://www.sars.gov.za/wp-content/uploads/Ops/Guides/EMP-GEN-02-G01-A-Guide-to-the-Employer-Reconciliation-Process-External-Guide.pdf) explains that where employment ended before the close of the reconciliation period, the certificate is marked as final and must reflect the financial information for the period actually employed. An employee who moves between two registered employers mid-year should therefore expect separate certificates. Payroll needs a clean break even where HR needs continuity.

Employment law can require that continuity. Where a business, or part of one, is transferred as a going concern, [section 197 of the Labour Relations Act](https://www.acts.co.za/labour/197__transfer_of_contract_of_employment) puts the new employer in the place of the old, and states that the transfer does not interrupt an employee's continuity of employment. It also requires the two employers to agree a valuation of accrued leave pay, among other amounts. Not every move inside a group falls under this section. An individual changing companies by agreement may be a different matter, so take advice on which applies. Either way, original start dates must survive the move.

Finally, [section 16 of POPIA](https://popia.co.za/section-16-quality-of-information/) requires reasonably practicable steps to keep personal information complete, accurate, not misleading and updated where necessary. Two conflicting profiles for one employee do not meet that standard.

## Who owns the transfer

HR owns the person record and the transfer process. Payroll owns the employment, tax and leave figures in each company. The financial director usually funds the work, since the errors land in payroll and in the group's staff cost reports.

Growth is the trigger. A group with one company and forty people never meets this problem. Add a second company, start sharing staff, and transfers go from one a year to several a month. An acquisition or a decision to split a division into its own company does it overnight.

## What duplicates cost

- **Leave disputes.** Balances are lost, doubled or recalculated from a new start date.
- **Pay errors.** Both payrolls run, or neither does, in the month of the move.
- **Access risk.** The old login remains active because, on paper, a different person left. See [staff keep old application access after they change roles](/discovery/staff-keep-old-application-access-after-they-change-roles/).
- **Wrong headcount.** Group reports count the person twice. See [headcount and staff cost differ between HR, payroll and ledger](/discovery/employee-headcount-and-staff-cost-differ-between-hr-payroll-and-ledger/).
- **Lost history.** Training, warnings and long service vanish from the current record.

## Root causes

There is usually no transfer process, only a leaver process and a starter process run by different people. Each company assigns its own employee number, and that number is used as the identity of the person across the group. Nobody searches for an existing record before creating a new one. And the effective date is agreed by phone, so each system uses a different one.

## A cleaner way to transfer

**Give each person a group identifier.** It never changes and is not reused. Employee numbers can still differ by company and sit beneath it.

**Search before creating.** Make a check on identity or passport number the first step for every new record. If the person exists, the only option should be to add an employment.

**Use one transfer form.** It names both companies, both managers, the effective date, the new terms, the original service date, how leave will be treated, and who has approved. One form triggers both the ending and the starting.

**Agree one effective date.** The start of a pay period is easiest. If it must be mid-period, payroll in both companies should confirm in writing who pays which days.

**Handle leave openly.** Record the balance on the last day and state whether it is carried over or paid out, in line with the law and the employee's agreement. Ask the employee to confirm the figure.

**Move access; don't duplicate it.** Tell IT that it is a transfer. The account stays, the group memberships change and old approval rights are removed.

**Check after the first payroll.** Confirm one active employment, one login, correct leave, the correct manager and no pay from the old company.

For existing duplicates, export all profiles across the group, match on identity number, and choose the surviving record for each pair. Move the history before closing the other. Keep a note of what was merged, and never simply delete one.

## Test your group

- How many people appear more than once if you match all HR records on identity number?
- Is there a transfer form, or do you use the leaver and starter forms?
- After a move, can you still see the employee's original start date?
- Does IT know the difference between a transfer and a new starter?
- Who confirms the leave balance with the employee?

## What good looks like

A transfer is one request, approved once. On the effective date, one employment closes and another opens beneath the same person. Leave and service dates are visible and agreed. Payroll in each company has exactly what it needs for its own certificate. Group headcount does not change, because nobody joined or left the group.

## Where Mellorca fits

Mellorca helps groups design the person and employment structure, clean up existing duplicates and connect HR, payroll and access systems, through [systems implementation and integration](/services/systems-implementation-integration/). Related reading is under [integration and disconnected systems](/topics/integration-and-disconnected-systems/).

## Practical next actions

1. Export employee lists from every company and match them on identity or passport number.
2. List every person with more than one active profile and find out why.
3. Introduce a group identifier and add it to all existing records.
4. Design one transfer form that covers both companies, the effective date, service date and leave.
5. Add a compulsory search step before any new employee record can be created.
6. Review each transfer after its first payroll using a five-point check.

## Common questions

### Does an employee's service start again when they change group companies?

It depends on the kind of transfer and what was agreed. Where section 197 applies, continuity of employment is not interrupted. For other moves, get advice and put the position in writing before the change.

### Should an employee keep the same employee number?

The number may change if each company has its own payroll series. What should stay the same is a group identifier that links both employments to one person.

### Can we merge two profiles once the damage is done?

Yes, with care. Decide which record survives, move leave, training and disciplinary history across, check the payroll links and keep a log of the merge.

*Method note: the group and the employee are fictional. Legal and tax points are summaries of the sources cited and do not replace advice from a labour or tax practitioner.*
