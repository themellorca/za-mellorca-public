---
hub: impact
record_id: CPS-175
slug: backup-treated-as-technical-checkbox-not-business-survival-capability-cost
title: Backups that tick a box but cannot restore the business
description: Backups are often bought, configured once and reported as done. When they are not designed around what the business needs to keep operating, a serious incident reveals that data exists but operations cannot be restored.
lead: Backups are often bought, configured once and reported as done. When they are not designed around what the business needs to keep operating, a serious incident reveals that data exists but operations cannot be restored.
category: Business Continuity
published_date: 2026-12-20
updated_date: 2026-12-20
eyebrow: Business Continuity
commercial_domain: Business Continuity
primary_pain: Backup is treated as a technical task that is set up once and assumed to work, rather than a business capability designed around what must be restored, how quickly and in what state
primary_cost_mechanism: Operations that cannot be restored in time after an incident, permanent loss of data that was never included, extended downtime and lost revenue, emergency recovery costs, and in severe cases business failure
sources:
  - Backing up your data | https://www.ncsc.gov.uk/collection/small-organisations-guide-to-cyber-security/backing-up-your-data
  - Offline backups in an online world | https://www.ncsc.gov.uk/blog-post/offline-backups-in-an-online-world
  - IT Disaster Recovery Plan | https://www.ready.gov/it-disaster-recovery-plan
related:
  - Backups nobody has tested: The cost when recovery fails | /impact/backups-never-tested-restore-financial-cost/
  - One building, one point of failure: The cost of a single-site setup | /impact/single-physical-location-critical-equipment-connectivity-site-failure-cost/
  - Insurance pays later, downtime costs now: Why cover is not a recovery plan | /impact/insurance-not-substitute-for-tested-recovery-capability-downtime-cost/
summary: Backups are often bought, configured once and reported as done. When they are not designed around what the business needs to keep operating, a serious incident reveals that data exists but operations cannot be restored.
layout: plain
---
## "Yes, we have backups"

Ask the owner of a 40-person accounting practice in Midrand whether the business is backed up and the answer is immediate: yes, the IT company handles it. Ask what is backed up, how often, where the copies are, how long a restore would take and when it was last tested, and the answers become vague. The practice backs up its file server every night. It does not back up the practice management system's cloud database separately, the partners' laptops or the email archive. Nobody has ever restored the full server. When a hardware failure hits during tax season, the files come back after two days, but client billing records from the cloud system for the past month cannot be recovered and must be rebuilt by hand.

The backups worked as configured. The problem was that nobody had designed them around what the business needed to survive.

## Checkbox backup versus business backup

Checkbox backup answers a technical question: is a backup job running? Business backup answers a different question: if we lost our systems tomorrow, could we operate again within the time we can afford, with the data we need? The difference shows up in how decisions are made:

- **Scope.** Checkbox backup covers whatever was set up initially. Business backup covers every system the business needs to function, including cloud applications and devices.
- **Targets.** Checkbox backup runs on a default schedule. Business backup is set by how much data loss and downtime each function can tolerate.
- **Separation.** Checkbox backup often sits next to the systems it protects. Business backup keeps copies apart so one incident cannot destroy them all.
- **Proof.** Checkbox backup reports success. Business backup is tested by restoring.
- **Ownership.** Checkbox backup belongs to IT. Business backup has a business owner who understands what it protects.

## What the guidance actually asks for

The UK National Cyber Security Centre's small organisations guide on [backing up your data](https://www.ncsc.gov.uk/collection/small-organisations-guide-to-cyber-security/backing-up-your-data) starts from the business, not the technology: identify everything the organisation needs to function, such as emails, invoices and customer details, and back it up. It recommends keeping more than one backup, disconnecting storage devices when not in use, protecting online backup accounts with two-step verification, and learning how to restore and testing that backups contain everything important.

The NCSC's post on [offline backups in an online world](https://www.ncsc.gov.uk/blog-post/offline-backups-in-an-online-world) adds four rules: keep at least one backup offline at any time, make sure backups can actually be restored, follow the 3-2-1 approach of three copies on two devices with one offsite, and back up regularly and test regularly. Ready.gov's [IT disaster recovery plan](https://www.ready.gov/it-disaster-recovery-plan) guidance ties these together by stating that the business impact analysis should identify the recovery point objective, and that restoration times should be checked against recovery time objectives.

## How checkbox backup becomes cost

The figures below are illustrative.

### Data that was never included

Any system outside the backup scope is lost permanently. Rebuilding a month of billing records by hand, at 60 hours of staff time at R350 an hour, costs R21,000, before counting invoices that are never reissued. The specific gap with cloud systems is covered in [assuming cloud applications back up all business data](/impact/assuming-cloud-applications-back-up-all-business-data-backup-gaps-recovery-cost/).

### Restores that take too long

A backup that takes four days to restore is not adequate for a business that can only afford one day of downtime. For a practice billing R60,000 a working day, three extra days cost R180,000 in delayed or lost fees.

### Copies destroyed with the original

Ransomware and site events often reach every connected copy. Without an offline or separate copy, the business has nothing to restore.

### Data older than the business can accept

Weekly backups mean up to a week of lost work. How much the business can afford to lose is examined in [an undefined recovery point](/impact/undefined-recovery-point-how-much-data-business-can-lose-financial-risk/).

## Why backup gets treated as a checkbox

Backup was historically sold as a technical product. Reports show green ticks, which feel like assurance, a pattern described in [unmonitored backups and false recovery confidence](/impact/unmonitored-backups-false-recovery-confidence/). Owners delegate it to IT, while IT does not know which business functions matter most. And because restores are rarely needed, nobody finds out whether the design is right until a real incident.

## What better looks like

In a business that treats backup as a survival capability, the owner or a senior manager can answer five questions: what is backed up, how much data could we lose, how long would recovery take, where are the copies, and when did we last prove it works. Each critical function has an agreed recovery point and recovery time. At least one copy is kept offline or logically separated. A test restore of the most important system is done on a schedule, and the results are reported in business terms. Running that discipline consistently is the kind of work suited to [managed digital operations](/services/managed-digital-operations/), and it is central to [resilience and key-person risk](/topics/resilience-and-key-person-risk/).

## Practical next actions

1. **List what the business needs to function.** Systems, cloud applications, files, email and records, not only servers.
2. **Check each item against the backup scope.** Mark anything that is not backed up, or only backed up by the supplier.
3. **Agree recovery targets per function.** How much data loss and how much downtime can each one tolerate?
4. **Separate the copies.** Make sure at least one copy is offline or isolated from everyday accounts and systems.
5. **Run a test restore.** Restore the most critical system, time it and compare the result with the target.
6. **Report in business language.** Ask for a short quarterly summary: what was tested, how long it took and what gaps remain.

## Common questions

### How do we know whether our backups are a checkbox or a capability?

Ask whether anyone can say how long a full restore of your most important system would take, based on a recent test. If the answer is a guess, the backup has not yet been proven as a capability.

### Do cloud applications need separate backups?

Often, yes. Many providers protect their service but leave recovery of your own deleted or corrupted data to you, so check each provider's terms.

### How often should we test a restore?

At least once a year for each critical system, and after any significant change to systems or backup arrangements. More frequent tests make sense for systems the business cannot run without.

A backup is only worth what it can restore. Treating it as a business capability, owned, targeted and tested, is what turns a technical routine into a reason the business survives a bad day.
