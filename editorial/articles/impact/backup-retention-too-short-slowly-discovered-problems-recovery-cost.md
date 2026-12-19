---
hub: impact
record_id: CPS-163
slug: backup-retention-too-short-slowly-discovered-problems-recovery-cost
title: Backups That Forget Too Soon: The Cost of Short Retention Periods
description: A backup that only reaches back two weeks cannot fix a problem discovered after six. Deleted folders, corrupted records and quiet ransomware often surface late, and short retention turns them into permanent losses.
lead: A backup that only reaches back two weeks cannot fix a problem discovered after six. Deleted folders, corrupted records and quiet ransomware often surface late, and short retention turns them into permanent losses.
category: Business Continuity
published_date: 2026-12-18
updated_date: 2026-12-18
eyebrow: Business Continuity
commercial_domain: Business Continuity
primary_pain: Backups and recycle bins keep data for too short a period to recover from problems that are discovered weeks or months later
primary_cost_mechanism: Permanent loss of data that must be recreated by hand, disputes and claims that cannot be defended without records, recovery to an already-damaged state after slow ransomware or corruption, and compliance exposure for records that should have been kept
sources:
  - Restore deleted sites - SharePoint in Microsoft 365 | https://learn.microsoft.com/en-us/sharepoint/restore-deleted-site-collection
  - #StopRansomware Guide - CISA | https://www.cisa.gov/stopransomware/ransomware-guide
related:
  - Backups nobody has tested: The cost when recovery fails | /impact/backups-never-tested-restore-financial-cost/
  - How long until we are back? The cost of not knowing your recovery time | /impact/not-knowing-recovery-time-after-major-outage-unplanned-downtime-cost/
  - Servers Backed Up, Cloud Apps Exposed: The Cost of Half a Backup Plan | /impact/servers-backed-up-saas-cloud-application-data-unprotected-incomplete-backup-cost/
summary: A backup that only reaches back two weeks cannot fix a problem discovered after six. Deleted folders, corrupted records and quiet ransomware often surface late, and short retention turns them into permanent losses.
layout: plain
---
## The backup worked. It just did not go back far enough.

An accounting practice in Bloemfontein discovered in March that a client folder had been deleted. It contained working papers for a tax matter that SARS had now queried. The firm's backups ran every night and had never failed. The problem was that they kept only 14 days of history. The folder had been deleted in January, probably by accident during a clean-up. Every backup since then had faithfully preserved the folder's absence.

The firm had a backup system. What it lacked was enough memory. The working papers had to be reconstructed from email attachments and the client's own records, at the firm's cost and with an anxious client waiting.

## Why problems are discovered late

Retention matters because many data problems are slow:

- **Accidental deletion** is often noticed only when someone next needs the file, which may be months later.
- **Gradual corruption** in a database or spreadsheet can go unnoticed until a report looks wrong.
- **Ransomware and intruders** may sit in a network for some time before acting, and may target backups first.
- **Departing staff** sometimes delete or move files, and the gap is found by whoever inherits their work.
- **Disputes and audits** ask for records from previous months or years, not from last week.

If the oldest restore point is newer than the moment the damage happened, the backup can only return the damaged version.

## What cloud platforms keep, and for how long

Many businesses assume their cloud provider keeps everything indefinitely. Built-in recovery features are useful but time-limited. Microsoft's documentation on [restoring deleted SharePoint sites](https://learn.microsoft.com/en-us/sharepoint/restore-deleted-site-collection) states that deleted sites are kept for 93 days and then permanently deleted with all their content. It also notes that when a site belonging to a Microsoft 365 group is restored, the group's other resources are kept for only 30 days. For content that must be kept for a set period, Microsoft points administrators to retention policies. Other platforms have their own limits, and they vary by plan and by data type.

The point is not that these windows are wrong. It is that they are finite, and a business needs to know what they are before it relies on them. The wider gap between cloud platforms and real backup is covered in [assuming cloud applications back up all business data](/impact/assuming-cloud-applications-back-up-all-business-data-backup-gaps-recovery-cost/).

## Ransomware makes retention a security question

The US Cybersecurity and Infrastructure Security Agency's [ransomware guide](https://www.cisa.gov/stopransomware/ransomware-guide) recommends keeping offline, encrypted backups, testing restores regularly and considering version control so that several versions of stored data are kept, making recovery from malicious changes easier. It also warns that many ransomware variants try to find and delete or encrypt accessible backups. A short retention window combined with backups the attacker can reach leaves very little to fall back on. Keeping copies separate is discussed in [backups in the same environment as the data they protect](/impact/backups-same-environment-losing-both-copies-risk/).

## How short retention becomes cost

The examples below are illustrative.

### Recreating lost work

If a deleted project folder represents 120 hours of professional work at a loaded cost of R550 an hour, recreating it costs R66,000, assuming it can be recreated at all.

### Defending a claim or query

A client dispute, insurance claim or tax query may depend on records from many months ago. Without them, the business may have to concede a claim it could have defended.

### Restoring to a damaged state

If corruption began six weeks ago and backups reach back four weeks, every restore point contains bad data. The business must restore and then repair by hand, often with no clear view of what was correct.

### Compliance exposure

Some records must be kept for defined periods under tax, employment or industry rules. Losing them through a short backup window does not remove the obligation.

## Why retention is set too short

Retention is usually decided once, by whoever set up the backup, based on storage cost or the default setting. Nobody revisits it when the business grows, when new systems are added or when regulatory obligations change. Storage costs feel concrete. The cost of a missing file feels hypothetical until it happens. Storage costs can also be controlled with tiered retention, such as daily copies for a month, weekly copies for a quarter and monthly copies for a year or more, rather than keeping everything at full frequency. The opposite problem of keeping everything forever without rules is described in [cloud storage growing without retention rules](/impact/cloud-storage-growing-without-retention-rules-cost-of-keeping-unneeded-data/).

## The commercial trigger point

The moment to review retention is rarely forced on a business until a restore fails. Better triggers are a new system going live, a move to cloud storage, a change of IT provider, a ransomware story from a peer business, or a client contract that specifies record-keeping periods. Each of these changes what the business needs to be able to recover, and each is a natural point to ask how far back the current backups really reach.

## What better looks like

A sound approach starts from business questions rather than technical defaults. How long might it take us to notice that something is missing? How far back might a client, auditor or regulator ask us to go? Which systems hold records with legal retention periods? The answers drive a retention schedule by system, recorded in writing and reviewed each year. Restores from the oldest retention point are tested, not just from last night. Copies are protected from deletion by an attacker. Finally, someone checks that the backups are completing at all, the theme of [unmonitored backups](/impact/unmonitored-backups-false-recovery-confidence/).

## Practical next actions

1. **Find your oldest restore point for each system.** Ask your provider or check the backup console for files, email, accounting and line-of-business data.
2. **Write down how late problems are typically discovered.** Use real examples from the past two years.
3. **List records with legal or contractual retention periods.** Include tax, payroll, employment and client records.
4. **Set tiered retention.** Keep frequent recent copies and less frequent older copies, so cost stays reasonable while reach extends.
5. **Test a restore from the oldest point.** Prove that a file from months ago can actually be recovered.
6. **Protect backups from deletion.** Use offline or immutable copies so an attacker cannot shorten your history for you.

A backup is only as useful as its memory. Matching retention to how slowly real problems surface is usually a modest storage cost set against the risk of losing work, records and arguments permanently.
