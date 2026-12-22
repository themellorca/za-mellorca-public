---
hub: discovery
record_id: DISC-017
slug: service-accounts-with-no-business-owner
title: Service accounts nobody owns: who answers for the logins your systems use?
description: Integration and backup logins pile up with broad rights and passwords that never change. How to find them, give each one an owner and retire the ones nobody needs.
lead: Integration and backup logins pile up with broad rights and passwords that never change. How to find them, give each one an owner and retire the ones nobody needs.
category: Identity & Access Lifecycle
published_date: 2026-12-21
updated_date: 2026-12-21
eyebrow: Identity & Access Lifecycle
problem_domain: Identity & Access Lifecycle
problem_owner: Head of IT or infrastructure lead, with the business owner of each connected system
budget_owner: Chief information officer or financial director
sources:
  - Govern on-premises service accounts - Microsoft Entra | https://learn.microsoft.com/en-us/entra/architecture/service-accounts-govern-on-premises
  - Secure user-based service accounts in Active Directory - Microsoft Entra | https://learn.microsoft.com/en-us/entra/architecture/service-accounts-user-on-premises
  - https://www.gov.za/sites/default/files/gcis_document/201409/3706726-11act4of2013protectionofpersonalinforcorrect.pdf | https://www.gov.za/sites/default/files/gcis_document/201409/3706726-11act4of2013protectionofpersonalinforcorrect.pdf
related:
  - Contractor accounts are created without a reliable end date | /discovery/contractor-accounts-created-without-a-reliable-end-date/
  - Shared logins hide who actually performed a business action | /discovery/shared-logins-hide-who-performed-a-business-action/
  - Temporary elevated access that quietly becomes permanent | /discovery/temporary-elevated-access-that-quietly-becomes-permanent/
summary: Integration and backup logins pile up with broad rights and passwords that never change. How to find them, give each one an owner and retire the ones nobody needs.
layout: plain
---
A manufacturing business in Ekurhuleni is preparing for a password policy change. The security consultant asks for a list of the accounts that are not people: the logins used by the backup software, the integration between the ERP and the warehouse system, the scanner that emails documents, the payroll export and the reporting tool. IT produces a list of forty-three accounts with names like svc_sql, erp_link, scan01 and admin2. For twelve of them nobody can say what they do. For most of the rest, the only person who knows is the engineer who set them up, and two of those engineers have left. Nobody is willing to change the passwords, because nobody knows what would break.

These are service accounts: identities used by software rather than by a person. Every business that connects systems has them. The problem is not that they exist. It is that nobody in the business answers for them.

## The problem in plain language

A service account is created when a system needs to log in to another system. The accounting package needs to read the bank feed, the website needs to write orders to the ERP, the backup tool needs to read every file server. Whoever does the installation creates an account, gives it enough rights to work, often more than enough, and moves on.

Because the account is not a person, it never appears in HR, never leaves, never changes role and never goes through an access review. Its password is often set never to expire, because a password change would stop the integration. Over the years these accounts accumulate. Some still run critical processes. Some belong to systems that were retired long ago and still have full rights to data.

When something goes wrong, such as an account locking out, a suspicious sign-in at 3am or an auditor asking why an account has domain administrator rights, there is nobody to ask. IT knows the account exists, but not what business process depends on it or who would approve a change.

## What the business is actually trying to solve

IT managers tend to describe this as "we cannot rotate passwords", "we do not know what this account does" or "the auditor flagged accounts with non-expiring passwords". Finance and operations leaders notice it when an integration stops after someone leaves. The real need is that every non-human account has a named owner in the business, a documented purpose and a review date, so that decisions about it can be made quickly and safely.

## Evidence and system mechanism

Microsoft's guidance on [governing on-premises service accounts](https://learn.microsoft.com/en-us/entra/architecture/service-accounts-govern-on-premises) puts ownership first. Among its principles for new service accounts, it says to ensure there is an account owner who requests and assumes responsibility, to connect the account to a service, application or script, to create each account for one purpose and to apply the principle of least permission. The minimum information it recommends collecting for each account is the owner, the purpose, the expected permissions, links to the application it serves, the result of a risk assessment and the anticipated lifetime. It describes the owner as an application or business owner, an IT team member or an infrastructure owner, and recommends recurring reviews that include owner attestation of the need for the account and justification of its permissions.

The same guidance sets out when to retire an account: when the script or application it was created for is retired, when the function it served is retired, or when it is replaced. Its deprovisioning steps include removing permissions, checking sign-ins, preventing sign-in, confirming nobody complains, and only then deleting the account. Without an owner, none of those decisions can be made with confidence.

Finding these accounts is the first hurdle. Microsoft's page on [securing user-based service accounts in Active Directory](https://learn.microsoft.com/en-us/entra/architecture/service-accounts-user-on-premises) notes that it can be difficult to find them, because no user account attribute identifies an account as a service account. It recommends documenting service accounts, tracking the account name and the resources they can access, and using a naming convention such as an svc prefix. It suggests looking for accounts trusted for delegation, accounts with service principal names and accounts with passwords that never expire, while warning that these criteria might not find every account.

In South Africa, section 19 of the [Protection of Personal Information Act](https://www.gov.za/sites/default/files/gcis_document/201409/3706726-11act4of2013protectionofpersonalinforcorrect.pdf) requires reasonable technical and organisational measures to prevent unlawful access to personal information, and regular verification that safeguards are effective. A service account with broad read rights to HR or customer databases, a password that never changes and no owner is hard to defend as a reasonable safeguard.

## Who owns the problem, and why it becomes urgent

The head of IT or infrastructure lead usually carries the problem, but the decision rights belong to the business owners of the systems the accounts connect. Budget for the clean-up typically sits with the CIO or, in smaller businesses, the financial director.

Common triggers are a security assessment or cyber insurance questionnaire that asks about non-expiring passwords and privileged accounts, a password policy change, an integration that breaks after an engineer leaves, and a migration to a new ERP or cloud platform that forces the question of which old connections are still needed. Automations built on personal staff logins are a related source of the same failure, described in [automations tied to employee logins](/impact/automations-running-on-employee-accounts-not-service-identities-staff-change-failure-cost/).

## Economic consequence

- **Breach exposure.** Unowned service accounts are attractive to attackers: they often have broad rights, old passwords and nobody watching their sign-ins.
- **Change paralysis.** Password rotations, server upgrades and migrations stall because nobody can say what an account supports.
- **Unplanned downtime.** When an account is locked or changed without understanding, integrations stop, orders do not flow and month-end reports fail.
- **Investigation time.** Each unexplained account costs hours of detective work across logs, servers and former colleagues.

## Root cause

The root cause is that service accounts are created as a technical step in a project, not as an asset with a business owner. Project close-out does not include registering them, and nobody's role includes reviewing them. A second cause is that these accounts fall outside the joiner, mover and leaver process, which is the only access process many businesses have. A third is that the knowledge sits with individual engineers or suppliers, the same pattern seen when [critical workflows depend on apps built by departed staff](/discovery/critical-workflows-run-on-low-code-apps-built-by-leavers/).

## Practical intervention

Begin with discovery. Use the directory, the identity platform and server logs to list every account that is not a person, including those found through delegation settings, service principal names and non-expiring passwords. Add the integration accounts held inside SaaS tools and cloud platforms.

Then build a register. For each account, record the system it serves, the business process it supports, its permissions, its owner and a deputy, and a review date. Assign the owner as the business owner of the process, with an IT contact as technical custodian, so that decisions about need and risk are made by someone who understands the business impact.

For accounts nobody claims, follow a cautious retirement path: check recent sign-ins, disable sign-in for a defined period, watch for complaints and only then delete. Reduce rights on the accounts that remain, and where the platform supports it, move to managed identities or managed service accounts that handle passwords automatically.

Finally, change the project process so that no new service account is created without an owner, a purpose and a review date. Related guidance sits on our [security, access and compliance topic page](/topics/security-access-and-compliance/).

## What good looks like

Every non-human account appears in one register, with a named business owner and a technical custodian. Owners confirm each account's need and permissions on a schedule. Password changes and migrations are planned with the owner, not feared. Unexplained sign-ins are noticed because someone is responsible for the account.

## Where Mellorca fits

A [digital systems audit](/services/digital-systems-audit/) from Mellorca can find the service and integration accounts across your directory, servers and cloud tools, map them to the systems and processes they support, and help you assign owners and retire the accounts that are no longer needed.

## Practical next actions

1. List every account that is not a person, including those with non-expiring passwords and those used by integrations in cloud tools.
2. For each account, record the system, the business process it supports and its current permissions.
3. Name a business owner and a technical custodian for every account you intend to keep.
4. Disable sign-in for unclaimed accounts for a fixed period, watch for failures, then delete those nobody needs.
5. Remove administrator group memberships from service accounts that do not need them.
6. Add service account registration, with owner and review date, to your project close-out checklist.

## Common questions

### Should IT or the business own a service account?

Both have a part. The business owner of the process decides whether the account is still needed and what it should be allowed to do, and IT acts as custodian of the credentials and technical settings.

### How do we find service accounts that were never documented?

Look for accounts with non-expiring passwords, delegation rights or service principal names, and review sign-ins from servers rather than laptops. None of these checks is complete on its own, so combine them with interviews of the people who run each system.

### Is it safe to disable an account we cannot explain?

Not without preparation. Check recent sign-ins, agree a time to disable it when someone can respond to a failure, and keep it disabled rather than deleted until you are sure nothing depends on it.

*Method note: the scenario and account counts are illustrative. Microsoft documentation is cited as an example of a widely used design pattern; similar guidance exists for other platforms. This article is not legal advice on POPIA.*
