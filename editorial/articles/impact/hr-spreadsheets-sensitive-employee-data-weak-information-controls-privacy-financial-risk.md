---
hub: impact
record_id: CPS-393
slug: hr-spreadsheets-sensitive-employee-data-weak-information-controls-privacy-financial-risk
title: Staff Data in a Spreadsheet: The Privacy and Fraud Risk of Uncontrolled HR Files
description: The staff master spreadsheet often holds ID numbers, bank accounts, salaries and health notes, copied to laptops and inboxes with no access control. Under POPIA that makes one file a significant financial and privacy exposure.
lead: The staff master spreadsheet often holds ID numbers, bank accounts, salaries and health notes, copied to laptops and inboxes with no access control. Under POPIA that makes one file a significant financial and privacy exposure.
category: Information Security
published_date: 2026-12-28
updated_date: 2026-12-28
eyebrow: Information Security
commercial_domain: Information Security
primary_pain: People operations rely on spreadsheets holding ID numbers, bank details, salaries and health information that are copied, emailed and stored on personal devices without access control or change history
primary_cost_mechanism: Salary fraud through unverified bank detail changes, breach investigation and notification costs, regulatory exposure under POPIA, employee relations damage and time lost reconciling versions
sources:
  - Section 19 Security measures on integrity and confidentiality of personal information - POPIA | https://popia.co.za/section-19-security-measures-on-integrity-and-confidentiality-of-personal-information/
  - Section 26 Prohibition on processing of special personal information - POPIA | https://popia.co.za/section-26-prohibition-on-processing-of-special-personal-information/
  - Section 22 Notification of security compromises - POPIA | https://popia.co.za/section-22-notification-of-security-compromises/
  - Learn about sensitivity labels | https://learn.microsoft.com/en-us/purview/sensitivity-labels
related:
  - Old Laptops, Live Data: The Risk of Reusing Devices Without Wiping | /impact/devices-reassigned-disposed-without-wiping-data-security-risk-cost/
  - Laptops Secured, Phones Ignored: The Risk of Incomplete Device Security | /impact/mobile-phones-tablets-unprotected-work-devices-incomplete-device-security-financial-risk/
  - Remote Access Without Strong Controls: The Risk of Exposing Internal Systems | /impact/remote-access-tools-without-strong-security-controls-exposed-internal-systems-financial-risk/
summary: The staff master spreadsheet often holds ID numbers, bank accounts, salaries and health notes, copied to laptops and inboxes with no access control. Under POPIA that makes one file a significant financial and privacy exposure.
layout: plain
---
## The file called Staff Master FINAL v7

A Johannesburg retail group with four stores keeps its people records in one spreadsheet. It holds every employee's ID number, home address, bank account, salary, tax number, next of kin and, in a column added during the pandemic, notes on medical conditions and sick-leave reasons. Over the years copies have been emailed to the external payroll bureau, to a store manager preparing a roster, to the auditor and to a consultant pricing a medical aid scheme. One copy sits on the laptop of a former HR officer who left last year. When a store manager's laptop is stolen from a car, nobody can say with confidence which version of the spreadsheet was on it, how many employees are affected, or whether the business must notify anyone. The spreadsheet did its job for years. It just never had any controls.

## Why people data ends up in spreadsheets

Spreadsheets are the default for HR in many small and mid-sized businesses because they are available, flexible and familiar. They start as a simple staff list and grow column by column: banking details for payroll, emergency contacts, leave balances, disciplinary notes, union membership for levy deductions, medical information for incapacity management. Each addition is reasonable. Together they create one of the most sensitive files in the business, stored and shared with the same habits as a price list.

The typical weaknesses are predictable:

- **Copies multiply.** Every email attachment and download creates another uncontrolled version.
- **Access is all or nothing.** Anyone who can open the file can see every column, including salaries and health notes.
- **No record of who looked or changed what.** A changed bank account number leaves no trace of who changed it or why.
- **Files live on personal devices.** Laptops, phones and USB drives carry full copies outside any managed storage.
- **Nobody deletes anything.** Former employees' data stays in the file and in every copy long after it is needed.

## What the law says about this data

The Protection of Personal Information Act applies directly. Section 19 requires a responsible party to [secure the integrity and confidentiality of personal information](https://popia.co.za/section-19-security-measures-on-integrity-and-confidentiality-of-personal-information/) through appropriate technical and organisational measures, including identifying foreseeable risks, maintaining safeguards and regularly verifying that they work. Some of what HR spreadsheets commonly hold is in a stricter category: section 26 lists [special personal information](https://popia.co.za/section-26-prohibition-on-processing-of-special-personal-information/), which includes health, trade union membership, race and criminal behaviour, and generally prohibits processing it unless a specific authorisation applies. Employers often do have a lawful reason to hold some of it, for example for employment equity reporting or incapacity processes, but that makes the safeguards more important, not less.

When something goes wrong, section 22 requires the business to [notify the Information Regulator and the affected people](https://popia.co.za/section-22-notification-of-security-compromises/) as soon as reasonably possible where there are reasonable grounds to believe their information was accessed by an unauthorised person. A business that cannot tell which copy was exposed, or what it contained, struggles to meet that obligation well.

## How weak controls become financial cost

The figures below are illustrative assumptions for a business of about 120 employees. They are not benchmarks or predictions of any particular incident.

### Payroll fraud through changed bank details

A common fraud pattern is a request, apparently from an employee, to change the bank account for salary payments. If the spreadsheet is the source for payroll and changes are made without verification, one diverted salary of an assumed R28,000 is lost, and the business usually still owes the employee their pay.

### Incident response and notification

After a lost device or misdirected email, someone must establish what was exposed, notify the Regulator and the employees, answer their questions and possibly take legal advice. At an assumed 60 hours of internal time and R40,000 in external advice, a single incident costs around R58,000 before any regulatory consequence.

### Employee relations damage

When colleagues see each other's salaries or medical notes, the cost is measured in grievances, resignations and lost trust. Replacing even one experienced employee who leaves over a privacy breach can cost more than securing the data would have.

### Time spent on version confusion

HR and payroll staff reconciling which copy is current lose hours each month. At an assumed six hours a month at R250 an hour, that is R18,000 a year of avoidable work. The broader problem of the same details held in several places is covered in [entering the same employee details into multiple systems](/impact/hr-entering-same-employee-details-into-multiple-systems-duplicate-admin-error-cost/).

## Why it is tolerated

The spreadsheet works for day-to-day tasks, and nothing bad has happened yet. HR teams are often small and stretched, and a dedicated HR system can look like a large purchase for a business with fewer than 200 staff. The risk is also invisible: the file looks the same whether one person has a copy or ten. Related exposures, such as [sensitive files open to everyone](/impact/sensitive-files-open-to-everyone-unmanaged-permissions-overexposure-privacy-cost/) and [passwords kept in spreadsheets](/impact/business-passwords-stored-documents-spreadsheets-chat-credential-risk/), usually come from the same habits.

## The commercial trigger point

Action tends to follow a lost laptop, an email sent to the wrong recipient, a salary diverted to a fraudster, an employee complaint about privacy, or a client or auditor asking how employee data is protected. Growth past the point where one HR person knows every employee is another trigger, because more people need access and the all-or-nothing spreadsheet can no longer cope.

## What better looks like

A controlled people-data set lives in one place, with access set by role: payroll sees banking and salary, managers see what they need for their own teams, and only authorised HR staff see health and disciplinary information. Every change to bank details is verified through a second channel and logged. Copies are replaced with shared, permission-controlled access, and reports for third parties contain only the columns they need. Former employees' records are retained for as long as there is a lawful reason and then removed. If a spreadsheet must remain for a while, it can still be protected: Microsoft's documentation on [sensitivity labels](https://learn.microsoft.com/en-us/purview/sensitivity-labels) describes labels that classify a file and can apply encryption and access restrictions that travel with it, even when it is downloaded. Choosing between protecting the spreadsheet and moving to a proper HR system is a question for a [digital systems audit](/services/digital-systems-audit/), and the controls themselves are part of [security, access and compliance](/topics/security-access-and-compliance/).

## Practical next actions

1. **Find every copy.** Search email, shared drives and laptops for HR spreadsheets and list where each copy is and who holds it.
2. **Classify the columns.** Mark which fields are ordinary, which are financial and which are special personal information such as health or union membership.
3. **Remove what you do not need.** Delete columns and former-employee rows that no longer have a lawful purpose.
4. **Restrict access by role.** Split or protect the data so that each person sees only what their job requires.
5. **Verify every bank detail change.** Confirm changes with the employee through a known phone number or in person, and log who approved them.
6. **Stop emailing full copies.** Share filtered extracts or controlled links with payroll bureaus, auditors and advisers.
7. **Prepare an incident checklist.** Decide in advance who assesses a loss and how the Regulator and employees will be notified.

## Common questions

### Is it illegal to keep employee data in a spreadsheet?

No. The law requires appropriate safeguards, not a particular tool. The problem is that most HR spreadsheets have no access control, change history or copy control, which makes those safeguards hard to demonstrate.

### Do we really need to notify employees if a laptop is lost?

Where there are reasonable grounds to believe their information was accessed by an unauthorised person, the Act requires notification of the Regulator and the affected people. Encryption and knowing exactly what was on the device make that assessment much easier.

### Is an HR system worth it for a business with 50 staff?

It depends on how sensitive the data is and how many people need access. For some businesses a well-protected shared file with role-based access is enough; others benefit from a system that adds self-service, approvals and audit trails.
