---
hub: impact
record_id: CPS-390
slug: new-hire-information-requested-repeatedly-disconnected-onboarding-payroll-cost
title: Asked for the Same Details Four Times: The Cost of Disconnected New-Hire Onboarding
description: A new employee gives their ID number, bank details and address to the recruiter, then to HR, then to payroll, then again to IT and the site office. Each request costs paid time, introduces errors and tells the new starter that the business does not talk to itself.
lead: A new employee gives their ID number, bank details and address to the recruiter, then to HR, then to payroll, then again to IT and the site office. Each request costs paid time, introduces errors and tells the new starter that the business does not talk to itself.
category: Human Resources
published_date: 2026-12-28
updated_date: 2026-12-28
eyebrow: Human Resources
commercial_domain: Human Resources
primary_pain: New employees give the same personal, tax, banking and emergency details separately to recruitment, HR, payroll, IT and site offices
primary_cost_mechanism: Paid new-hire and administrative time spent repeating and recapturing data, errors that delay first salaries and benefits, slower day-one productivity and privacy exposure from multiple copies of personal information
sources:
  - Protection of Personal Information Act, 2013 (Act No. 4 of 2013) - 10. Minimality - Acts Online | https://www.acts.co.za/protection-of-personal-information-/10__minimality
  - What is HR-driven provisioning with Microsoft Entra ID? - Microsoft Entra ID | https://learn.microsoft.com/en-us/entra/identity/app-provisioning/what-is-hr-driven-provisioning
related:
  - Three Systems, One Employee: The Cost of Records That Disagree | /impact/employee-records-held-separately-payroll-hr-access-inconsistent-record-cost/
  - Typing the Same Employment Letter Again: The Payroll Cost of Manual HR Documents | /impact/hr-manually-producing-standard-employment-letters-documents-payroll-cost/
  - Forty HR Questions a Day: The Payroll Cost of Policies Employees Cannot Reach | /impact/routine-employee-questions-consuming-hr-time-inaccessible-policies-self-service-payroll-cost/
summary: A new employee gives their ID number, bank details and address to the recruiter, then to HR, then to payroll, then again to IT and the site office. Each request costs paid time, introduces errors and tells the new starter that the business does not talk to itself.
layout: plain
---
## The first week, as the new starter sees it

A newly hired project coordinator joins a Johannesburg construction firm. Before her start date she fills in the recruiter's application form with her ID number, address, qualifications and references. On day one HR gives her a paper employee information form asking for the same details plus her bank account and next of kin. Payroll emails that afternoon asking for her tax number and a bank confirmation letter, and for her ID number again because the HR form's photocopy is unreadable. On day two the IT provider sends a form asking for her full name, job title, manager and cellphone number to set up her account. On day three the site office asks for her ID and next of kin for the site access register and the medical emergency list. By Friday she has written her ID number on five forms and her address on four, and her first payslip has her surname misspelt because payroll captured it from a handwritten note.

## Why the same questions are asked again

Each department asking for new-hire information is doing something reasonable. The problem is that each one collects it separately because there is no shared record to draw from:

- **Recruitment** collects information in an applicant system, a job portal or email, and it rarely moves forward when the offer is accepted.
- **HR** uses its own paper or PDF form because it needs signatures and documents the recruiter did not collect.
- **Payroll** needs tax, banking and statutory details and does not trust what was copied from HR's form.
- **IT** needs identity details to create accounts and asks the manager or the employee directly.
- **Operations, site offices and safety** need emergency contacts, medical information and identification for access control.
- **Benefits providers** such as medical aid and retirement funds send their own forms that repeat much of the same data.

## How repetition becomes cost

The figures below are illustrative, for a business that hires about 40 people a year. They are assumptions to show the mechanism, not benchmarks.

### Paid time for the new starter

If a new employee spends three hours in their first week completing overlapping forms, finding documents they already submitted and answering follow-up questions, at an assumed employment cost of R250 an hour, that is R750 per hire. Across 40 hires, about R30,000 a year of paid time spent repeating information.

### Administrative capture and checking

Each department then types the details into its own system. If HR, payroll, IT and operations together spend four hours per hire capturing and checking data that already existed elsewhere, at an assumed R220 an hour, that is R880 per hire, or about R35,000 a year. The related cost of HR re-entering employee details into several systems after the start date is covered in [typing employee details into four systems](/impact/hr-entering-same-employee-details-into-multiple-systems-duplicate-admin-error-cost/); the focus here is the moment of joining, and the experience of the person being asked.

### Errors that spread

Every manual capture is a chance to mistype an ID number, bank account or surname. A wrong bank account delays the first salary and creates an urgent manual payment. A wrong ID number causes problems with tax submissions and benefit enrolment that can take months to correct. An incorrect emergency contact on a construction site is a safety problem.

### A slower start

When IT waits for its own form before creating an account, the new starter cannot work on day one. That cost is examined in [new starters waiting for logins](/impact/new-starters-waiting-for-logins-access-setup-cost/), and repeated information requests are one of its main causes.

### Early impressions and retention

The cost that is hardest to quantify is the impression a disjointed first week creates. A new employee who sees five departments ask for the same thing draws conclusions about how the business is run, at exactly the time they are deciding whether they chose well.

## The privacy dimension

Collecting the same personal information several times also means storing it several times, on paper forms in filing cabinets, in email attachments and in spreadsheets. Section 10 of the Protection of Personal Information Act sets a [minimality condition](https://www.acts.co.za/protection-of-personal-information-/10__minimality): personal information may only be processed if, given its purpose, it is adequate, relevant and not excessive. Each department holding its own full copy of a new hire's ID, bank and medical details makes that harder to show, and every extra copy is another place the information can leak from.

## Why it is tolerated

Each department's form was designed on its own and works well enough for that department. Nobody sees the whole sequence from the employee's side, and nobody owns onboarding as a single process across HR, payroll, IT and operations. The forms also feel like compliance: payroll is right to be careful with bank details, and site offices are right to need emergency contacts. The fault is not the questions but the lack of one place to answer them once. When onboarding depends on individual managers to coordinate, the pattern described in [onboarding that depends on a manager's memory](/impact/onboarding-depends-on-manager-memory-checklists-inconsistent-employee-starts-cost/) makes it worse.

## The commercial trigger point

The urgency usually comes with a period of fast hiring, a payroll error on a first salary, a complaint from a new hire, or a data protection review that discovers personal information in too many places. A new HR or payroll system rollout is also a natural moment, because it forces the question of where employee data should originate.

## What better looks like

A business with connected onboarding collects new-hire information once, through a single secure form sent when the offer is accepted, with supporting documents uploaded at the same time. That record becomes the source for every department. Payroll verifies bank details against the uploaded confirmation rather than asking again. IT accounts are created from the same record. Microsoft's documentation on [HR-driven provisioning](https://learn.microsoft.com/en-us/entra/identity/app-provisioning/what-is-hr-driven-provisioning) describes the larger-scale version: the HR system is the source of authority, and adding a new employee there triggers the creation of their user account, with later changes to name, title or manager flowing through automatically. Smaller businesses can apply the same principle with an onboarding form feeding a single employee record, and simple integrations or exports to payroll and IT. Each department sees only the fields it needs. Designing that flow is typical [systems implementation and integration](/services/systems-implementation-integration/) work, and it sits within the wider problem of [integration and disconnected systems](/topics/integration-and-disconnected-systems/).

## Practical next actions

1. **Collect every onboarding form.** Gather the forms and emails that recruitment, HR, payroll, IT, operations and benefits providers send to new hires.
2. **Map the duplicate fields.** List each piece of information and every place it is requested, and count how many times a new hire gives it.
3. **Agree the source record.** Decide which system or form holds the master new-hire record and who owns it.
4. **Replace overlapping forms with one secure intake.** Send it when the offer is accepted, with document uploads, so the information is ready before day one.
5. **Feed departments from the record.** Give payroll, IT and operations the fields they need from the master record instead of their own forms.
6. **Remove extra copies.** Stop storing paper and emailed copies of personal information once the record is in place, in line with data protection obligations.

## Common questions

### Can we send personal information between departments by email?

It is common but hard to control, because copies spread across inboxes. A single secure record that departments access with appropriate permissions keeps less personal information in circulation.

### Does payroll still need to verify bank details?

Yes. Verifying bank details against a bank confirmation letter is a sensible fraud control. The point is to verify the details already submitted rather than ask for them again.

### Do benefit provider forms have to be filled in separately?

Often they do, because providers set their own forms. Many can be prefilled from the employee record so the new hire only checks and signs.
