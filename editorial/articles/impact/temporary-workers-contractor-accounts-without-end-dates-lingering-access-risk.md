---
hub: impact
record_id: CPS-398
slug: temporary-workers-contractor-accounts-without-end-dates-lingering-access-risk
title: Temps and Contractors Still Logged In: The Risk of Forgotten External Users
description: Seasonal staff, labour-broker workers, interns and freelance contractors often get accounts quickly and lose them slowly. Without an end date set when access is granted, external users pile up long after their work has finished.
lead: Seasonal staff, labour-broker workers, interns and freelance contractors often get accounts quickly and lose them slowly. Without an end date set when access is granted, external users pile up long after their work has finished.
category: Security and Access
published_date: 2026-12-29
updated_date: 2026-12-29
eyebrow: Security and Access
commercial_domain: Security and Access
primary_pain: Accounts for temporary workers, contractors and external guests are created without end dates and stay active after the work ends
primary_cost_mechanism: Licences paid for departed users, theft and fraud through valid logins, investigation cost when incidents occur and insurance or client exposure when access control cannot be demonstrated
sources:
  - CIS Control 5: Account Management - CIS Controls Assessment Specification for Controls v8 | https://cas8.docs.cisecurity.org/en/latest/source/Controls5/
  - Set-ADAccountExpiration (ActiveDirectory) | https://learn.microsoft.com/en-us/powershell/module/activedirectory/set-adaccountexpiration
  - Manage guest access with access reviews - Microsoft Entra ID Governance | https://learn.microsoft.com/en-us/entra/id-governance/manage-guest-access-with-access-reviews
related:
  - One admin login, several people: The accountability and security cost | /impact/single-administrator-account-shared-between-staff-accountability-security-exposure-cost/
  - Staff Data in a Spreadsheet: The Privacy and Fraud Risk of Uncontrolled HR Files | /impact/hr-spreadsheets-sensitive-employee-data-weak-information-controls-privacy-financial-risk/
  - Not knowing who still has access to your systems | /impact/uncontrolled-system-access-financial-risk/
summary: Seasonal staff, labour-broker workers, interns and freelance contractors often get accounts quickly and lose them slowly. Without an end date set when access is granted, external users pile up long after their work has finished.
layout: plain
---
## The December team that never left

A Cape Town retail and distribution business brings in 35 temporary workers through a labour broker every November for the festive peak. To get them productive fast, the IT administrator creates accounts for the warehouse system, the shared email address for dispatch queries and the stock app on handheld scanners. Two freelance developers are also given access to the e-commerce platform to finish a promotion page, and a marketing intern gets a login to the shared drive. In April, during an insurance renewal questionnaire, the business is asked how many active user accounts it has. The answer is 61 more than it has staff. Most belong to the temporary team from the previous season, and several of them had signed in after their contracts ended, apparently because colleagues had shared the logins with replacement workers.

## Why external users are different

Permanent employees leave through a resignation or dismissal process that HR controls, even if that process is imperfect. Temporary and external workers often never pass through HR at all. They arrive through a labour broker, a supplier, an agency or a manager's personal network, and their end date is a line in a contract or a verbal agreement. When the work ends, nobody sends a termination notice because, from HR's point of view, there was no employee to terminate.

Common gaps include:

- **No end date captured** when the account is created, so the account is treated as permanent by default.
- **Sponsor not recorded,** so nobody knows which manager asked for the access and should confirm it is still needed.
- **Generic or shared accounts** created for groups of temps, which cannot be tied to one person.
- **Contract extensions handled informally,** so the true end date drifts from what anyone wrote down.
- **Guest access in collaboration tools** granted by any employee, outside the IT team's view.

## What good account management expects

Security standards treat this as basic hygiene, not an advanced control. The CIS Controls account management guidance asks organisations to [establish and maintain an inventory of all accounts](https://cas8.docs.cisecurity.org/en/latest/source/Controls5/), check that active accounts are still authorised, and delete or disable dormant accounts after 45 days of inactivity where systems support it. For time-limited workers, the simplest control is to set the end date at the start. Microsoft's documentation for the [Set-ADAccountExpiration cmdlet](https://learn.microsoft.com/en-us/powershell/module/activedirectory/set-adaccountexpiration) shows how an Active Directory account can be given an expiry date, including setting every account in a group to expire a fixed number of days from now.

Cloud collaboration adds another layer. Microsoft Entra's guidance on [managing guest access with access reviews](https://learn.microsoft.com/en-us/entra/id-governance/manage-guest-access-with-access-reviews) describes asking guests or their sponsors to confirm continued need, removing those who do not respond, and blocking then deleting denied guest accounts after 30 days. Many small businesses on Microsoft 365 or Google Workspace never review external users at all.

## How forgotten external access becomes a financial cost

The amounts below are illustrative assumptions, not benchmarks, to show where the money goes.

### Licences paid for people who have gone

If 40 leftover external and temporary accounts each hold a business software licence at an assumed R350 a month, the business pays R168,000 a year for nobody. Warehouse, point-of-sale and field-service apps priced per user add to this.

### Fraud and theft through valid logins

An account that still works lets a former temp, or whoever they shared the password with, see stock levels, delivery schedules or customer details. In retail and distribution, that knowledge can support theft or fraud that looks like normal activity because it uses a legitimate account.

### Incident and investigation cost

When something does go wrong, unknown accounts slow every step: working out who had access, whether the login was shared and what was changed. Assume an investigation takes five days of internal and external specialist time at a blended R1,200 an hour; that is R48,000 before any loss is recovered.

### Insurance and client questions

Cyber insurers and larger customers increasingly ask how user access is controlled. A business that cannot show its external users are removed on time may face higher premiums, exclusions or a harder time winning contracts that require security assurances.

## Why it is tolerated

Speed matters more than control when a peak season starts or a project is late, so accounts are created quickly with the intention of tidying up later. Later never has an owner. The supplier version of this problem, where vendors keep access after their job is done, is covered in [the contractor who never logged out](/impact/vendors-access-systems-after-work-complete-forgotten-third-party-access-security-cost/). The employee version is in [incomplete employee offboarding](/impact/former-employees-still-active-systems-incomplete-offboarding-cost/), and the lack of any single register is discussed in [no central record of who can access what](/impact/no-central-record-who-has-access-to-what-access-register-audit-uncertainty-cost/).

## The commercial trigger point

Businesses usually act after a stock or cash loss that traces back to an old login, an insurance or client security questionnaire they cannot answer, a licence true-up that reveals far more users than staff, or the run-up to the next seasonal hiring wave.

## What better looks like

Every account for a temporary or external worker is created with three things recorded: the person's name, the sponsoring manager and an end date. The account expires automatically on that date unless the sponsor extends it. Shared logins for temporary teams are replaced with individual accounts that can be switched off in one batch. External guests in collaboration tools are reviewed monthly or quarterly by their sponsors. A single list shows every non-employee account and its expiry. Running this as an ongoing routine, rather than an annual clean-up, is the kind of work covered by [managed digital operations](/services/managed-digital-operations/), and it belongs under [security, access and compliance](/topics/security-access-and-compliance/).

## Practical next actions

1. **List every non-employee account.** Export users from email, file sharing, line-of-business apps and handheld devices and mark which belong to temps, contractors, interns or suppliers.
2. **Disable anything without a sponsor.** Where nobody can say who the account is for, disable it and wait to see who asks.
3. **Make end dates mandatory.** Do not create a temporary or external account without an expiry date and a named sponsor.
4. **Replace shared temp logins.** Give seasonal workers individual accounts grouped so they can be disabled together.
5. **Review guests on a schedule.** Ask sponsors to confirm external users in collaboration tools at least quarterly.
6. **Close the season formally.** Add an access check to the end of every seasonal or project engagement, alongside final pay and equipment return.

## Common questions

### Is it not easier to just reuse the same accounts each season?

It feels easier, but reused accounts mean you cannot tell who did what, and they stay active between seasons. Individual accounts with expiry dates take little extra effort once the process is set up.

### What if a contract is extended?

The sponsoring manager extends the end date in the same request that extends the work. If nobody extends it, the account expires, which is the safer default.

### Do labour broker workers need accounts at all?

Only where they must use a system. Where they do, they should be treated like any other user, with their own login, the least access their work needs and an expiry date.
