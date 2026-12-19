---
hub: impact
record_id: CPS-142
slug: no-central-record-who-has-access-to-what-access-register-audit-uncertainty-cost
title: No Central Record of Who Can Access What: The Audit and Incident Cost
description: Most businesses keep user lists in each system separately and nobody holds the combined picture. Every audit, insurance renewal or security incident then begins with days of manual investigation.
lead: Most businesses keep user lists in each system separately and nobody holds the combined picture. Every audit, insurance renewal or security incident then begins with days of manual investigation.
category: Information Security
published_date: 2026-12-19
updated_date: 2026-12-19
eyebrow: Information Security
commercial_domain: Information Security
primary_pain: There is no single, maintained record of which people and outside parties can access each business system and at what level
primary_cost_mechanism: Repeated manual investigation for every audit, insurer and client request, audit findings and extra testing, slower incident containment, insurance and tender risk, and unused paid accounts
sources:
  - Identity and access management | https://www.ncsc.gov.uk/collection/10-steps/identity-and-access-management
  - What are access reviews? - Microsoft Entra - Microsoft Entra ID Governance | https://learn.microsoft.com/en-us/entra/id-governance/access-reviews-overview
  - Section 19 Security measures on integrity and confidentiality of personal information - POPIA | https://popia.co.za/section-19-security-measures-on-integrity-and-confidentiality-of-personal-information/
related:
  - No Clear Way to Report a Suspicious Email: The Cost of Slower Detection | /impact/no-process-reporting-suspicious-emails-security-incidents-slower-detection-damage-cost/
  - Suppliers With Broad System Access: The Cost When One of Them Is Breached | /impact/third-party-suppliers-broad-access-business-systems-supplier-security-exposure-cost/
  - The Contractor Who Never Logged Out: The Cost of Forgotten Vendor Access | /impact/vendors-access-systems-after-work-complete-forgotten-third-party-access-security-cost/
summary: Most businesses keep user lists in each system separately and nobody holds the combined picture. Every audit, insurance renewal or security incident then begins with days of manual investigation.
layout: plain
---
## Three days to answer one question

A Cape Town insurance brokerage received a renewal questionnaire from its cyber insurer. One question asked for a list of everyone with administrator rights to its systems, including outside parties, and the date that list was last reviewed. The operations manager assumed it would take an hour. It took three working days. The email platform had one set of administrators, the broking system another, the accounting package a third, and the website and domain registrar were managed by a former marketing contractor whose login nobody had changed. Two administrator accounts belonged to people who had left. One belonged to nobody anyone could identify.

The brokerage did not have a security incident. It had something more ordinary and more widespread: no central record of who has access to what. Every system held its own list, nobody owned the combined picture, and every question about access started a fresh investigation.

## What an access record is, and what it is not

An access record, sometimes called an access register or entitlement register, is a single list showing each system the business relies on, who owns it, which people and outside parties can sign in, and at what level. It does not need to be sophisticated. For a business of 20 to 150 staff it can begin as a well-structured spreadsheet, later replaced or fed by the reporting in an identity platform.

It is distinct from the problems covered in our articles on [uncontrolled system access](/impact/uncontrolled-system-access-financial-risk/) and [former employees keeping access](/impact/former-employees-retaining-system-access/). Those describe what goes wrong. The absence of a record is why those problems stay hidden: without it, nobody can see them, measure them or prove they have been fixed.

## What good practice expects

The UK National Cyber Security Centre's guidance on [identity and access management](https://www.ncsc.gov.uk/collection/10-steps/identity-and-access-management) recommends that a business defines who should access what, why and under which circumstances, designs its access controls so that every action can be traced to a person or account, and reviews accounts regularly for unnecessary privileges. Each of these assumes that the business already knows what access exists. In South Africa, section 19 of the [Protection of Personal Information Act](https://popia.co.za/section-19-security-measures-on-integrity-and-confidentiality-of-personal-information/) requires reasonable measures against unauthorised access to personal information and regular verification that safeguards are working. Verifying an access safeguard without a record of access is difficult to do convincingly.

## How uncertainty becomes cost

The figures below are illustrative.

### Repeated investigation labour

Every audit, insurance renewal, client due-diligence request and staff departure prompts the same hunt through admin consoles and old emails. If a business answers six such requests a year and each takes two days of a manager's time plus several hours from its IT provider, the cost is roughly 12 to 15 days a year spent reconstructing the same information. At a loaded manager cost of R600 an hour plus provider fees, that is in the region of R70,000 a year, before anyone has fixed anything.

### Audit findings and extra testing

Auditors who cannot see evidence that access is listed and reviewed will often record a finding and expand their testing. Microsoft's documentation on [access reviews](https://learn.microsoft.com/en-us/entra/id-governance/access-reviews-overview) notes that excessive access rights can lead to audit findings because they indicate a lack of control. The fee for the extra audit hours is direct; the management time spent responding is less visible but real.

### Slower incident response

When an account is compromised or a laptop is stolen, the first questions are what that person could reach and who else holds similar rights. A business with a record answers in minutes and starts containment. A business without one spends the first day of the incident finding out, while the attacker keeps working.

### Insurance and contract consequences

Insurers increasingly ask detailed questions about privileged access. Inaccurate answers can create problems at claim time, and an inability to answer can affect terms. Larger clients ask similar questions of their suppliers, and a slow or vague answer can cost a tender.

### Paying for access nobody uses

Without a record, unused accounts on paid systems are hard to spot. Licences for people who no longer need a system continue to renew, a pattern covered in [unused software licences](/impact/unused-software-licences-financial-waste/).

## Why the record does not exist

Systems are adopted one at a time, often by different people. Each comes with its own user list, and nobody is told to combine them. IT providers may manage some systems but not others, so their view is partial. Owners assume that someone has the full picture. In practice, the picture lives in fragments: an admin console here, a supplier's notes there, and a manager's memory of who was given what.

## The commercial trigger point

The trigger is usually a question the business cannot answer quickly: an insurer's questionnaire, an audit request, a client's security schedule or an incident in which nobody can say what the affected account could reach. Each time, the cost of not having the record is paid again. The sensible point to act is after the first such scramble, while the effort of gathering the information can be turned into a document that is kept up to date.

## What better looks like

A business with a working access record can answer access questions in minutes. Each system has a named business owner. The record lists users and their role, separates administrator accounts from ordinary ones, and identifies outside parties. It is updated whenever someone joins, moves or leaves, and reviewed by system owners each quarter. Where the business uses a central identity platform with single sign-on, much of the record can be drawn from it, and the remaining systems are tracked manually. The same record supports onboarding, offboarding, licence management and incident response. A [digital systems audit](/services/digital-systems-audit/) can produce the first version.

## Practical next actions

1. **List every system the business depends on.** Include email, file storage, accounting, payroll, line-of-business applications, website, domain and banking platforms.
2. **Name an owner for each.** The owner is the business person who decides who should have access, not necessarily the IT provider.
3. **Export each system's user list.** Record each person or outside party, their access level and whether they are an administrator.
4. **Flag accounts nobody can explain.** Investigate and disable accounts with no clear owner or purpose.
5. **Tie updates to joiners, movers and leavers.** Make updating the record part of every onboarding, role change and departure checklist.
6. **Review quarterly and keep the evidence.** Have each system owner confirm the list and store the confirmation for auditors and insurers.

A list of who can reach what costs a few days to build. Not having one costs those days again with every question asked about access, and much more on the day an incident needs a fast answer.
