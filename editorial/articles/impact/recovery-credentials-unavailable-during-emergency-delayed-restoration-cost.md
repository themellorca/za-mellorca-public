---
hub: impact
record_id: CPS-171
slug: recovery-credentials-unavailable-during-emergency-delayed-restoration-cost
title: Locked out during the emergency: The cost of unreachable recovery credentials
description: Administrator passwords, backup logins and multi-factor devices are often held by one person or stored inside the systems that have failed. When disaster strikes, recovery stalls before it starts.
lead: Administrator passwords, backup logins and multi-factor devices are often held by one person or stored inside the systems that have failed. When disaster strikes, recovery stalls before it starts.
category: Business Continuity
published_date: 2026-12-20
updated_date: 2026-12-20
eyebrow: Business Continuity
commercial_domain: Business Continuity
primary_pain: The passwords, security keys and multi-factor devices needed to restore systems are held by one person or stored in places that may be unavailable during an emergency
primary_cost_mechanism: Delayed restoration while access is recovered through suppliers or account recovery processes, extended downtime and lost revenue, emergency support fees, and risk from insecure workarounds adopted under pressure
sources:
  - Manage emergency access admin accounts - Microsoft Entra ID | https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/security-emergency-access
  - Offline backups in an online world | https://www.ncsc.gov.uk/blog-post/offline-backups-in-an-online-world
related:
  - Rebuilding from memory: The cost of undocumented system configuration | /impact/undocumented-critical-system-configuration-rebuilding-from-memory-cost/
  - One backup method, no fallback: The financial cost of a single point of recovery | /impact/single-backup-method-no-recovery-fallback-cost/
  - Backups nobody has tested: The cost when recovery fails | /impact/backups-never-tested-restore-financial-cost/
summary: Administrator passwords, backup logins and multi-factor devices are often held by one person or stored inside the systems that have failed. When disaster strikes, recovery stalls before it starts.
layout: plain
---
## The password was on the server

A property management company in Gqeberha suffers a ransomware attack late on a Thursday. Its backups are stored in an online service and look intact. The recovery should take a day. Then the problem appears. The backup service login is saved in a password file on the encrypted server. The multi-factor codes for the cloud administrator account go to the phone of the operations manager, who is overseas on leave. The IT contractor's notes are in an email account that requires the same administrator to approve a sign-in. The business spends two days proving its identity to suppliers before anyone can start restoring.

Nothing was wrong with the backups. The business simply could not reach them.

## Where recovery credentials end up

Credentials needed for recovery tend to collect in places that fail at the same time as the systems:

- **On the affected systems.** Password files, browser-saved logins and notes on the server or a shared drive.
- **With one person.** An owner, manager or contractor who holds the only administrator login.
- **On one device.** Multi-factor codes sent to a single mobile phone, which can be lost, broken or out of signal.
- **Behind the same identity system.** Cloud accounts that can only be accessed by signing in through the service that is down.

Each arrangement works on an ordinary day. In an emergency, any one of them can stop recovery before it starts.

## How emergency access is meant to work

Microsoft's guidance on [managing emergency access admin accounts](https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/security-emergency-access) is built around exactly these scenarios. It lists situations such as an identity provider outage, administrators' multi-factor devices being unavailable, a mobile network failure, or the last administrator leaving the organisation. Its recommendations include keeping at least two emergency accounts, not associating them with any individual's phone, using strong authentication that differs from normal administrator accounts, storing credentials in secure, fireproof safes in separate locations, monitoring every use, and validating the accounts at least every 90 days.

A small business does not need every element of an enterprise design, but the principles translate directly: recovery access must not depend on one person, one device or the system being recovered.

The UK National Cyber Security Centre makes a related point about backups. Its post on [offline backups in an online world](https://www.ncsc.gov.uk/blog-post/offline-backups-in-an-online-world) notes that cloud backups cannot simply be unplugged, so their protection depends on securing the accounts and identities that can reach them. Those same accounts must be usable by the right people when recovery is needed.

## How unreachable credentials become cost

The figures below are illustrative.

### Days added to the outage

Account recovery through a supplier can take hours to days, depending on how the account was set up and what proof is required. For a business with a daily revenue of R70,000, two additional days of disruption is a material loss before recovery has even begun.

### Emergency support fees

Technicians wait while access is sorted out, and the clock keeps running. Escalations, after-hours support and repeated attempts to reach supplier help desks add to the bill.

### Insecure workarounds

Under pressure, people share passwords over messaging apps, disable security settings or create new administrator accounts without recording them. These shortcuts often outlast the crisis and create new risk, a theme explored in [business passwords stored in documents and chat](/impact/business-passwords-stored-documents-spreadsheets-chat-credential-risk/).

### Dependence on one person's availability

If recovery can only start when a particular person is reachable, every holiday, illness or resignation is a recovery risk. The wider issue is covered in [a recovery plan that depends on one employee](/impact/recovery-plan-depends-on-one-employee-unavailable-person-financial-risk/).

## Why it is overlooked

Credential management is usually designed for everyday security: strong passwords, multi-factor authentication and limited access. Those are good goals, but they can make recovery harder if nobody plans for emergencies. Owners rarely test whether a second person can sign in to the backup service. And credentials change over time, so a sealed envelope written three years ago may be useless.

## What better looks like

A prepared business has a short emergency access register. It lists every system needed for recovery, such as the backup service, cloud administrator accounts, domain registrar, firewall and key business applications, and for each one, at least two people who can sign in. Credentials are kept in a business password manager with emergency access configured, and a sealed copy of the essentials, including any security keys, is held in a secure location away from the office. Multi-factor methods do not rely on a single phone. Backup administrator accounts are protected separately from everyday accounts, as described in [backup administrator accounts not separately protected](/impact/backup-administrator-accounts-not-separately-protected-attackers-disable-recovery-risk/). Twice a year, someone other than the usual administrator tests signing in to each recovery system.

This sits within the broader [security, access and compliance](/topics/security-access-and-compliance/) picture, and keeping it current is routine work that fits naturally into [managed digital operations](/services/managed-digital-operations/).

## Practical next actions

1. **List the systems you would need to recover.** Backup service, cloud administrator accounts, domain and email settings, firewall and core applications.
2. **Name two people for each.** Confirm that each can actually sign in today, including multi-factor steps.
3. **Move credentials off the systems they protect.** Use a business password manager and keep a sealed emergency copy in a secure place away from the office.
4. **Remove single-phone dependencies.** Register a second authentication method or a hardware security key for recovery accounts.
5. **Record supplier recovery procedures.** Know how each provider verifies identity if accounts are locked, and keep account numbers handy.
6. **Test twice a year.** Have someone other than the usual administrator sign in to each recovery system and update anything that has changed.

## Common questions

### Is it safe to keep a written copy of emergency credentials?

It can be, if it is sealed, kept in a secure location away from the office and limited to the few people authorised to use it. The aim is controlled availability, not convenience.

### Does multi-factor authentication make recovery harder?

Only if every method depends on one person or one device. Registering more than one method and separate emergency accounts keeps the protection without blocking recovery.

### How do we know the emergency access still works?

Test it. A scheduled sign-in by a second authorised person is the only reliable way to confirm that credentials, devices and permissions are still current.

Recovery depends on access as much as on backups. Making sure the right people can sign in during the worst day of the year is a small task with a very large payoff.
