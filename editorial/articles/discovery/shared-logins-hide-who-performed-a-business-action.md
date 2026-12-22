---
hub: discovery
record_id: DISC-008
slug: shared-logins-hide-who-performed-a-business-action
title: Shared logins hide who actually performed a business action
description: When several people use one login, an audit trail cannot say who changed a supplier's bank details or approved a payment. How to restore attribution without losing shared ways of working.
lead: When several people use one login, an audit trail cannot say who changed a supplier's bank details or approved a payment. How to restore attribution without losing shared ways of working.
category: Identity & Access Lifecycle
published_date: 2026-12-21
updated_date: 2026-12-21
eyebrow: Identity & Access Lifecycle
problem_domain: Identity & Access Lifecycle
problem_owner: Head of IT, with the financial controller for payment and banking systems
budget_owner: CFO, COO or managing director
sources:
  - https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf | https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf
  - About shared mailboxes in Microsoft 365 - Microsoft 365 admin | https://learn.microsoft.com/en-us/microsoft-365/admin/email/about-shared-mailboxes
  - https://www.gov.za/sites/default/files/gcis_document/201409/3706726-11act4of2013protectionofpersonalinforcorrect.pdf | https://www.gov.za/sites/default/files/gcis_document/201409/3706726-11act4of2013protectionofpersonalinforcorrect.pdf
related:
  - Service accounts nobody owns: who answers for the logins your systems use? | /discovery/service-accounts-with-no-business-owner/
  - Application access requests are approved differently by every department | /discovery/why-every-department-approves-application-access-differently/
  - Contractor accounts are created without a reliable end date | /discovery/contractor-accounts-created-without-a-reliable-end-date/
summary: When several people use one login, an audit trail cannot say who changed a supplier's bank details or approved a payment. How to restore attribution without losing shared ways of working.
layout: plain
---
A supplier phones a Pretoria manufacturer to ask why a payment went to a different bank account. The finance team opens the accounting system and finds the change to the supplier's banking details. The audit trail says it was made by "accounts", at 14:12 on a Tuesday. Four people use the "accounts" login. Two of them were in the office that afternoon, one was working from home and one was on leave but had shared the password with a temp. Nobody can say who made the change, whether it followed a verified request, or whether it was made by someone outside the team using a password that had travelled further than anyone knew.

The question the business needs answered in an incident like this is the simplest one possible: who did it? A shared account makes it impossible to answer.

## The problem in plain language

Shared accounts appear for understandable reasons. A system is licensed per user and a login is shared to save money. A front desk runs on a single workstation login. A banking portal, a courier platform or a supplier web portal was set up years ago by one person and the password has been handed round since. An administrator account is used by everyone in IT because it is quicker than giving each person their own rights.

Each of these works day to day. The problem only shows when someone needs to know which person took a business action: released a payment, changed a price, deleted a customer record, approved a credit note, exported a list. The system records the account, not the person, and the account is several people.

This is a narrower problem than shared passwords in general. The concern here is attribution: being able to tie a specific business action to a specific person, so that errors can be corrected, disputes resolved and misuse investigated.

## What the business is actually trying to solve

Finance managers, operations managers and heads of IT tend to arrive at this after an incident or an audit finding. Their questions are concrete. Can we find out who changed this record? How do we stop sharing the admin login without paying for ten more licences? Which of our systems still run on shared logins? The need is to give every person who takes business actions their own identity in the systems that matter, while still allowing teams to share work where that is legitimate.

## Evidence and system mechanism

### Standards tie actions to individuals

NIST's [Security and Privacy Controls for Information Systems and Organizations (SP 800-53 Revision 5)](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf) starts its identification and authentication controls with a requirement to uniquely identify and authenticate organisational users and associate that identification with processes acting on their behalf. Its account management control lists shared and group accounts among the types organisations may wish to prohibit because of increased risk. An enhancement on restricting shared and group accounts tells organisations to consider the increased risk from the lack of accountability before allowing them at all, and the base control requires a process to change shared account credentials when someone leaves the group.

That last point is often missed. Every time a member of a shared login leaves the business or the team, the password should change. Where it does not, former staff keep access to the account.

### Platforms usually offer a shared resource without a shared login

Many shared accounts exist because a team needs a common inbox, calendar or queue, not because they need a common identity. Microsoft's guidance [about shared mailboxes in Microsoft 365](https://learn.microsoft.com/en-us/microsoft-365/admin/email/about-shared-mailboxes) shows how vendors separate the two. A shared mailbox lets several people read and send from one address, such as a support or accounts address, with each person accessing it through their own licensed mailbox. The documentation says a shared mailbox is not intended for direct sign-in, that sign-in for its underlying account should be blocked and kept blocked, and that its system-generated password is not meant for use. Permissions are granted to people individually, so it is clear who has access.

The same design shows up elsewhere: shared queues in help desk tools, team inboxes in CRMs, multi-user profiles with individual logins on banking platforms. Where the product offers it, the shared login can usually be retired without losing the shared way of working.

### Why POPIA makes this a compliance question

Section 19 of the [Protection of Personal Information Act](https://www.gov.za/sites/default/files/gcis_document/201409/3706726-11act4of2013protectionofpersonalinforcorrect.pdf) requires a responsible party to take reasonable technical and organisational measures to prevent unlawful access to personal information and to identify foreseeable internal risks. A login used by several people, with a password that may have been passed on, is a foreseeable internal risk. It also makes it harder to investigate a security compromise and work out what was accessed and by whom.

## Why this becomes urgent

The trigger is usually a single event: a payment fraud investigation, a disputed price change, a deleted record, or an employee dispute in which the business cannot prove which person took an action. Audit findings, cyber insurance questionnaires and client security reviews that ask whether all users have individual accounts bring the same question forward without the damage.

## Economic consequence

- **Investigations that cannot conclude.** When an error or fraud occurs, hours go into interviews and reconstruction that still end without an answer.
- **Weak controls on money.** Segregation of duties between capturing and approving payments means little if both steps can be done from the same shared login.
- **Lingering access.** Former staff who knew a shared password keep access until someone remembers to change it.
- **Disciplinary and legal risk.** Without attribution, the business may be unable to act on misconduct or defend a decision.

## Root cause

Shared accounts usually come from licence cost, convenience at setup, or a vendor platform that was configured by one person. The deeper cause is that nobody decided which systems require individual accountability. Without that decision, the cheapest setup wins. A related issue is [one administrator login shared between several people](/impact/single-administrator-account-shared-between-staff-accountability-security-exposure-cost/), which carries the same attribution gap into the systems that control everything else.

## Practical intervention

Start with an inventory. List every login used by more than one person, across internal systems, banking and payment portals, supplier and courier portals, and administrator accounts. For each, note what business actions it can take.

Rank by consequence. Shared logins that can move money, change master data or access personal information come first. A shared login for a read-only noticeboard can wait.

Replace with individual access to a shared resource. Use shared mailboxes, team queues and multi-user profiles so that people share the work but not the identity. Where a vendor platform genuinely allows only one login, put it behind a password manager with individual access and logging, and record who used it when.

Price the licences honestly. Compare the cost of extra user licences with the cost of one unresolved incident. Often only the people who take sensitive actions need full licences; others can have read-only access. For the wider picture on shared credentials, see [the cost of shared passwords at work](/impact/shared-passwords-lost-accountability-breach-exposure/).

## Diagnostic questions

- If a supplier's bank details were changed today, could you name the person who made the change?
- Which of your banking, payment and supplier portals are accessed through a single login?
- When did each shared password last change, and did it change when someone left?
- Do any of your payment approval steps happen under a shared account?

## What good looks like

Every person who can take a business action does so under their own identity. Shared work lives in shared mailboxes, queues and profiles accessed through individual logins. The few remaining shared credentials are held in a password manager, used by named people, logged and rotated when anyone leaves. When a question arises about a change, the audit trail names a person. This forms part of the broader [security, access control and compliance](/topics/security-access-and-compliance/) picture.

## Where Mellorca fits

Mellorca can map the shared logins across your systems and portals, rank them by what they can do, and plan the move to individual access. Through [systems implementation and integration](/services/systems-implementation-integration/) we set up shared mailboxes, team queues and individual user profiles in the platforms you already use, so teams keep working together without sharing an identity.

## Practical next actions

1. List every login used by more than one person, including banking, supplier and courier portals.
2. Mark each shared login that can move money, change master data or open personal information.
3. Convert shared email logins to shared mailboxes with individual access and block direct sign-in.
4. Give individual accounts to everyone who captures or approves payments.
5. Move any unavoidable shared credentials into a password manager with individual access and usage records.
6. Change every remaining shared password whenever a member of the group leaves.

## Common questions

### Do we need a full licence for every person who uses a system?

Not always. Many platforms offer cheaper read-only or limited licences, so full licences can be kept for people who take sensitive actions such as approvals or master data changes.

### What if a supplier portal only allows one login per company?

Ask the supplier whether multi-user access exists, as many portals now offer it. If not, store the credential in a password manager with individual access and keep a record of who used it and when.

### Is a shared mailbox the same as a shared account?

No. With a shared mailbox each person signs in with their own account and is given access to the mailbox, so actions can be attributed. A shared account is one login whose password several people know.

*Method note: this article draws on NIST SP 800-53 Revision 5, Microsoft's documentation on shared mailboxes and section 19 of the Protection of Personal Information Act. The opening scenario is illustrative. Product references show a design pattern and are not recommendations, and this is general information rather than legal advice.*
