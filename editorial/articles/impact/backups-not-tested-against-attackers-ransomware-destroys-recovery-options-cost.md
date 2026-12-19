---
hub: impact
record_id: CPS-147
slug: backups-not-tested-against-attackers-ransomware-destroys-recovery-options-cost
title: Backups the attacker can reach: The cost of never testing recovery under attack
description: Many businesses check that backups run and even that files restore, but never ask whether an intruder with stolen credentials could delete, encrypt or quietly corrupt those backups first. When ransomware arrives, recovery disappears with the production data.
lead: Many businesses check that backups run and even that files restore, but never ask whether an intruder with stolen credentials could delete, encrypt or quietly corrupt those backups first. When ransomware arrives, recovery disappears with the production data.
category: Business Continuity
published_date: 2026-12-19
updated_date: 2026-12-19
eyebrow: Business Continuity
commercial_domain: Business Continuity
primary_pain: Backups are checked for accidental failure but never tested against an attacker who can reach, delete, encrypt or corrupt them before launching ransomware
primary_cost_mechanism: Total loss of recovery options, pressure to pay or rebuild from scratch, extended downtime and lost revenue, permanent data loss, and higher incident-response and reconstruction fees
sources:
  - #StopRansomware Guide - CISA | https://www.cisa.gov/stopransomware/ransomware-guide
  - Offline backups in an online world | https://www.ncsc.gov.uk/blog-post/offline-backups-in-an-online-world
  - Principles for ransomware-resistant cloud backups | https://www.ncsc.gov.uk/collection/ransomware-resistant-backups/principles-for-ransomware-resistant-cloud-backups
related:
  - The Outage Nobody Rehearsed: The Cost of Improvising When Systems Go Down | /impact/never-practising-technology-outage-operations-confusion-prolonged-interruption-cost/
  - Servers Backed Up, Cloud Apps Exposed: The Cost of Half a Backup Plan | /impact/servers-backed-up-saas-cloud-application-data-unprotected-incomplete-backup-cost/
  - A Recovery Plan That Depends on One Person Is Not a Plan | /impact/recovery-plan-depends-on-one-employee-unavailable-person-financial-risk/
summary: Many businesses check that backups run and even that files restore, but never ask whether an intruder with stolen credentials could delete, encrypt or quietly corrupt those backups first. When ransomware arrives, recovery disappears with the production data.
layout: plain
---
## The restore that worked in every test except the real one

A Cape Town engineering practice did most things right. Its servers were backed up every night to a network storage device, and the IT provider restored a sample folder each quarter to prove the backups worked. When ransomware struck on a Sunday morning, the owner assumed the practice would be back by Tuesday.

It was not. The attackers had been inside the network for eleven days. They had found the backup software, signed in with the same administrator account used for the servers, shortened retention to one day, and then deleted the stored copies before encrypting everything else. The storage device was on the same network, reachable with the same credentials. Every quarterly test had passed because none of them asked the question that mattered: what if someone hostile gets in first?

## Accidental loss and deliberate attack are different tests

Most backup checks are designed for accidents: a failed disk, a deleted folder, a corrupted file. They confirm that the job ran and that data comes back. Ransomware groups behave differently. They look for backups early, because a business that can restore has no reason to pay.

The US Cybersecurity and Infrastructure Security Agency makes this explicit in its [#StopRansomware guide](https://www.cisa.gov/stopransomware/ransomware-guide). It advises maintaining offline, encrypted backups of critical data and regularly testing their availability and integrity in a disaster scenario, noting that many ransomware variants try to find and then delete or encrypt any backups they can reach. It also recommends separating administrator accounts from everyday accounts and applying least privilege, because attackers use privileged accounts to move across a network.

## What attackers do to backups

Typical actions seen in incidents include:

- deleting backup jobs or stored backup files using a stolen administrator account;
- shortening retention so good copies age out within hours;
- encrypting network shares and storage devices where backups are kept;
- disabling soft-delete or recycle features in cloud backup services;
- quietly letting backups continue while the data being copied is already corrupted, so every recent copy is useless.

None of these requires sophisticated tools. They require only that the backup system be reachable from the compromised network with credentials the attacker can obtain.

## What resilient backups look like

The UK National Cyber Security Centre's guidance on [offline backups in an online world](https://www.ncsc.gov.uk/blog-post/offline-backups-in-an-online-world) recommends never having all backup copies connected at the same time, protecting backup accounts with strong passwords and multi-factor authentication, limiting the number of devices that hold backup credentials, and preferring storage where clients can add new backups but cannot overwrite existing ones. Its [principles for ransomware-resistant cloud backups](https://www.ncsc.gov.uk/collection/ransomware-resistant-backups/principles-for-ransomware-resistant-cloud-backups) go further: backups should resist deletion once created, deletion requests should be delayed and alerted, retention should run by time rather than by count so a burst of bad copies cannot push out good ones, and alerts on mass deletion or retention changes should reach the owner through a channel that still works if the business's own systems are compromised.

These principles turn into simple test questions a business can ask of its own setup.

## How unprotected recovery turns into cost

The figures below are illustrative and assume a 35-person professional services business.

### Recoverable versus unrecoverable

With a protected backup, a ransomware incident typically costs incident response, a few days of reduced work and the time to rebuild devices. If restoration takes four working days and the business generates around R90,000 of billable output per day, the lost production is roughly R360,000, plus outside fees. Without a usable backup, the same incident becomes weeks of reconstruction from email attachments, paper files and client copies, with some data gone permanently. The difference between the two outcomes can easily exceed a year's IT budget.

### Pressure to pay

Paying a ransom does not guarantee working decryption, may fund further crime and leaves the business marked as willing to pay. Businesses without recovery options are the ones most exposed to that pressure.

### Lost records and obligations

Accounting records, client files and HR records may be needed for tax, audit or legal purposes. Losing them creates reconstruction work and possible compliance problems that continue long after systems are running again.

### Higher response fees

Incident responders charge for the hours it takes to rebuild. A business that can restore cleanly from a known-good point needs far fewer of those hours.

## Why the gap persists

Backup is usually owned by the IT provider and reported as a green tick. Owners rarely ask whether the tick would survive an intruder with admin rights, and providers rarely volunteer the question because answering it may require extra spend. The earlier gaps described in [backups kept in the same environment as the data](/impact/backups-same-environment-losing-both-copies-risk/) and [unmonitored backups](/impact/unmonitored-backups-false-recovery-confidence/) often sit underneath this one. Even where restores are tested, as recommended in [backups that are never test-restored](/impact/backups-never-tested-restore-financial-cost/), the test usually assumes the backup itself is untouched.

## The commercial trigger point

Useful triggers include a ransomware incident at a peer business, a cyber insurance renewal that asks about immutable or offline backups, a change of IT provider, or a move of servers into the cloud. Each is a moment to ask for a written answer to one question: if an attacker had our main administrator password today, could they destroy our ability to recover?

## What better looks like

A business with attack-resistant recovery keeps at least one copy that cannot be changed or deleted from the main network, either physically offline or in storage with immutability or delayed deletion switched on. Backup administration uses separate accounts with multi-factor authentication that are not used for anything else. Changes to retention or deletion of backups trigger an alert to someone outside the IT team. Once or twice a year, the provider walks through a tabletop exercise that assumes the domain administrator account is compromised and shows how a clean restore would still be possible. Retention covers enough history to go back before a slow, quiet compromise began, which is discussed in [backup retention that is too short](/impact/backup-retention-too-short-slowly-discovered-problems-recovery-cost/).

## Practical next actions

1. **Ask the compromise question in writing.** Request that your IT provider explain what an attacker with your main admin credentials could do to the backups.
2. **Confirm one copy is out of reach.** Make sure at least one backup is offline or held in immutable storage that cannot be deleted from the business network.
3. **Separate backup credentials.** Use dedicated backup accounts with multi-factor authentication, not the everyday server or domain administrator account.
4. **Turn on deletion alerts.** Have changes to retention, stopped jobs or mass deletions alert an owner or manager as well as IT.
5. **Run an attack-based recovery exercise.** Once a year, rehearse a restore that assumes the main network and admin accounts are compromised.
6. **Check retention depth.** Keep enough history by time, not just copy count, to restore from before an intrusion that went unnoticed for weeks.

A backup is only a recovery plan if it survives the people who want it gone. Testing that assumption costs very little compared with finding out during an attack.
