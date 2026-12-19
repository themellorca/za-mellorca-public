---
hub: impact
record_id: CPS-164
slug: backup-administrator-accounts-not-separately-protected-attackers-disable-recovery-risk
title: Backup admin accounts left unguarded: The risk of attackers switching off recovery
description: If the same account that runs everyday servers can also stop backup jobs, shorten retention and delete saved copies, one stolen password is enough to erase both the business data and the means to restore it.
lead: If the same account that runs everyday servers can also stop backup jobs, shorten retention and delete saved copies, one stolen password is enough to erase both the business data and the means to restore it.
category: Information Security
published_date: 2026-12-19
updated_date: 2026-12-19
eyebrow: Information Security
commercial_domain: Information Security
primary_pain: The accounts that can stop, change or delete backups are not separated from everyday administrator accounts or given extra protection, so one compromised credential can disable recovery
primary_cost_mechanism: Loss of recovery capability during ransomware, longer outages and lost revenue, permanent data loss, higher incident-response and rebuild costs, and increased pressure to pay extortion
sources:
  - #StopRansomware Guide - CISA | https://www.cisa.gov/stopransomware/ransomware-guide
  - Multiuser Authorization Using Resource Guard - Azure Backup | https://learn.microsoft.com/en-us/azure/backup/multi-user-authorization-concept
  - Principles for ransomware-resistant cloud backups | https://www.ncsc.gov.uk/collection/ransomware-resistant-backups/principles-for-ransomware-resistant-cloud-backups
related:
  - Passwords in Spreadsheets and Chats: The Business Risk of Insecure Storage | /impact/business-passwords-stored-documents-spreadsheets-chat-credential-risk/
  - Unapproved Apps on Work Devices: The Security and Support Cost of Free Software | /impact/employees-installing-unapproved-applications-work-devices-uncontrolled-software-security-support-cost/
  - Remote Access Without Strong Controls: The Risk of Exposing Internal Systems | /impact/remote-access-tools-without-strong-security-controls-exposed-internal-systems-financial-risk/
summary: If the same account that runs everyday servers can also stop backup jobs, shorten retention and delete saved copies, one stolen password is enough to erase both the business data and the means to restore it.
layout: plain
---
## One password, two disasters

A Gqeberha manufacturer kept its backups in a reputable cloud backup service. The IT contractor had configured it carefully, with thirty days of history and copies stored away from the factory. There was one detail nobody had questioned: the backup console used the same administrator account as the company's email and file servers, and that account was protected only by a password.

An attacker obtained that password through a phishing page aimed at the contractor. Before deploying ransomware, they signed into the backup console, reduced retention to one day, deleted the stored backups and switched off the jobs. The backup service did exactly what it was told by an authorised administrator. By the time encryption started, there was nothing left to restore.

## Why backup control is a separate risk

Most discussion about backups focuses on where copies are stored. Far less attention goes to who can control them. A backup system has a small set of operations that are routine for administrators but catastrophic in the wrong hands:

- stopping backup jobs or excluding systems from protection;
- reducing retention so older copies are discarded;
- switching off soft-delete or immutability features;
- deleting stored backup data or entire backup containers;
- changing encryption keys so existing backups cannot be read.

If the account that can do these things is the same account used for daily server and user administration, every phishing attempt against that account is also an attack on the business's ability to recover.

## What security agencies and vendors recommend

The US Cybersecurity and Infrastructure Security Agency's [#StopRansomware guide](https://www.cisa.gov/stopransomware/ransomware-guide) recommends separating administrator accounts from user accounts, using admin accounts only for admin tasks, applying least privilege, auditing privileged accounts regularly and requiring phishing-resistant multi-factor authentication for accounts that access critical systems. It warns that attackers commonly use privileged accounts to carry out network-wide attacks and that many ransomware variants seek out and destroy reachable backups.

Backup vendors have built controls for exactly this situation. Microsoft's documentation on [multi-user authorization for Azure Backup](https://learn.microsoft.com/en-us/azure/backup/multi-user-authorization-concept) describes a separate resource, owned by a different security administrator, that must approve critical operations such as disabling soft delete, removing protection, reducing retention or disabling immutability. The backup administrator must not hold permissions on that guard, and the guard can sit in a separate subscription or tenant for stronger isolation. The design assumes that a backup administrator's account may one day be compromised.

The UK National Cyber Security Centre's [principles for ransomware-resistant cloud backups](https://www.ncsc.gov.uk/collection/ransomware-resistant-backups/principles-for-ransomware-resistant-cloud-backups) take a similar line. Destructive requests should be delayed and require authorisation through a separate, pre-agreed channel, access should not depend on a single account, and alerts should fire on changes to retention, backups stopping or changes to administrator accounts, delivered through channels that still work if the business's own systems are compromised.

## How weak backup control turns into cost

The figures below are illustrative and assume a 50-person manufacturer.

### Recovery that disappears

With working backups, a ransomware incident might mean three to five days of disruption while systems are restored. Without them, the business may spend weeks rebuilding records from paper, email and customer copies. If the plant ships R180,000 of product a day and dispatch is disrupted for an extra ten working days because order and stock data must be rebuilt, the lost or delayed revenue approaches R1.8 million, before overtime and penalties.

### Higher response costs

Incident responders bill by the hour. Rebuilding from nothing takes far more hours than restoring from a known-good backup, and often requires specialists in data recovery as well.

### Extortion pressure

A business without backups has far less choice when faced with a ransom demand. Paying is costly, offers no guarantee and may not end the matter if data has also been stolen.

### Permanent loss

Some information, such as design files, quality records and historical transactions, may never be fully recovered. Its absence creates ongoing costs in audits, warranty claims and customer disputes.

## Why the gap persists

Separating backup administration feels like an inconvenience. The IT provider already has one powerful account, and creating another with its own authentication seems like extra admin. Small businesses also tend to have one person or one contractor doing everything, which makes separation of duties feel impossible. A related pattern is described in [a single administrator account shared between staff](/impact/single-administrator-account-shared-between-staff-accountability-security-exposure-cost/), and the storage side of the problem in [backups kept in the same environment as the data](/impact/backups-same-environment-losing-both-copies-risk/).

## The commercial trigger point

Common triggers include a ransomware incident affecting a peer or supplier, cyber insurance questions about backup isolation and privileged access, a change of IT contractor, or the discovery that a former contractor still holds credentials. Each is an opportunity to ask who can delete the backups today and what it would take for an attacker to do the same.

## What better looks like

A business with protected recovery uses dedicated accounts for backup administration that are not used for email, browsing or day-to-day server work. Those accounts have strong multi-factor authentication, ideally a phishing-resistant method. Where the backup platform supports it, destructive actions require approval from a second person, such as the owner or a separate security contact, or are delayed so that they can be noticed and reversed. Soft delete and immutability are switched on and cannot be switched off by the backup administrator alone. Alerts on retention changes, stopped jobs and deletions go to someone outside the IT team, by a channel such as SMS. Multi-factor authentication on all admin accounts, covered in [accounts without multi-factor authentication](/impact/accounts-without-mfa-financial-risk/), is the baseline beneath all of this. Alert routing ties in with [unmonitored backups](/impact/unmonitored-backups-false-recovery-confidence/), which explains why silence is not the same as safety.

## Practical next actions

1. **List who can change your backups.** Ask your IT provider for every account that can stop jobs, alter retention or delete backup data.
2. **Create dedicated backup admin accounts.** Remove backup control from everyday server, email and domain administrator accounts.
3. **Require strong multi-factor authentication.** Use a phishing-resistant method for backup administration where the platform allows it.
4. **Turn on a second approval or delay.** Enable multi-person authorisation, delayed deletion, soft delete or immutability for destructive backup actions.
5. **Route alerts outside IT.** Have retention changes, deletions and stopped jobs alert the owner or a manager by SMS or another separate channel.
6. **Review backup access after every staff or contractor change.** Remove credentials immediately when anyone with backup access leaves.

A backup protects the business only if the people who could destroy it are kept to a small, well-guarded group. Separating those accounts costs little and keeps a single stolen password from ending the possibility of recovery.
