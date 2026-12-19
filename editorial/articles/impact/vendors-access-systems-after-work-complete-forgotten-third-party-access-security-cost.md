---
hub: impact
record_id: CPS-456
slug: vendors-access-systems-after-work-complete-forgotten-third-party-access-security-cost
title: The Contractor Who Never Logged Out: The Cost of Forgotten Vendor Access
description: A developer, an IT contractor or a software consultant is given access for a project. The project ends; the access does not. Months later, those accounts and remote tools are still open, and nobody is watching them.
lead: A developer, an IT contractor or a software consultant is given access for a project. The project ends; the access does not. Months later, those accounts and remote tools are still open, and nobody is watching them.
category: Information Security
published_date: 2026-12-18
updated_date: 2026-12-18
eyebrow: Information Security
commercial_domain: Information Security
primary_pain: Suppliers, contractors and consultants keep accounts, remote access and credentials long after the work they were granted for has ended
primary_cost_mechanism: Breach and fraud losses through unmonitored third-party accounts, incident investigation and notification costs, licence fees for unused external accounts, and audit findings and contractual exposure from uncontrolled supplier access to personal information
sources:
  - What are access reviews? - Microsoft Entra - Microsoft Entra ID Governance | https://learn.microsoft.com/en-us/entra/id-governance/access-reviews-overview
  - Section 21 Security measures regarding information processed by operator - POPIA | https://popia.co.za/section-21-security-measures-regarding-information-processed-by-operator/
  - Section 19 Security measures on integrity and confidentiality of personal information - POPIA | https://popia.co.za/section-19-security-measures-on-integrity-and-confidentiality-of-personal-information/
related:
  - Unapproved Apps on Work Devices: The Security and Support Cost of Free Software | /impact/employees-installing-unapproved-applications-work-devices-uncontrolled-software-security-support-cost/
  - No Central Record of Who Can Access What: The Audit and Incident Cost | /impact/no-central-record-who-has-access-to-what-access-register-audit-uncertainty-cost/
  - Remote Access Without Strong Controls: The Risk of Exposing Internal Systems | /impact/remote-access-tools-without-strong-security-controls-exposed-internal-systems-financial-risk/
summary: A developer, an IT contractor or a software consultant is given access for a project. The project ends; the access does not. Months later, those accounts and remote tools are still open, and nobody is watching them.
layout: plain
---
## The access nobody remembered granting

A logistics company in Kempton Park hired a contractor in 2023 to integrate its warehouse system with a new courier platform. To do the work, the contractor was given an administrator account on the company's cloud tenant, a login to the warehouse system's database and a remote access tool installed on the server. The project finished in six weeks. Two years later, a new IT provider reviewing the environment found all three still active. The administrator account had signed in from an overseas address the previous month. The contractor, when contacted, said he had not used it since the project ended.

Nobody at the company had done anything wrong in granting the access. The failure was that nobody owned taking it away.

## How vendor access accumulates

Third-party access is created for good reasons and forgotten for ordinary ones:

- **Project work**, such as integrations, migrations, website builds and system implementations.
- **Support arrangements** with software vendors who need to log in occasionally.
- **Remote access tools** installed for a single support session and left running.
- **Shared credentials** given to a supplier because creating a proper account felt slow.
- **Guest accounts** in collaboration platforms for consultants and agencies.
- **API keys and integration accounts** created by a developer and never rotated.

Unlike employees, suppliers do not resign through HR. There is no exit process that triggers removal. Former employees keeping access is covered in [former employees retaining system access](/impact/former-employees-retaining-system-access/); vendors are the same problem with even less visibility.

## What good practice looks like

Microsoft's documentation on [access reviews in Microsoft Entra](https://learn.microsoft.com/en-us/entra/id-governance/access-reviews-overview) explains that excessive access rights can lead to compromises and to audit findings. Among its suggested uses are checking for invited guests or partners who were given administrative access for a task and never removed, asking group owners to confirm whether guests still have a legitimate business need, and setting reviews to recur weekly, monthly, quarterly or annually. Other identity platforms provide similar features, and a spreadsheet-based review can work for a small business.

The law also places responsibility on the business. Section 21 of the [Protection of Personal Information Act](https://popia.co.za/section-21-security-measures-regarding-information-processed-by-operator/) requires a responsible party to ensure, through a written contract, that an operator processing personal information on its behalf maintains the security measures in section 19, and requires the operator to notify the responsible party immediately of a suspected compromise. Section 19 itself, on [security safeguards](https://popia.co.za/section-19-security-measures-on-integrity-and-confidentiality-of-personal-information/), requires the business to identify foreseeable risks, maintain safeguards and regularly verify that they work. Forgotten supplier access is a foreseeable risk that a periodic review would catch.

## How forgotten access becomes cost

The examples below are illustrative.

### Compromise through a supplier account

A dormant supplier account with administrator rights is attractive to attackers because nobody notices when it is used. If the supplier's own systems are breached, or their password was reused elsewhere, the attacker inherits access to your environment. A single incident involving fraud, ransomware or data theft can cost far more than a small business's annual IT budget once downtime, recovery and professional fees are included.

### Investigation and notification

When unusual activity is found on a supplier account, the business must establish what was accessed and when. Without logs or a record of what access was granted, investigations take longer and cost more. If personal information may have been accessed, notification obligations follow.

### Licence costs

Some external accounts consume paid licences. Unused supplier and guest accounts can add up quietly, a pattern similar to [orphaned software subscriptions](/impact/orphaned-software-subscriptions-after-employee-leaves-cost/).

### Audit and client findings

Clients, insurers and auditors increasingly ask how supplier access is controlled. Being unable to answer can cost a contract or raise an insurance premium.

## Why businesses tolerate it

Granting access is urgent because work is waiting; removing it is never urgent. The person who requested access is often not the person who administers systems. Suppliers may need occasional access for support, so removing it feels risky. And many businesses do not have a current list of their technology suppliers at all, the issue described in [no current list of technology suppliers](/impact/no-current-list-technology-suppliers-contracts-fragmented-spend-unmanaged-obligations-cost/). When knowledge of systems sits mainly with outside providers, as discussed in [technology knowledge held only by an outside provider](/impact/technology-knowledge-held-only-by-outside-provider-supplier-lock-in-cost/), the business may not even know what access exists.

## The commercial trigger point

Common triggers are a change of IT provider, the end of a major project, an insurance renewal questionnaire that asks about third-party access, or a security alert on an account nobody recognises. The best trigger is simpler: the next time any supplier is given access, record the end date. Starting the habit with new access is easier than cleaning up the past, and it stops the list from growing while the backlog is reviewed.

## What better looks like

In a business that controls supplier access well, every piece of third-party access has a named internal owner, a purpose and an end date recorded when it is granted. Access is created as named individual accounts, never shared credentials, and protected with multi-factor authentication. Administrator access is granted only for the duration of a task, where the platform allows it. Remote access tools are removed after the session. A quarterly review lists all external accounts, guest users, remote tools and integration keys, and the owner confirms or removes each one. Supplier contracts require notification when a supplier's staff member leaves and when a security incident occurs on the supplier's side. When a supplier relationship ends, removing access is part of the closing checklist.

## Practical next actions

1. **List every external account and access path.** Include guest users, supplier admin accounts, remote access tools, VPN accounts and API keys.
2. **Name an internal owner for each.** If nobody claims it, treat it as a candidate for removal.
3. **Remove or disable what is no longer needed.** Start with administrator access and accounts that have not signed in for 90 days.
4. **Record an end date for all new supplier access.** Make it a condition of granting access.
5. **Require named accounts and multi-factor authentication.** Stop sharing credentials with suppliers.
6. **Schedule quarterly access reviews and update contracts.** Include security and notification obligations for suppliers who handle personal information.

Vendor access is a normal part of running a business that depends on outside expertise. Leaving it open after the work is done turns a trusted supplier relationship into an unguarded door. A short list and a quarterly check close most of those doors.
