---
hub: discovery
record_id: DISC-013
slug: access-reviews-run-on-spreadsheets-and-email-attestations
title: Access reviews that run on spreadsheets and email attestations
description: Exported user lists, emailed workbooks and managers who approve every line. Why spreadsheet access reviews produce paperwork instead of assurance, and how to make them change access.
lead: Exported user lists, emailed workbooks and managers who approve every line. Why spreadsheet access reviews produce paperwork instead of assurance, and how to make them change access.
category: Identity & Access Lifecycle
published_date: 2026-12-21
updated_date: 2026-12-21
eyebrow: Identity & Access Lifecycle
problem_domain: Identity & Access Lifecycle
problem_owner: Head of IT or risk and compliance manager, with system owners as reviewers
budget_owner: CIO, COO or chief risk officer
sources:
  - https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf | https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf
  - What are access reviews? - Microsoft Entra - Microsoft Entra ID Governance | https://learn.microsoft.com/en-us/entra/id-governance/access-reviews-overview
  - https://www.gov.za/sites/default/files/gcis_document/201409/3706726-11act4of2013protectionofpersonalinforcorrect.pdf | https://www.gov.za/sites/default/files/gcis_document/201409/3706726-11act4of2013protectionofpersonalinforcorrect.pdf
related:
  - Application access requests are approved differently by every department | /discovery/why-every-department-approves-application-access-differently/
  - Contractor accounts are created without a reliable end date | /discovery/contractor-accounts-created-without-a-reliable-end-date/
  - Every new office or branch triggers a surge of manual account setup | /discovery/new-branch-openings-trigger-a-surge-of-manual-account-setup/
summary: Exported user lists, emailed workbooks and managers who approve every line. Why spreadsheet access reviews produce paperwork instead of assurance, and how to make them change access.
layout: plain
---
Twice a year, the IT manager at a financial services firm in Sandton starts the access review. It takes most of a month. User lists are exported from the email system, the accounting package, the CRM, the policy administration system and the shared drives, pasted into a workbook with one tab per department, and emailed to managers with a request to mark each line keep or remove. Some managers reply within a day. Others reply "all fine" without opening the attachment. A few never reply and are chased three times. By the time the last answers arrive, people have joined and left, and the exports are out of date. The removals that managers asked for are actioned by hand, if someone remembers. The auditor receives a folder of emails as evidence.

Everybody involved knows the review is not really telling them whether access is right. It is a ritual that produces paperwork.

## The problem in plain language

An access review, also called a recertification or attestation, asks the people who understand a system or a team to confirm that each person's access is still needed. It is one of the most widely expected controls in audits and client security assessments, and it is useful when done well, because it catches access that other processes missed.

Run through spreadsheets and email, it tends to fail in predictable ways. Reviewers receive long lists of usernames and cryptic permission names they cannot interpret, so they approve everything. Data goes stale between export and answer. Nobody tracks who has not responded. Removals are a separate manual step that may not happen. And the evidence is a pile of emails that is hard to tie back to what actually changed.

## What the business is actually trying to solve

Heads of IT, risk managers and compliance officers usually ask: how can we make access reviews take less time? How do we get managers to actually look rather than rubber-stamp? How do we prove the removals happened? The need is a review that reaches the right reviewer with understandable information, records their decision, carries out the removal, and leaves evidence without a month of chasing.

## Evidence and system mechanism

### What the standards ask for

NIST's [Security and Privacy Controls for Information Systems and Organizations (SP 800-53 Revision 5)](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf) expects organisations to review accounts for compliance with account management requirements at a defined frequency. Its least privilege control adds a review of user privileges for defined roles or classes of users to validate the need for those privileges, and to reassign or remove privileges where necessary. The discussion notes that the need for privileges changes over time, and that if the need cannot be revalidated, the organisation should take corrective action.

Two words in that wording matter: validate and remove. A review that collects approvals without checking them, or that records removals without carrying them out, does not meet the intent.

### How review tools change the mechanics

Identity platforms include review features that replace the workbook. Microsoft's overview of [access reviews in Microsoft Entra ID](https://learn.microsoft.com/en-us/entra/id-governance/access-reviews-overview) describes reviews of group memberships, application access and role assignments, with reviewers who can be named people, group owners, or the users themselves through self-review. Reviews can recur weekly, monthly, quarterly or annually, reviewers are notified at the start of each one, and they approve or deny access in a web interface with recommendations to help them. The page lists situations where reviews are most useful, including too many users in privileged roles, groups that give guests access to sensitive content, business-critical applications where people must regularly justify continued access, and maintaining lists of policy exceptions with proof for auditors.

The licensing note on the same page is important for budget owners: the feature requires a governance-level subscription, and some capabilities need specific licences. You do not need this particular product to improve, but it shows what a good review process contains: live data, the right reviewer, a deadline, recommendations, automatic application of results and a record.

### The POPIA requirement to verify safeguards

Section 19 of the [Protection of Personal Information Act](https://www.gov.za/sites/default/files/gcis_document/201409/3706726-11act4of2013protectionofpersonalinforcorrect.pdf) requires a responsible party not only to establish safeguards against foreseeable risks to personal information, but also to regularly verify that those safeguards are effectively implemented and to update them in response to deficiencies. An access review is one of the most direct ways to verify that access controls on systems holding personal information are working, provided the review actually leads to removals.

## Why this becomes urgent

The trigger is usually an audit finding that reviews were incomplete or that approved removals were never carried out. Other triggers include a client or regulator asking for review evidence, growth that makes the workbook unmanageable, and a security incident involving access that a review should have caught.

## Economic consequence

- **Staff time.** IT spends weeks exporting, collating and chasing, and managers spend time on lists they cannot interpret.
- **False assurance.** Rubber-stamped approvals leave excess access in place while the paperwork says it was checked.
- **Audit findings.** Missing responses and unexecuted removals turn into repeat findings and remediation work.
- **Slow clean-up.** Because the review is so costly, it is done rarely, so access errors persist for months.

Without a central record of access, every review starts from scratch, as described in [the cost of having no central record of who can access what](/impact/no-central-record-who-has-access-to-what-access-register-audit-uncertainty-cost/).

## Root cause

The underlying cause is that access data, reviewer decisions and removals live in different places and are joined by hand. Reviewers are often the wrong people, such as line managers asked about application permissions they have never seen, rather than system owners. Privileged accounts have their own version of this problem, covered in [administrator access reviews that fail without application context](/discovery/why-administrator-access-reviews-fail-when-reviewers-cannot-see-the-application/).

## Practical intervention

Narrow the scope. Review what carries risk first: privileged roles, financial systems, systems holding personal information, and external users. Low-risk access can be reviewed less often or handled by rules.

Pick the right reviewer for each question. Line managers confirm that a person still works for them and still needs a role. System owners confirm what specific permissions mean and who should have them. Do not ask either to answer the other's question.

Make the list readable. Translate permission codes into plain descriptions, show the last sign-in date next to each line, and flag access that differs from the role's standard set.

Use a tool that closes the loop. Whether it is your identity platform's review feature, a governance tool, or a workflow built on your existing systems, the process should send reviews, track responses, escalate non-responses and apply removals automatically or create tracked tasks.

Treat silence as a decision. Agree in advance what happens if a reviewer does not respond, such as escalation to their manager and, for high-risk access, removal.

## Diagnostic questions

- How long did your last access review take from first export to final removal?
- What share of reviewers approved every line without changes?
- Can you show that every removal requested in the last review was carried out?
- Do reviewers see last sign-in dates and plain descriptions of permissions?

## What good looks like

Reviews run on a schedule from live data, reach the person best able to judge each item, and show enough context to make a real decision. Non-responses are escalated automatically. Removals happen as a result of the review, not as a separate project. The evidence is a report showing decisions, reviewers, dates and changes, produced in minutes. This is part of the wider work on [security, access control and compliance operations](/topics/security-access-and-compliance/).

## Where Mellorca fits

Mellorca can redesign your access review around risk, choose the right reviewers and set up the review in the tools you already have or a light workflow around them. Through [business automation and AI workflows](/services/business-automation-ai-workflows/), we automate sending, chasing, escalation, removal and evidence, so the review takes days rather than a month and actually changes access.

## Practical next actions

1. List the systems in your last review and rank them by risk, starting with privileged, financial and personal-information systems.
2. Name a system owner for each high-risk system and separate their questions from line managers' questions.
3. Add last sign-in dates and plain-language permission descriptions to the review data.
4. Move high-risk reviews into a tool or workflow that tracks responses and applies removals.
5. Agree a rule for non-responses, including escalation and removal for high-risk access.
6. Compare the access before and after the next review to confirm that removals were carried out.

## Common questions

### How often should access reviews happen?

Standards leave the frequency to each organisation. Many businesses review privileged and high-risk access quarterly and other access once or twice a year, adjusting to audit and client requirements.

### Can we automate access reviews without buying a governance product?

Partly. A workflow tool connected to your directory and main applications can send lists, record decisions and create removal tasks. Dedicated review features add recommendations and automatic removal.

### Why do managers approve everything?

Usually because the list is long and the permission names mean nothing to them. Shorter, risk-focused lists with plain descriptions and last sign-in dates make real decisions far more likely.

*Method note: this article draws on NIST SP 800-53 Revision 5, Microsoft's overview of access reviews and section 19 of the Protection of Personal Information Act. The opening scenario is illustrative. Product references show a design pattern and are not recommendations, and this is general information rather than legal advice.*
